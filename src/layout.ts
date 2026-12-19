import type { LayerCardConfig, LayerConfig, LayerSettings } from "./types";

/** Settings a device layout can change. */
export const LAYOUT_KEYS = ["x", "y", "width", "height", "rotation", "hidden"] as const;

/** While a device layout is being edited, position and size changes go into that layout. */
export function routeLayout(l: LayerConfig | undefined, patch: Partial<LayerConfig>, layout: string | undefined): Partial<LayerConfig> {
  if (!layout || !l) return patch;
  const geom: Record<string, unknown> = {};
  const rest: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(patch)) ((LAYOUT_KEYS as readonly string[]).includes(k) ? geom : rest)[k] = v;
  if (!Object.keys(geom).length) return patch;
  const cur = { ...(l.layouts?.[layout] ?? {}), ...geom } as Record<string, unknown>;
  for (const k of Object.keys(cur)) if (cur[k] === undefined) delete cur[k];
  return { ...rest, layouts: { ...(l.layouts ?? {}), [layout]: cur as LayerSettings } } as Partial<LayerConfig>;
}

/** The layer as a layout sees it: the layout's own position and size over the default ones. */
export function inLayout(l: LayerConfig, layout: string | undefined): LayerConfig {
  const g = layout ? l.layouts?.[layout] : undefined;
  return g ? ({ ...l, ...g } as LayerConfig) : l;
}

/** Settings a scene can change (Magic Move). */
export const SCENE_KEYS = ["x", "y", "width", "height", "rotation", "opacity", "hidden", "background", "color", "radius", "blur"] as const;

/** While a scene is being edited, changes to the settings a scene holds go into that scene. */
export function routeScene(l: LayerConfig | undefined, patch: Partial<LayerConfig>, scene: string | undefined): Partial<LayerConfig> {
  if (!scene || !l) return patch;
  const own: Record<string, unknown> = {};
  const rest: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(patch)) ((SCENE_KEYS as readonly string[]).includes(k) ? own : rest)[k] = v;
  if (!Object.keys(own).length) return patch;
  const cur = { ...(l.scenes?.[scene] ?? {}), ...own } as Record<string, unknown>;
  for (const k of Object.keys(cur)) if (cur[k] === undefined) delete cur[k];
  const next = { ...(l.scenes ?? {}), [scene]: cur } as NonNullable<LayerConfig["scenes"]>;
  if (!Object.keys(cur).length) delete next[scene];
  return { ...rest, scenes: Object.keys(next).length ? next : undefined } as Partial<LayerConfig>;
}

/** The layer as a scene sees it. */
export function inScene(l: LayerConfig, scene: string | undefined): LayerConfig {
  const g = scene ? l.scenes?.[scene] : undefined;
  return g ? ({ ...l, ...g } as LayerConfig) : l;
}

/** Settings a state (conditional override) can hold, and which editing it routes there. */
export const STATE_KEYS = [
  "x", "y", "width", "height", "rotation", "opacity", "hidden", "background", "background_gradient", "background_image", "background_opacity",
  "color", "tint", "effects", "shadow", "blur", "backdrop_blur", "blend_mode", "radius", "mask", "skew_x", "skew_y", "warp", "crop",
  "transition", "animation", "origin", "font", "font_scale", "bleed", "auto_color", "text_shadow", "interactive", "overflow", "css",
  "flip_x", "flip_y", "shape", "text", "picture",
] as const;

/** While a layer's state is being edited, changes to what a state can hold go into that state. */
export function routeRule(l: LayerConfig | undefined, patch: Partial<LayerConfig>, rule: number | undefined): Partial<LayerConfig> {
  if (rule === undefined || rule < 0 || !l?.overrides?.[rule]) return patch;
  const own: Record<string, unknown> = {};
  const rest: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(patch)) ((STATE_KEYS as readonly string[]).includes(k) ? own : rest)[k] = v;
  if (!Object.keys(own).length) return patch;
  // A shape, text or picture changed in a state keeps only what differs from the layer's own.
  for (const k of ["shape", "text", "picture"] as const) {
    const v = own[k] as Record<string, unknown> | undefined;
    const base = l[k] as Record<string, unknown> | undefined;
    if (!v || !base) continue;
    const diff: Record<string, unknown> = {};
    for (const [kk, vv] of Object.entries(v)) if (JSON.stringify(vv) !== JSON.stringify(base[kk])) diff[kk] = vv;
    own[k] = Object.keys(diff).length ? diff : undefined;
  }
  const set = { ...(l.overrides[rule].set ?? {}), ...own } as Record<string, unknown>;
  for (const k of Object.keys(set)) if (set[k] === undefined) delete set[k];
  const overrides = l.overrides.map((o, j) => (j === rule ? { ...o, set: set as LayerSettings } : o));
  return { ...rest, overrides } as Partial<LayerConfig>;
}

