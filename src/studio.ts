import { Recovery } from "./recovery";
import { TimelinePanel } from "./timeline-panel";
import { responsivePanel } from "./responsive";
import { html, nothing, type TemplateResult } from "lit";
import { entitiesIn } from "./design";
import { newId } from "./layout";
import { fields, type Field } from "./components";
import type { LayerCardConfig, LayerConfig } from "./types";

export interface StudioHost {
  config: LayerCardConfig;
  user: string;
  index: number;
  commit: (config: LayerCardConfig) => void;
  select: (index: number) => void;
  redraw: () => void;
  menu: (command: string) => void;
}
export const value = (e: Event) => (e.target as HTMLInputElement).value;
const scalar = (s: string) => s.trim() !== "" && Number.isFinite(Number(s)) ? Number(s) : s;
const tabs = ["Components", "Variables", "Layout", "Timeline", "Snapshots"] as const;

export class Studio {
  tab: typeof tabs[number] = "Components";
  private recovery = new Recovery();
  private timeline = new TimelinePanel();
  private field: Field = "background";
  private warning = "";

  render(host: StudioHost): TemplateResult {
    const { config: c, index: i, commit, select, redraw } = host;
    const l = c.layers[i];
    const change = (patch: Partial<LayerConfig>) => commit({ ...c, layers: c.layers.map((item, j) => j === i ? { ...item, ...patch } : item) });
    const variables = c.variables ?? {};
    const setVariable = (name: string, input: string) => {
      this.warning = "";
      if (!/^[a-zA-Z][\w-]*$/.test(name) || !input.trim()) {
        this.warning = "Use a name starting with a letter and a non-empty value.";
        redraw();
        return;
      }
      commit({ ...c, variables: { ...variables, [name]: scalar(input) } });
    };
    const link = l?.instance;
    const master = link && c.layers.find(x => x.id === link.source && !x.instance);
    const instances = l?.id ? c.layers.filter(x => x.instance?.source === l.id) : [];
    const duplicate = () => {
      const id = l.id || newId("component");
      const layers = [...c.layers];
      layers[i] = { ...l, id };
      layers.splice(i + 1, 0, { ...l, name: (l.name || "Layer") + " instance", id: newId("instance"), instance: { source: id } });
      commit({ ...c, layers });
      select(i + 1);
    };
    const components = () => !l ? html`Select a layer to create a reusable component.`
      : l.folder || l.share ? html`Choose an individual layer inside the group.`
      : !link ? html`
        <h3>${l.name || "Layer " + (i + 1)}</h3>
        <p>Keep one source for shapes, controls, text and actions. Each instance has its own name, position and entity mapping.</p>
        <button class="primary-btn" @click=${duplicate}>Create linked instance</button>
        <p>${instances.length} linked · Move a new instance away from its source on the canvas.</p>
        ${instances.map(x => html`<button @click=${() => select(c.layers.indexOf(x))}>${x.name}</button>`)}`
      : html`<h3>${master ? "Linked to " + (master.name || link.source) : "Source missing · using saved appearance"}</h3>
        ${master ? html`<button @click=${() => select(c.layers.indexOf(master))}>Select source</button>
        ${entitiesIn(master).map(id => html`<label>${id}<input .value=${link.entities?.[id] ?? id}
          @change=${(e: Event) => change({ instance: { ...link, entities: { ...link.entities, [id]: value(e).trim() || id } } })} /></label>`)}
        <p>Keep these fields independent when the source changes</p>
        <div class="studio-tags">${(["width","height","text","shape","control","card","picture","color","background","opacity","links","tap_action"] as const).map(key =>
          html`<label><input type="checkbox" .checked=${link.local?.includes(key) ?? false} @change=${(e: Event) => {
            const local = new Set(link.local);
            if ((e.target as HTMLInputElement).checked) local.add(key); else local.delete(key);
            change({ instance: { ...link, local: [...local] } });
          }} />${key}</label>`)}</div>` : nothing}
        <button @click=${() => change({ instance: undefined })}>Detach instance</button>`;
    const vars = () => html`<h3>Card variables</h3>
      <p>Enter a colour, font, number or length. Linked fields follow changes across this design.</p>
      <form class="studio-row" @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const data = new FormData(form);
        const name = String(data.get("variable")).trim();
        if (Object.prototype.hasOwnProperty.call(variables, name)) { this.warning = "That name is already in use."; redraw(); return; }
        setVariable(name, String(data.get("initial")));
        if (!this.warning) form.reset();
      }}>
        <input name="variable" required placeholder="accent" aria-label="Variable name" />
        <input name="initial" required placeholder="#38bdf8" aria-label="Initial value" /><button>Add variable</button>
      </form>
      ${this.warning ? html`<p role="alert">${this.warning}</p>` : nothing}
      ${Object.entries(variables).map(([key, v]) => html`<div class="studio-row"><label>${key}
        <input .value=${String(v)} @change=${(e: Event) => setVariable(key, value(e))} /></label>
        <button @click=${() => {
          const next = { ...variables };
          delete next[key];
          const layers = c.layers.map(x => x.links ? { ...x, links: Object.fromEntries(Object.entries(x.links).filter(([,n]) => n !== key)) } : x);
          commit({ ...c, variables: next, layers });
        }}>Unlink and remove</button></div>`)}
      ${l ? html`<h3>Link selected layer</h3><div class="studio-row">
        <label>Field<select .value=${this.field} @change=${(e: Event) => { this.field = value(e) as Field; redraw(); }}>
          ${fields.map(f => html`<option .selected=${this.field === f}>${f}</option>`)}
        </select></label>
        <label>Variable<select @change=${(e: Event) => {
          const links = { ...l.links };
          if (value(e)) links[this.field] = value(e); else delete links[this.field];
          change({ links });
        }}><option value="" .selected=${!l.links?.[this.field]}>Independent</option>
        ${Object.keys(variables).map(k => html`<option .selected=${l.links?.[this.field] === k}>${k}</option>`)}</select></label>
      </div>` : nothing}`;
    return html`<div class="studio">
      <nav>${tabs.map(t => html`<button aria-pressed=${t === this.tab} @click=${() => { this.tab = t; redraw(); }}>${t}</button>`)}</nav>
      <section><label>Selected layer<select @change=${(e: Event) => select(Number(value(e)))}>
        <option value="-1" .selected=${!l}>Choose a layer</option>
        ${c.layers.map((x,j) => html`<option value=${j} .selected=${i === j}>${j + 1} · ${x.name || x.card?.type || x.shape?.type || "Layer"}</option>`)}
      </select></label>
      ${this.tab === "Components" ? components() : this.tab === "Layout" ? responsivePanel(host) : this.tab === "Timeline" ? this.timeline.render(host) : this.tab === "Snapshots" ? this.recovery.render(host) : vars()}</section>
    </div>`;
  }
}
