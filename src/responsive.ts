import { html, nothing } from "lit";
import type { StudioHost } from "./studio";
import { newId } from "./layout";
import type { LayerConfig, ShareConfig } from "./types";

export type Anchor = "free" | "start" | "center" | "end" | "stretch";
export interface Constraints {
  horizontal?: Anchor;
  vertical?: Anchor;
  insetX?: number;
  insetY?: number;
  endX?: number;
  endY?: number;
  ratio?: number;
}

/** The scaler publishes --inv, so an inset measured in screen pixels survives a design resize. */
export function constraintStyle(c: Constraints, editing: boolean): string {
  const px = (n = 0) => editing ? Number(n) + "px" : `calc(${Number(n)}px * var(--inv, 1))`;
  function axis(start: string, end: string, size: string, mode?: Anchor, margin = 0, far = 0) {
    switch (mode) {
      case "start": return `;${start}:${px(margin)}`;
      case "end": return `;${start}:auto;${end}:${px(margin)}`;
      case "stretch": return `;${start}:${px(margin)};${end}:${px(far)};${size}:auto`;
      case "center": return `;${start}:calc(50% + ${px(margin)})`;
      default: return "";
    }
  }
  let css = axis("left","right","width",c.horizontal,c.insetX,c.endX)
    + axis("top","bottom","height",c.vertical,c.insetY,c.endY);
  if (c.horizontal === "center" || c.vertical === "center")
    css += `;translate:${c.horizontal === "center" ? "-50%" : "0"} ${c.vertical === "center" ? "-50%" : "0"}`;
  if (c.ratio && c.ratio > 0 && c.vertical !== "stretch") css += `;aspect-ratio:${Number(c.ratio)};height:auto`;
  return css;
}

export function responsivePanel(h: StudioHost) {
  const { config, index, commit } = h;
  const layer = config.layers[index];
  if (!layer) return html`Select a layer to set its constraints.`;
  const patch = (changes: Partial<LayerConfig>) => commit({ ...config, layers: config.layers.map((l,i) => i === index ? { ...l, ...changes } : l) });
  const c = layer.constraints ?? {};
  const update = (part: Constraints) => patch({ constraints: { ...c, ...part } });
  const number = (title: string, n: number, save: (n: number) => void) => html`<label>${title}
    <input type="number" step="any" .value=${String(n)} @change=${(e: Event) => save(Number((e.target as HTMLInputElement).value))} /></label>`;
  const axis = (x: boolean) => {
    const key = x ? "horizontal" : "vertical";
    const mode = c[key] ?? "free";
    const labels = x ? ["Free","Left","Centre","Right","Stretch"] : ["Free","Top","Centre","Bottom","Stretch"];
    return html`<div class="studio-row"><label>${x ? "Horizontal" : "Vertical"}
      <select @change=${(e: Event) => update({[key]:(e.target as HTMLSelectElement).value})}>
        ${["free","start","center","end","stretch"].map((m,i) => html`<option value=${m} .selected=${mode === m}>${labels[i]}</option>`)}
      </select></label>
      ${mode !== "free" ? number(x ? "X inset (px)" : "Y inset (px)", (x ? c.insetX : c.insetY) ?? 0, n => update(x ? { insetX:n } : { insetY:n })) : nothing}
      ${mode === "stretch" ? number(x ? "Right inset" : "Bottom inset", (x ? c.endX : c.endY) ?? 0, n => update(x ? { endX:n } : { endY:n })) : nothing}</div>`;
  };
  const share = layer.share;
  const groups = config.layers.filter(l => l.share && l.id);
  const managed = groups.some(l => l.id === layer.parent);
  return html`<h3>Responsive layout</h3>
    ${!share && !layer.folder ? html`<label>Automatic layout
      <select @change=${(e: Event) => {
        const id = (e.target as HTMLSelectElement).value;
        if (id !== "+") { patch({ parent:id || undefined }); return; }
        const parent = newId("space");
        const layers = [...config.layers];
        layers[index] = { ...layer, parent };
        layers.push({ id:parent, name:"Responsive grid", share:{arrange:"grid", min_cell:140, gap:8}, width:100,height:100 });
        commit({ ...config, layers });
        h.select(layers.length-1);
      }}>
        <option value="" .selected=${!managed}>Free placement</option>
        ${groups.map(g => html`<option value=${g.id!} .selected=${g.id === layer.parent}>${g.name || g.id}</option>`)}
        <option value="+">Create responsive grid</option>
      </select></label>` : nothing}
    ${share ? html`<label>Arrangement<select @change=${(e: Event) => patch({share:{ ...share, arrange:(e.target as HTMLSelectElement).value as ShareConfig["arrange"] }})}>
      ${["row","column","grid","turns"].map(m => html`<option .selected=${m === (share.arrange ?? "row")}>${m}</option>`)}
    </select></label><div class="studio-row">
    ${number("Gap (px)",share.gap ?? 8,n => patch({share:{...share,gap:Math.max(0,n)}}))}
    ${share.arrange === "grid" ? number("Minimum cell width (0 = balanced)",share.min_cell ?? 0,n => patch({share:{...share,min_cell:Math.max(0,n)}})) : nothing}</div>
    <p>Choose another layer above and assign it to this layout to add a cell.</p>` : nothing}
    ${managed || layer.folder || layer.adjust ? html`<p>Placement is managed by the group or canvas.</p>` : html`
      <p>Anchors override the corresponding canvas coordinates. Choose Free to return to manual positioning.</p>
      ${axis(true)}${axis(false)}
      ${c.vertical !== "stretch" ? number("Width / height ratio (0 = original)",c.ratio ?? 0,n => update({ratio:Math.max(0,n)})) : nothing}
      <button @click=${() => patch({constraints:undefined})}>Clear constraints</button>`}
  `;
}
