import { nothing, svg, type SVGTemplateResult } from "lit";
import type { Length } from "./types";
import type { GradientConfig } from "./shape";
import { parseColor } from "./color";

/** One entry in a layer's effects stack. Applied top to bottom, like Photoshop layer styles. */
export interface Effect {
  type: EffectType;
  enabled?: boolean;
  [param: string]: unknown;
}

export type EffectType =
  | "drop_shadow"
  | "inner_shadow"
  | "outer_glow"
  | "inner_glow"
  | "stroke"
  | "color_overlay"
  | "dominant_color"
  | "gradient_overlay"
  | "pattern_overlay"
  | "satin"
  | "bevel_emboss"
  | "blur"
  | "backdrop_blur"
  | "brightness"
  | "contrast"
  | "saturation"
  | "hue_rotate"
  | "grayscale"
  | "invert"
  | "sepia";

export type ParamKind = "color" | "px" | "number" | "percent" | "angle" | "opacity" | "select" | "bool" | "contour" | "url" | "gradient" | "blend";

export interface ParamDef {
  key: string;
  label: string;
  kind: ParamKind;
  default: number | string | boolean;
  min?: number;
  max?: number;
  step?: number;
  /** Choices for a select. */
  options?: [string, string][];
  /** Shown only when this says so (other settings make it matter). */
  show?: (e: Effect) => boolean;
  /** An angle that can follow the card's global light. */
  light?: boolean;
}

/** The card-wide light that shadows, bevels and satins follow when "Use global light" is on. */
export interface GlobalLight {
  angle: number;
  altitude: number;
}
export const DEFAULT_LIGHT: GlobalLight = { angle: 120, altitude: 30 };

/** Contour curves (Photoshop's presets): how an effect fades from its edge, as values from 0 to 1. */
export const CONTOURS: Record<string, [string, number[]]> = {
  linear: ["Linear", [0, 1]],
  cone: ["Cone", [0, 1, 0]],
  cone_inverted: ["Cone, inverted", [1, 0, 1]],
  gaussian: ["Gaussian", [0, 0.02, 0.1, 0.3, 0.6, 0.85, 0.97, 1]],
  half_round: ["Half round", [0, 0.44, 0.6, 0.71, 0.8, 0.87, 0.92, 0.96, 0.99, 1]],
  ring: ["Ring", [0, 1, 0, 1]],
  ring_double: ["Ring, double", [0, 1, 0, 1, 0, 1]],
  rolling_slope: ["Rolling slope", [0, 0.35, 0.25, 0.6, 1]],
  sawtooth: ["Sawtooth", [0, 1, 0, 1, 0, 1, 0, 1]],
  cove_deep: ["Cove, deep", [0, 0.05, 0.15, 0.35, 1]],
  cove_shallow: ["Cove, shallow", [0, 0.3, 0.55, 0.8, 1]],
};

export interface EffectDef {
  label: string;
  params: ParamDef[];
}

const color = (key: string, label: string, d: string): ParamDef => ({ key, label, kind: "color", default: d });
const px = (key: string, label: string, d: number, min: number, max: number): ParamDef => ({ key, label, kind: "px", default: d, min, max, step: 1 });
const opacity = (d = 1): ParamDef => ({ key: "opacity", label: "Opacity", kind: "opacity", default: d, min: 0, max: 1, step: 0.01 });
const pct = (key: string, label: string, d: number, max = 200): ParamDef => ({ key, label, kind: "percent", default: d, min: 0, max, step: 1 });

const angle = (d: number, label = "Angle"): ParamDef => ({ key: "angle", label, kind: "angle", default: d, min: 0, max: 360, step: 1, light: true });
const contour = (key = "contour", label = "Contour"): ParamDef => ({ key, label, kind: "contour", default: "linear" });
const noise: ParamDef = { key: "noise", label: "Noise", kind: "percent", default: 0, min: 0, max: 100, step: 1 };
const sel = (key: string, label: string, d: string, options: [string, string][], show?: (e: Effect) => boolean): ParamDef => ({ key, label, kind: "select", default: d, options, show });
const isNew = (e: Effect) => e.x === undefined && e.y === undefined && e.blur === undefined && e.css === undefined;
const bevelNew = (e: Effect) => !!e.style;
const fillKind = (d = "color") => sel("fill", "Fill with", d, [["color", "Colour"], ["gradient", "Gradient"]]);
const byFill = (k: string) => (e: Effect) => (e.fill ?? "color") === k;
const techniques: [string, string][] = [["softer", "Softer"], ["precise", "Precise"]];

