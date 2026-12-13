import { LitElement, css, html, svg, nothing } from "lit";
import type { ControlConfig, Hass, HassEntity } from "./types";

interface Target {
  /** The value now, in the control's own units. */
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  on: boolean;
  /** Sends a new value; resolves once Home Assistant has handled it, where the caller can tell. */
  set: (v: number) => unknown;
  toggle: () => unknown;
  /** Turns it on or off outright (not a toggle), so repeated taps can't cancel each other out. */
  setOn: (on: boolean) => unknown;
}

const num = (v: unknown, d: number) => (Number.isFinite(Number(v)) ? Number(v) : d);

/** What a control changes for an entity, and how: picked from the entity's kind unless the config says otherwise. */
export function controlTarget(c: ControlConfig, st: HassEntity | undefined, call: (domain: string, service: string, data: Record<string, unknown>) => unknown): Target | undefined {
  if (!st) return undefined;
  const id = st.entity_id;
  const domain = id.split(".")[0];
  const a = st.attributes ?? {};
  const on = !["off", "closed", "idle", "paused", "standby", "unavailable", "unknown", "locked"].includes(st.state);
  const toggle = () => {
    if (domain === "media_player") return call("media_player", "media_play_pause", { entity_id: id });
    if (domain === "cover") return call("cover", "toggle", { entity_id: id });
    if (domain === "lock") return call("lock", on ? "lock" : "unlock", { entity_id: id });
    return call("homeassistant", "toggle", { entity_id: id });
  };
  const setOn = (want: boolean) => {
    const e = { entity_id: id };
    if (domain === "media_player") return st.state === "off" ? call("media_player", want ? "turn_on" : "turn_off", e) : call("media_player", want ? "media_play" : "media_pause", e);
    if (domain === "cover") return call("cover", want ? "open_cover" : "close_cover", e);
    if (domain === "valve") return call("valve", want ? "open_valve" : "close_valve", e);
    if (domain === "lock") return call("lock", want ? "unlock" : "lock", e);
    if (domain === "vacuum") return call("vacuum", want ? "start" : "return_to_base", e);
    return call("homeassistant", want ? "turn_on" : "turn_off", e);
  };
  const base = { on, toggle, setOn };
  const attr = c.attribute;
  if (domain === "light" && (!attr || attr === "brightness"))
    return { ...base, value: on ? Math.round((num(a.brightness, 0) / 255) * 100) : 0, min: 0, max: 100, step: c.step ?? 1, unit: "%",
      set: (v) => (v <= 0 ? call("light", "turn_off", { entity_id: id }) : call("light", "turn_on", { entity_id: id, brightness_pct: Math.round(v) })) };
  if (domain === "fan" && (!attr || attr === "percentage"))
    return { ...base, value: on ? num(a.percentage, 0) : 0, min: 0, max: 100, step: c.step ?? num(a.percentage_step, 1), unit: "%",
      set: (v) => call("fan", "set_percentage", { entity_id: id, percentage: Math.round(v) }) };
  if (domain === "cover" && (!attr || attr === "current_position" || attr === "position"))
    return { ...base, value: num(a.current_position, on ? 100 : 0), min: 0, max: 100, step: c.step ?? 1, unit: "%",
      set: (v) => call("cover", "set_cover_position", { entity_id: id, position: Math.round(v) }) };
  if (domain === "media_player" && (!attr || attr === "volume_level"))
    return { ...base, value: Math.round(num(a.volume_level, 0) * 100), min: 0, max: 100, step: c.step ?? 1, unit: "%",
      set: (v) => call("media_player", "volume_set", { entity_id: id, volume_level: Math.round(v) / 100 }) };
  if ((domain === "climate" || domain === "water_heater") && (!attr || attr === "temperature")) {
    const u = (a.temperature_unit as string) ?? "°";
    return { ...base, value: num(a.temperature, num(a.min_temp, 16)), min: c.min ?? num(a.min_temp, 7), max: c.max ?? num(a.max_temp, 35),
      step: c.step ?? num(a.target_temp_step, 0.5), unit: u,
      set: (v) => call(domain, "set_temperature", { entity_id: id, temperature: v }) };
  }
  if (domain === "input_number" || domain === "number")
    return { ...base, value: num(st.state, 0), min: c.min ?? num(a.min, 0), max: c.max ?? num(a.max, 100), step: c.step ?? num(a.step, 1),
      unit: (a.unit_of_measurement as string) ?? "", set: (v) => call(domain, "set_value", { entity_id: id, value: v }) };
  if (domain === "sensor" || domain === "counter" || (domain === "input_text" && Number.isFinite(Number(st.state))))
    return { ...base, value: num(st.state, 0), min: c.min ?? 0, max: c.max ?? (a.device_class === "battery" || a.unit_of_measurement === "%" ? 100 : 100),
      step: c.step ?? 1, unit: (a.unit_of_measurement as string) ?? "", set: () => undefined };
  if (attr && attr in a && Number.isFinite(Number(a[attr])))
    return { ...base, value: num(a[attr], 0), min: c.min ?? 0, max: c.max ?? 100, step: c.step ?? 1, unit: "", set: () => undefined };
  // Anything else: on or off.
  return { ...base, value: on ? 1 : 0, min: 0, max: 1, step: 1, unit: "", set: (v) => (Boolean(v) !== on ? toggle() : undefined) };
}

/** The looks each control type offers; the first is the default. */
/** The parts of each control that can show a picture, with their names in the editor. */
export const CONTROL_PARTS: Record<string, [string, string][]> = {
  slider: [["track", "Track"], ["fill", "Filled part"], ["thumb", "Handle"]],
  knob: [["face", "Face (stays still)"], ["knob", "Knob (turns with the value)"], ["thumb", "Handle"]],
  toggle: [["track", "Background, off"], ["track_on", "Background, on"], ["thumb", "Handle, off"], ["thumb_on", "Handle, on"]],
  button: [["background", "Background, off"], ["background_on", "Background, on"], ["icon", "Icon, off"], ["icon_on", "Icon, on"]],
  gauge: [["face", "Face"], ["needle", "Needle (turns with the value)"], ["fill", "Filled part"]],
  stepper: [["background", "Background"], ["minus", "Minus button"], ["plus", "Plus button"]],
  select: [["background", "Background"], ["option_on", "Chosen option"]],
};

