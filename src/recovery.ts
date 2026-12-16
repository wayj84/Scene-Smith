import { html, nothing } from "lit";
import type { StudioHost } from "./studio";
import type { LayerCardConfig } from "./types";

interface Snapshot {
  name: string;
  time: number;
  config: LayerCardConfig;
}

/** Snapshots survive edits to the saved config. A draft_id separates cards on the same view. */
export class Recovery {
  private entries?: Snapshot[];
  private error = "";
  private pending?: Snapshot;
  private key = "";

  render(h: StudioHost) {
    const key = "layer-card-versions:" + JSON.stringify([h.user, location.pathname, h.config.draft_id ?? ""]);
    if (this.key !== key || !this.entries) {
      this.key = key;
      this.pending = undefined;
      try {
        const list = JSON.parse(localStorage.getItem(key) ?? "[]") as Snapshot[];
        this.entries = list.filter(s => s?.config?.type === h.config.type && Array.isArray(s.config.layers) && typeof s.name === "string");
        this.error = "";
      } catch {
        return html`<p role="alert">Browser storage is unavailable or unreadable. Export your design to keep a copy.</p>`;
      }
    }
    const entries = this.entries;
    const write = (next: Snapshot[]) => {
      try {
        localStorage.setItem(key, JSON.stringify(next));
        this.entries = next;
        this.pending = undefined;
        this.error = "";
        h.redraw();
        return true;
      } catch {
        this.error = "Could not save. Check browser storage or export the design as a file.";
        h.redraw();
        return false;
      }
    };
    const snapshot = (name: string) => ({ name, time:Date.now(), config:JSON.parse(JSON.stringify(h.config)) as LayerCardConfig });
    return html`<h3>Named snapshots</h3>
      <p>Saved in this browser for this user and view${h.config.draft_id ? " · " + h.config.draft_id : " · shared by cards with no draft ID"}. Restoring first saves the current design. Undo also takes you back.</p>
      <form class="studio-row" @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const name = String(new FormData(form).get("name")).trim();
        if (name && write([snapshot(name), ...entries])) form.reset();
      }}>
        <input name="name" required maxlength="80" aria-label="Snapshot name" placeholder="Before kitchen redesign" />
        <button>Save snapshot</button>
      </form>
      ${this.error ? html`<p role="alert">${this.error}</p>` : nothing}
      ${entries.map(s => html`<div class="snapshot"><b>${s.name}</b>
        <p>${new Date(s.time).toLocaleString()} · ${s.config.layers.length} layers · ${s.config.layers.slice(0,4).map(l=>l?.name).filter(Boolean).join(", ")}</p>
        ${this.pending === s ? html`<p>Replace the current ${h.config.layers.length} layers?</p>
          <button @click=${()=> {
            if (write([snapshot("Before restoring " + s.name), ...entries])) {
              h.select(-1);
              h.commit(JSON.parse(JSON.stringify(s.config)));
            }
          }}>Restore snapshot</button>
          <button @click=${()=>{this.pending=undefined; h.redraw();}}>Cancel</button>`
          : html`<button @click=${()=>{this.pending=s;h.redraw();}}>Review restore</button>
            <button @click=${()=>{if (confirm("Delete snapshot “" + s.name + "”?")) write(entries.filter(x=>x!==s));}}>Delete</button>`}
      </div>`)}
      <button @click=${()=>h.menu("history")}>Open undo history</button>`;
  }
}
