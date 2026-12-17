import { html } from "lit";
import { designFileName, type DesignFile } from "./design";
import { searchDesigns } from "./templates";

const sections = ["All", "Community", "Favourites", "My designs"] as const;
const keyOf = (design: DesignFile) => design.id ?? design.name;

/** Repository moderation, plus user-specific bookmarks that stay on this browser. */
export class Library {
  private section: typeof sections[number] = "All";
  private favourites = new Set<string>();
  private remote = new Set<string>();
  private key = "";
  private pack = "";
  private warning = "";
  status = "Checking the community catalog…";

  open(user: string): void {
    this.section = "All";
    this.pack = "";
    this.key = "layer-card-favourites:" + user;
    this.warning = "";
    try { this.favourites = new Set(JSON.parse(localStorage.getItem(this.key) ?? "[]")); }
    catch { this.favourites = new Set(); }
  }

  loaded(list: DesignFile[]): void {
    this.remote = new Set(list.map(keyOf));
    this.status = list.length ? list.length + " designs from the community catalog" : "Catalog unavailable. Built-in and saved designs still work.";
  }

  filter(list: DesignFile[], mine: boolean, query: string): DesignFile[] {
    return searchDesigns(list, query).filter(d => {
      if (this.pack && d.pack !== this.pack) return false;
      if (this.section === "Community") return !mine && this.remote.has(keyOf(d));
      if (this.section === "Favourites") return this.favourites.has(keyOf(d));
      return this.section !== "My designs" || mine;
    });
  }

  header(all: DesignFile[], redraw: () => void) {
    const packs = [...new Set(all.map(d=>d.pack).filter(Boolean))];
    return html`<div class="library-nav">
      ${sections.map(s=>html`<button aria-pressed=${this.section === s} @click=${()=>{this.section=s;this.pack="";redraw();}}>${s}</button>`)}
      <select aria-label="Design pack" @change=${(e: Event)=>{this.pack=(e.target as HTMLSelectElement).value;redraw();}}>
        <option value="" .selected=${!this.pack}>All packs</option>
        ${packs.map(p=>html`<option .selected=${p===this.pack}>${p}</option>`)}
      </select>
      <a href="https://github.com/wayj84/Scene-Smith/tree/main/templates#starter-designs" target="_blank" rel="noopener">Contribute a design ↗</a>
    </div><small>${this.status} ${this.warning}</small>`;
  }

  actions(t: DesignFile, redraw: () => void) {
    const id = keyOf(t);
    const favourite = this.favourites.has(id);
    return html`<div class="library-actions">
      <small>${t.author || (this.remote.has(id) ? "Community" : t.id?.startsWith("my-") ? "My designs" : "SceneSmith")}</small>
      <button aria-label=${"Favourite " + t.name} aria-pressed=${favourite} @click=${()=>{
        if (favourite) this.favourites.delete(id); else this.favourites.add(id);
        try { localStorage.setItem(this.key,JSON.stringify([...this.favourites])); }
        catch { this.warning = "Favourites could only be kept for this session."; }
        redraw();
      }}>${favourite ? "★" : "☆"}</button>
      <button aria-label=${"Download " + t.name} @click=${()=>{
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"}));
        link.download = designFileName(t.name);
        link.click();
        window.setTimeout(()=>URL.revokeObjectURL(link.href),5000);
      }}>Download</button>
    </div>`;
  }
}