/** The layer as one of its states sees it: the state's settings over the layer's own. */
export function inRule(l: LayerConfig, rule: number | undefined): LayerConfig {
  const o = rule !== undefined && rule >= 0 ? l.overrides?.[rule] : undefined;
  if (!o?.set) return l;
  const out = { ...l, ...o.set } as LayerConfig;
  // A state's shape, text or picture holds only what it changes.
  for (const k of ["shape", "text", "picture"] as const)
    if (o.set[k] && l[k]) (out as Record<string, unknown>)[k] = { ...l[k], ...o.set[k] };
  return out;
}

/** The design size for a layout (its own, or the card's). */
export function designFor(c: LayerCardConfig, layout: string | undefined): LayerCardConfig["design"] {
  const own = layout ? c.layouts?.find((x) => x.id === layout)?.design : undefined;
  const d = own && own.width > 0 && own.height > 0 ? own : c.design;
  // Scrolling pages: the canvas is that many screens tall; `height` stays one screen.
  const n = Math.max(1, Math.round(Number(d?.pages) || 1));
  const a = Math.max(1, Math.round(Number(d?.pages_across) || 1));
  return d && (n > 1 || a > 1) ? { ...d, height: d.height * n, width: d.width * a, pages: n, pages_across: a } : d;
}

/** One screen of a design: its width before extra pages across. */
export function pageWidth(d: LayerCardConfig["design"]): number {
  if (!d) return 0;
  return d.width / Math.max(1, Math.round(Number(d.pages_across) || 1));
}

/** One screen of a design: its height before extra pages. */
export function pageHeight(d: LayerCardConfig["design"]): number {
  if (!d) return 0;
  const n = Math.max(1, Math.round(Number(d.pages) || 1));
  return d.height / n;
}

/** Moves a % position or size so it stays in place when the canvas goes from `from` to `to` pages tall. */
export function rescaleY(v: unknown, from: number, to: number): unknown {
  if (typeof v === "number") return Math.round(((v * from) / to) * 100) / 100;
  if (typeof v === "string" && /^-?[\d.]+%$/.test(v.trim())) return `${Math.round(((parseFloat(v) * from) / to) * 100) / 100}%`;
  return v;
}

/** Ids of folders and shared spaces, to their index. */
export function containers(layers: LayerConfig[]): Map<string, number> {
  const m = new Map<string, number>();
  layers.forEach((l, i) => {
    if (l.id && (l.folder || l.share)) m.set(l.id, i);
  });
  return m;
}

/** Children of each container, in list order; layers whose parent is missing are top level. */
export function layerTree(layers: LayerConfig[]): { top: number[]; kids: Map<number, number[]> } {
  const ids = containers(layers);
  const top: number[] = [];
  const kids = new Map<number, number[]>();
  layers.forEach((l, i) => {
    const p = l.parent !== undefined ? ids.get(l.parent) : undefined;
    // A container can't sit inside itself or a shared space inside a shared space.
    if (p === undefined || p === i || (l.share && layers[p].share)) top.push(i);
    else {
      const arr = kids.get(p) ?? [];
      arr.push(i);
      kids.set(p, arr);
    }
  });
  // Containers nested in a loop (A in B, B in A) would vanish; put them back at the top.
  const seen = new Set<number>();
  const walk = (i: number) => {
    if (seen.has(i)) return;
    seen.add(i);
    for (const k of kids.get(i) ?? []) walk(k);
  };
  top.forEach(walk);
  layers.forEach((_, i) => {
    if (!seen.has(i)) {
      // Lift it out of the loop: drop it from its parent's children and put it at the top.
      for (const [p, arr] of kids) if (arr.includes(i)) kids.set(p, arr.filter((k) => k !== i));
      top.push(i);
      walk(i);
    }
  });
  top.sort((a, b) => a - b);
  return { top, kids };
}

/** Every layer inside a container, at any depth. */
export function descendants(layers: LayerConfig[], i: number): number[] {
  const { kids } = layerTree(layers);
  const out: number[] = [];
  const walk = (j: number) => {
    for (const k of kids.get(j) ?? []) {
      if (out.includes(k) || k === i) continue;
      out.push(k);
      walk(k);
    }
  };
  walk(i);
  return out;
}

