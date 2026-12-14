import type { Length } from "./types";

export type Unit = "%" | "px" | "auto";

/** Which unit a config length uses. Bare numbers are percent. */
export function unitOf(v: Length | undefined, fallback: Unit = "%"): Unit {
  if (v === undefined || v === null || v === "") return fallback;
  if (typeof v === "number") return "%";
  const s = v.trim();
  if (s === "auto") return "auto";
  if (s.endsWith("px")) return "px";
  return "%";
}

const round = (n: number, step: number) => Math.round(n / step) * step;

/**
 * Converts a pixel amount to a config value in the same style as the original:
 * bare numbers stay numbers, "NN%" stays a string, px becomes "NNpx".
 * `basis` is the canvas width or height that % refers to.
 */
export function fromPx(px: number, basis: number, original: Length | undefined, unit?: Unit): Length {
  const u = unit ?? unitOf(original);
  if (u === "px" || basis <= 0) return `${Math.round(px)}px`;
  const pct = Number(round((px / basis) * 100, 0.1).toFixed(1));
  if (typeof original === "string" && original.trim().endsWith("%")) return `${pct}%`;
  return pct;
}

/** Converts a config value to pixels, given the canvas size it is relative to. */
export function toPxValue(v: Length | undefined, basis: number, auto = 0): number {
  if (v === undefined || v === null || v === "") return auto;
  if (typeof v === "number") return (v / 100) * basis;
  const s = v.trim();
  if (s === "auto") return auto;
  if (s.endsWith("px")) return parseFloat(s);
  return (parseFloat(s) / 100) * basis;
}

/** Converts a value to another unit, keeping its size on the current canvas. */
export function convertUnit(v: Length | undefined, to: Unit, basis: number, currentPx: number): Length {
  if (to === "auto") return "auto";
  const px = unitOf(v) === "auto" || v === undefined ? currentPx : toPxValue(v, basis, currentPx);
  if (to === "px") return `${Math.round(px)}px`;
  return Number(round((px / basis) * 100, 0.1).toFixed(1));
}

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Snaps a moving rect's edges and centre to targets (canvas edges, centre, other layers)
 * within `threshold` px. Returns the adjusted left/top and the guide lines that matched.
 */
export function snapRect(
  r: Rect,
  xTargets: number[],
  yTargets: number[],
  threshold: number,
): { left: number; top: number; guidesX: number[]; guidesY: number[] } {
  const best = (edges: number[], targets: number[]) => {
    let delta = 0;
    let dist = threshold + 1;
    let guide: number | undefined;
    for (const e of edges)
      for (const t of targets) {
        const d = Math.abs(t - e);
        if (d < dist) {
          dist = d;
          delta = t - e;
          guide = t;
        }
      }
    return dist <= threshold ? { delta, guide } : { delta: 0, guide: undefined };
  };
  const bx = best([r.left, r.left + r.width / 2, r.left + r.width], xTargets);
  const by = best([r.top, r.top + r.height / 2, r.top + r.height], yTargets);
  return {
    left: r.left + bx.delta,
    top: r.top + by.delta,
    guidesX: bx.guide === undefined ? [] : [bx.guide],
    guidesY: by.guide === undefined ? [] : [by.guide],
  };
}

/** Angle in degrees from the centre to a point, 0 = straight up, clockwise. */
export function angleFrom(cx: number, cy: number, px: number, py: number, snap?: number): number {
  let deg = (Math.atan2(py - cy, px - cx) * 180) / Math.PI + 90;
  if (deg > 180) deg -= 360;
  if (snap) deg = Math.round(deg / snap) * snap;
  return Math.round(deg);
}

/** Moves item `from` to position `to` in a copy of the list. */
export function moveItem<T>(list: T[], from: number, to: number): T[] {
  const out = [...list];
  const [it] = out.splice(from, 1);
  out.splice(Math.max(0, Math.min(out.length, to)), 0, it);
  return out;
}

export type AlignMode = "left" | "hcenter" | "right" | "top" | "vcenter" | "bottom";

/** New positions that line the rects up along one edge or centre of their combined bounds. */
export function alignRects(rects: Rect[], mode: AlignMode): Rect[] {
  if (!rects.length) return rects;
  const minL = Math.min(...rects.map((r) => r.left));
  const maxR = Math.max(...rects.map((r) => r.left + r.width));
  const minT = Math.min(...rects.map((r) => r.top));
  const maxB = Math.max(...rects.map((r) => r.top + r.height));
  return rects.map((r) => {
    switch (mode) {
      case "left": return { ...r, left: minL };
      case "right": return { ...r, left: maxR - r.width };
      case "hcenter": return { ...r, left: (minL + maxR) / 2 - r.width / 2 };
      case "top": return { ...r, top: minT };
      case "bottom": return { ...r, top: maxB - r.height };
      case "vcenter": return { ...r, top: (minT + maxB) / 2 - r.height / 2 };
    }
  });
}

/** Spreads the rects out so the gaps between them are equal; the outermost two stay put. */
export function distributeRects(rects: Rect[], axis: "x" | "y"): Rect[] {
  if (rects.length < 3) return rects;
  const pos = axis === "x" ? "left" : "top";
  const size = axis === "x" ? "width" : "height";
  const order = rects.map((r, i) => ({ r, i })).sort((a, b) => a.r[pos] - b.r[pos]);
  const first = order[0].r;
  const last = order[order.length - 1].r;
  const total = order.reduce((n, o) => n + o.r[size], 0);
  const gap = (last[pos] + last[size] - first[pos] - total) / (order.length - 1);
  const out = [...rects];
  let at = first[pos];
  for (const o of order) {
    out[o.i] = { ...o.r, [pos]: at };
    at += o.r[size] + gap;
  }
  return out;
}