export const EFFECTS: Record<EffectType, EffectDef> = {
  drop_shadow: {
    label: "Drop shadow",
    params: [
      color("color", "Colour", "#000000"), opacity(0.5), angle(90), px("distance", "Distance", 5, 0, 100), pct("spread", "Spread", 0, 100),
      px("size", "Size", 7, 0, 100), contour(), noise,
    ],
  },
  inner_shadow: {
    label: "Inner shadow",
    params: [
      color("color", "Colour", "#000000"), opacity(0.6), angle(90), px("distance", "Distance", 3, 0, 60), pct("choke", "Choke", 0, 100),
      px("size", "Size", 5, 0, 60), contour(), noise,
    ],
  },
  outer_glow: {
    label: "Outer glow",
    params: [
      fillKind(), { ...color("color", "Colour", "#fffbbe"), show: byFill("color") }, { key: "gradient", label: "Gradient", kind: "gradient", default: "", show: byFill("gradient") },
      opacity(0.75), sel("technique", "Technique", "softer", techniques), pct("spread", "Spread", 0, 100), px("size", "Size", 10, 0, 100),
      contour(), pct("range", "Range", 50, 100), noise,
    ],
  },
  inner_glow: {
    label: "Inner glow",
    params: [
      fillKind(), { ...color("color", "Colour", "#fffbbe"), show: byFill("color") }, { key: "gradient", label: "Gradient", kind: "gradient", default: "", show: byFill("gradient") },
      opacity(0.75), sel("technique", "Technique", "softer", techniques), sel("source", "Source", "edge", [["edge", "Edge"], ["center", "Centre"]]),
      pct("choke", "Choke", 0, 100), px("size", "Size", 6, 0, 60), contour(), pct("range", "Range", 50, 100), noise,
    ],
  },
  stroke: {
    label: "Stroke",
    params: [
      px("size", "Size", 2, 1, 40), sel("position", "Position", "outside", [["outside", "Outside"], ["inside", "Inside"], ["center", "Centre"]]),
      fillKind(), { ...color("color", "Colour", "#ffffff"), show: byFill("color") }, { key: "gradient", label: "Gradient", kind: "gradient", default: "", show: byFill("gradient") },
      opacity(1),
    ],
  },
  color_overlay: { label: "Colour overlay", params: [color("color", "Colour", "#ffd600"), opacity(1)] },
  dominant_color: { label: "Dominant colour fill", params: [color("fallback", "Colour until it's known", "#444444"), opacity(1)] },
  gradient_overlay: {
    label: "Gradient overlay",
    params: [
      opacity(1),
      sel("shape", "Style", "", [["", "As the gradient (linear, radial, angle)"], ["reflected", "Reflected"], ["diamond", "Diamond"]]),
      { key: "reverse", label: "Reverse", kind: "bool", default: false },
      pct("scale", "Scale", 100, 150),
    ],
  },
  pattern_overlay: {
    label: "Pattern overlay",
    params: [{ key: "url", label: "Pattern picture", kind: "url", default: "" }, px("tile", "Pattern size", 64, 4, 512), opacity(1)],
  },
  satin: {
    label: "Satin",
    params: [
      color("color", "Colour", "#000000"), opacity(0.5), angle(19, "Angle"), px("distance", "Distance", 11, 0, 100), px("size", "Size", 14, 0, 100),
      { ...contour(), default: "gaussian" }, { key: "invert", label: "Invert", kind: "bool", default: true },
    ],
  },
  bevel_emboss: {
    label: "Bevel and emboss",
    params: [
      sel("style", "Style", "inner", [["inner", "Inner bevel"], ["outer", "Outer bevel"], ["emboss", "Emboss"], ["pillow", "Pillow emboss"], ["stroke", "Stroke emboss"]]),
      { ...sel("technique", "Technique", "smooth", [["smooth", "Smooth"], ["chisel_hard", "Chisel hard"], ["chisel_soft", "Chisel soft"]]), show: bevelNew },
      { key: "depth", label: "Depth", kind: "percent", default: 100, min: 1, max: 1000, step: 1, show: bevelNew },
      { ...sel("direction", "Direction", "up", [["up", "Up"], ["down", "Down"]]), show: bevelNew },
      { ...px("size", "Size", 5, 0, 60) },
      { ...px("soften", "Soften", 0, 0, 16), show: bevelNew },
      { ...angle(120), show: bevelNew },
      { key: "altitude", label: "Altitude", kind: "angle", default: 30, min: 0, max: 90, step: 1, light: true },
      { ...contour("gloss", "Gloss contour"), show: bevelNew },
      { ...contour("contour", "Contour"), show: bevelNew },
      { ...pct("range", "Contour range", 50, 100), show: (e) => bevelNew(e) && (e.contour ?? "linear") !== "linear" },
      { key: "highlight_mode", label: "Highlight mode", kind: "blend", default: "screen", show: bevelNew },
      color("highlight", "Highlight", "#ffffff"),
      { key: "highlight_opacity", label: "Highlight opacity", kind: "opacity", default: 0.5, min: 0, max: 1, step: 0.01, show: bevelNew },
      { key: "shadow_mode", label: "Shadow mode", kind: "blend", default: "multiply", show: bevelNew },
      { ...color("shadow", "Shadow", "#000000"), show: bevelNew },
      { key: "shadow_opacity", label: "Shadow opacity", kind: "opacity", default: 0.5, min: 0, max: 1, step: 0.01, show: bevelNew },
      { key: "texture", label: "Texture picture (optional)", kind: "url", default: "", show: bevelNew },
      { ...pct("texture_scale", "Texture scale", 100, 400), show: (e) => bevelNew(e) && !!e.texture },
      { ...pct("texture_depth", "Texture depth", 100, 1000), show: (e) => bevelNew(e) && !!e.texture },
      { ...opacity(0.8), show: (e) => !bevelNew(e) },
    ],
  },
  blur: { label: "Blur", params: [px("amount", "Amount", 3, 0, 40)] },
  backdrop_blur: { label: "Backdrop blur", params: [px("amount", "Amount", 8, 0, 40)] },
  brightness: { label: "Brightness", params: [pct("amount", "Amount", 120, 300)] },
  contrast: { label: "Contrast", params: [pct("amount", "Amount", 130, 300)] },
  saturation: { label: "Saturation", params: [pct("amount", "Amount", 150, 300)] },
  hue_rotate: { label: "Hue rotate", params: [{ key: "amount", label: "Degrees", kind: "angle", default: 90, min: 0, max: 360, step: 1 }] },
  grayscale: { label: "Greyscale", params: [pct("amount", "Amount", 100, 100)] },
  invert: { label: "Invert", params: [pct("amount", "Amount", 100, 100)] },
  sepia: { label: "Sepia", params: [pct("amount", "Amount", 100, 100)] },
};

/** Effects that have an angle which can follow the card's global light. */
export const LIT = new Set<EffectType>(["drop_shadow", "inner_shadow", "satin", "bevel_emboss"]);

/** The effect with the card's global light put in, where it uses it. */
export function withLight(e: Effect, light: GlobalLight | undefined): Effect {
  if (!light || !e.global_light || !LIT.has(e.type)) return e;
  return { ...e, angle: light.angle, ...(e.type === "bevel_emboss" ? { altitude: light.altitude } : {}) };
}

