import type { ActionConfig, LayerConfig } from "./types";
import { localKey } from "./style";

function keys(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  return value == null || value === "" ? [] : [String(value)];
}

/** A temporary action owns only the layers it changes. Batch simultaneous resets into one render. */
export class LocalVisibility {
  readonly values = new Map<string, boolean>();
  private resets = new Map<string, { original?: boolean; until: number }>();
  private timer?: number;

  constructor(private redraw: () => void) {}

  apply(action: ActionConfig, layers: LayerConfig[]): void {
    const hide = keys(action.hide), show = keys(action.show), toggle = keys(action.toggle);
    const duration = Number(action.reset_after) * 1000;
    const until = Date.now() + duration;
    for (const key of new Set([...hide, ...show, ...toggle])) {
      const prior = this.resets.get(key);
      if (duration > 0 && Number.isFinite(duration)) {
        const original = prior ? prior.original : this.values.get(key);
        this.resets.set(key, { original, until });
      } else this.resets.delete(key);
    }
    for (const key of hide) this.values.set(key, false);
    for (const key of show) this.values.set(key, true);
    for (const key of toggle) {
      const layer = layers.find(l => localKey(l) === key);
      const visible = this.values.get(key) ?? (!!layer && !layer.hidden);
      this.values.set(key, !visible);
    }
    this.schedule();
  }

  pause(): void {
    window.clearTimeout(this.timer);
  }

  resume = (): void => {
    const now = Date.now();
    let changed = false;
    for (const [key, { until, original }] of this.resets) {
      if (until > now) continue;
      this.resets.delete(key);
      if (original === undefined) this.values.delete(key);
      else this.values.set(key, original);
      changed = true;
    }
    if (changed) this.redraw();
    this.schedule();
  };

  private schedule(): void {
    this.pause();
    let next = Infinity;
    for (const reset of this.resets.values()) next = Math.min(next, reset.until);
    if (next !== Infinity) this.timer = window.setTimeout(this.resume, Math.min(next - Date.now(), 2147483647));
  }
}