/**
 * Moving a rotated layer's anchor point (transform-origin) would swing the layer to a new place on screen.
 * This is how far to move its top-left corner (canvas px) so it stays exactly where it is. `from` and `to` are
 * the anchor in % of the layer box.
 */
export function originShift(rect: { width: number; height: number }, deg: number, from: { x: number; y: number }, to: { x: number; y: number }): { dx: number; dy: number } {
  const rad = ((Number(deg) || 0) * Math.PI) / 180;
  if (!rad) return { dx: 0, dy: 0 };
  const Dx = ((from.x - to.x) / 100) * rect.width;
  const Dy = ((from.y - to.y) / 100) * rect.height;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return { dx: Dx - (Dx * c - Dy * s), dy: Dy - (Dx * s + Dy * c) };
}

/** A measurement drawn while dragging: a line between two boxes and the gap in px. */
export interface GapMark {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  text: string;
}

/**
 * Smart spacing while dragging: snaps the box so it sits halfway between its nearest neighbours, or so its gap
 * to a neighbour matches a gap already used between other boxes in the same row or column. Only an axis that
 * isn't already snapped (`lockX`/`lockY`) moves. Also returns the distances to the nearest boxes on each side.
 */
export function gapSnap(
  r: Rect,
  others: Rect[],
  threshold: number,
  lockX = false,
  lockY = false,
): { left: number; top: number; marks: GapMark[]; equalX?: number; equalY?: number } {
  const boxes = others.filter((o) => o.width > 0 && o.height > 0);
  const axis = (h: boolean, pos: number) => {
    // h: horizontal gaps (boxes in the same row); otherwise vertical (same column).
    const lo = (o: Rect) => (h ? o.left : o.top);
    const len = (o: Rect) => (h ? o.width : o.height);
    const crossLo = (o: Rect) => (h ? o.top : o.left);
    const crossLen = (o: Rect) => (h ? o.height : o.width);
    const size = len(r);
    const cLo = crossLo(r);
    const cHi = cLo + crossLen(r);
    const line = boxes.filter((o) => crossLo(o) < cHi && crossLo(o) + crossLen(o) > cLo);
    const before = (p: number) => line.filter((o) => lo(o) + len(o) <= p + 0.5).sort((a, b) => lo(b) + len(b) - (lo(a) + len(a)))[0];
    const after = (p: number) => line.filter((o) => lo(o) >= p + size - 0.5).sort((a, b) => lo(a) - lo(b))[0];
    // Gaps already used between neighbouring boxes in this row or column.
    const sorted = [...line].sort((a, b) => lo(a) - lo(b));
    const gaps: number[] = [];
    for (let k = 1; k < sorted.length; k++) {
      const g = lo(sorted[k]) - (lo(sorted[k - 1]) + len(sorted[k - 1]));
      if (g > 0.5) gaps.push(g);
    }
    let best = pos;
    let bestD = threshold + 1;
    let equal: number | undefined;
    const A = before(pos);
    const B = after(pos);
    const tryAt = (p: number, g: number) => {
      const d = Math.abs(p - pos);
      if (d < bestD) {
        bestD = d;
        best = p;
        equal = g;
      }
    };
    if (A && B) {
      const g = (lo(B) - (lo(A) + len(A)) - size) / 2;
      if (g > 0) tryAt(lo(A) + len(A) + g, g);
    }
    for (const g of gaps) {
      if (A) tryAt(lo(A) + len(A) + g, g);
      if (B) tryAt(lo(B) - g - size, g);
    }
    return bestD <= threshold ? { pos: best, equal } : { pos, equal: undefined };
  };
  const ax = lockX ? { pos: r.left, equal: undefined } : axis(true, r.left);
  const ay = lockY ? { pos: r.top, equal: undefined } : axis(false, r.top);
  const at: Rect = { ...r, left: ax.pos, top: ay.pos };
  const marks: GapMark[] = [];
  const near = (h: boolean) => {
    const cLo = h ? at.top : at.left;
    const cHi = cLo + (h ? at.height : at.width);
    const line = boxes.filter((o) => (h ? o.top : o.left) < cHi && (h ? o.top + o.height : o.left + o.width) > cLo);
    const lo = h ? at.left : at.top;
    const hi = lo + (h ? at.width : at.height);
    const A = line.filter((o) => (h ? o.left + o.width : o.top + o.height) <= lo + 0.5).sort((a, b) => (h ? b.left + b.width - a.left - a.width : b.top + b.height - a.top - a.height))[0];
    const B = line.filter((o) => (h ? o.left : o.top) >= hi - 0.5).sort((a, b) => (h ? a.left - b.left : a.top - b.top))[0];
    const mid = (o: Rect) => {
      const s = Math.max(cLo, h ? o.top : o.left);
      const e = Math.min(cHi, h ? o.top + o.height : o.left + o.width);
      return (s + e) / 2;
    };
    if (A) {
      const e = h ? A.left + A.width : A.top + A.height;
      const m = mid(A);
      if (lo - e >= 1) marks.push(h ? { x1: e, y1: m, x2: lo, y2: m, text: `${Math.round(lo - e)}` } : { x1: m, y1: e, x2: m, y2: lo, text: `${Math.round(lo - e)}` });
    }
    if (B) {
      const s = h ? B.left : B.top;
      const m = mid(B);
      if (s - hi >= 1) marks.push(h ? { x1: hi, y1: m, x2: s, y2: m, text: `${Math.round(s - hi)}` } : { x1: m, y1: hi, x2: m, y2: s, text: `${Math.round(s - hi)}` });
    }
  };
  near(true);
  near(false);
  return { left: ax.pos, top: ay.pos, marks, equalX: ax.equal, equalY: ay.equal };
}
