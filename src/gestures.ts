import type { LayerConfig } from "./types";

/** One active pointer per card. A completed tap can wait for a second tap on the same layer. */
export class LayerGestures {
  private press?: { id: number; layer: number; x: number; y: number; timer?: number; held: boolean };
  private pending?: { layer: number; timer: number };

  constructor(private fire: (layer: number, action: "tap" | "hold" | "double_tap") => void) {}

  cancel = (): void => {
    window.clearTimeout(this.press?.timer);
    window.clearTimeout(this.pending?.timer);
    this.pending = this.press = undefined;
  };

  interrupt = (e: PointerEvent): void => {
    if (this.press?.id === e.pointerId) this.cancel();
  };

  move = (e: PointerEvent): void => {
    const p = this.press;
    if (p && p.id === e.pointerId && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 10) this.cancel();
  };

  down(e: PointerEvent, layer: number, config: LayerConfig): void {
    if (e.button !== 0) return;
    e.stopPropagation();
    if (this.press || (e.pointerType === "touch" && !e.isPrimary)) return this.cancel();
    this.press = { id: e.pointerId, layer, x: e.clientX, y: e.clientY, held: false };
    const p = this.press;
    if (config.hold_action && config.hold_action.action !== "none") {
      p.timer = window.setTimeout(() => {
        p.held = true;
        this.fire(layer, "hold");
      }, 500);
    }
  }

  up(e: PointerEvent, layer: number, config: LayerConfig): void {
    e.stopPropagation();
    this.move(e);
    const p = this.press;
    if (!p || p.id !== e.pointerId) return;
    window.clearTimeout(p.timer);
    this.press = undefined;
    if (p.held || p.layer !== layer) return;
    if (!config.double_tap_action || config.double_tap_action.action === "none") return this.fire(layer, "tap");
    if (this.pending) {
      const first = this.pending.layer;
      this.cancel();
      if (first === layer) return this.fire(layer, "double_tap");
      this.fire(first, "tap");
    }
    this.pending = { layer, timer: window.setTimeout(() => {
      this.pending = undefined;
      this.fire(layer, "tap");
    }, 250) };
  }
}