/** A picture as a CSS background: stretched to the part, or fitted inside it. */
export function picBg(url: string, fit: "fill" | "contain" = "fill"): string {
  const u = url.replace(/["\\\n]/g, (m) => encodeURIComponent(m));
  return `url("${u}") center / ${fit === "fill" ? "100% 100%" : "contain"} no-repeat`;
}

export const CONTROL_STYLES: Record<ControlConfig["type"], [string, string][]> = {
  slider: [["classic", "Classic"], ["pill", "Pill"], ["flat", "Flat"], ["neon", "Neon"], ["line", "Line"]],
  knob: [["arc", "Arc"], ["ring", "Ring"], ["dial", "Dial"], ["segments", "Segments"], ["neon", "Neon"]],
  toggle: [["switch", "Switch"], ["ios", "iOS"], ["square", "Square"], ["label", "Label"], ["checkbox", "Checkbox"], ["neon", "Neon"]],
  button: [["round", "Round"], ["pill", "Pill"], ["square", "Square"], ["glass", "Glass"], ["neon", "Neon"], ["flat", "Flat"]],
  stepper: [["pill", "Pill"], ["buttons", "Buttons"], ["minimal", "Minimal"]],
  select: [["pill", "Pill"], ["tabs", "Tabs"], ["chips", "Chips"], ["dropdown", "Dropdown"]],
  gauge: [["bar", "Bar"], ["ring", "Ring"], ["speedometer", "Speedometer"], ["battery", "Battery"]],
};

/** The options a choice control offers for an entity, which one is picked, and how to pick another. */
export function controlChoices(
  c: ControlConfig,
  st: HassEntity | undefined,
  call: (domain: string, service: string, data: Record<string, unknown>) => void,
): { options: string[]; current: string; pick: (o: string) => unknown } | undefined {
  if (!st) return undefined;
  const id = st.entity_id;
  const domain = id.split(".")[0];
  const a = st.attributes ?? {};
  const list = (v: unknown) => (Array.isArray(v) ? v.map(String) : []);
  let options: string[] = [];
  let current = st.state;
  let pick: (o: string) => unknown = () => undefined;
  if (domain === "input_select" || domain === "select") {
    options = list(a.options);
    pick = (o) => call(domain, "select_option", { entity_id: id, option: o });
  } else if (domain === "climate") {
    options = list(a.hvac_modes);
    pick = (o) => call("climate", "set_hvac_mode", { entity_id: id, hvac_mode: o });
  } else if (domain === "fan") {
    options = list(a.preset_modes);
    current = String(a.preset_mode ?? "");
    pick = (o) => call("fan", "set_preset_mode", { entity_id: id, preset_mode: o });
  } else if (domain === "media_player") {
    options = list(a.source_list);
    current = String(a.source ?? "");
    pick = (o) => call("media_player", "select_source", { entity_id: id, source: o });
  } else if (domain === "light") {
    options = list(a.effect_list);
    current = String(a.effect ?? "");
    pick = (o) => call("light", "turn_on", { entity_id: id, effect: o });
  } else if (domain === "humidifier") {
    options = list(a.available_modes);
    current = String(a.mode ?? "");
    pick = (o) => call("humidifier", "set_mode", { entity_id: id, mode: o });
  } else if (domain === "water_heater") {
    options = list(a.operation_list);
    current = String(a.operation_mode ?? st.state);
    pick = (o) => call("water_heater", "set_operation_mode", { entity_id: id, operation_mode: o });
  }
  if (c.options?.length) options = c.options.filter((o) => options.includes(o) || !options.length);
  return { options, current, pick };
}

/** "heat_cool" → "Heat cool". */
const nice = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ") : s);

/**
 * A control drawn by the card: a slider, a knob (an arc) or a toggle. Dragging shows the new value at once
 * and sends it to Home Assistant as you go (a few times a second) and when you let go.
 */
export class LayerCardControl extends LitElement {
  static properties = {
    config: { attribute: false },
    hass: { attribute: false },
    editing: { type: Boolean },
    _drag: { state: true },
    _want: { state: true },
    _choice: { state: true },
  };

  config!: ControlConfig;
  hass?: Hass;
  /** While editing the card, the control doesn't change anything (so dragging moves the layer). */
  editing = false;
  private _drag?: number;
  /** On or off as tapped, shown at once until Home Assistant reports it. */
  private _want?: boolean;
  /** The choice picked, shown at once until Home Assistant reports it. */
  private _choice?: string;
  private _gates = new Map<string, { busy: boolean; next?: () => unknown }>();

  /**
   * One call of a kind at a time, newest wins: a tap while one is still on its way waits and replaces any
   * other waiting one, so slow devices never build a queue and always end up where the last tap said.
   */
  private _latest(key: string, fn: () => unknown): void {
    let g = this._gates.get(key);
    if (!g) this._gates.set(key, (g = { busy: false }));
    if (g.busy) {
      g.next = fn;
      return;
    }
    g.busy = true;
    const started = performance.now();
    let done = false;
    const gate = g;
    const finish = () => {
      if (done) return;
      done = true;
      window.setTimeout(() => {
        gate.busy = false;
        const n = gate.next;
        gate.next = undefined;
        if (n) this._latest(key, n);
      }, Math.max(0, 80 - (performance.now() - started)));
    };
    const r = fn();
    if (r && typeof (r as Promise<unknown>).then === "function") {
      (r as Promise<unknown>).then(finish, finish);
      window.setTimeout(finish, 2000);
    } else finish();
  }

  /** Clears a shown-early value once Home Assistant agrees, or after a while if it never does. */
  private _expire(which: "_want" | "_choice", v: unknown): void {
    window.setTimeout(() => {
      if (this[which] === v && !this._gates.get(which)?.busy) (this as unknown as Record<string, unknown>)[which] = undefined;
    }, 6000);
  }

  protected willUpdate(changed: Map<string, unknown>): void {
    if (!changed.has("hass")) return;
    const st = this.hass?.states?.[this.config?.entity];
    if (this._want !== undefined && !this._gates.get("_want")?.busy && !this._gates.get("_want")?.next) {
      const on = this.config?.type === "button" ? this._buttonOn(st) : this._target?.on;
      if (on === this._want) this._want = undefined;
    }
    if (this._choice !== undefined && !this._gates.get("_choice")?.busy) {
      const ch = this.config?.type === "select" ? controlChoices(this.config, st, () => undefined) : undefined;
      if (ch?.current === this._choice) this._choice = undefined;
    }
  }

  /** Switch the entity on or off as tapped: shown now, sent one at a time. */
  private _flip(now: boolean): void {
    const want = !(this._want ?? now);
    this._want = want;
    this._latest("_want", () => this._target?.setOn(want));
    this._expire("_want", want);
  }

  private _buttonOn(st: HassEntity | undefined): boolean {
    const c = this.config;
    return !!st && !["off", "closed", "idle", "paused", "standby", "unavailable", "unknown", "locked", "not_home"].includes(st.state) && !/^(scene|script|button|input_button)\./.test(c.entity);
  }
  /** The pointer that is dragging; only a held button moves the control. */
  private _pointer?: number;
  private _lastSend = 0;
  private _pending?: number;

  private _call = (domain: string, service: string, data: Record<string, unknown>) => {
    const h = this.hass as unknown as { callService?: (d: string, s: string, data: unknown) => Promise<unknown> } | undefined;
    return h?.callService?.(domain, service, data);
  };

  private get _target() {
    return controlTarget(this.config, this.hass?.states?.[this.config?.entity], this._call);
  }

  /** The value at a pointer position (0 to 1 along the control). */
  private _fraction(e: PointerEvent): number {
    const r = this.getBoundingClientRect();
    const c = this.config;
    if (c.type === "knob") {
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const start = num(c.start_angle, 225);
      const sweep = num(c.sweep, 270);
      let a = (Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180) / Math.PI;
      a = (a - start + 720) % 360;
      // Past the end of the arc: snap to whichever end is nearer.
      if (a > sweep) a = a - sweep < (360 - sweep) / 2 ? sweep : 0;
      return a / sweep;
    }
    if (c.vertical) return 1 - (e.clientY - r.top) / r.height;
    return (e.clientX - r.left) / r.width;
  }

  private _valueAt(f: number, t: Target): number {
    const v = t.min + Math.max(0, Math.min(1, f)) * (t.max - t.min);
    const s = t.step || 1;
    return Math.round(Math.round(v / s) * s * 1000) / 1000;
  }

  /** A value is on its way to Home Assistant: newer ones wait, so slow devices (speakers) never build a queue. */
  private _busy = false;
  /** The last value sent. */
  private _sent?: number;

  /**
   * Sends a value. One call at a time: while one is on its way the newest value waits and goes as soon as it is
   * done, so the device follows the drag as fast as it can answer, and the last value always arrives.
   */
  private _send(v: number): void {
    const t = this._target;
    if (!t) return;
    if (this._busy) {
      this._pending = v;
      return;
    }
    this._busy = true;
    this._pending = undefined;
    this._sent = v;
    this._lastSend = performance.now();
    let done = false;
    const next = () => {
      if (done) return;
      done = true;
      // A short gap between calls keeps fast devices from being flooded too.
      const wait = Math.max(0, 80 - (performance.now() - this._lastSend));
      window.setTimeout(() => {
        this._busy = false;
        const p = this._pending;
        if (p !== undefined) this._send(p);
      }, wait);
    };
    const r = t.set(v);
    if (r && typeof (r as Promise<unknown>).then === "function") {
      (r as Promise<unknown>).then(next, next);
      // Never wait on a call that doesn't answer.
      window.setTimeout(next, 2000);
    } else next();
  }

  private _down = (e: PointerEvent): void => {
    if (this.editing || e.button !== 0) return;
    const t = this._target;
    if (!t) return;
    e.stopPropagation();
    if (this.config.type === "toggle") {
      this._flip(t.on);
      return;
    }
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this._pointer = e.pointerId;
    this._drag = this._valueAt(this._fraction(e), t);
    this._send(this._drag);
  };

  private _move = (e: PointerEvent): void => {
    if (this._pointer !== e.pointerId || this._drag === undefined) return;
    // The button was let go somewhere the release wasn't seen: stop.
    if (e.pointerType === "mouse" && !(e.buttons & 1)) return this._up(e);
    const t = this._target;
    if (!t) return;
    const v = this._valueAt(this._fraction(e), t);
    if (v !== this._drag) {
      this._drag = v;
      this._send(v);
    }
  };

  private _wheelTimer?: number;

  /** The mouse wheel nudges sliders and knobs: up or right turns it up. */
  private _wheel = (e: WheelEvent): void => {
    if (this.editing || this._pointer !== undefined) return;
    const t = this._target;
    if (!t) return;
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? -e.deltaY : e.deltaX;
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    this._nudge(Math.sign(d), this.config.type === "stepper" ? undefined : Math.max(t.step || 1, (t.max - t.min) / 50));
  };

  private _up = (e: PointerEvent): void => {
    if (this._pointer === undefined || this._pointer !== e.pointerId) return;
    this._pointer = undefined;
    if (this._drag === undefined) return;
    if (this._busy) this._pending = this._drag;
    else if (this._sent !== this._drag) this._send(this._drag);
    this._holdShown();
  };

  private _lastValue(): number | undefined {
    return this._target?.value;
  }

  /**
   * Keep showing the dragged value until Home Assistant reports it (speakers can take a few seconds),
   * so the handle doesn't jump back to the old value and then forward again.
   */
  private _holdShown(): void {
    const shown = this._drag;
    const started = performance.now();
    const check = () => {
      if (this._drag !== shown || this._pointer !== undefined) return;
      const now = this._lastValue();
      const t = this._target;
      const close = now !== undefined && t && Math.abs(now - (shown ?? 0)) <= Math.max(t.step || 1, (t.max - t.min) / 100);
      if (close || performance.now() - started > 6000) {
        if (!this._busy && this._pending === undefined) {
          this._drag = undefined;
          return;
        }
      }
      window.setTimeout(check, 250);
    };
    window.setTimeout(check, 250);
  }

  /** One step up or down (steppers, and the mouse wheel on sliders and knobs). */
  private _nudge(dir: number, step?: number): void {
    const t = this._target;
    if (!t) return;
    const st = step ?? (t.step || 1);
    const from = this._drag ?? t.value;
    const v = this._valueAt((from + dir * st - t.min) / (t.max - t.min || 1), t);
    if (v === from) return;
    this._drag = v;
    this._send(v);
    window.clearTimeout(this._wheelTimer);
    this._wheelTimer = window.setTimeout(() => {
      // Only the last value still waiting needs sending.
      this._holdShown();
    }, 300);
  }

  /**
   * Keyboard, as for any slider: arrows step, Page Up and Down move a tenth, Home and End go to the ends.
   * Toggles switch with Space or Enter.
   */
  private _key = (e: KeyboardEvent): void => {
    if (this.editing) return;
    const t = this._target;
    if (!t) return;
    if (this.config.type === "toggle") {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        this._flip(t.on);
      }
      return;
    }
    const big = Math.max(t.step || 1, (t.max - t.min) / 10);
    const small = this.config.type === "stepper" ? undefined : Math.max(t.step || 1, (t.max - t.min) / 100);
    let handled = true;
    if (e.key === "ArrowUp" || e.key === "ArrowRight") this._nudge(1, small);
    else if (e.key === "ArrowDown" || e.key === "ArrowLeft") this._nudge(-1, small);
    else if (e.key === "PageUp") this._nudge(1, big);
    else if (e.key === "PageDown") this._nudge(-1, big);
    else if (e.key === "Home") this._nudge(-1, t.max - t.min);
    else if (e.key === "End") this._nudge(1, t.max - t.min);
    else handled = false;
    if (handled) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  /** What a screen reader announces for the control: its own text, else the entity's name. */
  private _name(): string {
    const c = this.config;
    const st = this.hass?.states?.[c.entity];
    return c.text || String(st?.attributes?.friendly_name ?? c.entity ?? c.type);
  }

  /** Slider semantics for sliders, knobs and steppers. */
  private _aria(t: { min: number; max: number }, value: number, label: string) {
    return {
      tabindex: this.editing ? "-1" : "0",
      label: this._name(),
      min: String(t.min),
      max: String(t.max),
      now: String(Math.round(value * 100) / 100),
      text: label,
    };
  }

  /** Keeps a press on a button from also starting the layer's own tap actions (but not while editing, so the layer can be moved). */
  private _stop = (e: Event): void => {
    if (!this.editing) e.stopPropagation();
  };

  private _press = (e: Event): void => {
    if (this.editing) return;
    e.stopPropagation();
    const c = this.config;
    if (c.action?.action === "layer-card") {
      this.dispatchEvent(new CustomEvent("lc-local-action", { detail: c.action, bubbles: true, composed: true }));
      return;
    }
    if (c.action) {
      this.dispatchEvent(new CustomEvent("hass-action", { detail: { config: { entity: c.entity, tap_action: c.action }, action: "tap" }, bubbles: true, composed: true }));
      return;
    }
    if (!c.entity) return;
    const domain = c.entity.split(".")[0];
    if (domain === "scene" || domain === "script") this._call(domain, "turn_on", { entity_id: c.entity });
    else if (domain === "button" || domain === "input_button") this._call(domain, "press", { entity_id: c.entity });
    else if (domain === "automation") this._call("automation", "trigger", { entity_id: c.entity });
    else if (this._target) this._flip(this._buttonOn(this.hass?.states?.[c.entity]));
  };

  /** A part's picture as a CSS background, when the control has one. */
  private _pic(k: string, fit: "fill" | "contain" = "fill"): string | undefined {
    const u = this.config?.images?.[k];
    return u ? picBg(u, fit) : undefined;
  }

  /** A slider's track and filled bar; a picture for the filled part is shown whole and uncovered as the value grows. */
  private _track(fillPic: string | undefined, trackPart = "track") {
    const v = this.config.vertical;
    return html`<div class="track" data-part=${trackPart}><div class="bar" data-part="fill" style=${fillPic ? "background:transparent" : ""}></div>${fillPic
      ? html`<div class="fillimg" data-part="fill" style="background:${fillPic};clip-path:${v ? "inset(calc(100% - var(--f)) 0 0 0)" : "inset(0 calc(100% - var(--f)) 0 0)"}"></div>`
      : nothing}</div>`;
  }

  /** An SVG picture for a part: square, centred on (cx, cy), turned by `deg` (0 = as drawn). */
  private _svgPic(k: string, cx: number, cy: number, size: number, deg = 0) {
    const u = this.config?.images?.[k];
    if (!u) return nothing;
    return svg`<image href=${u} data-part=${k} x=${cx - size / 2} y=${cy - size / 2} width=${size} height=${size} preserveAspectRatio="xMidYMid meet" transform=${deg ? `rotate(${deg} ${cx} ${cy})` : ""} />`;
  }

  private _icon(icon: string | undefined) {
    if (!icon) return nothing;
    return icon.startsWith("mdi:") || icon.includes(":") && !/\s/.test(icon) && customElements.get("ha-icon")
      ? html`<ha-icon class="ic" .icon=${icon}></ha-icon>`
      : html`<span class="ic">${icon}</span>`;
  }

  protected render() {
    const c = this.config;
    if (!c) return nothing;
    const st = this.hass?.states?.[c.entity];
    const fill = c.color ?? "var(--primary-color, #03a9f4)";
    const track = c.track ?? "rgba(127,127,127,0.35)";
    const thumb = c.thumb ?? "#fff";
    const im = c.images ?? {};
    const pic = (k: string, fit: "fill" | "contain" = "fill") => this._pic(k, fit);
    const vars = `--fill:${fill};--track:${track};--thumb:${thumb}`;
    const style = c.style ?? CONTROL_STYLES[c.type]?.[0]?.[0] ?? "";
    const io = !!c.icon_only;
    const ic = this._icon(c.icon);
    if (c.type === "button") {
      if (!st && !c.action) return html`<div class="msg">Pick an entity or an action</div>`;
      const on = this._want ?? this._buttonOn(st);
      const text = c.text ?? (st ? String(st.attributes?.friendly_name ?? c.entity) : "");
      const bgOff = pic("background");
      const bgOn = pic("background_on") ?? bgOff;
      const bv = `${vars}${bgOff ? `;--track:${bgOff}` : ""}${bgOn ? `;--fill:${bgOn}` : ""}`;
      const iconPic = on ? im.icon_on ?? im.icon : im.icon;
      const iconPart = on && im.icon_on ? "icon_on" : "icon";
      return html`<button class="hit btn s-${style} ${on ? "on" : ""} ${bgOff || bgOn ? "pic" : ""}" style=${bv} data-part=${on ? "background_on" : "background"}
        @pointerdown=${this._stop} @click=${this._press}
        tabindex=${this.editing ? "-1" : "0"} aria-label=${io || !text ? this._name() : nothing} aria-pressed=${st && !c.action && /^(light|switch|fan|input_boolean|siren|humidifier)\./.test(c.entity) ? (on ? "true" : "false") : nothing}>
        <span class="btn-in ${io ? "io" : ""}">${iconPic ? html`<img class="ic pimg" alt="" draggable="false" src=${iconPic} data-part=${iconPart} />` : html`<span class="icw" data-part=${iconPart}>${this._icon(c.icon)}</span>`}${text && !io ? html`<span class="tx">${text}</span>` : nothing}</span>
      </button>`;
    }
    if (c.type === "select") {
      const ch = controlChoices(c, st, this._call);
      if (!ch) return html`<div class="msg">${c.entity ? `${c.entity} not found` : "Pick an entity"}</div>`;
      if (!ch.options.length) return html`<div class="msg">${c.entity} has no options to pick from</div>`;
      const pick = (o: string) => {
        if (this.editing) return;
        this._choice = o;
        this._latest("_choice", () => ch.pick(o));
        this._expire("_choice", o);
      };
      ch.current = this._choice ?? ch.current;
      if (style === "dropdown")
        return html`<select class="hit dd" style=${vars} ?disabled=${this.editing} @pointerdown=${this._stop} aria-label=${this._name()}
          @change=${(e: Event) => pick((e.target as HTMLSelectElement).value)}>
          ${ch.options.map((o) => html`<option value=${o} ?selected=${o === ch.current}>${nice(o)}</option>`)}
        </select>`;
      const segBg = pic("background");
      const optOn = pic("option_on");
      return html`<div class="hit seg s-${style}" style="${vars}${segBg ? `;--track:${segBg}` : ""}" role="radiogroup" aria-label=${this._name()} data-part="background">
        ${ch.options.map((o) => html`<button class="opt ${o === ch.current ? "on" : ""}" style=${o === ch.current && optOn ? `background:${optOn}` : ""} data-part=${o === ch.current ? "option_on" : "background"} role="radio" aria-checked=${o === ch.current ? "true" : "false"} tabindex=${this.editing ? "-1" : "0"} @pointerdown=${this._stop} @click=${(e: Event) => { e.stopPropagation(); pick(o); }}>${nice(o)}</button>`)}
      </div>`;
    }
    const t = this._target;
    if (!t) return html`<div class="msg">${c.entity ? `${c.entity} not found` : "Pick an entity"}</div>`;
    const value = this._drag ?? t.value;
    const f = Math.max(0, Math.min(1, t.max > t.min ? (value - t.min) / (t.max - t.min) : 0));
    const label = `${Math.round(value * 10) / 10}${t.unit}`;
    const handlers = { down: this._down, move: this._move, up: this._up };
    if (c.type === "toggle") {
      const on = this._want ?? t.on;
      const tOff = pic("track");
      const tOn = pic("track_on") ?? tOff;
      const dot = on ? pic("thumb_on", "contain") ?? pic("thumb", "contain") : pic("thumb", "contain");
      const tv = `${vars}${tOff ? `;--track:${tOff}` : ""}${tOn ? `;--fill:${tOn}` : ""}`;
      return html`<div class="hit toggle s-${style} ${on ? "on" : ""}" @pointerdown=${handlers.down} @keydown=${this._key}
          tabindex=${this.editing ? "-1" : "0"} aria-label=${this._name()} data-part=${on ? "track_on" : "track"}
          style=${tv} role="switch" aria-checked=${on ? "true" : "false"}>
        ${style === "label" && !io ? html`<span class="tl">${on ? "ON" : "OFF"}</span>` : nothing}
        ${style === "checkbox"
          ? html`<div class="box" data-part=${on ? "thumb_on" : "thumb"} style=${dot ? `background:${dot};border-color:transparent` : ""}>${dot ? nothing : io && c.icon ? ic : on ? "✓" : ""}</div>`
          : html`<div class="knobdot ${dot ? "pic" : ""}" data-part=${on ? "thumb_on" : "thumb"} style=${dot ? `background:${dot}` : ""}>${io && !dot ? ic : nothing}</div>`}
      </div>`;
    }
    if (c.type === "stepper") {
      const step = (d: number) => (e: Event) => {
        e.stopPropagation();
        if (!this.editing) this._nudge(d);
      };
      const [minus, plus] = style === "minimal" ? ["‹", "›"] : ["−", "+"];
      const ar = this._aria(t, value, label);
      const sbg = pic("background");
      const btn = (k: "minus" | "plus", d: number, txt: string, al: string) => {
        const p = pic(k, "contain");
        return html`<button class="sb ${p ? "pic" : ""}" tabindex="-1" @click=${step(d)} aria-label=${al} data-part=${k} style=${p ? `background:${p}` : ""}>${p ? nothing : txt}</button>`;
      };
      return html`<div class="hit stepper s-${style}" style=${sbg ? `${vars};background:${sbg}` : vars} data-part="background" @pointerdown=${this._stop} @wheel=${this._wheel} @keydown=${this._key}
        role="spinbutton" tabindex=${ar.tabindex} aria-label=${ar.label} aria-valuemin=${ar.min} aria-valuemax=${ar.max} aria-valuenow=${ar.now} aria-valuetext=${ar.text}>
        ${btn("minus", -1, minus, "Down")}
        <span class="sv">${io ? ic : label}</span>
        ${btn("plus", 1, plus, "Up")}
      </div>`;
    }
    if (c.type === "gauge") return html`<div class="hit ro" role="meter" aria-label=${this._name()} aria-valuemin=${t.min} aria-valuemax=${t.max} aria-valuenow=${value} aria-valuetext=${label}>${this._gauge(style, f, label, vars, fill, track)}</div>`;
    const ar = this._aria(t, value, label);
    if (c.type === "knob") return html`<div class="hit kb" role="slider" tabindex=${ar.tabindex} aria-label=${ar.label} aria-valuemin=${ar.min} aria-valuemax=${ar.max}
      aria-valuenow=${ar.now} aria-valuetext=${ar.text} @keydown=${this._key}>${this._knob(style, f, label, fill, track, thumb, handlers)}</div>`;
    const tip = io ? (c.icon ? html`<span class="thumb-ic">${ic}</span>` : nothing) : c.label || style === "line" ? html`<span class="tip">${label}</span>` : nothing;
    const inl = io ? (c.icon ? html`<span class="inlabel">${ic}</span>` : nothing) : c.label ? html`<span class="inlabel">${label}</span>` : nothing;
    const thick = Math.max(2, num(c.thickness, style === "pill" ? 40 : style === "line" ? 2 : 8));
    const pct = `${f * 100}%`;
    const sTrack = pic("track");
    const sThumb = pic("thumb", "contain");
    const isz = Math.max(0.05, Math.min(1, num(c.image_size, 0)));
    const sv = `${vars};--t:${thick}px;--k:${thick > 14 ? 0.75 : style === "line" ? 6 : 2.2};--f:${pct}${sTrack ? `;--track:${sTrack}` : ""}${sThumb ? `;--thumb:${sThumb}` : ""}${sThumb && c.image_size ? `;--ts:${isz * 100}${c.vertical ? "cqw" : "cqh"}` : ""}`;
    return html`<div class="hit slider s-${style} ${c.vertical ? "v" : "h"} ${sThumb ? "thumb-pic" : ""}" style=${sv}
        @pointerdown=${handlers.down} @pointermove=${handlers.move} @pointerup=${handlers.up} @pointercancel=${handlers.up} @lostpointercapture=${handlers.up} @wheel=${this._wheel}
        @keydown=${this._key} role="slider" tabindex=${ar.tabindex} aria-label=${ar.label} aria-valuemin=${ar.min} aria-valuemax=${ar.max}
        aria-valuenow=${ar.now} aria-valuetext=${ar.text} aria-orientation=${c.vertical ? "vertical" : "horizontal"}>
      ${this._track(pic("fill"))}
      ${style === "flat" || style === "pill" ? nothing : html`<div class="thumb" data-part="thumb">${tip}</div>`}
      ${style === "pill" || style === "flat" ? inl : nothing}
    </div>`;
  }

  /** The value as SVG text, or with icon only the icon in its place. */
  private _valOrIcon(label: string, x: number, y: number, cls: string, size: number) {
    const c = this.config;
    if (c.icon_only)
      return c.icon
        ? svg`<foreignObject x=${x - size / 2} y=${y - size / 2} width=${size} height=${size}><div class="fo" style="--s:${size}">${this._icon(c.icon)}</div></foreignObject>`
        : nothing;
    return c.label !== false ? svg`<text x=${x} y=${y} text-anchor="middle" dominant-baseline="central" class="val ${cls}">${label}</text>` : nothing;
  }

  /** The value written inside a bar, or with icon only the icon. */
  private _inl(label: string) {
    const c = this.config;
    if (c.icon_only) return c.icon ? html`<span class="inlabel">${this._icon(c.icon)}</span>` : nothing;
    return c.label !== false ? html`<span class="inlabel">${label}</span>` : nothing;
  }

  private _arc(R: number, from: number, to: number): string {
    const pt = (deg: number) => {
      const r = ((deg - 90) * Math.PI) / 180;
      return [50 + R * Math.cos(r), 50 + R * Math.sin(r)];
    };
    const [x1, y1] = pt(from);
    const [x2, y2] = pt(to);
    const large = to - from > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2}`;
  }

  private _knob(style: string, f: number, label: string, fill: string, track: string, thumb: string, h: { down: (e: PointerEvent) => void; move: (e: PointerEvent) => void; up: (e: PointerEvent) => void }) {
    const c = this.config;
    const ring = style === "ring";
    const start = ring ? 0 : num(c.start_angle, 225);
    const sweep = ring ? 359.9 : num(c.sweep, 270);
    const w = Math.max(2, num(c.thickness, ring ? 6 : 10));
    const R = 50 - w / 2 - (style === "neon" ? 4 : 1);
    const end = start + sweep * f;
    const r = ((end - 90) * Math.PI) / 180;
    const [hx, hy] = [50 + R * Math.cos(r), 50 + R * Math.sin(r)];
    const dash = style === "segments" ? "3 2.2" : "";
    const cap = style === "segments" ? "butt" : "round";
    let body;
    if (style === "dial") {
      const ticks = Array.from({ length: 11 }, (_, k) => {
        const a = ((start + (sweep * k) / 10 - 90) * Math.PI) / 180;
        return svg`<line x1=${50 + 44 * Math.cos(a)} y1=${50 + 44 * Math.sin(a)} x2=${50 + 38 * Math.cos(a)} y2=${50 + 38 * Math.sin(a)} stroke=${k / 10 <= f ? fill : track} stroke-width="2" stroke-linecap="round" />`;
      });
      body = svg`<circle cx="50" cy="50" r="34" fill=${thumb} stroke="rgba(0,0,0,0.15)" stroke-width="1" />
        ${ticks}
        <line x1="50" y1="50" x2=${50 + 26 * Math.cos(r)} y2=${50 + 26 * Math.sin(r)} stroke=${fill} stroke-width="4" stroke-linecap="round" />
        <circle cx="50" cy="50" r="4" fill=${fill} />
        ${this._valOrIcon(label, 50, 92, "small", 14)}`;
    } else {
      body = svg`<path d=${this._arc(R, start, start + sweep - 0.01)} fill="none" stroke=${track} stroke-width=${w} stroke-linecap=${cap} stroke-dasharray=${dash} />
        ${f > 0.001 ? svg`<path class=${style === "neon" ? "glow" : ""} d=${this._arc(R, start, end)} fill="none" stroke=${fill} stroke-width=${w} stroke-linecap=${cap} stroke-dasharray=${dash} />` : nothing}
        ${ring || style === "segments" ? nothing : c.images?.thumb
          ? this._svgPic("thumb", hx, hy, c.image_size ? Math.max(5, Math.min(100, c.image_size * 100)) : w * 2)
          : svg`<circle cx=${hx} cy=${hy} r=${w * 0.62} fill=${thumb} stroke="rgba(0,0,0,0.25)" stroke-width="0.6" data-part="thumb" />`}
        ${this._valOrIcon(label, 50, 50, ring ? "big" : "", 34)}`;
    }
    // Pictures: a face that stays still, and a knob inside the arc that turns with the value (drawn pointing up).
    const inner = 100 - 2 * (w + 3);
    const pics = svg`${this._svgPic("face", 50, 50, 100)}${this._svgPic("knob", 50, 50, inner, end)}`;
    return html`<svg class="hit" viewBox="0 0 100 100" style="--fill:${fill}" @pointerdown=${h.down} @pointermove=${h.move} @pointerup=${h.up} @pointercancel=${h.up} @lostpointercapture=${h.up} @wheel=${this._wheel}>${pics}${body}</svg>`;
  }

  private _gauge(style: string, f: number, label: string, vars: string, fill: string, track: string) {
    const c = this.config;
    const pic = (k: string, fit: "fill" | "contain" = "fill") => this._pic(k, fit);
    if (style === "ring" || style === "speedometer") {
      const semi = style === "speedometer";
      const start = semi ? 270 : 0;
      const sweep = semi ? 180 : 359.9;
      const w = Math.max(2, num(c.thickness, semi ? 12 : 8));
      const R = 50 - w / 2 - 1;
      const end = start + sweep * f;
      const r = ((end - 90) * Math.PI) / 180;
      const faceUrl = c.images?.face;
      const needle = c.images?.needle;
      return html`<svg class="hit ro" viewBox=${semi ? "0 0 100 66" : "0 0 100 100"}>
        ${faceUrl ? svg`<image href=${faceUrl} data-part="face" x="0" y="0" width="100" height=${semi ? 66 : 100} preserveAspectRatio="none" />` : nothing}
        ${svg`<path d=${this._arc(R, start, start + sweep - 0.01)} fill="none" stroke=${track} stroke-width=${w} stroke-linecap=${semi ? "butt" : "round"} />
          ${f > 0.001 ? svg`<path d=${this._arc(R, start, end)} fill="none" stroke=${fill} stroke-width=${w} stroke-linecap=${semi ? "butt" : "round"} />` : nothing}
          ${needle ? this._svgPic("needle", 50, 50, 2 * R, end) : nothing}
          ${semi && !needle ? svg`<line x1="50" y1="50" x2=${50 + (R - w) * Math.cos(r)} y2=${50 + (R - w) * Math.sin(r)} stroke="currentColor" stroke-width="2.5" stroke-linecap="round" /><circle cx="50" cy="50" r="3.5" fill="currentColor" />` : nothing}
          ${this._valOrIcon(label, 50, semi ? 59 : 50, semi ? "small" : "big", semi ? 16 : 34)}`}
      </svg>`;
    }
    if (style === "battery") {
      const col = c.color ? fill : f < 0.2 ? "#e53935" : f < 0.5 ? "#fb8c00" : "#43a047";
      return html`<div class="hit ro battery" style=${vars}>
        <div class="cell" data-part="face" style=${pic("face") ? `background:${pic("face")}` : ""}><div class="level" data-part="fill" style="width:${f * 100}%;background:${col}${pic("fill") ? `;background:${pic("fill")};background-size:${f > 0 ? 100 / f : 100}% 100%;background-position:left center` : ""}"></div>${this._inl(label)}</div>
        <div class="nub"></div>
      </div>`;
    }
    const face = pic("face");
    return html`<div class="hit ro slider s-flat ${c.vertical ? "v" : "h"}" style="${vars};--t:100%;--f:${f * 100}%${face ? `;--track:${face}` : ""}">
      ${this._track(pic("fill"), "face")}${this._inl(label)}
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
      position: absolute;
      inset: 0;
      touch-action: none;
      user-select: none;
      color: inherit;
      container-type: size;
    }
    .hit:focus-visible,
    .opt:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .hit.kb {
      cursor: default;
    }
    .hit {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
      box-sizing: border-box;
    }
    .ro {
      cursor: default;
      pointer-events: none;
    }
    .msg {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-size: 12px;
      opacity: 0.7;
    }
    .val {
      font-size: 16px;
      font-weight: 600;
      fill: currentColor;
    }
    .val.big {
      font-size: 22px;
    }
    .val.small {
      font-size: 11px;
    }
    .glow {
      filter: drop-shadow(0 0 3px var(--fill)) drop-shadow(0 0 6px var(--fill));
    }
    /* sliders */
    .slider .track {
      position: absolute;
      background: var(--track);
      border-radius: var(--t);
      overflow: hidden;
    }
    .slider .bar {
      position: absolute;
      background: var(--fill);
    }
    .slider .fillimg {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    /* A handle picture: no circle or shadow, its own size when one is set. */
    .slider.thumb-pic .thumb {
      border-radius: 0;
      box-shadow: none;
      width: var(--ts, calc(var(--t) * var(--k, 2.2)));
      height: var(--ts, calc(var(--t) * var(--k, 2.2)));
    }
    .knobdot.pic {
      border-radius: 0;
      box-shadow: none;
    }
    .btn.pic {
      box-shadow: none;
    }
    .sb.pic {
      border-radius: 0 !important;
    }
    img.pimg {
      width: 1.6em;
      height: 1.6em;
      object-fit: contain;
      pointer-events: none;
    }
    .btn-in.io img.pimg {
      width: 70cqmin;
      height: 70cqmin;
    }
    .icw {
      display: contents;
    }
    .slider.h .track {
      left: 0;
      right: 0;
      top: calc(50% - var(--t) / 2);
      height: var(--t);
    }
    .slider.h .bar {
      left: 0;
      top: 0;
      bottom: 0;
      width: var(--f);
    }
    .slider.v .track {
      top: 0;
      bottom: 0;
      left: calc(50% - var(--t) / 2);
      width: var(--t);
    }
    .slider.v .bar {
      left: 0;
      right: 0;
      bottom: 0;
      height: var(--f);
    }
    .thumb {
      position: absolute;
      /* Thin tracks get a bigger round handle; thick ones a handle inside the track. */
      width: calc(var(--t) * var(--k, 2.2));
      height: calc(var(--t) * var(--k, 2.2));
      border-radius: 50%;
      background: var(--thumb);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
      translate: -50% -50%;
    }
    .slider.h .thumb {
      left: var(--f);
      top: 50%;
    }
    .slider.v .thumb {
      left: 50%;
      top: calc(100% - var(--f));
    }
    .slider.s-pill.h .track {
      top: 0;
      height: 100%;
      border-radius: min(999px, 50cqh);
    }
    .slider.s-pill.v .track {
      left: 0;
      width: 100%;
      border-radius: min(999px, 50cqw);
    }
    .slider.s-pill .bar {
      border-radius: inherit;
    }
    .slider.s-pill.h .bar {
      min-width: 100cqh;
    }
    .slider.s-pill.v .bar {
      min-height: 100cqw;
    }
    .slider.s-flat .track {
      border-radius: 0;
    }
    .slider.s-flat.h .track {
      top: 0;
      height: 100%;
    }
    .slider.s-flat.v .track {
      left: 0;
      width: 100%;
    }
    .slider.s-neon .bar {
      box-shadow: 0 0 6px var(--fill), 0 0 14px var(--fill);
    }
    .slider.s-neon .track {
      overflow: visible;
    }
    .slider.s-neon .thumb {
      box-shadow: 0 0 8px var(--fill);
    }
    .slider.s-line .thumb {
      width: 12px;
      height: 12px;
    }
    .inlabel {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: clamp(10px, 40cqh, 22px);
      pointer-events: none;
    }
    .fo {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: currentColor;
      font-size: calc(var(--s) * 0.7px);
      --mdc-icon-size: calc(var(--s) * 0.8px);
      pointer-events: none;
    }
    .knobdot,
    .box {
      display: flex;
      align-items: center;
      justify-content: center;
      container-type: size;
      overflow: hidden;
    }
    .knobdot .ic,
    .box .ic {
      color: var(--fill);
      font-size: 58cqmin;
      line-height: 1;
      --mdc-icon-size: 70cqmin;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb {
      container-type: size;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb-ic {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 80%;
      height: 80%;
      color: var(--fill);
      --mdc-icon-size: 75cqmin;
      font-size: 62cqmin;
      line-height: 1;
      pointer-events: none;
    }
    .inlabel .ic {
      --mdc-icon-size: 1.4em;
    }
    .btn-in.io .ic {
      font-size: 1.6em;
      --mdc-icon-size: 1.6em;
    }
    .tip {
      position: absolute;
      bottom: 120%;
      left: 50%;
      translate: -50% 0;
      font-size: 12px;
      white-space: nowrap;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    /* toggles */
    .toggle {
      border-radius: 999px;
      background: var(--track);
      transition: background 0.2s, box-shadow 0.2s;
    }
    .toggle.on {
      background: var(--fill);
    }
    .knobdot {
      position: absolute;
      top: 8%;
      bottom: 8%;
      aspect-ratio: 1;
      left: 4%;
      border-radius: 50%;
      background: var(--thumb);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
      transition: left 0.2s, translate 0.2s;
    }
    .toggle.on .knobdot {
      left: 96%;
      translate: -100% 0;
    }
    .toggle.s-ios .knobdot {
      top: 4%;
      bottom: 4%;
      left: 2%;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
    }
    .toggle.s-ios.on .knobdot {
      left: 98%;
    }
    .toggle.s-ios.on {
      background: var(--fill, #34c759);
    }
    .toggle.s-square,
    .toggle.s-square .knobdot {
      border-radius: 6px;
    }
    .toggle.s-neon.on {
      box-shadow: 0 0 8px var(--fill), 0 0 18px var(--fill);
    }
    .tl {
      position: absolute;
      top: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      font-weight: 700;
      font-size: clamp(8px, 38cqh, 18px);
      color: #fff;
      right: 12%;
    }
    .toggle.on .tl {
      right: auto;
      left: 12%;
    }
    .toggle.s-checkbox {
      background: none;
      border-radius: 0;
    }
    .box {
      position: absolute;
      height: min(100cqh, 100cqw);
      aspect-ratio: 1;
      left: 50%;
      top: 50%;
      translate: -50% -50%;
      box-sizing: border-box;
      border: 2px solid var(--track);
      border-radius: 18%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: min(70cqh, 70cqw);
      font-weight: 700;
      color: #fff;
      transition: background 0.2s;
    }
    .toggle.on .box {
      background: var(--fill);
      border-color: var(--fill);
    }
    /* buttons */
    .btn {
      font: inherit;
      color: inherit;
      border: none;
      padding: 0;
      background: var(--track);
      border-radius: 14px;
      transition: background 0.2s, box-shadow 0.2s, transform 0.1s;
    }
    .btn:active {
      transform: scale(0.95);
    }
    .btn.on {
      background: var(--fill);
    }
    .btn-in {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.4em;
      width: 100%;
      height: 100%;
      font-size: clamp(10px, 30cqh, 24px);
      font-weight: 600;
    }
    .btn .ic {
      font-size: 1.3em;
      --mdc-icon-size: 1.3em;
      line-height: 1;
    }
    .btn.s-round {
      width: min(100cqw, 100cqh);
      height: min(100cqw, 100cqh);
      left: 50%;
      top: 50%;
      translate: -50% -50%;
      border-radius: 50%;
    }
    .btn.s-pill {
      border-radius: 999px;
    }
    .btn.s-square {
      border-radius: 6px;
    }
    .btn.s-glass {
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.35);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    .btn.s-glass.on {
      background: color-mix(in srgb, var(--fill) 55%, transparent);
    }
    .btn.s-neon {
      background: transparent;
      border: 2px solid var(--fill);
      color: var(--fill);
    }
    .btn.s-neon.on {
      box-shadow: 0 0 8px var(--fill), 0 0 18px var(--fill), inset 0 0 8px var(--fill);
    }
    .btn.s-flat {
      background: transparent;
    }
    .btn.s-flat.on {
      color: var(--fill);
    }
    /* steppers */
    .stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: default;
    }
    .sb {
      font: inherit;
      color: inherit;
      border: none;
      background: transparent;
      cursor: pointer;
      height: 100%;
      aspect-ratio: 1;
      font-size: clamp(12px, 50cqh, 32px);
      font-weight: 600;
      line-height: 1;
      padding: 0;
    }
    .sv {
      flex: 1;
      text-align: center;
      font-weight: 600;
      font-size: clamp(10px, 40cqh, 26px);
      white-space: nowrap;
    }
    .stepper.s-pill {
      background: var(--track);
      border-radius: 999px;
    }
    .stepper.s-pill .sb:active,
    .stepper.s-buttons .sb:active {
      background: var(--fill);
    }
    .stepper.s-pill .sb {
      border-radius: 999px;
    }
    .stepper.s-buttons .sb {
      background: var(--track);
      border-radius: 50%;
    }
    /* choices */
    .seg {
      display: flex;
      align-items: stretch;
      cursor: default;
    }
    .opt {
      flex: 1;
      font: inherit;
      color: inherit;
      border: none;
      background: transparent;
      cursor: pointer;
      font-size: clamp(9px, 32cqh, 16px);
      font-weight: 500;
      padding: 0 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: background 0.2s, color 0.2s;
    }
    .seg.s-pill {
      background: var(--track);
      border-radius: 999px;
      padding: 3px;
    }
    .seg.s-pill .opt {
      border-radius: 999px;
    }
    .seg.s-pill .opt.on,
    .seg.s-chips .opt.on {
      background: var(--fill);
      color: #fff;
    }
    .seg.s-tabs .opt {
      border-bottom: 2px solid var(--track);
    }
    .seg.s-tabs .opt.on {
      border-bottom: 3px solid var(--fill);
      font-weight: 700;
    }
    .seg.s-chips {
      gap: 6px;
    }
    .seg.s-chips .opt {
      background: var(--track);
      border-radius: 999px;
    }
    .dd {
      font: inherit;
      color: inherit;
      background: var(--track);
      border: none;
      border-radius: 8px;
      padding: 0 8px;
      font-size: clamp(10px, 40cqh, 18px);
    }
    /* The open list uses the theme's card colours: the control's own text colour can be white on a white list. */
    .dd option {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
    }
    /* battery */
    .battery {
      display: flex;
      align-items: center;
      padding: 4%;
    }
    .cell {
      position: relative;
      flex: 1;
      height: 100%;
      border: 2px solid currentColor;
      border-radius: 6px;
      padding: 3px;
      box-sizing: border-box;
      overflow: hidden;
    }
    .level {
      height: 100%;
      border-radius: 3px;
    }
    .nub {
      width: 5%;
      height: 35%;
      background: currentColor;
      border-radius: 0 3px 3px 0;
    }
  `;
}

if (!customElements.get("layer-card-control")) customElements.define("layer-card-control", LayerCardControl);