/**
 * An older effect in today's terms: shadows with x / y / blur get an angle and distance, so the editor can show
 * them with today's settings. The result draws the same.
 */
export function upgradeEffect(e: Effect): Effect {
  if ((e.type === "drop_shadow" || e.type === "inner_shadow") && !isNew(e) && e.css === undefined) {
    const x = num(e.x ?? 0);
    const y = num(e.y ?? (e.type === "drop_shadow" ? 4 : 2));
    const out: Effect = { ...e, opacity: e.opacity ?? 1, color: e.color ?? (e.type === "drop_shadow" ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.6)"), angle: Math.round(((Math.atan2(y, -x) * 180) / Math.PI + 360) % 360), distance: Math.round(Math.hypot(x, y) * 10) / 10, size: num(e.blur ?? (e.type === "drop_shadow" ? 10 : 4)) };
    delete out.x;
    delete out.y;
    delete out.blur;
    return out;
  }
  return e;
}

export function newEffect(type: EffectType): Effect {
  const e: Effect = { type };
  for (const p of EFFECTS[type].params) if (p.kind !== "gradient" && p.kind !== "url" && p.default !== "") e[p.key] = p.default;
  if (type === "gradient_overlay") e.gradient = { type: "linear", angle: 90, colors: ["#ff6a00", "#ee0979"] };
  if (type === "outer_glow" || type === "inner_glow" || type === "stroke") e.gradient = { type: "linear", angle: 90, colors: ["#fffbbe", "#ffb000"] };
  if (LIT.has(type)) e.global_light = true;
  if (type === "bevel_emboss") delete e.opacity;
  return e;
}

/** A gradient overlay's gradient (older ones have from, to and angle). */
export function overlayGradient(e: Effect): GradientConfig {
  const g = e.gradient as GradientConfig | undefined;
  if (g && Array.isArray(g.colors)) return g;
  return { type: "linear", angle: Number(e.angle ?? 90), colors: [String(e.from ?? "#ff6a00"), String(e.to ?? "#ee0979")] };
}

/** A parameter's value, falling back to its default. */
export function param(e: Effect, key: string): number | string {
  // Older shadows (x / y) were fully opaque by default, in a see-through colour.
  if ((e.type === "drop_shadow" || e.type === "inner_shadow") && !isNew(e) && (e[key] === undefined || e[key] === null)) {
    if (key === "opacity") return 1;
    if (key === "color") return e.type === "drop_shadow" ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.6)";
  }
  const def = EFFECTS[e.type]?.params.find((p) => p.key === key);
  const v = e[key];
  const out = v === undefined || v === null || v === "" ? (def?.default ?? 0) : v;
  return typeof out === "boolean" ? (out ? "true" : "") : (out as number | string);
}

/** A yes / no parameter. */
export const flag = (e: Effect, key: string) => {
  const v = e[key] ?? EFFECTS[e.type]?.params.find((p) => p.key === key)?.default;
  return v === true || v === "true";
};

/** Effects that can mix with the layer's own pixels using a blend mode. */
export const BLENDABLE = new Set<EffectType>(["inner_shadow", "inner_glow", "color_overlay", "dominant_color", "gradient_overlay", "pattern_overlay", "satin", "bevel_emboss"]);

/** Effects drawn outside the layer's shape. They can blend only when drawn as their own copy behind the layer. */
export const OUTER_FX = new Set<EffectType>(["drop_shadow", "outer_glow", "stroke"]);

/** Whether an effect is drawn as a separate, blended copy behind the layer (shapes, text and pictures only). */
export function isGhostFx(e: Effect, ghostable: boolean): boolean {
  return ghostable && e.enabled !== false && OUTER_FX.has(e.type) && !!e.blend && e.blend !== "normal";
}

/** A colour at an opacity (0 to 1). */
function faded(c: string, o: number): string {
  return o >= 1 ? c : `color-mix(in srgb, ${c} ${Math.round(Math.max(0, o) * 1000) / 10}%, transparent)`;
}

export const BLEND_MODES = ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light",
  "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];

/** Puts an effect's result `top` over the layer: plain, or mixed with a blend mode, kept inside the layer's shape. */
function over(top: string, blend: unknown) {
  if (!blend || blend === "normal") return svg`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in=${top} /></feMerge>`;
  return svg`<feBlend in=${top} in2="SourceGraphic" mode=${String(blend)} result="bl" /><feComposite in="bl" in2="SourceAlpha" operator="in" />`;
}

const num = (v: Length | unknown): number => (typeof v === "number" ? v : parseFloat(String(v)) || 0);

/** Effects always drawn by an SVG filter; shadows and outer glows only when they use settings CSS can't draw. */
const SVG_EFFECTS = new Set<EffectType>(["inner_shadow", "inner_glow", "stroke", "color_overlay", "dominant_color", "gradient_overlay", "pattern_overlay", "satin", "bevel_emboss"]);

/** A shadow or glow that a CSS drop-shadow can draw exactly. */
function plainOuter(e: Effect): boolean {
  if (e.css !== undefined) return true;
  const n = (k: string) => num(param(e, k));
  if (n("noise") > 0 || n("spread") > 0 || String(param(e, "contour")) !== "linear") return false;
  if (e.type === "outer_glow") return (e.fill ?? "color") === "color" && String(param(e, "technique")) === "softer";
  return true;
}

export const isSvgEffect = (e: Effect) => SVG_EFFECTS.has(e.type) || ((e.type === "drop_shadow" || e.type === "outer_glow") && !plainOuter(e));

/** A shadow's offset: today's angle and distance (light comes from the angle, so the shadow falls away from it), or an older x / y. */
export function shadowOffset(e: Effect): [number, number] {
  if (e.distance === undefined && (e.x !== undefined || e.y !== undefined))
    return [num(e.x ?? 0), num(e.y ?? (e.type === "drop_shadow" ? 4 : 2))];
  const d = num(param(e, "distance"));
  const a = (num(param(e, "angle")) * Math.PI) / 180;
  return [Math.round(-Math.cos(a) * d * 100) / 100, Math.round(Math.sin(a) * d * 100) / 100];
}

