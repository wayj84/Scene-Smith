/**
 * Finishing a crop: the layer's box shrinks to the part that shows, and the content keeps its size and place by
 * reaching past the box (`bleed`). Opening Crop again turns it back into a crop of the whole content.
 */
import { fromPx, unitOf, type Rect } from "./geometry";
import { originOf } from "./style";
import type { LayerConfig } from "./types";

type Sides = { top?: number; right?: number; bottom?: number; left?: number };
const sides = (s: Sides | undefined) => [s?.top, s?.right, s?.bottom, s?.left].map((n) => Math.max(0, Number(n) || 0) / 100);
const r2 = (n: number) => Math.round(n * 100) / 100;
const tidy = (s: Sides): Sides | undefined => {
  const out: Sides = {};
  for (const k of ["top", "right", "bottom", "left"] as const) if (s[k]! > 0.004) out[k] = r2(s[k]!);
  return Object.keys(out).length ? out : undefined;
};

/** Whether a layer's crop can be finished this way (a box with a fixed size, not a folder or shared space). */
export function canFinishCrop(l: LayerConfig | undefined): boolean {
  return !!l && !l.folder && !l.share && unitOf(l.height as never, "auto") !== "auto" && typeof l.x !== "object" && typeof l.y !== "object" && typeof l.width !== "object";
}

/**
 * Moves a box so the content on screen stays put when the box changes: a turned layer turns around its anchor,
 * which moves with the box.
 */
function keepTurned(l: LayerConfig, from: Rect, to: Rect): [number, number] {
  const rad = ((Number(l.rotation) || 0) * Math.PI) / 180;
  if (!rad) return [0, 0];
  const og = originOf(l.origin);
  const px = from.left + (from.width * og.x) / 100 - (to.left + (to.width * og.x) / 100);
  const py = from.top + (from.height * og.y) / 100 - (to.top + (to.height * og.y) / 100);
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [px - (px * c - py * s), py - (px * s + py * c)];
}

function place(l: LayerConfig, box: Rect, W: number, H: number): Partial<LayerConfig> {
  return {
    x: fromPx(box.left, W, l.x as never),
    y: fromPx(box.top, H, l.y as never),
    width: fromPx(box.width, W, (l.width ?? "100%") as never),
    height: fromPx(box.height, H, l.height as never),
  };
}

/** The whole content's box (canvas px) for a layer whose box is `rect`. */
export function contentRect(l: LayerConfig, rect: Rect): Rect {
  const [t, r, b, lf] = sides(l.bleed);
  return { left: rect.left - lf * rect.width, top: rect.top - t * rect.height, width: rect.width * (1 + lf + r), height: rect.height * (1 + t + b) };
}

/** Finishing a crop: the box becomes the cropped part. Undefined when there is nothing to do. */
export function finishCrop(l: LayerConfig, rect: Rect, W: number, H: number): Partial<LayerConfig> | undefined {
  if (!canFinishCrop(l) || !rect.width || !rect.height) return undefined;
  const [ct, cr, cb, cl] = sides(l.crop);
  if (!(ct || cr || cb || cl)) return undefined;
  const C = contentRect(l, rect);
  let B: Rect = { left: rect.left + cl * rect.width, top: rect.top + ct * rect.height, width: rect.width * (1 - cl - cr), height: rect.height * (1 - ct - cb) };
  if (B.width < 1 || B.height < 1) return undefined;
  const [dx, dy] = keepTurned(l, rect, B);
  B = { ...B, left: B.left + dx, top: B.top + dy };
  const C2 = { ...C, left: C.left + dx, top: C.top + dy };
  const bleed = tidy({
    left: ((B.left - C2.left) / B.width) * 100,
    top: ((B.top - C2.top) / B.height) * 100,
    right: ((C2.left + C2.width - (B.left + B.width)) / B.width) * 100,
    bottom: ((C2.top + C2.height - (B.top + B.height)) / B.height) * 100,
  });
  return { ...place(l, B, W, H), crop: undefined, bleed };
}

/** Where the box goes when it holds the whole content again (a turned layer's box moves so nothing moves on screen). */
export function wholeRect(l: LayerConfig, rect: Rect): Rect {
  const C = contentRect(l, rect);
  const [dx, dy] = keepTurned(l, rect, C);
  return { ...C, left: C.left + dx, top: C.top + dy };
}

/** Opening Crop on a finished crop: the box is the whole content again, with the hidden part as a crop. */
export function openCrop(l: LayerConfig, rect: Rect, W: number, H: number): Partial<LayerConfig> | undefined {
  if (!l.bleed || !canFinishCrop(l) || !rect.width || !rect.height) return undefined;
  const C0 = contentRect(l, rect);
  const C = wholeRect(l, rect);
  const dx = C.left - C0.left;
  const dy = C.top - C0.top;
  const B = { ...rect, left: rect.left + dx, top: rect.top + dy };
  const [ct, cr, cb, cl] = sides(l.crop);
  // A crop already on the finished box is kept, measured on the whole content now.
  const crop = tidy({
    top: ((B.top + ct * B.height - C.top) / C.height) * 100,
    left: ((B.left + cl * B.width - C.left) / C.width) * 100,
    bottom: ((C.top + C.height - (B.top + B.height - cb * B.height)) / C.height) * 100,
    right: ((C.left + C.width - (B.left + B.width - cr * B.width)) / C.width) * 100,
  });
  return { ...place(l, C, W, H), crop, bleed: undefined };
}