let idn = 0;
export function newId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${(++idn).toString(36)}`;
}

/** Projective transform for Free Transform: maps the layer's box (w × h) onto the quad its corners were dragged to. */
export function warpMatrix(w: number, h: number, warp: number[]): string | undefined {
  if (!w || !h || !warp || warp.length < 8 || !warp.some((n) => Number(n))) return undefined;
  const o = warp.map((n) => Number(n) || 0);
  const x0 = (o[0] / 100) * w, y0 = (o[1] / 100) * h;
  const x1 = w + (o[2] / 100) * w, y1 = (o[3] / 100) * h;
  const x2 = w + (o[4] / 100) * w, y2 = h + (o[5] / 100) * h;
  const x3 = (o[6] / 100) * w, y3 = h + (o[7] / 100) * h;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2;
  const den = dx1 * dy2 - dx2 * dy1;
  if (!den) return undefined;
  const g = (sx * dy2 - dx2 * sy) / den;
  const hh = (dx1 * sy - sx * dy1) / den;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + hh * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + hh * y3;
  const f = (n: number) => Number(n.toFixed(8));
  return `matrix3d(${f(a / w)}, ${f(d / w)}, 0, ${f(g / w)}, ${f(b / h)}, ${f(e / h)}, 0, ${f(hh / h)}, 0, 0, 1, 0, ${f(x0)}, ${f(y0)}, 0, 1)`;
}

/** Scales a % position or size by `k` (px and other units stay as they are). */
function scalePct(v: unknown, k: number): unknown {
  if (k === 1) return v;
  if (typeof v === "number") return Math.round(v * k * 100) / 100;
  if (typeof v === "string" && /^-?[\d.]+%$/.test(v.trim())) return `${Math.round(parseFloat(v) * k * 100) / 100}%`;
  return v;
}

function scaleGeo<T extends Record<string, unknown>>(g: T, sx: number, sy: number): T {
  const out = { ...g } as Record<string, unknown>;
  for (const k of ["x", "width"]) if (out[k] !== undefined) out[k] = scalePct(out[k], sx);
  for (const k of ["y", "height"]) if (out[k] !== undefined) out[k] = scalePct(out[k], sy);
  return out as T;
}

/**
 * The canvas changes size from `from` to `to` (px): every layer keeps its place and size in px, anchored at the
 * top-left, instead of stretching with its % values. With `layout`, only that device layout's canvas changed.
 * Layouts with a canvas of their own keep the old values when the main canvas changes.
 */
export function keepInPlace(
  c: LayerCardConfig,
  from: { width: number; height: number },
  to: { width: number; height: number },
  layout?: string,
): LayerConfig[] {
  const sx = from.width / to.width;
  const sy = from.height / to.height;
  const layers = c.layers ?? [];
  if (!(sx > 0) || !(sy > 0) || (sx === 1 && sy === 1)) return layers;
  const own = new Set((c.layouts ?? []).filter((x) => x.design && x.design.width > 0 && x.design.height > 0).map((x) => x.id));
  const GEO = ["x", "y", "width", "height"] as const;
  const byId = new Map(layers.filter((l) => l.id).map((l) => [l.id!, l]));
  // Layers inside a shared space are placed by it (rows, columns, turns), not on the canvas.
  const inShare = (l: LayerConfig): boolean => {
    const seen = new Set<string>();
    for (let p = l.parent ? byId.get(l.parent) : undefined; p && !seen.has(p.id!); p = p.parent ? byId.get(p.parent) : undefined) {
      seen.add(p.id!);
      if (p.share) return true;
    }
    return false;
  };
  return layers.map((l) => {
    if (l.folder || inShare(l)) return l;
    if (layout) {
      const g = inLayout(l, layout) as unknown as Record<string, unknown>;
      const set: Record<string, unknown> = { ...(l.layouts?.[layout] ?? {}) };
      for (const k of GEO) if (g[k] !== undefined) set[k] = g[k];
      return { ...l, layouts: { ...(l.layouts ?? {}), [layout]: scaleGeo(set, sx, sy) as LayerSettings } } as LayerConfig;
    }
    const next = scaleGeo(l as unknown as Record<string, unknown>, sx, sy) as unknown as LayerConfig;
    if (l.overrides) next.overrides = l.overrides.map((o) => (o.set ? { ...o, set: scaleGeo(o.set as Record<string, unknown>, sx, sy) as LayerSettings } : o));
    if (l.scenes) next.scenes = Object.fromEntries(Object.entries(l.scenes).map(([k, s]) => [k, scaleGeo(s as Record<string, unknown>, sx, sy)])) as LayerConfig["scenes"];
    if (l.layouts) {
      const keep: Record<string, LayerSettings> = {};
      for (const [id, g0] of Object.entries(l.layouts)) {
        const g = { ...(g0 ?? {}) } as Record<string, unknown>;
        if (own.has(id)) {
          // Measured against its own canvas: it keeps the main canvas's old values it was using.
          for (const k of GEO) if (g[k] === undefined && (l as unknown as Record<string, unknown>)[k] !== undefined) g[k] = (l as unknown as Record<string, unknown>)[k];
          keep[id] = g as LayerSettings;
        } else keep[id] = scaleGeo(g, sx, sy) as LayerSettings;
      }
      next.layouts = keep;
    } else if (own.size) {
      const keep: Record<string, LayerSettings> = {};
      for (const id of own) {
        const g: Record<string, unknown> = {};
        for (const k of GEO) if ((l as unknown as Record<string, unknown>)[k] !== undefined) g[k] = (l as unknown as Record<string, unknown>)[k];
        if (Object.keys(g).length) keep[id] = g as LayerSettings;
      }
      if (Object.keys(keep).length) next.layouts = keep;
    }
    return next;
  });
}
