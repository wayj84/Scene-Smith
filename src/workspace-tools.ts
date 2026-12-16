import { html, render, nothing } from "lit";
import type { Hass, LayerCardConfig } from "./types";
import { entitiesIn } from "./design";
import { simulatedHass, stateOptions, type OverrideState } from "./simulation";

export interface Command { label: string; section: string; keywords?: string; run: () => void }

const style = `
.lc-ws .lc-tool { position:fixed; inset:50dvh auto auto 50vw; margin:0; translate:-50% -50%; color-scheme:dark; color:#eee; background:#242528; padding:0; border:1px solid #505156;
  border-radius:14px; width:min(540px,94vw); max-height:90dvh; box-shadow:0 20px 80px #0009; font:inherit; }
.lc-ws .lc-tool::backdrop { background:#080a0dbb; }
.lc-tool .tc { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
.lc-tool .pad { padding:16px; }
.lc-tool .tc strong { flex:1; font-size:16px; }
.lc-tool .tc button, .lc-tool button.result { min-height:36px; }
.lc-tool input { font:inherit; width:100%; min-width:0; padding:10px; border-radius:6px; box-sizing:border-box;
  background:#17181b; color:white; border:1px solid #55575e; }
.lc-tool input:focus, .lc-tool button:focus-visible { outline:2px solid #67cdf9; }
.lc-tool .results { overflow:auto; max-height:55dvh; padding:0 8px 8px; }
.lc-tool button.result { width:100%; display:flex; align-items:center; justify-content:space-between; gap:10px; text-align:left;
  border:none; background:transparent; padding:9px 12px; }
.lc-tool button.result:hover, .lc-tool button.result.active { background:#195875; color:white; }
.lc-tool small { color:#c4ccd5; font-size:12px; }
.lc-ws .lc-tool.sim { width:min(1040px,95vw); }
.lc-tool .sim-grid { display:grid; grid-template-columns:minmax(0,1fr) 320px; align-items:start; }
.lc-tool .stage { display:grid; align-content:center; background:#151619; padding:16px; min-height:300px;
  max-height:68dvh; overflow:auto; box-sizing:border-box; }
.lc-tool .stage layer-card { display:block; width:100%; min-width:0; }
.lc-tool .controls { max-height:68dvh; overflow:auto; box-sizing:border-box; }
.lc-tool .sim-entity details { margin:10px 0; }
.lc-tool .sim-entity summary { cursor:pointer; color:#b8dff7; }
.lc-tool .sim-entity .tc { gap:5px; margin:4px 0 12px; }
.lc-tool .sim-entity .tc button { min-height:34px; padding:5px 9px; }
.lc-tool .sim-entity input[type=range] { padding:0; accent-color:#67cdf9; }
.lc-tool .sim-entity b { color:#fff; }
.lc-tool .sim-entity .tc button.chosen { border-color:#67cdf9; }
.lc-tool .sim-add { padding-top:10px; border-top:1px solid #47484a; }
.lc-tool .sim-add input { flex:1; }
.lc-tool .sim-add label { margin:0 0 6px; }
.lc-tool .tc + label { margin-top:12px; }
.lc-ws .lc-tool label { color:#d6e0e8; display:grid; gap:6px; margin-bottom:10px; }
.lc-tool .sim-entity { padding:14px 0; border-top:1px solid #47484a; overflow-wrap:anywhere; }
.lc-tool .sim-entity b { display:block; margin-bottom:4px; }
.lc-tool .sim-entity input { margin:6px 0; }
.lc-tool .tc button.chosen { background:#195875; color:#fff; }
.lc-tool .warn { color:#ffb9ac; }
@media(max-width:720px) {
  .lc-tool .sim-grid { grid-template-columns:minmax(0,1fr); }
  .lc-tool .stage { min-height:120px; max-height:36dvh; }
  .lc-tool .controls { max-height:38dvh; }
}`;

function tool(parent: HTMLElement, title: string) {
  const el = document.createElement("dialog");
  el.className = "lc-tool";
  el.setAttribute("aria-label", title);
  const sheet = document.createElement("style");
  sheet.textContent = style;
  el.append(sheet);
  parent.append(el);
  el.addEventListener("close", () => el.remove(), { once: true });
  return el;
}

export function openPalette(parent: HTMLElement, commands: Command[]): void {
  const el = tool(parent, "Commands and settings");
  let query = "", active = 0;
  const draw = () => {
    const terms = query.toLowerCase().trim().split(/\s+/);
    const matches = commands.filter(c => {
      const text = [c.label, c.section, c.keywords].join(" ").toLowerCase();
      return terms.every(t => text.includes(t));
    });
    const run = (c: Command) => { el.close(); c.run(); };
    const key = (e: KeyboardEvent) => {
      if (e.isComposing || !matches.length) return;
      if (e.key === "Enter") { e.preventDefault(); run(matches[active]); return; }
      if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
      e.preventDefault();
      active = (active + (e.key === "ArrowUp" ? -1 : 1) + matches.length) % matches.length;
      draw();
      el.querySelector(".active")?.scrollIntoView({ block: "nearest" });
    };
    render(html`<div class="pad">
      <div class="tc"><strong>Commands and settings</strong><button @click=${() => el.close()}>Close</button></div>
      <label>Search commands and settings
        <input autofocus type="search" placeholder="Try opacity, scenes or simulate" @keydown=${key}
          @input=${(e: Event) => { query = (e.target as HTMLInputElement).value; active = 0; draw(); el.querySelector(".results")!.scrollTop = 0; }} />
      </label><small>↑ ↓ to choose · Enter to open · Esc to close</small>
    </div>
    <div class="results">${matches.length ? matches.map((c,i) => html`
      <button class=${i === active ? "result active" : "result"} @click=${() => run(c)}>
        ${c.label}<small>${c.section}</small>
      </button>`) : html`<div class="pad">No matches. Select a layer to search its settings.</div>`}</div>`, el);
  };
  draw();
  el.showModal();
}