/** Blur size of a shadow: today's size, or an older blur. */
const shadowSize = (e: Effect) => (e.size === undefined && e.blur !== undefined ? num(e.blur) : num(param(e, "size")));

export function effectFilter(e: Effect, id: string): string | undefined {
  const n = (k: string) => num(param(e, k));
  switch (e.type) {
    case "drop_shadow": {
      if (typeof e.css === "string") return `drop-shadow(${e.css})`;
      if (!plainOuter(e)) return `url(#${id})`;
      const [dx, dy] = shadowOffset(e);
      return `drop-shadow(${dx}px ${dy}px ${shadowSize(e)}px ${faded(String(param(e, "color")), n("opacity"))})`;
    }
    case "outer_glow":
      if (!plainOuter(e)) return `url(#${id})`;
      return `drop-shadow(0 0 ${n("size")}px ${faded(String(param(e, "color")), n("opacity"))})`;
    case "blur":
      return `blur(${n("amount")}px)`;
    case "brightness":
      return `brightness(${n("amount")}%)`;
    case "contrast":
      return `contrast(${n("amount")}%)`;
    case "saturation":
      return `saturate(${n("amount")}%)`;
    case "hue_rotate":
      return `hue-rotate(${n("amount")}deg)`;
    case "grayscale":
      return `grayscale(${n("amount")}%)`;
    case "invert":
      return `invert(${n("amount")}%)`;
    case "sepia":
      return `sepia(${n("amount")}%)`;
    case "backdrop_blur":
      return undefined;
    default:
      return SVG_EFFECTS.has(e.type) ? `url(#${id})` : undefined;
  }
}

const esc = (c: string) => c.replace(/'/g, "").replace(/[<>&]/g, "");

/** Colour at position t (0 to 100) along a gradient's stops. */
function colorAt(cols: string[], stops: number[], t: number): string {
  let k = 0;
  while (k < stops.length - 1 && stops[k + 1] < t) k++;
  if (t <= stops[0]) return cols[0];
  if (t >= stops[stops.length - 1]) return cols[cols.length - 1];
  const a = parseColor(cols[k]);
  const b = parseColor(cols[k + 1]);
  if (!a || !b) return cols[k];
  const f = (t - stops[k]) / (stops[k + 1] - stops[k] || 1);
  const m = a.map((v, j) => v + (b[j] - v) * f);
  return `rgba(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])},${m[3].toFixed(3)})`;
}

/**
 * The gradient as an SVG picture the size of the layer, drawn the way CSS draws the same gradient, so the
 * canvas handles line up with it.
 */
function gradientImage(g: GradientConfig, w: number, h: number, o: { shape?: string; reverse?: boolean; scale?: number } = {}): string {
  w = Math.max(1, w);
  h = Math.max(1, h);
  let cols = g.colors.length ? g.colors : ["#000", "#fff"];
  const n = cols.length;
  let stops = cols.map((_, k) => (typeof g.stops?.[k] === "number" ? g.stops![k] : n > 1 ? (k / (n - 1)) * 100 : 0));
  if (o.reverse) {
    cols = [...cols].reverse();
    stops = stops.map((v) => 100 - v).reverse();
  }
  const sc = Math.max(0.05, (o.scale ?? 100) / 100);
  // Scale squeezes the stops toward the middle (radial, diamond) or the centre line (linear, reflected).
  if (sc !== 1) stops = stops.map((v) => (o.shape === "diamond" || g.type === "radial" ? v * sc : 50 + (v - 50) * sc));
  const stopTags = cols.map((c, k) => `<stop offset='${stops[k] / 100}' stop-color='${esc(c)}'/>`).join("");
  let body: string;
  if (o.shape === "reflected") {
    // The gradient runs from the centre line out to both sides.
    const th = (Number(g.angle ?? 180) * Math.PI) / 180;
    const L = Math.abs(w * Math.sin(th)) + Math.abs(h * Math.cos(th));
    const ex = (Math.sin(th) * L) / 2;
    const ey = (-Math.cos(th) * L) / 2;
    const half = cols.map((c, k) => `<stop offset='${(50 + stops[k] / 2) / 100}' stop-color='${esc(c)}'/>`);
    const mirror = cols.map((c, k) => `<stop offset='${(50 - stops[k] / 2) / 100}' stop-color='${esc(c)}'/>`).reverse();
    body = `<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${w / 2 - ex}' y1='${h / 2 - ey}' x2='${w / 2 + ex}' y2='${h / 2 + ey}'>${mirror.join("")}${half.join("")}</linearGradient></defs><rect width='${w}' height='${h}' fill='url(#g)'/>`;
  } else if (o.shape === "diamond") {
    // Diamonds from the outside in, each the colour at its distance from the middle.
    const parts: string[] = [];
    const R = (w + h) / 2;
    for (let k = 64; k >= 0; k--) {
      const t = k / 64;
      const r = t * R;
      parts.push(`<path d='M${w / 2},${h / 2 - r}L${w / 2 + r},${h / 2}L${w / 2},${h / 2 + r}L${w / 2 - r},${h / 2}Z' fill='${esc(colorAt(cols, stops, t * 100))}'/>`);
    }
    body = parts.join("");
  } else if (g.type === "radial") {
    body = `<defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='${w / 2}' cy='${h / 2}' r='${Math.hypot(w, h) / 2}'>${stopTags}</radialGradient></defs><rect width='${w}' height='${h}' fill='url(#g)'/>`;
  } else if (g.type === "conic") {
    // SVG has no angle gradient: thin wedges, one per degree.
    const R = Math.hypot(w, h);
    const cx = w / 2;
    const cy = h / 2;
    const a0 = Number(g.angle ?? 0);
    const parts: string[] = [];
    for (let d = 0; d < 360; d++) {
      const p = (deg: number) => {
        const r = ((a0 + deg - 90) * Math.PI) / 180;
        return `${(cx + R * Math.cos(r)).toFixed(2)},${(cy + R * Math.sin(r)).toFixed(2)}`;
      };
      parts.push(`<path d='M${cx},${cy}L${p(d)}L${p(d + 1.5)}Z' fill='${esc(colorAt(cols, stops, (d / 360) * 100 + 100 / 720))}'/>`);
    }
    body = parts.join("");
  } else {
    const th = (Number(g.angle ?? 180) * Math.PI) / 180;
    const L = Math.abs(w * Math.sin(th)) + Math.abs(h * Math.cos(th));
    const ex = (Math.sin(th) * L) / 2;
    const ey = (-Math.cos(th) * L) / 2;
    body = `<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${w / 2 - ex}' y1='${h / 2 - ey}' x2='${w / 2 + ex}' y2='${h / 2 + ey}'>${stopTags}</linearGradient></defs><rect width='${w}' height='${h}' fill='url(#g)'/>`;
  }
  const doc = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}' preserveAspectRatio='none'>${body}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(doc)}`;
}

