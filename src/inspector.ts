import { html } from "lit";
import type { LayerCardConfig } from "./types";

/** A bounded workspace sample, separate from the static cost estimate. */
export class Inspector {
  private frame = 0;
  private result = "";
  private source?: LayerCardConfig;

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  render(config: LayerCardConfig, root: ShadowRoot | null, redraw: () => void) {
    if (config !== this.source) {
      this.stop();
      this.source = config;
      this.result = "";
    }
    const sample = () => {
      this.result = "";
      const gaps: number[] = [];
      let last = 0, start = 0;
      const tick = (now: number) => {
        if (!start) start = now;
        if (last) gaps.push(now-last);
        last = now;
        if (now-start < 1500) { this.frame = requestAnimationFrame(tick); return; }
        this.frame = 0;
        const worst = Math.max(...gaps);
        const fps = Math.round(gaps.length * 1000 / (now-start));
        this.result = `${fps} frames/s · longest gap ${Math.round(worst)} ms · ${gaps.filter(n=>n>33.34).length} gaps over 33 ms`;
        redraw();
      };
      this.frame = requestAnimationFrame(tick);
      redraw();
    };
    const bytes = new Blob([JSON.stringify(config)]).size;
    return html`<section class="snapshot">
      <b>Workspace inspector</b>
      <p>${config.layers.length} layers · ${root?.querySelectorAll(".layer").length ?? 0} rendered ·
        ${root?.getAnimations?.().filter(a=>a.playState==="running").length ?? 0} running animations ·
        ${(bytes/1024).toFixed(1)} KiB configuration</p>
      <button ?disabled=${!!this.frame} @click=${sample}>${this.frame ? "Measuring…" : "Measure frame rate"}</button>
      <p role="status">${this.result}</p>
      <small>1.5 seconds of browser frame timing on this device. The cost estimate below also considers dashboard effects paused in the editor.</small>
    </section>`;
  }
}
