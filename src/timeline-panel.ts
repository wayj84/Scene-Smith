import { html, nothing } from "lit";
import { animateTimeline, type Frame, type Timeline, type VisualState } from "./motion";
import type { StudioHost } from "./studio";
import type { LayerConfig } from "./types";

export class TimelinePanel {
  private cursor = 0;
  private state: VisualState = "hover";
  private demo?: Animation;

  render(h: StudioHost) {
    const l = h.config.layers[h.index];
    if (!l) return html`Choose a layer to animate.`;
    const patch = (changes: Partial<LayerConfig>) => h.commit({ ...h.config,
      layers:h.config.layers.map((x,j) => j === h.index ? { ...x,...changes } : x) });
    const t = l.timeline;
    const update = (part: Partial<Timeline>) => { if (t) patch({ timeline:{...t,...part} }); };
    const eventValue = (e: Event) => (e.target as HTMLInputElement).value;
    const num = (label: string, n: number, save: (n:number) => void, min = -10000, max = 10000) =>
      html`<label>${label}<input type="number" step="any" min=${min} max=${max} .value=${String(n)}
        @change=${(e: Event) => save(Math.min(max,Math.max(min,Number(eventValue(e)))))} /></label>`;
    const choice = (label:string, selected:string, list:string[], save:(key:string)=>void) =>
      html`<label>${label}<select @change=${(e: Event) => save(eventValue(e))}>
        ${list.map(key => html`<option .selected=${key===selected}>${key}</option>`)}</select></label>`;
    const frame = t?.frames.find(f => f.at === this.cursor);
    const write = (part: Partial<Frame>) => {
      if (!t) return;
      const frames = t.frames.filter(f => f !== frame);
      frames.push({ at:this.cursor,...frame,...part });
      update({ frames:frames.sort((a,b) => a.at-b.at) });
    };
    const preview = (e: Event, scrub: boolean) => {
      const sample = (e.target as HTMLElement).closest(".timeline")?.querySelector<HTMLElement>(".sample");
      if (!sample || !t) return;
      this.demo?.cancel();
      this.demo = animateTimeline(sample,t,true);
      if (scrub && this.demo) {
        this.demo.pause();
        this.demo.currentTime = this.cursor * (t.duration ?? 800) / 100;
      }
    };
    const response = l.interactions?.[this.state];
    const respond = (part?: typeof response) => patch({ interactions:{...l.interactions,[this.state]:part ? {...response,...part} : undefined} });
    return html`<div class="timeline">
      <h3>Keyframes</h3>
      ${!t ? html`<button @click=${()=>{ this.cursor = 0; patch({timeline:{duration:800,trigger:"load",
        frames:[{at:0,opacity:0,y:24},{at:100,opacity:1,y:0}]}}); }}>Add timeline</button>` : html`
      <div class="studio-row">
        ${choice("Trigger",t.trigger || "load",["load","tap","entity","scene"],trigger=>update({trigger:trigger as Timeline["trigger"]}))}
        ${num("Duration (ms)",t.duration ?? 800,duration=>update({duration}),1,600000)}
        ${num("Delay (ms)",t.delay ?? 0,delay=>update({delay}),0,600000)}
        ${choice("Easing",t.easing || "ease-in-out",["linear","ease","ease-in","ease-out","ease-in-out"],easing=>update({easing:easing as Timeline["easing"]}))}
        <label><input type="checkbox" .checked=${!!t.loop} @change=${()=>update({loop:!t.loop})} />Loop</label>
      </div>
      ${t.trigger === "entity" ? html`<label>Trigger entity<input placeholder="Uses the layer entity" .value=${t.entity ?? ""}
        @change=${(e:Event)=>update({entity:eventValue(e).trim()})} /></label>` : nothing}
      <div class="track-demo"><div class="sample">${l.name || "Layer"}</div></div>
      <div class="studio-row"><button @click=${(e:Event)=>preview(e,false)}>Play sample</button>
        <b>${this.cursor}% · ${Math.round(this.cursor * (t.duration ?? 800)/100)} ms</b>
        <button @click=${()=>patch({timeline:undefined})}>Remove timeline</button></div>
      <div class="track">${t.frames.map(f=>html`<button title=${f.at+"%"} style=${"left:"+Number(f.at)+"%"} aria-pressed=${f === frame}
        @click=${(e:Event)=>{this.cursor=f.at; preview(e,true); h.redraw();}}>◆</button>`)}</div>
      <input type="range" aria-label="Timeline position" min="0" max="100" .value=${String(this.cursor)}
        @input=${(e:Event)=>{this.cursor=Number(eventValue(e));preview(e,true);h.redraw();}} />
      ${frame ? html`<div class="studio-row">
        ${num("Move X",frame.x ?? 0,x=>write({x}))}${num("Move Y",frame.y ?? 0,y=>write({y}))}
        ${num("Rotate °",frame.rotation ?? 0,rotation=>write({rotation}))}
        ${num("Scale",frame.scale ?? 1,scale=>write({scale}),0,20)}
        ${num("Opacity",frame.opacity ?? 1,opacity=>write({opacity}),0,1)}
        ${num("Blur",frame.blur ?? 0,blur=>write({blur}),0,100)}
        <label>Background<input type="color" .value=${frame.color || "#166b86"} @input=${(e:Event)=>write({color:eventValue(e)})} /></label>
        <button ?disabled=${t.frames.length <= 2} @click=${()=>update({frames:t.frames.filter(f=>f!==frame)})}>Delete keyframe</button></div>`
        : html`<button @click=${()=>write({x:0,y:0,opacity:1})}>Add keyframe</button>`}
      `}
      <h3>Interaction states</h3>
      <p>Hover and press follow the pointer. The other looks follow the layer entity.</p>
      ${choice("State",this.state,["hover","pressed","active","disabled","unavailable","loading"],key=>{this.state=key as VisualState;h.redraw();})}
      ${response ? html`<div class="studio-row">
        ${num("State scale",response.scale ?? 1,scale=>respond({scale}),0,5)}
        ${num("State opacity",response.opacity ?? 1,opacity=>respond({opacity}),0,1)}
        <label>Background<input type="color" .value=${response.color || "#166b86"} @change=${(e:Event)=>respond({color:eventValue(e)})} /></label>
        <button @click=${()=>respond()}>Remove state</button></div>`
        : html`<button @click=${()=>respond(this.state === "hover" ? {scale:1.05} : {opacity:0.7})}>Add state</button>`}
    </div>`;
  }
}