/** A contour as feFunc table values, stretched by its range (50 = as drawn). */
export function contourTable(name: unknown, range = 50, invert = false): string {
  const pts = (CONTOURS[String(name)] ?? CONTOURS.linear)[1];
  const at = (x: number) => {
    const f = Math.max(0, Math.min(1, x)) * (pts.length - 1);
    const k = Math.min(pts.length - 2, Math.floor(f));
    return pts[k] + (pts[k + 1] - pts[k]) * (f - k);
  };
  const r = Math.max(1, range) / 50;
  const out: string[] = [];
  for (let k = 0; k <= 32; k++) {
    const v = at(k / 32 / r);
    out.push((invert ? 1 - v : v).toFixed(3));
  }
  return out.join(" ");
}

const linearContour = (e: Effect, key = "contour") => String(param(e, key)) === "linear" && num(param(e, "range") || 50) === 50;

/** Shapes a mask's alpha by a contour (nothing when it is linear). */
function contourOn(input: string, e: Effect, out: string, key = "contour", invert = false) {
  if (linearContour(e, key) && !invert) return svg`<feComponentTransfer in=${input} result=${out}><feFuncA type="identity" /></feComponentTransfer>`;
  return svg`<feComponentTransfer in=${input} result=${out}><feFuncA type="table" tableValues=${contourTable(param(e, key), num(param(e, "range") || 50), invert)} /></feComponentTransfer>`;
}

/** Grain on a mask's alpha: amount 0 to 100. */
function noiseOn(input: string, amount: number, out: string) {
  if (amount <= 0) return svg`<feComponentTransfer in=${input} result=${out}><feFuncA type="identity" /></feComponentTransfer>`;
  const n = Math.min(1, amount / 100);
  return svg`<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result=${out + "t"} />
    <feColorMatrix in=${out + "t"} type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -0.3" result=${out + "n"} />
    <feComposite in=${input} in2=${out + "n"} operator="arithmetic" k1=${n} k2=${1 - n} k3="0" k4="0" result=${out} />`;
}

/** Colours a mask: a flat colour, or a gradient picked by how strong the mask is (glows: strongest = first colour). */
function paint(mask: string, e: Effect, out: string, colorKey = "color") {
  const o = num(param(e, "opacity"));
  if ((e.fill ?? "color") === "gradient" && e.gradient) {
    const g = e.gradient as GradientConfig;
    const cols = g.colors.length ? g.colors : ["#fff", "#000"];
    const stops = cols.map((_, k) => (typeof g.stops?.[k] === "number" ? g.stops![k] : cols.length > 1 ? (k / (cols.length - 1)) * 100 : 0));
    const samples = Array.from({ length: 17 }, (_, k) => parseColor(colorAt(cols, stops, 100 - (k / 16) * 100)) ?? [0, 0, 0, 1]);
    const ch = (j: number) => samples.map((c) => (c[j] / 255).toFixed(3)).join(" ");
    return svg`<feColorMatrix in=${mask} type="matrix" values="0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 0" result=${out + "i"} />
      <feComponentTransfer in=${out + "i"} result=${out}>
        <feFuncR type="table" tableValues=${ch(0)} /><feFuncG type="table" tableValues=${ch(1)} /><feFuncB type="table" tableValues=${ch(2)} />
        <feFuncA type="linear" slope=${o} />
      </feComponentTransfer>`;
  }
  return svg`<feFlood flood-color=${String(param(e, colorKey))} flood-opacity=${o} result=${out + "c"} />
    <feComposite in=${out + "c"} in2=${mask} operator="in" result=${out} />`;
}

/** A filter element, big enough for effects that reach past the layer. */
const filterEl = (id: string, body: unknown, pad = 50) =>
  svg`<filter id=${id} x=${`-${pad}%`} y=${`-${pad}%`} width=${`${100 + 2 * pad}%`} height=${`${100 + 2 * pad}%`} color-interpolation-filters="sRGB">${body}</filter>`;

/** The drop shadow alone (no layer), as mask then colour: used by the layer filter and the blended copy. */
function dropShadowBody(e: Effect) {
  const [dx, dy] = shadowOffset(e);
  const size = shadowSize(e);
  const spread = Math.min(100, num(param(e, "spread"))) / 100;
  return svg`${spread > 0 ? svg`<feMorphology in="SourceAlpha" operator="dilate" radius=${(size * spread) / 2} result="sp" />` : svg`<feComponentTransfer in="SourceAlpha" result="sp"><feFuncA type="identity" /></feComponentTransfer>`}
    <feGaussianBlur in="sp" stdDeviation=${(size * (1 - spread)) / 2} result="b" />
    <feOffset in="b" dx=${dx} dy=${dy} result="o" />
    ${contourOn("o", e, "oc")}
    ${noiseOn("oc", num(param(e, "noise")), "on")}
    ${paint("on", e, "sh")}`;
}

