/**
 * Low-power mode for wall tablets: after a while with nobody touching the screen, or when the battery runs low
 * (Chromium browsers only report the battery), the card pauses animations, videos and backdrop blurs. A touch,
 * click or key wakes it at once.
 */
export interface LowPowerConfig {
  /** Minutes without a touch before it rests (0 or left out: never by time). */
  idle?: number;
  /** Rests while the battery is at or below this % and not charging (0 or left out: ignore the battery). */
  battery?: number;
}

interface BatteryLike extends EventTarget {
  level: number;
  charging: boolean;
}

export class LowPower {
  private _last = Date.now();
  private _timer?: number;
  private _battery?: BatteryLike;
  private _resting = false;
  private _cfg: LowPowerConfig = {};

  constructor(private readonly _on: (resting: boolean) => void) {}

  get resting(): boolean {
    return this._resting;
  }

  /** Starts or changes watching; an empty config stops it. */
  set(cfg: LowPowerConfig | undefined): void {
    this._cfg = cfg ?? {};
    const active = Number(this._cfg.idle) > 0 || Number(this._cfg.battery) > 0;
    if (!active) return this.stop();
    if (this._timer === undefined) {
      for (const t of ["pointerdown", "keydown", "wheel", "touchstart"]) window.addEventListener(t, this._wake, { passive: true, capture: true });
      this._timer = window.setInterval(this._check, 5000);
      const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryLike> };
      nav.getBattery?.().then((b) => {
        this._battery = b;
        b.addEventListener("levelchange", this._check);
        b.addEventListener("chargingchange", this._check);
        this._check();
      }, () => undefined);
    }
    this._check();
  }

  stop(): void {
    if (this._timer !== undefined) window.clearInterval(this._timer);
    this._timer = undefined;
    for (const t of ["pointerdown", "keydown", "wheel", "touchstart"]) window.removeEventListener(t, this._wake, { capture: true });
    this._battery?.removeEventListener("levelchange", this._check);
    this._battery?.removeEventListener("chargingchange", this._check);
    this._battery = undefined;
    this._apply(false);
  }

  private _wake = (): void => {
    this._last = Date.now();
    if (this._resting) this._check();
  };

  /** Whether it should rest now. Exposed for tests through `check`. */
  shouldRest(now = Date.now()): boolean {
    const idle = Number(this._cfg.idle) || 0;
    const bat = Number(this._cfg.battery) || 0;
    if (idle > 0 && now - this._last >= idle * 60000) return true;
    const b = this._battery;
    if (bat > 0 && b && !b.charging && b.level * 100 <= bat) return true;
    return false;
  }

  private _check = (): void => this._apply(this.shouldRest());

  private _apply(rest: boolean): void {
    if (rest === this._resting) return;
    this._resting = rest;
    this._on(rest);
  }
}

/** Pauses the videos under a root (through shadow roots) and returns a function that resumes the ones it paused. */
export function pauseVideos(root: ParentNode): () => void {
  const paused: HTMLVideoElement[] = [];
  const walk = (n: ParentNode) => {
    n.querySelectorAll("*").forEach((el) => {
      if (el instanceof HTMLVideoElement && !el.paused) {
        el.pause();
        paused.push(el);
      }
      const sr = (el as HTMLElement).shadowRoot;
      if (sr) walk(sr);
    });
  };
  walk(root);
  return () => paused.forEach((v) => v.play().catch(() => undefined));
}