export function openSimulation(parent: HTMLElement, cfg: LayerCardConfig, live: Hass, layout: string) {
  const el = tool(parent, "Simulate entities");
  el.classList.add("sim");
  const pc = document.createElement("layer-card") as HTMLElement & {
    hass: Hass; forceLayout: string; setConfig(config: LayerCardConfig): void;
  };
  pc.forceLayout = layout;
  pc.addEventListener("hass-action", e => e.stopPropagation(), true);
  pc.setConfig({ ...cfg, fit: "width" });
  const ids = new Set(entitiesIn(cfg));
  const edits = new Map<string, OverrideState>();
  const errors = new Set<string>();
  const rawValues = new Map<string, string>();
  // Keep the potentially large entity list out of Lit updates while typing.
  const suggestions = document.createElement("datalist");
  suggestions.id = "sim-entities";
  for (const id of Object.keys(live.states)) suggestions.append(new Option(id, id));
  const update = () => { pc.hass = simulatedHass(live, edits); };
  const draw = () => {
    update();
    const row = (id: string) => {
      const source = live.states[id];
      const edit = edits.get(id);
      const choices = stateOptions(id, source?.attributes ?? {});
      const setState = (state: string) => {
        edits.set(id, { state, attributes: edit?.attributes ?? {} });
        draw();
      };
      const brightness = Number(edit?.attributes.brightness ?? source?.attributes.brightness ?? 0);
      return html`<div class="sim-entity">
        <b>${source?.attributes.friendly_name ?? id}</b>
        <small>${id} · Live ${source?.state ?? "missing"}</small>
        <input aria-label=${"State for " + id} .value=${edit?.state ?? source?.state ?? ""}
          @input=${(e: Event) => setState((e.target as HTMLInputElement).value)} />
        <div class="tc">${choices.map(value => html`<button class=${edit?.state === value ? "chosen" : ""}
          @click=${() => setState(value)}>${value}</button>`)}</div>
        ${id.startsWith("light.") ? html`<label>Brightness · ${Math.round(brightness * 100 / 255)}%
          <input type="range" min="0" max="255" .value=${String(brightness)}
            @input=${(e: Event) => {
              const value = (e.target as HTMLInputElement).valueAsNumber;
              edits.set(id, { state: value ? "on" : "off", attributes: { ...edit?.attributes, brightness: value } });
              errors.delete(id);
              rawValues.delete(id);
              draw();
            }} /></label>` : nothing}
        <details><summary>Attributes</summary>
          <input aria-label=${"Attributes for " + id} placeholder='{"brightness": 128}'
            .value=${rawValues.get(id) ?? (edit ? JSON.stringify(edit.attributes) : "")}
            @input=${(e: Event) => {
              const raw = (e.target as HTMLInputElement).value;
              rawValues.set(id, raw);
              try {
                const attributes = JSON.parse(raw.trim() || "{}");
                if (!attributes || typeof attributes !== "object" || Array.isArray(attributes)) throw Error();
                edits.set(id, { state: edit?.state, attributes });
                errors.delete(id);
              } catch { errors.add(id); }
              draw();
            }} />
          ${errors.has(id) ? html`<small class="warn" role="alert">Enter a JSON object. Keeping the last valid values.</small>` : nothing}
        </details>
        ${edit || errors.has(id) ? html`<div class="tc"><button @click=${() => { edits.delete(id); errors.delete(id); rawValues.delete(id); draw(); }}>Use live values</button></div>` : nothing}
      </div>`;
    };
    render(html`<div class="tc pad"><strong>Simulate entities</strong>
      <button @click=${() => { edits.clear(); errors.clear(); rawValues.clear(); draw(); }}>Reset all</button>
      <button class="primary" @click=${() => el.close()}>Done</button></div>
      <div class="sim-grid">
        <div class="stage"><div inert>${pc}</div></div>
        <div class="controls pad">
          <div role="status">${edits.size} simulated · Read-only preview</div>
          <p><small>Changes stay here. Other values follow Home Assistant.</small></p>
          ${[...ids].map(row)}
          <form class="sim-add" @submit=${(e: SubmitEvent) => {
            e.preventDefault();
            const input = el.querySelector<HTMLInputElement>("[name=entity]")!;
            const id = input.value.trim();
            if (!input.checkValidity()) return;
            ids.add(id);
            input.value = "";
            draw();
            el.querySelector<HTMLInputElement>(`[aria-label="State for ${id}"]`)?.focus();
          }}>
            <label for="sim-add-entity">Add entity</label>
            <div class="tc"><input id="sim-add-entity" name="entity" required pattern="[a-z0-9_]+[.][a-z0-9_]+" placeholder="light.kitchen" list="sim-entities" /><button>Add</button></div>
            ${suggestions}
          </form>
        </div>
      </div>`, el);
  };
  draw();
  el.showModal();
  return {
    el,
    refresh(h: Hass) {
      const changed = [...ids].some(id => h.states[id] !== live.states[id]);
      live = h;
      if (changed) draw();
      else update();
    },
  };
}