/** The outer glow alone. */
function outerGlowBody(e: Effect) {
  const size = num(param(e, "size"));
  const spread = Math.min(100, num(param(e, "spread"))) / 100;
  const precise = param(e, "technique") === "precise";
  return svg`${precise || spread > 0
      ? svg`<feMorphology in="SourceAlpha" operator="dilate" radius=${precise ? size * Math.max(spread, 0.5) : (size * spread) / 2} result="sp" />`
      : svg`<feComponentTransfer in="SourceAlpha" result="sp"><feFuncA type="identity" /></feComponentTransfer>`}
    <feGaussianBlur in="sp" stdDeviation=${precise ? Math.max(0.5, (size * (1 - Math.max(spread, 0.5))) / 2) : (size * (1 - spread)) / 2} result="b" />
    ${contourOn("b", e, "bc")}
    ${noiseOn("bc", num(param(e, "noise")), "bn")}
    ${paint("bn", e, "sh")}`;
}

/** The stroke ring for its position, painted. */
function strokeBody(e: Effect, size: { width: number; height: number } | undefined) {
  const r = num(param(e, "size"));
  const pos = String(param(e, "position"));
  const ring =
    pos === "inside"
      ? svg`<feMorphology in="SourceAlpha" operator="erode" radius=${r} result="er" /><feComposite in="SourceAlpha" in2="er" operator="out" result="ring" />`
      : pos === "center"
        ? svg`<feMorphology in="SourceAlpha" operator="dilate" radius=${r / 2} result="di" /><feMorphology in="SourceAlpha" operator="erode" radius=${r / 2} result="er" />
            <feComposite in="di" in2="er" operator="out" result="ring" />`
        : svg`<feMorphology in="SourceAlpha" operator="dilate" radius=${r} result="di" /><feComposite in="di" in2="SourceAlpha" operator="out" result="ring" />`;
  const grad = (e.fill ?? "color") === "gradient" && e.gradient;
  return svg`${ring}
    ${grad
      ? svg`<feImage href=${gradientImage(e.gradient as GradientConfig, size?.width || 100, size?.height || 100)} x="0" y="0" width=${size?.width || 100} height=${size?.height || 100} preserveAspectRatio="none" result="gi" />
          <feComponentTransfer in="gi" result="gio"><feFuncA type="linear" slope=${num(param(e, "opacity"))} /></feComponentTransfer>
          <feComposite in="gio" in2="ring" operator="in" result="sh" />`
      : paint("ring", e, "sh")}`;
}

/** The SVG filter for an outer effect drawn on its own (no layer pixels), for its blended copy. */
export function ghostSvg(e: Effect, id: string, size?: { width: number; height: number }): SVGTemplateResult | undefined {
  switch (e.type) {
    case "drop_shadow":
      return filterEl(id, dropShadowBody(e));
    case "outer_glow":
      return filterEl(id, outerGlowBody(e));
    case "stroke":
      return filterEl(id, svg`${strokeBody({ ...e, position: param(e, "position") === "inside" ? "outside" : param(e, "position") }, size)}<feComposite in="sh" in2="SourceAlpha" operator="out" />`);
    default:
      return undefined;
  }
}

