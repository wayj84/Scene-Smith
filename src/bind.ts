import type { Hass, LayerSettings } from "./types";
import { parseColor } from "./color";

/** One step of a threshold list: the first step whose limits the value is inside wins. */
export interface Threshold {
  /** The value must be below this (not equal). */
  below?: number;
  /** The value must be at or above this. */
  above?: number;
  value: string | number;
}

/**
 * A setting that follows an entity. With `thresholds` the first matching step's value is used; with `min`/`max`
 * the entity's number is mapped onto `from`..`to` (clamped; colours blend, and `colors` gives more than two);
 * with `map` a state is looked up; otherwise the raw state or attribute is used.
 */
export interface Binding {
  entity: string;
  attribute?: string;
  min?: number;
  max?: number;
  /** Numbers, or colours for a smooth colour scale (heatmaps). */
  from?: number | string;
  to?: number | string;
  /** A colour scale with more than two colours, evenly spread from min to max. */
  colors?: string[];
  /** Steps by number: [{ below: 20, value: blue }, { below: 26, value: green }, { value: red }]. */
  thresholds?: Threshold[];
  /** Unit added to a mapped number for x, y, width and height: "%" (default) or "px". */
  unit?: "%" | "px";
  map?: Record<string, string | number>;
  /** Value to use while the entity is missing or not a number. */
  default?: string | number;
}

export const BINDABLE = ["x", "y", "width", "height", "rotation", "opacity", "background", "color", "tint"] as const;
export type BindableKey = (typeof BINDABLE)[number];
const LENGTHS = new Set(["x", "y", "width", "height"]);

export function isBinding(v: unknown): v is Binding {
  return !!v && typeof v === "object" && !Array.isArray(v) && typeof (v as Binding).entity === "string";
}

/** The value a binding gives now, or undefined when it has none. */
export function bindingValue(b: Binding, key: string, hass: Hass): string | number | undefined {
  const st = hass.states?.[b.entity];
  const raw = st ? (b.attribute ? st.attributes?.[b.attribute] : st.state) : undefined;
  if (raw === undefined || raw === null) return b.default;
  if (b.map) {
    const hit = b.map[String(raw)];
    if (hit !== undefined || !b.thresholds) return hit !== undefined ? hit : (b.map["default"] ?? b.default);
  }
  const n = typeof raw === "number" ? raw : parseFloat(String(raw));
  if (Array.isArray(b.thresholds) && b.thresholds.length) {
    if (!isFinite(n)) return b.default;
    const hit = b.thresholds.find((s) => s && (s.below === undefined || n < Number(s.below)) && (s.above === undefined || n >= Number(s.above)));
    const v = hit ? hit.value : b.default;
    return v !== undefined && LENGTHS.has(key) && b.unit === "px" && typeof v === "number" ? `${v}px` : v;
  }
  if (b.min !== undefined && b.max !== undefined) {
    if (!isFinite(n)) return b.default;
    const t = b.max === b.min ? 0 : Math.min(1, Math.max(0, (n - b.min) / (b.max - b.min)));
    const cols = Array.isArray(b.colors) && b.colors.length >= 2 ? b.colors : typeof b.from === "string" && typeof b.to === "string" ? [b.from, b.to] : undefined;
    if (cols) return colorAt(cols, t);
    const from = Number(b.from ?? b.min);
    const to = Number(b.to ?? b.max);
    const out = Number((from + t * (to - from)).toFixed(3));
    if (LENGTHS.has(key)) return b.unit === "px" ? `${out}px` : out;
    return out;
  }
  if (LENGTHS.has(key) || key === "rotation" || key === "opacity") {
    if (!isFinite(n)) return b.default;
    return LENGTHS.has(key) && b.unit === "px" ? `${n}px` : n;
  }
  return String(raw);
}

/** Replaces every bound setting with its current value. */
export function resolveBindings(s: LayerSettings, hass: Hass): LayerSettings {
  let out: LayerSettings | undefined;
  for (const k of BINDABLE) {
    const v = (s as Record<string, unknown>)[k];
    if (!isBinding(v)) continue;
    out ??= { ...s };
    const val = bindingValue(v, k, hass);
    if (val === undefined) delete (out as Record<string, unknown>)[k];
    else (out as Record<string, unknown>)[k] = val;
  }
  return out ?? s;
}

/** The colour t (0 to 1) of the way along a list of colours. Colours that can't be read give the nearest stop. */
export function colorAt(colors: string[], t: number): string {
  const seg = (colors.length - 1) * Math.min(1, Math.max(0, t));
  const k = Math.min(colors.length - 2, Math.floor(seg));
  const f = seg - k;
  const a = parseColor(colors[k]);
  const c = parseColor(colors[k + 1]);
  if (!a || !c) return f < 0.5 ? colors[k] : colors[k + 1];
  const mix = (i: number) => Math.round(a[i] + (c[i] - a[i]) * f);
  const al = Math.round((a[3] + (c[3] - a[3]) * f) * 1000) / 1000;
  const hex = (v: number) => v.toString(16).padStart(2, "0");
  return al >= 1 ? `#${hex(mix(0))}${hex(mix(1))}${hex(mix(2))}` : `rgba(${mix(0)}, ${mix(1)}, ${mix(2)}, ${al})`;
}

/** A value that may be a binding: its current value when it is one, else as it is. */
export function valueOf<T>(v: T | Binding, key: string, hass: Hass): T | string | number | undefined {
  return isBinding(v) ? bindingValue(v, key, hass) : v;
}