/** Highlight and shadow masks of a bevel: lit surface brighter or darker than flat ground. */
function bevelBody(e: Effect, size: { width: number; height: number } | undefined) {
  const n = (k: string) => num(param(e, k));
  const style = String(param(e, "style"));
  const tech = String(param(e, "technique"));
  const sz = Math.max(0.5, n("size"));
  const alt = Math.max(1, Math.min(89, n("altitude")));
  const flat = Math.sin((alt * Math.PI) / 180);
  const inner = style === "inner";
  const outer = style === "outer";
  const half = inner || outer ? sz : sz / 2;
  // The height map: smooth = blurred edge; chisel = straight ramps (steps of grow/shrink, averaged).
  let height;
  if (tech === "smooth") {
    height = svg`<feGaussianBlur in="SourceAlpha" stdDeviation=${half / 2} result="h0" />`;
  } else {
    const steps = 8;
    const parts = [];
    for (let k = 0; k < steps; k++) {
      const r = (half * (k + 0.5)) / steps;
      parts.push(svg`<feMorphology in="SourceAlpha" operator=${outer ? "dilate" : inner ? "erode" : k % 2 ? "dilate" : "erode"} radius=${r} result=${`m${k}`} />`);
    }
    // Averages the steps pairwise, then with the outline itself: a straight ramp.
    height = svg`${parts}
      <feComposite in="m0" in2="m1" operator="arithmetic" k2="0.5" k3="0.5" result="a0" />
      <feComposite in="m2" in2="m3" operator="arithmetic" k2="0.5" k3="0.5" result="a1" />
      <feComposite in="m4" in2="m5" operator="arithmetic" k2="0.5" k3="0.5" result="a2" />
      <feComposite in="m6" in2="m7" operator="arithmetic" k2="0.5" k3="0.5" result="a3" />
      <feComposite in="a0" in2="a1" operator="arithmetic" k2="0.5" k3="0.5" result="b0" />
      <feComposite in="a2" in2="a3" operator="arithmetic" k2="0.5" k3="0.5" result="b1" />
      <feComposite in="b0" in2="b1" operator="arithmetic" k2="0.5" k3="0.5" result="b2" />
      <feComposite in="b2" in2="SourceAlpha" operator="arithmetic" k2="0.9" k3="0.1" result="hc" />
      <feGaussianBlur in="hc" stdDeviation=${tech === "chisel_hard" ? Math.max(0.6, half / 16) : Math.max(1.2, half / 6)} result="h0" />`;
  }
  const pillow = style === "pillow";
  const down = param(e, "direction") === "down";
  const tex = String(e.texture ?? "");
  const tile = Math.max(4, 64 * (n("texture_scale") || 100) / 100);
  const region =
    inner ? svg`<feComponentTransfer in="SourceAlpha" result="rg"><feFuncA type="identity" /></feComponentTransfer>`
      : svg`<feMorphology in="SourceAlpha" operator="dilate" radius=${sz} result="rg" />`;
  return svg`${height}
    ${contourOn("h0", e, "h1")}
    ${pillow ? svg`<feComponentTransfer in="h1" result="h2"><feFuncA type="table" tableValues="1 0 1" /></feComponentTransfer>` : svg`<feComponentTransfer in="h1" result="h2"><feFuncA type="identity" /></feComponentTransfer>`}
    ${tex
      ? svg`<feImage href=${tex} x="0" y="0" width=${tile} height=${tile} preserveAspectRatio="none" result="tx0" /><feTile in="tx0" result="tx1" />
          <feColorMatrix in="tx1" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.3 0.59 0.11 0 0" result="tx2" />
          <feComposite in="h2" in2="tx2" operator="arithmetic" k2="1" k3=${(n("texture_depth") || 100) / 1000} k4=${-(n("texture_depth") || 100) / 2000} result="h3" />`
      : svg`<feComponentTransfer in="h2" result="h3"><feFuncA type="identity" /></feComponentTransfer>`}
    ${down ? svg`<feComponentTransfer in="h3" result="hh"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>` : svg`<feComponentTransfer in="h3" result="hh"><feFuncA type="identity" /></feComponentTransfer>`}
    <feDiffuseLighting in="hh" surfaceScale=${(sz * (n("depth") || 100)) / 100} diffuseConstant="1" lighting-color="#ffffff" result="lit">
      <feDistantLight azimuth=${-n("angle")} elevation=${alt} />
    </feDiffuseLighting>
    <feColorMatrix in="lit" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="la" />
    <feComponentTransfer in="la" result="hm0"><feFuncA type="linear" slope=${2.2 / (1 - flat + 0.001)} intercept=${(-2.2 * flat) / (1 - flat + 0.001)} /></feComponentTransfer>
    <feComponentTransfer in="la" result="sm0"><feFuncA type="linear" slope=${-1 / flat} intercept="1" /></feComponentTransfer>
    ${contourOn("hm0", e, "hm1", "gloss")}
    ${contourOn("sm0", e, "sm1", "gloss")}
    <feGaussianBlur in="hm1" stdDeviation=${n("soften") / 2} result="hm2" />
    <feGaussianBlur in="sm1" stdDeviation=${n("soften") / 2} result="sm2" />
    ${region}
    ${style === "stroke" ? svg`<feComposite in="rg" in2="SourceAlpha" operator="out" result="rg2" />` : svg`<feComponentTransfer in="rg" result="rg2"><feFuncA type="identity" /></feComponentTransfer>`}
    <feComposite in="hm2" in2="rg2" operator="in" result="hm" />
    <feComposite in="sm2" in2="rg2" operator="in" result="sm" />
    <feFlood flood-color=${String(param(e, "highlight"))} flood-opacity=${n("highlight_opacity")} result="hc0" />
    <feComposite in="hc0" in2="hm" operator="in" result="hi" />
    <feFlood flood-color=${String(param(e, "shadow"))} flood-opacity=${n("shadow_opacity")} result="sc0" />
    <feComposite in="sc0" in2="sm" operator="in" result="lo" />
    <feBlend in="lo" in2="SourceGraphic" mode=${String(param(e, "shadow_mode"))} result="b1" />
    <feBlend in="hi" in2="b1" mode=${String(param(e, "highlight_mode"))} result="b2" />
    ${inner
      ? svg`<feComposite in="b2" in2="SourceAlpha" operator="in" />`
      : svg`<feMerge result="all"><feMergeNode in="SourceGraphic" /><feMergeNode in="rg2" /></feMerge>
          <feComposite in="b2" in2="all" operator="in" />`}
    ${size ? nothing : nothing}`;
}

/** The SVG <filter> for an SVG-drawn effect. */
export function effectSvg(e: Effect, id: string, size?: { width: number; height: number }): SVGTemplateResult | undefined {
  const n = (k: string) => num(param(e, k));
  const c = (k: string) => String(param(e, k));
  switch (e.type) {
    case "drop_shadow":
      if (plainOuter(e)) return undefined;
      return filterEl(id, svg`${dropShadowBody(e)}<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`);
    case "outer_glow":
      if (plainOuter(e)) return undefined;
      return filterEl(id, svg`${outerGlowBody(e)}<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`);
    case "inner_shadow": {
      const [dx, dy] = shadowOffset(e);
      const sz = shadowSize(e);
      const choke = Math.min(100, n("choke")) / 100;
      return filterEl(id, svg`
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        ${choke > 0 ? svg`<feMorphology in="inv" operator="dilate" radius=${(sz * choke) / 2} result="ch" />` : svg`<feComponentTransfer in="inv" result="ch"><feFuncA type="identity" /></feComponentTransfer>`}
        <feOffset in="ch" dx=${dx} dy=${dy} result="off" />
        <feGaussianBlur in="off" stdDeviation=${(sz * (1 - choke)) / 2} result="b" />
        ${contourOn("b", e, "bc")}
        ${noiseOn("bc", n("noise"), "bn")}
        ${paint("bn", e, "sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${over("inner", e.blend)}`, 20);
    }
    case "inner_glow": {
      const sz = n("size");
      const choke = Math.min(100, n("choke")) / 100;
      const precise = param(e, "technique") === "precise";
      const centre = param(e, "source") === "center";
      return filterEl(id, svg`
        ${centre
          ? svg`<feMorphology in="SourceAlpha" operator="erode" radius=${sz / 2} result="ch" />`
          : svg`<feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
              ${choke > 0 || precise ? svg`<feMorphology in="inv" operator="dilate" radius=${precise ? sz * Math.max(choke, 0.5) : (sz * choke) / 2} result="ch" />` : svg`<feComponentTransfer in="inv" result="ch"><feFuncA type="identity" /></feComponentTransfer>`}`}
        <feGaussianBlur in="ch" stdDeviation=${precise ? Math.max(0.5, (sz * (1 - Math.max(choke, 0.5))) / 2) : (sz * (1 - choke)) / 2} result="b" />
        ${contourOn("b", e, "bc")}
        ${noiseOn("bc", n("noise"), "bn")}
        ${paint("bn", e, "sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${over("inner", e.blend)}`, 20);
    }
    case "stroke": {
      const pos = String(param(e, "position"));
      return filterEl(id, svg`${strokeBody(e, size)}
        ${pos === "outside"
          ? svg`<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`
          : e.blend && e.blend !== "normal"
            ? svg`<feBlend in="sh" in2="SourceGraphic" mode=${String(e.blend)} result="bl" /><feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="bl" /></feMerge>`
            : svg`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="sh" /></feMerge>`}`, 20);
    }
    case "dominant_color":
    case "color_overlay":
      return svg`<filter id=${id} color-interpolation-filters="sRGB">
        <feFlood flood-color=${c(e.type === "dominant_color" ? "fallback" : "color")} flood-opacity=${n("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        ${over("o", e.blend)}
      </filter>`;
    case "gradient_overlay":
      return svg`<filter id=${id} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${gradientImage(overlayGradient(e), size?.width || 100, size?.height || 100, { shape: String(e.shape ?? ""), reverse: !!e.reverse, scale: e.scale === undefined ? 100 : n("scale") })} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${n("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        ${over("o", e.blend)}
      </filter>`;
    case "pattern_overlay": {
      const url = String(e.url ?? "");
      if (!url) return svg`<filter id=${id}><feMerge><feMergeNode in="SourceGraphic" /></feMerge></filter>`;
      const t = Math.max(4, n("tile"));
      return svg`<filter id=${id} x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feImage href=${url} x="0" y="0" width=${t} height=${t} preserveAspectRatio="xMidYMid slice" result="p0" />
        <feTile in="p0" result="p1" />
        <feComponentTransfer in="p1" result="p2"><feFuncA type="linear" slope=${n("opacity")} /></feComponentTransfer>
        <feComposite in="p2" in2="SourceAlpha" operator="in" result="o" />
        ${over("o", e.blend)}
      </filter>`;
    }
    case "satin": {
      const a = (n("angle") * Math.PI) / 180;
      const d = n("distance") / 2;
      const dx = Math.cos(a) * d;
      const dy = -Math.sin(a) * d;
      return filterEl(id, svg`
        <feOffset in="SourceAlpha" dx=${dx} dy=${dy} result="a1" />
        <feOffset in="SourceAlpha" dx=${-dx} dy=${-dy} result="a2" />
        <feComposite in="a1" in2="a2" operator="arithmetic" k2="1" k3="-1" result="d1" />
        <feComposite in="a2" in2="a1" operator="arithmetic" k2="1" k3="-1" result="d2" />
        <feComposite in="d1" in2="d2" operator="arithmetic" k2="1" k3="1" result="dd" />
        <feGaussianBlur in="dd" stdDeviation=${n("size") / 2} result="b" />
        ${contourOn("b", e, "bc", "contour", flag(e, "invert"))}
        ${paint("bc", e, "sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${over("inner", e.blend ?? "multiply")}`, 10);
    }
    case "bevel_emboss":
      if (!e.style)
        // Older bevels keep their look.
        return svg`<filter id=${id} color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation=${n("size")} result="b" />
          <feSpecularLighting in="b" surfaceScale=${num(e.depth ?? 3)} specularConstant="1" specularExponent="18" lighting-color=${c("highlight")} result="spec">
            <feDistantLight azimuth=${n("angle")} elevation=${n("altitude")} />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
          <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${num(e.opacity ?? 0.8)} /></feComponentTransfer>
          ${e.blend && e.blend !== "normal" ? over("sio", e.blend) : svg`<feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />`}
        </filter>`;
      return filterEl(id, bevelBody(e, size), 20);
    default:
      return undefined;
  }
}

/**
 * The layer's effects in order. Older single settings (shadow, blur, backdrop_blur, tint) become effects
 * when the layer has no `effects` list yet, so existing configs keep working.
 */
export function layerEffects(s: {
  effects?: Effect[];
  shadow?: unknown;
  blur?: Length;
  backdrop_blur?: Length;
  tint?: unknown;
}): Effect[] {
  // A tint (a plain colour; a live one is a colour by the time it is drawn) is a colour overlay at the top of the
  // stack, so it still shows with other effects: both used to write `filter`, and the effects list won.
  const tint: Effect[] = typeof s.tint === "string" && s.tint ? [{ type: "color_overlay", color: s.tint, opacity: 1 }] : [];
  if (Array.isArray(s.effects)) return tint.length ? [...tint, ...s.effects] : s.effects;
  const out: Effect[] = [...tint];
  if (s.blur !== undefined && num(s.blur) !== 0) out.push({ type: "blur", amount: num(s.blur) });
  const sh = s.shadow as { x?: Length; y?: Length; blur?: Length; color?: string } | string | undefined;
  if (sh && sh !== "none") {
    if (typeof sh === "string") out.push({ type: "drop_shadow", css: sh });
    else out.push({ type: "drop_shadow", x: num(sh.x ?? 0), y: num(sh.y ?? 4), blur: num(sh.blur ?? 8), color: sh.color ?? "rgba(0,0,0,0.4)" });
  }
  if (s.backdrop_blur !== undefined && num(s.backdrop_blur) !== 0) out.push({ type: "backdrop_blur", amount: num(s.backdrop_blur) });
  return out;
}
