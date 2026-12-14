import { LitElement, css, html, nothing } from "lit";
import { angleFrom, fromPx, gapSnap, originShift, snapRect, unitOf, type GapMark, type Rect } from "./geometry";
import { originOf, originValue } from "./style";
import { descendants } from "./layout";
import type { LayerConfig, LayerSettings, ResolvedSettings } from "./types";
import type { GradientConfig } from "./shape";
import { layerEffects, overlayGradient } from "./effects";
import type { GradKey } from "./bus";

/** A layer as the overlay sees it: bound settings already replaced by their values, and which keys are bound. */
export type OverlayLayer = Omit<LayerConfig, keyof ResolvedSettings> & ResolvedSettings & { _bound?: string[] };

type Mode = "move" | "rotate" | "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
const HANDLES: Mode[] = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];

interface DragState {
  index: number;
  mode: Mode;
  startX: number;
  startY: number;
  rect: Rect;
  layer: OverlayLayer;
  pointerId: number;
  /** The rest of a multi-selection, moved by the same amount. */
  others: { index: number; rect: Rect; layer: OverlayLayer }[];
  /** Moved past the touch slop (a few pixels). */
  moved?: boolean;
  /** Finger moves this much per pixel: a drag away from the layer moves it finer (phone). */
  factor?: number;
  /** Rotating: the pointer's angle around the anchor when the drag started. */
  angle0?: number;
  /** Alt was held when the drag started: a click picks the next layer down, a drag moves a copy. */
  alt?: boolean;
  /** What was selected before this click, for Alt+click cycling. */
  prev?: number;
}

/**
 * Drag handles drawn over the card's canvas while it is being edited. Works in the canvas's own
 * (unscaled) pixels; `scale` converts pointer movement on screen back into canvas pixels.
 * Fires `lc-select` (detail: index) and `lc-patch` (detail: { index, patch, commit }).
 */
export class LayerCardOverlay extends LitElement {
  static properties = {
    layers: { attribute: false },
    rects: { attribute: false },
    W: { type: Number },
    H: { type: Number },
    scale: { type: Number },
    selected: { type: Number },
    multi: { attribute: false },
    grid: { type: Number },
    rulers: { type: Boolean },
    mode: {},
    gradEdit: { attribute: false },
    cardGradient: { attribute: false },
    _removing: { state: true },
    _readout: { state: true },
    _guides: { state: true },
    _marks: { state: true },
  };

  layers: OverlayLayer[] = [];
  rects: Rect[] = [];
  W = 0;
  H = 0;
  scale = 1;
  selected = -1;
  /** Every selected layer when more than one is selected. */
  multi: number[] = [];
  /** Grid spacing in canvas px; 0 hides the grid and turns grid snapping off. */
  grid = 0;
  rulers = false;
  /** move: normal handles; transform: Free Transform corners and slant; crop: crop edges. */
  mode: "move" | "transform" | "crop" | "anchor" = "move";
  gradEdit?: { index: number; key: GradKey };
  /** The card's background gradient, for its handles. */
  cardGradient?: GradientConfig;
  private _removing = -1;
  /** A drag on one of the special handles (Free Transform, crop, gradient). */
  private _op?: { id: number; move: (e: PointerEvent) => void; end: () => void };
  private _readout?: { left: number; top: number; text: string };
  private _guides: { x: number[]; y: number[] } = { x: [], y: [] };
  /** Distances to the nearest layers while dragging; eq marks an even gap. */
  private _marks: (GapMark & { eq?: boolean })[] = [];
  private _drag?: DragState;

  private _emit(type: string, detail: unknown) {
    // Settings that follow an entity are left alone when dragging.
    if (type === "lc-patch") {
      const d = detail as { index: number; patch: Record<string, unknown> };
      const bound = this.layers[d.index]?._bound;
      if (bound?.length) {
        const patch = { ...d.patch };
        for (const k of bound) delete patch[k];
        detail = { ...d, patch };
      }
    }
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  private _select(i: number) {
    if (i !== this.selected) {
      this.selected = i;
      this._emit("lc-select", i);
    }
  }

  /** Locked, or inside a locked folder: can't be picked or moved on the canvas (clicks go through it). */
  private _locked(i: number): boolean {
    let l: OverlayLayer | undefined = this.layers[i];
    for (let hops = 0; l && hops < 50; hops++) {
      if (l.locked) return true;
      if (l.parent === undefined) return false;
      l = this.layers.find((x) => x.id === l!.parent) as OverlayLayer | undefined;
    }
    return false;
  }

  /** What a click on layer i picks: the outermost folder around it that is closed in the Layers list, else the layer. */
  private _pickTarget(i: number): number {
    let pick = i;
    let l: OverlayLayer | undefined = this.layers[i];
    for (let hops = 0; l?.parent !== undefined && hops < 50; hops++) {
      const p = this.layers.findIndex((x) => x.id === l!.parent);
      if (p < 0) break;
      const f = this.layers[p];
      const closed = !!(f.folder as { collapsed?: boolean } | undefined)?.collapsed || !!(f.share as { collapsed?: boolean } | undefined)?.collapsed;
      if (closed && f.folder && !this._locked(p)) pick = p;
      l = f;
    }
    return pick;
  }

  /** The anchor point layers turn and scale around, in % of their box. */
  private _origin(l: OverlayLayer | undefined): { x: number; y: number } {
    return originOf(l?.origin as string | undefined);
  }

  /** The layers a folder's box moves and scales: everything inside it that has a box of its own. */
  private _folderMembers(i: number): { index: number; rect: Rect; layer: OverlayLayer }[] {
    return descendants(this.layers as LayerConfig[], i)
      .filter((j) => this.layers[j] && !this.layers[j].folder && !this._locked(j) && this.rects[j]?.width)
      .map((j) => ({ index: j, rect: { ...this.rects[j] }, layer: { ...this.layers[j] } }));
  }

  private _setMulti(m: number[]) {
    const next = m.length > 1 ? [...new Set(m)].sort((a, b) => a - b) : [];
    if (JSON.stringify(next) === JSON.stringify(this.multi)) return;
    this.multi = next;
    this._emit("lc-multi", next);
  }

  /** Layers whose boxes are under a point, top first (locked layers let clicks through, so they aren't listed). */
  private _under(x: number, y: number): number[] {
    const root = this.renderRoot as ShadowRoot;
    const els = (root.elementsFromPoint?.(x, y) ?? []) as HTMLElement[];
    const out: number[] = [];
    for (const el of els) {
      const i = el.classList?.contains("box") ? Number(el.dataset.i) : NaN;
      if (Number.isInteger(i) && !out.includes(i)) out.push(i);
    }
    // The selected box is drawn on top so it can always be dragged; list in true stacking order.
    return out.sort((a, b) => b - a);
  }

  private _start(e: PointerEvent, index: number, mode: Mode) {
    e.stopPropagation();
    e.preventDefault();
    if (this.mode === "anchor") {
      // Adjusting the anchor point: a click in the selected layer puts it there; another layer is only picked.
      if (index === this.selected && !this._locked(index)) this._anchorDrag(e, index, true);
      else {
        this._setMulti([]);
        this._select(index);
      }
      return;
    }
    const alt = mode === "move" && e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey;
    // A layer inside a folder that is closed in the Layers list picks that folder (the outermost closed one).
    if (mode === "move" && !alt && !this.layers[index]?.folder) index = this._pickTarget(index);
    const prev = this.selected;
    if (alt && this.multi.length < 2) {
      // Alt on a stack of layers: a drag copies the selected one if it is under the pointer.
      const here = this._under(e.clientX, e.clientY);
      if (here.includes(this.selected)) index = this.selected;
    }
    if (mode === "move" && (e.shiftKey || e.ctrlKey || e.metaKey)) {
      // Shift or Ctrl click adds or removes a layer from the selection.
      const cur = this.multi.length ? this.multi : this.selected >= 0 ? [this.selected] : [];
      const next = cur.includes(index) ? cur.filter((i) => i !== index) : [...cur, index];
      this._setMulti(next);
      this._select(next.includes(index) ? index : (next[next.length - 1] ?? -1));
      return;
    }
    if (mode === "move" && !this.multi.includes(index)) {
      const g = this.layers[index]?.group;
      // Clicking a grouped layer picks the whole group; Alt picks just that layer.
      this._setMulti(g && !e.altKey ? this.layers.flatMap((l, i) => (l.group === g ? [i] : [])) : []);
    }
    this._select(index);
    (this.renderRoot.querySelector(".overlay") as HTMLElement)?.focus();
    const layer = this.layers[index];
    if (!layer || this._locked(index)) return;
    (this.renderRoot.querySelector(".overlay") as HTMLElement).setPointerCapture(e.pointerId);
    // A folder's box moves and scales everything in it.
    const others = layer.folder && mode !== "rotate"
      ? this._folderMembers(index)
      : mode === "move"
        ? this.multi
            .filter((i) => i !== index && this.layers[i] && !this._locked(i) && this.rects[i]?.width)
            .map((i) => ({ index: i, rect: { ...this.rects[i] }, layer: { ...this.layers[i] } }))
        : [];
    this._drag = { index, mode, startX: e.clientX, startY: e.clientY, rect: { ...this.rects[index] }, layer: { ...layer }, pointerId: e.pointerId, others, alt, prev };
    if (mode === "rotate") {
      const [cx, cy] = this._anchorOnScreen(index);
      this._drag.angle0 = angleFrom(cx, cy, e.clientX, e.clientY);
    }
    // Touch: holding still on a layer opens its menu, like a right-click.
    clearTimeout(this._press);
    if (e.pointerType === "touch" && mode === "move") {
      const x = e.clientX, y = e.clientY, pid = e.pointerId;
      this._press = window.setTimeout(() => {
        const d = this._drag;
        if (!d || d.index !== index || d.moved) return;
        this.cancelDrag();
        // The finger lifting would click whatever menu item opens under it.
        const eat = (ev: Event) => {
          ev.stopPropagation();
          ev.preventDefault();
        };
        // Only that lift: stop eating shortly after the finger comes up, so the next real tap on the menu works.
        window.addEventListener("click", eat, { capture: true, once: true });
        const lift = (u: PointerEvent) => {
          if (u.pointerId !== pid) return;
          window.removeEventListener("pointerup", lift, true);
          window.removeEventListener("pointercancel", lift, true);
          setTimeout(() => window.removeEventListener("click", eat, { capture: true }), 250);
        };
        window.addEventListener("pointerup", lift, true);
        window.addEventListener("pointercancel", lift, true);
        this._emit("lc-context", { index, x, y, under: this._under(x, y) });
      }, 550);
    }
  }

  private _press = 0;

  /** Where a layer's anchor point is on screen (it stays put while the layer turns). */
  private _anchorOnScreen(i: number, r = this.rects[i]): [number, number] {
    const s = this.scale || 1;
    const o = (this.renderRoot.querySelector(".overlay") as HTMLElement).getBoundingClientRect();
    const og = this._origin(this.layers[i]);
    return [o.left + (r.left + (r.width * og.x) / 100) * s, o.top + (r.top + (r.height * og.y) / 100) * s];
  }

  /**
   * The patch that moves a layer's anchor point to (x%, y%) without the layer moving on screen: a rotated layer
   * would swing round the new point, so its position makes up for it.
   */
  private _anchorPatch(i: number, x: number, y: number, rect = this.rects[i], from?: { x: number; y: number }): Partial<LayerSettings> {
    const l = this.layers[i];
    const patch: Partial<LayerSettings> = { origin: originValue(x, y) };
    if (!l || l.folder || !rect?.width) return patch;
    const { dx, dy } = originShift(rect, Number(l.rotation) || 0, from ?? this._origin(l), { x, y });
    if (dx || dy) {
      patch.x = fromPx(rect.left + dx, this.W, l.x);
      patch.y = fromPx(rect.top + dy, this.H, l.y);
    }
    return patch;
  }

  /** Drag the anchor point (the small target) to where the layer should turn and scale around; it snaps to the nine points. */
  private _anchorDrag(e: PointerEvent, i: number, jump = false) {
    const l = this.layers[i];
    const r0 = { ...this.rects[i] };
    const og0 = this._origin(l);
    const rad = ((Number(l?.rotation) || 0) * Math.PI) / 180;
    const c = Math.cos(rad);
    const sn = Math.sin(rad);
    const s = this.scale || 1;
    const ov = this.renderRoot.querySelector(".overlay") as HTMLElement;
    const o = ov.getBoundingClientRect();
    e.stopPropagation();
    e.preventDefault();
    ov.setPointerCapture(e.pointerId);
    let last: Partial<LayerSettings> = {};
    const at = (ev: PointerEvent) => {
      // The pointer in the layer's own (unturned) box, measured from its top-left corner.
      const ax = r0.left + (r0.width * og0.x) / 100;
      const ay = r0.top + (r0.height * og0.y) / 100;
      const px = (ev.clientX - o.left) / s - ax;
      const py = (ev.clientY - o.top) / s - ay;
      const lx = (r0.width * og0.x) / 100 + px * c + py * sn;
      const ly = (r0.height * og0.y) / 100 - px * sn + py * c;
      let x = (lx / (r0.width || 1)) * 100;
      let y = (ly / (r0.height || 1)) * 100;
      if (!ev.ctrlKey && !ev.metaKey) {
        const near = (v: number, size: number) => [0, 50, 100].find((t) => Math.abs(((v - t) / 100) * size) < 8 / s);
        x = near(x, r0.width) ?? x;
        y = near(y, r0.height) ?? y;
      }
      x = Math.round(x * 10) / 10;
      y = Math.round(y * 10) / 10;
      this._readout = { left: r0.left, top: r0.top + r0.height, text: `Anchor ${x}% × ${y}%` };
      return this._anchorPatch(i, x, y, r0, og0);
    };
    // A click anywhere in the box puts the anchor there.
    if (jump) {
      last = at(e);
      this._emit("lc-patch", { index: i, patch: last, commit: false });
    }
    this._op = {
      id: e.pointerId,
      move: (ev) => {
        last = at(ev);
        this._emit("lc-patch", { index: i, patch: last, commit: false });
      },
      end: () => {
        void last;
        this._emit("lc-patch", { index: i, patch: {}, commit: true });
      },
    };
  }

  /** Stops a drag and puts the layers back where they were (a second finger for pinch, or a long press). */
  cancelDrag(): void {
    clearTimeout(this._press);
    const d = this._drag;
    if (!d) return;
    this._drag = undefined;
    this._guides = { x: [], y: [] };
    this._readout = undefined;
    const back = (l: OverlayLayer) => ({ x: l.x, y: l.y, width: l.width, height: l.height, rotation: l.rotation, ...(l.text ? { text: l.text } : {}) }) as Partial<LayerSettings>;
    if (d.moved) {
      this._emit("lc-patch", { index: d.index, patch: back(d.layer), commit: false });
      d.others.forEach((o) => this._emit("lc-patch", { index: o.index, patch: back(o.layer), commit: false }));
    }
  }

  private _move = (e: PointerEvent) => {
    if (this._op && e.pointerId === this._op.id) {
      this._op.move(e);
      return;
    }
    const d = this._drag;
    if (!d || e.pointerId !== d.pointerId) return;
    const s = this.scale || 1;
    if (!d.moved) {
      // A finger wobbles: only start moving after a few pixels, so a tap or long press doesn't nudge the layer.
      if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < (e.pointerType === "touch" ? 8 : 1)) return;
      d.moved = true;
      clearTimeout(this._press);
    }
    const dx = ((e.clientX - d.startX) * (d.factor ?? 1)) / s;
    const dy = ((e.clientY - d.startY) * (d.factor ?? 1)) / s;
    const r = d.rect;
    const l = d.layer;
    const { W, H } = this;
    const patch: Partial<LayerSettings> = {};
    const min = 12;
    if (d.mode === "move") {
      let left = r.left + dx;
      let top = r.top + dy;
      const noSnap = e.ctrlKey || e.metaKey;
      if (this.grid > 0 && !noSnap) {
        const g = this.grid;
        left = Math.round(left / g) * g;
        top = Math.round(top / g) * g;
        this._guides = { x: [], y: [] };
      } else if (!noSnap) {
        const xs = [0, W / 2, W];
        const ys = [0, H / 2, H];
        const moving = new Set([d.index, ...d.others.map((o) => o.index)]);
        this.rects.forEach((o, i) => {
          if (moving.has(i) || !o.width) return;
          xs.push(o.left, o.left + o.width / 2, o.left + o.width);
          ys.push(o.top, o.top + o.height / 2, o.top + o.height);
        });
        const sn = snapRect({ left, top, width: r.width, height: r.height }, xs, ys, 6 / s);
        // Then even spacing: halfway between neighbours, or the same gap as other layers in the row.
        const boxes = this.rects.filter((o, i) => !moving.has(i) && o.width && !this.layers[i]?.folder && !this.layers[i]?.hidden);
        const gs = gapSnap({ left: sn.left, top: sn.top, width: r.width, height: r.height }, boxes, 6 / s, !!sn.guidesX.length, !!sn.guidesY.length);
        left = gs.left;
        top = gs.top;
        this._guides = { x: sn.guidesX, y: sn.guidesY };
        this._marks = gs.marks.map((m) => ({ ...m, eq: (m.x1 === m.x2 ? gs.equalY : gs.equalX) !== undefined && Math.abs(Number(m.text) - Number(m.x1 === m.x2 ? gs.equalY : gs.equalX)) < 1 }));
      } else this._guides = { x: [], y: [] };
      if (noSnap || this.grid > 0) this._marks = [];
      // A folder has no place of its own: its contents move.
      if (!l.folder) {
        patch.x = fromPx(left, W, l.x);
        patch.y = fromPx(top, H, l.y);
      }
      this._readout = { left: left, top: top + r.height, text: `x ${Math.round(left)}  y ${Math.round(top)} px` };
      const mx = left - r.left;
      const my = top - r.top;
      const more = d.others.map((o) => ({
        index: o.index,
        patch: this._strip(o.index, { x: fromPx(o.rect.left + mx, W, o.layer.x), y: fromPx(o.rect.top + my, H, o.layer.y) }),
      }));
      this._emit("lc-patch", { index: d.index, patch, commit: false, more });
      return;
    } else if (d.mode === "rotate") {
      // Turns around the layer's anchor point, by however far the pointer has gone round it.
      const [cx, cy] = this._anchorOnScreen(d.index, r);
      let deg = (Number(l.rotation) || 0) + angleFrom(cx, cy, e.clientX, e.clientY) - (d.angle0 ?? 0);
      deg = ((((deg + 180) % 360) + 360) % 360) - 180;
      if (e.shiftKey) deg = Math.round(deg / 15) * 15;
      patch.rotation = Math.round(deg);
      this._readout = { left: r.left, top: r.top + r.height, text: `${Math.round(Number(patch.rotation))}°` };
    } else {
      let { left, top, width, height } = r;
      // On a rotated layer, work in the layer's own axes so the handle follows the pointer.
      const rad = (Number(l.rotation ?? 0) * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const ldx = rad ? dx * cos + dy * sin : dx;
      const ldy = rad ? -dx * sin + dy * cos : dy;
      if (d.mode.includes("e")) width = Math.max(min, r.width + ldx);
      if (d.mode.includes("s")) height = Math.max(min, r.height + ldy);
      if (d.mode.includes("w")) {
        width = Math.max(min, r.width - ldx);
        left = r.left + r.width - width;
      }
      if (d.mode.includes("n")) {
        height = Math.max(min, r.height - ldy);
        top = r.top + r.height - height;
      }
      if (e.altKey) {
        // Alt: resize around the centre, both sides at once.
        if (d.mode.includes("e")) width = Math.max(min, r.width + 2 * ldx);
        if (d.mode.includes("w")) width = Math.max(min, r.width - 2 * ldx);
        if (d.mode.includes("s")) height = Math.max(min, r.height + 2 * ldy);
        if (d.mode.includes("n")) height = Math.max(min, r.height - 2 * ldy);
      }
      if (this.grid > 0 && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && !rad) {
        const g = this.grid;
        const snap = (n: number) => Math.round(n / g) * g;
        if (d.mode.includes("e")) width = Math.max(min, snap(left + width) - left);
        if (d.mode.includes("s")) height = Math.max(min, snap(top + height) - top);
        if (d.mode.includes("w")) {
          const right = r.left + r.width;
          left = snap(left);
          width = Math.max(min, right - left);
        }
        if (d.mode.includes("n")) {
          const bottom = r.top + r.height;
          top = snap(top);
          height = Math.max(min, bottom - top);
        }
      }
      if (e.shiftKey && d.mode.length === 2 && r.height > 0) {
        const ratio = r.width / r.height;
        if (width / height > ratio) width = height * ratio;
        else height = width / ratio;
        if (d.mode.includes("w")) left = r.left + r.width - width;
        if (d.mode.includes("n")) top = r.top + r.height - height;
      }
      if (e.altKey) {
        left = r.left + (r.width - width) / 2;
        top = r.top + (r.height - height) / 2;
      }
      if (rad) {
        // Keep the opposite corner or edge where it is on screen. The layer turns around its anchor point,
        // which moves with the box as it changes size.
        const og = this._origin(l);
        const ox = og.x / 100;
        const oy = og.y / 100;
        const fx = e.altKey ? 0.5 : d.mode.includes("w") ? 1 : d.mode.includes("e") ? 0 : 0.5;
        const fy = e.altKey ? 0.5 : d.mode.includes("n") ? 1 : d.mode.includes("s") ? 0 : 0.5;
        const turn = (x: number, y: number): [number, number] => [x * cos - y * sin, x * sin + y * cos];
        const [ax, ay] = turn((fx - ox) * r.width, (fy - oy) * r.height);
        const [bx, by] = turn((fx - ox) * width, (fy - oy) * height);
        left = r.left + ox * r.width + ax - ox * width - bx;
        top = r.top + oy * r.height + ay - oy * height - by;
      }
      this._readout = { left, top: top + height, text: `${Math.round(width)} × ${Math.round(height)} px` };
      if (l.folder) {
        // A folder scales everything in it: places and sizes, and text sizes with them.
        const sx = width / (r.width || 1);
        const sy = height / (r.height || 1);
        const k = Math.sqrt(sx * sy);
        const more = d.others.map((o) => {
          const p: Record<string, unknown> = {
            x: fromPx(left + (o.rect.left - r.left) * sx, W, o.layer.x),
            y: fromPx(top + (o.rect.top - r.top) * sy, H, o.layer.y),
            width: fromPx(o.rect.width * sx, W, o.layer.width ?? "100%"),
          };
          if (unitOf(o.layer.height, "auto") !== "auto") p.height = fromPx(o.rect.height * sy, H, o.layer.height);
          const t = o.layer.text;
          if (t && Number(t.size) > 0) p.text = { ...t, size: Math.max(1, Math.round(Number(t.size) * k * 10) / 10) };
          return { index: o.index, patch: this._strip(o.index, p as Partial<LayerSettings>) };
        });
        this._emit("lc-patch", { index: d.index, patch: {}, commit: false, more });
        return;
      }
      if (left !== r.left) patch.x = fromPx(left, W, l.x);
      if (top !== r.top) patch.y = fromPx(top, H, l.y);
      if (width !== r.width) patch.width = fromPx(width, W, l.width ?? "100%");
      if (height !== r.height) {
        const hu = unitOf(l.height, "auto");
        patch.height = fromPx(height, H, l.height, hu === "auto" ? "px" : hu);
      }
    }
    this._emit("lc-patch", { index: d.index, patch, commit: false });
  };

  private _up = (e: PointerEvent) => {
    if (this._op && e.pointerId === this._op.id) {
      const op = this._op;
      this._op = undefined;
      this._readout = undefined;
      op.end();
      return;
    }
    const d = this._drag;
    if (!d || e.pointerId !== d.pointerId) return;
    clearTimeout(this._press);
    this._drag = undefined;
    this._guides = { x: [], y: [] };
    this._marks = [];
    this._readout = undefined;
    if (d.alt && !d.moved) {
      // Alt+click: the next layer down under the pointer, round and round.
      const here = this._under(e.clientX, e.clientY);
      if (here.length > 1) {
        const k = here.indexOf(d.prev ?? -1);
        this._setMulti([]);
        this._select(here[k < 0 ? 0 : (k + 1) % here.length]);
      }
      return;
    }
    if (d.layer.folder && !d.moved && d.mode === "move") {
      // A click (no drag) on a selected folder's box picks the layer under the pointer; a drag still moves the folder.
      const inside = new Set(descendants(this.layers as LayerConfig[], d.index));
      const under = this._under(e.clientX, e.clientY).find((j) => j !== d.index && inside.has(j) && !this.layers[j]?.folder && !this._locked(j));
      const hit = under === undefined ? undefined : this._pickTarget(under);
      if (hit !== undefined && hit !== d.index) {
        this._setMulti([]);
        this._select(hit);
        return;
      }
    }
    // Alt+drag leaves the originals where they were and drops a copy here.
    const dup = d.alt && d.moved && d.mode === "move"
      ? {
          select: d.layer.folder ? [d.index] : [d.index, ...d.others.map((o) => o.index)],
          back: [...(d.layer.folder ? [] : [{ index: d.index, layer: d.layer }]), ...d.others.map((o) => ({ index: o.index, layer: o.layer }))].map((o) => ({
            index: o.index,
            patch: this._strip(o.index, { x: o.layer.x, y: o.layer.y }),
          })),
        }
      : undefined;
    this._emit("lc-patch", { index: d.index, patch: {}, commit: true, more: d.others.map((o) => ({ index: o.index, patch: {} })), dup });
  };

  /** Drops settings that follow an entity from a patch. */
  private _strip(index: number, patch: Partial<LayerSettings>): Partial<LayerSettings> {
    const bound = this.layers[index]?._bound;
    if (!bound?.length) return patch;
    const out: Record<string, unknown> = { ...patch };
    for (const k of bound) delete out[k];
    return out as Partial<LayerSettings>;
  }

  /** Arrow keys nudge the selected layer by 1 (Shift: 10) in its own unit. */
  private _key = (e: KeyboardEvent) => {
    const i = this.selected;
    const l = this.layers[i];
    if (!l || this._locked(i)) return;
    const step = e.shiftKey ? 10 : 1;
    const nudge = (v: ResolvedSettings["x"], by: number) => {
      if (unitOf(v) === "px") return `${Math.round(parseFloat(String(v)) + by)}px`;
      const n = typeof v === "number" ? v : parseFloat(String(v ?? 0)) || 0;
      const out = Number((n + by).toFixed(1));
      return typeof v === "string" ? `${out}%` : out;
    };
    const dir: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = dir[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    const patchFor = (ly: OverlayLayer): Partial<LayerSettings> =>
      d[0] ? { x: nudge(ly.x, d[0] * step) } : { y: nudge(ly.y, d[1] * step) };
    // A folder nudges what is in it.
    const ids = l.folder ? this._folderMembers(i).map((o) => o.index) : this.multi.filter((j) => j !== i && this.layers[j] && !this._locked(j));
    const more = ids.map((j) => ({ index: j, patch: this._strip(j, patchFor(this.layers[j])) }));
    this._emit("lc-patch", { index: i, patch: l.folder ? {} : patchFor(l), commit: true, more });
  };

  /** Phone: a finger anywhere on the canvas drags the selected layers, at `factor` of its speed. */
  remoteDrag(e: PointerEvent, factor = 0.5): boolean {
    const index = this.selected;
    const layer = this.layers[index];
    const rect = this.rects[index];
    if (!layer || this._locked(index) || !rect?.width) return false;
    (this.renderRoot.querySelector(".overlay") as HTMLElement)?.setPointerCapture(e.pointerId);
    const others = layer.folder
      ? this._folderMembers(index)
      : this.multi
          .filter((i) => i !== index && this.layers[i] && !this._locked(i) && this.rects[i]?.width)
          .map((i) => ({ index: i, rect: { ...this.rects[i] }, layer: { ...this.layers[i] } }));
    this._drag = { index, mode: "move", startX: e.clientX, startY: e.clientY, rect: { ...rect }, layer: { ...layer }, pointerId: e.pointerId, others, factor };
    return true;
  }

  /** Whether a drag is running. */
  get dragging(): boolean {
    return !!this._drag?.moved;
  }

  /** Moves the selection one step, like an arrow key (the phone's nudge pad). */
  nudge(key: string, big = false): void {
    this._key({ key, shiftKey: big, preventDefault() {}, stopPropagation() {} } as unknown as KeyboardEvent);
  }

  /** A pointer position in a layer's own axes, measured from the layer's centre. */
  private _local(e: { clientX: number; clientY: number }, i: number): [number, number] {
    const s = this.scale || 1;
    const o = (this.renderRoot.querySelector(".overlay") as HTMLElement).getBoundingClientRect();
    const r = i === -1 ? { left: 0, top: 0, width: this.W, height: this.H } : this.rects[i];
    const rad = (Number(this.layers[i]?.rotation ?? 0) * Math.PI) / 180;
    const c = Math.cos(rad);
    const sn = Math.sin(rad);
    // The box turns around its anchor point, so its middle on screen is the anchor plus the turned offset.
    const og = i === -1 ? { x: 50, y: 50 } : this._origin(this.layers[i]);
    const ax = r.left + (r.width * og.x) / 100;
    const ay = r.top + (r.height * og.y) / 100;
    const ox = r.width * (0.5 - og.x / 100);
    const oy = r.height * (0.5 - og.y / 100);
    const px = (e.clientX - o.left) / s - (ax + ox * c - oy * sn);
    const py = (e.clientY - o.top) / s - (ay + ox * sn + oy * c);
    return [px * c + py * sn, -px * sn + py * c];
  }

  private _beginOp(e: PointerEvent, i: number, move: (l: [number, number], e: PointerEvent) => Partial<LayerSettings> | undefined, end?: () => Partial<LayerSettings> | undefined) {
    e.stopPropagation();
    e.preventDefault();
    const ov = this.renderRoot.querySelector(".overlay") as HTMLElement;
    ov.setPointerCapture(e.pointerId);
    let last: Partial<LayerSettings> | undefined;
    this._op = {
      id: e.pointerId,
      move: (ev) => {
        const p = move(this._local(ev, i), ev);
        if (p) {
          last = p;
          this._emit("lc-patch", { index: i, patch: p, commit: false });
        }
      },
      end: () => {
        const p = end?.() ?? {};
        this._emit("lc-patch", { index: i, patch: p, commit: true });
        void last;
      },
    };
  }

  private _skewTan(l: OverlayLayer): [number, number] {
    const t = (d: unknown) => Math.tan(((Number(d) || 0) * Math.PI) / 180);
    return [t(l.skew_x), t(l.skew_y)];
  }

  /** Free Transform: four corners (perspective) and four edge handles (slant). */
  private _renderTransform(i: number, l: OverlayLayer, r: Rect) {
    const w = r.width;
    const h = r.height;
    const o = (l.warp ?? []).map((n) => Number(n) || 0);
    const [tx, ty] = this._skewTan(l);
    const S = (x: number, y: number): [number, number] => [x + tx * y + w / 2, ty * x + y + h / 2];
    const base: [number, number][] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
    const corners = base.map(([x, y], k) => S(x + ((o[2 * k] ?? 0) / 100) * w, y + ((o[2 * k + 1] ?? 0) / 100) * h));
    const mids: [string, number, number][] = [["n", 0, -h / 2], ["e", w / 2, 0], ["s", 0, h / 2], ["w", -w / 2, 0]];
    const corner = (e: PointerEvent, k: number) => {
      const start = this._local(e, i);
      const w0 = [...Array(8)].map((_, j) => o[j] ?? 0);
      const det = 1 - tx * ty || 1;
      this._beginOp(e, i, ([lx, ly]) => {
        const dx = lx - start[0];
        const dy = ly - start[1];
        const px = (dx - tx * dy) / det;
        const py = (dy - ty * dx) / det;
        const warp = [...w0];
        warp[2 * k] = Math.round((w0[2 * k] + (px / w) * 100) * 10) / 10;
        warp[2 * k + 1] = Math.round((w0[2 * k + 1] + (py / h) * 100) * 10) / 10;
        this._readout = { left: r.left, top: r.top + r.height, text: "Perspective: drag corners · Enter to finish" };
        return { warp };
      });
    };
    const slant = (e: PointerEvent, side: string) => {
      const start = this._local(e, i);
      this._beginOp(e, i, ([lx, ly], ev) => {
        const dx = lx - start[0];
        const dy = ly - start[1];
        const deg = (t: number) => {
          let d = (Math.atan(t) * 180) / Math.PI;
          if (ev.shiftKey) d = Math.round(d / 15) * 15;
          return Math.max(-70, Math.min(70, Math.round(d * 10) / 10));
        };
        let p: Partial<LayerSettings>;
        if (side === "n") p = { skew_x: deg(tx - dx / (h / 2)) };
        else if (side === "s") p = { skew_x: deg(tx + dx / (h / 2)) };
        else if (side === "e") p = { skew_y: deg(ty + dy / (w / 2)) };
        else p = { skew_y: deg(ty - dy / (w / 2)) };
        this._readout = { left: r.left, top: r.top + r.height, text: `Slant ${p.skew_x ?? l.skew_x ?? 0}° × ${p.skew_y ?? l.skew_y ?? 0}°` };
        return p;
      });
    };
    return html`<svg class="tx-outline" width=${w} height=${h}><polygon points=${corners.map((c) => c.join(",")).join(" ")}></polygon></svg>
      ${corners.map(([x, y], k) => html`<span class="txh corner" style="left:${x}px;top:${y}px" title="Drag for perspective" @pointerdown=${(e: PointerEvent) => corner(e, k)}></span>`)}
      ${mids.map(([side, x, y]) => {
        const [mx, my] = S(x, y);
        return html`<span class="txh slant ${side}" style="left:${mx}px;top:${my}px" title="Drag to slant" @pointerdown=${(e: PointerEvent) => slant(e, side)}></span>`;
      })}`;
  }

  /** Crop: drag the four edges in. */
  private _renderCrop(i: number, l: OverlayLayer, r: Rect) {
    const c = { top: 0, right: 0, bottom: 0, left: 0, ...(l.crop ?? {}) };
    const w = r.width;
    const h = r.height;
    const edge = (e: PointerEvent, side: "top" | "right" | "bottom" | "left") => {
      const start = this._local(e, i);
      const c0 = { ...c };
      this._beginOp(e, i, ([lx, ly]) => {
        const dx = ((lx - start[0]) / w) * 100;
        const dy = ((ly - start[1]) / h) * 100;
        const n = { ...c0 };
        const cl = (v: number, max: number) => Math.round(Math.max(0, Math.min(max, v)) * 10) / 10;
        if (side === "top") n.top = cl(c0.top + dy, 99 - c0.bottom);
        if (side === "bottom") n.bottom = cl(c0.bottom - dy, 99 - c0.top);
        if (side === "left") n.left = cl(c0.left + dx, 99 - c0.right);
        if (side === "right") n.right = cl(c0.right - dx, 99 - c0.left);
        this._readout = { left: r.left, top: r.top + r.height, text: `Crop ${n.top}% ${n.right}% ${n.bottom}% ${n.left}%` };
        return { crop: n };
      });
    };
    const L = (c.left / 100) * w;
    const T = (c.top / 100) * h;
    const R = w - (c.right / 100) * w;
    const B = h - (c.bottom / 100) * h;
    return html`<div class="dim" style="left:0;top:0;width:${w}px;height:${T}px"></div>
      <div class="dim" style="left:0;top:${B}px;width:${w}px;height:${h - B}px"></div>
      <div class="dim" style="left:0;top:${T}px;width:${L}px;height:${B - T}px"></div>
      <div class="dim" style="left:${R}px;top:${T}px;width:${w - R}px;height:${B - T}px"></div>
      <div class="crop-frame" style="left:${L}px;top:${T}px;width:${R - L}px;height:${B - T}px"></div>
      <span class="croph h" style="left:${(L + R) / 2}px;top:${T}px" @pointerdown=${(e: PointerEvent) => edge(e, "top")}></span>
      <span class="croph h" style="left:${(L + R) / 2}px;top:${B}px" @pointerdown=${(e: PointerEvent) => edge(e, "bottom")}></span>
      <span class="croph v" style="left:${L}px;top:${(T + B) / 2}px" @pointerdown=${(e: PointerEvent) => edge(e, "left")}></span>
      <span class="croph v" style="left:${R}px;top:${(T + B) / 2}px" @pointerdown=${(e: PointerEvent) => edge(e, "right")}></span>`;
  }

  /**
   * Mask handles: the centre (drag to move a circle, ellipse, radial fade or mask picture), the size (circle radius,
   * ellipse and radial width and height), and for a fade in a direction its start and end along the line and a knob
   * that turns it.
   */
  private _renderMask(i: number, l: OverlayLayer, r: Rect) {
    const m = l.mask;
    if (!m?.type) return nothing;
    const w = r.width;
    const h = r.height;
    const num = (v: unknown, d: number) => (v === undefined || v === null || v === "" || !Number.isFinite(Number(v)) ? d : Number(v));
    const send = (patch: Partial<NonNullable<OverlayLayer["mask"]>>) => ({ mask: { ...m, ...patch } }) as Partial<LayerSettings>;
    const round = (n: number) => Math.round(n * 10) / 10;
    const toBox = ([lx, ly]: [number, number]): [number, number] => [lx + w / 2, ly + h / 2];
    const plain = [m.x, m.y, m.width, m.height, m.feather, m.density].every((v) => v === undefined);
    const minSide = Math.min(w, h) || 1;
    // An older plain circle was cut at half the box's diagonal over √2: keep its size when it first gets adjusted.
    const circleR = m.type === "circle" && plain ? 0.5 * Math.sqrt((w * w + h * h) / 2) : (num(m.width, 100) / 100) * (minSide / 2);
    const keep: Partial<NonNullable<OverlayLayer["mask"]>> = m.type === "circle" && plain ? { width: round((circleR / (minSide / 2)) * 100) } : {};
    const cx = (num(m.x, 50) / 100) * w;
    const cy = (num(m.y, 50) / 100) * h;
    const centreDrag = (e: PointerEvent) =>
      this._beginOp(e, i, (lp, ev) => {
        const [bx, by] = toBox(lp);
        let x = (bx / (w || 1)) * 100;
        let y = (by / (h || 1)) * 100;
        if (!ev.ctrlKey && !ev.metaKey) {
          const s = this.scale || 1;
          const near = (v: number, size: number) => [0, 50, 100].find((t) => Math.abs(((v - t) / 100) * size) < 8 / s);
          x = near(x, w) ?? x;
          y = near(y, h) ?? y;
        }
        this._readout = { left: r.left, top: r.top + r.height, text: `Mask centre ${round(x)}% × ${round(y)}%` };
        return send({ ...keep, x: round(x), y: round(y) });
      });
    const centre = (draggable: boolean, x = cx, y = cy) =>
      html`<span class="mcentre ${draggable ? "" : "fixed"}" style="left:${x}px;top:${y}px" title=${draggable ? "Mask centre: drag to move it (snaps to the middle and edges; Ctrl: no snap)" : "Middle of the fade"}
        @pointerdown=${draggable ? centreDrag : undefined}></span>`;
    if (m.type === "image") return centre(true);
    if (m.type === "linear") {
      const a0 = num(m.angle, 180);
      const th = (a0 * Math.PI) / 180;
      const L = Math.abs(w * Math.sin(th)) + Math.abs(h * Math.cos(th));
      const dx = Math.sin(th);
      const dy = -Math.cos(th);
      const at = (p: number): [number, number] => [w / 2 + (p / 100 - 0.5) * L * dx, h / 2 + (p / 100 - 0.5) * L * dy];
      const posOf = ([lx, ly]: [number, number]) => round(Math.max(0, Math.min(100, ((lx * dx + ly * dy) / (L || 1) + 0.5) * 100)));
      const along = (e: PointerEvent, key: "start" | "end") =>
        this._beginOp(e, i, (lp) => {
          const p = posOf(lp);
          this._readout = { left: r.left, top: r.top + r.height, text: `Fade ${key === "start" ? "starts" : "ends"} at ${p}%` };
          return send({ [key]: p });
        });
      const turn = (e: PointerEvent) =>
        this._beginOp(e, i, ([lx, ly], ev) => {
          let a = ((Math.atan2(lx, -ly) * 180) / Math.PI + 360) % 360;
          a = ev.shiftKey ? Math.round(a / 15) * 15 : Math.round(a);
          this._readout = { left: r.left, top: r.top + r.height, text: `Fade direction ${a}°` };
          return send({ angle: a });
        });
      const [x1, y1] = at(0);
      const [x2, y2] = at(100);
      const [s1, t1] = at(num(m.start, 50));
      const [s2, t2] = at(num(m.end, 100));
      const off = 18 / (this.scale || 1);
      return html`<svg class="grad-line mask-line" width=${w} height=${h}>
          <line x1=${x1} y1=${y1} x2=${x2} y2=${y2} class="shadow"></line>
          <line x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>
        </svg>
        ${centre(false, w / 2, h / 2)}
        <span class="mstop" title="Where the fade starts: drag along the line" style="left:${s1}px;top:${t1}px" @pointerdown=${(e: PointerEvent) => along(e, "start")}></span>
        <span class="mstop end" title="Where the fade ends: drag along the line" style="left:${s2}px;top:${t2}px" @pointerdown=${(e: PointerEvent) => along(e, "end")}></span>
        <span class="gend" title="Drag to turn the fade (Shift: 15° steps)" style="left:${x2 + dx * off}px;top:${y2 + dy * off}px" @pointerdown=${turn}></span>`;
    }
    // Circle, ellipse and radial fade: an outline at the edge, a centre and size handles.
    const rx = m.type === "circle" ? circleR : (num(m.width, 100) / 100) * (w / 2);
    const ry = m.type === "circle" ? circleR : (num(m.height, num(m.width, 100)) / 100) * (h / 2);
    const size = (e: PointerEvent, axis: "x" | "y" | "r") =>
      this._beginOp(e, i, (lp) => {
        const [bx, by] = toBox(lp);
        if (axis === "r") {
          const d = Math.hypot(bx - cx, by - cy);
          const v = round((d / (minSide / 2)) * 100);
          this._readout = { left: r.left, top: r.top + r.height, text: `Mask size ${v}%` };
          return send({ ...keep, width: v });
        }
        const v = axis === "x" ? round((Math.abs(bx - cx) / (w / 2 || 1)) * 100) : round((Math.abs(by - cy) / (h / 2 || 1)) * 100);
        this._readout = { left: r.left, top: r.top + r.height, text: `Mask ${axis === "x" ? "width" : "height"} ${v}%` };
        // A radial fade's height follows its width until it is set on its own.
        const both = axis === "x" && m.height === undefined ? { width: v, height: num(m.width, 100) } : {};
        return send(axis === "x" ? { ...both, width: v } : { height: v });
      });
    const rings = m.type === "radial" ? [num(m.start, 50), num(m.end, 100)] : [100];
    return html`<svg class="grad-line mask-line" width=${w} height=${h}>
        ${rings.map((p) => html`<ellipse cx=${cx} cy=${cy} rx=${(rx * p) / 100} ry=${(ry * p) / 100} class="shadow"></ellipse>
          <ellipse cx=${cx} cy=${cy} rx=${(rx * p) / 100} ry=${(ry * p) / 100}></ellipse>`)}
      </svg>
      ${centre(true)}
      ${m.type === "circle"
        ? html`<span class="msize" title="Drag to resize the circle" style="left:${cx + rx}px;top:${cy}px" @pointerdown=${(e: PointerEvent) => size(e, "r")}></span>`
        : html`<span class="msize" title="Drag to change the width" style="left:${cx + rx}px;top:${cy}px" @pointerdown=${(e: PointerEvent) => size(e, "x")}></span>
            <span class="msize" title="Drag to change the height" style="left:${cx}px;top:${cy + ry}px" @pointerdown=${(e: PointerEvent) => size(e, "y")}></span>`}`;
  }

  /** The gradient the handles edit, and how to send a changed one back. */
  private _gradTarget(l: OverlayLayer | undefined): { g?: GradientConfig; send: (g: GradientConfig) => Partial<LayerSettings> } {
    const key = this.gradEdit!.key;
    if (key === "card") return { g: this.cardGradient, send: (g) => ({ background_gradient: g }) };
    if (!l) return { send: () => ({}) };
    if (key === "shape") return { g: l.shape?.gradient, send: (g) => ({ shape: { ...l.shape!, gradient: g } }) as Partial<LayerSettings> };
    if (key.startsWith("fx:")) {
      const j = Number(key.slice(3));
      const fx = layerEffects(l as Parameters<typeof layerEffects>[0]);
      const e = fx[j];
      if (!e || e.type !== "gradient_overlay") return { send: () => ({}) };
      return {
        g: overlayGradient(e),
        send: (g) => ({ effects: fx.map((x, k) => (k === j ? { ...x, gradient: g } : x)) }) as Partial<LayerSettings>,
      };
    }
    return { g: l.background_gradient, send: (g) => ({ background_gradient: g }) };
  }

  /**
   * On-canvas gradient handles. Linear and radial: the gradient's line with its ends and a marker for each colour
   * stop. Angle (conic): a ring around the centre with the stops on it and a handle that turns it.
   */
  private _renderGradient(i: number, l: OverlayLayer | undefined, r: Rect) {
    const { g, send } = this._gradTarget(l);
    if (!g || (g.colors ?? []).length < 1) return nothing;
    const w = r.width;
    const h = r.height;
    const n = g.colors.length;
    const stops = g.colors.map((_, k) => (typeof g.stops?.[k] === "number" ? g.stops![k] : n > 1 ? (k / (n - 1)) * 100 : 0));
    const sorted = (colors: string[], st: number[]) => {
      const order = colors.map((_, j) => j).sort((a, b) => st[a] - st[b]);
      return { colors: order.map((j) => colors[j]), stops: order.map((j) => st[j]) };
    };
    // Where a point is along the gradient (0 to 100) and how far it is from the line or ring.
    let posOf: (p: [number, number]) => { pos: number; dist: number };
    let at: (p: number) => [number, number];
    const conic = g.type === "conic";
    const radial = g.type === "radial";
    let sx = 0, sy = 0, ex = 0, ey = 0;
    const R = Math.max(12, Math.min(w, h) * 0.35);
    const a0 = Number(g.angle ?? (conic ? 0 : 180));
    if (conic) {
      at = (p) => {
        const t = ((a0 + p * 3.6 - 90) * Math.PI) / 180;
        return [w / 2 + R * Math.cos(t), h / 2 + R * Math.sin(t)];
      };
      posOf = ([lx, ly]) => {
        const deg = ((Math.atan2(lx, -ly) * 180) / Math.PI - a0 + 720) % 360;
        return { pos: Math.round((deg / 3.6) * 10) / 10, dist: Math.abs(Math.hypot(lx, ly) - R) };
      };
    } else {
      if (radial) {
        ex = Math.sqrt(w * w + h * h) / 2;
      } else {
        const th = (a0 * Math.PI) / 180;
        const L = Math.abs(w * Math.sin(th)) + Math.abs(h * Math.cos(th));
        ex = (Math.sin(th) * L) / 2;
        ey = (-Math.cos(th) * L) / 2;
        sx = -ex;
        sy = -ey;
      }
      at = (p) => [sx + ((ex - sx) * p) / 100 + w / 2, sy + ((ey - sy) * p) / 100 + h / 2];
      posOf = ([lx, ly]) => {
        const vx = ex - sx;
        const vy = ey - sy;
        const t = ((lx - sx) * vx + (ly - sy) * vy) / (vx * vx + vy * vy || 1);
        const dist = Math.abs((lx - sx) * vy - (ly - sy) * vx) / Math.sqrt(vx * vx + vy * vy || 1);
        return { pos: Math.round(Math.max(0, Math.min(100, t * 100)) * 10) / 10, dist };
      };
    }
    const turn = (e: PointerEvent, which: "start" | "end") => {
      this._beginOp(e, i, ([lx, ly], ev) => {
        const vx = which === "end" ? lx : -lx;
        const vy = which === "end" ? ly : -ly;
        let a = ((Math.atan2(vx, -vy) * 180) / Math.PI + 360) % 360;
        a = ev.shiftKey ? Math.round(a / 15) * 15 : Math.round(a);
        this._readout = { left: r.left, top: r.top + r.height, text: `Angle ${a}°` };
        return send({ ...g, angle: a });
      });
    };
    const drag = (e: PointerEvent, k: number, colors: string[], st: number[]) => {
      let cur = { colors, stops: st };
      const far = 40 / (this.scale || 1);
      this._beginOp(
        e,
        i,
        (lp) => {
          const { pos, dist } = posOf(lp);
          const stops2 = [...cur.stops];
          stops2[k] = pos;
          cur = { colors: cur.colors, stops: stops2 };
          this._removing = dist > far && cur.colors.length > 2 ? k : -1;
          this._readout = { left: r.left, top: r.top + r.height, text: this._removing >= 0 ? "Let go to remove this colour" : `${pos}%` };
          return send({ ...g, colors: cur.colors, stops: stops2 });
        },
        () => {
          let colors2 = cur.colors;
          let stops2 = cur.stops;
          if (this._removing === k) {
            colors2 = colors2.filter((_, j) => j !== k);
            stops2 = stops2.filter((_, j) => j !== k);
          }
          this._removing = -1;
          return send({ ...g, ...sorted(colors2, stops2) });
        },
      );
    };
    const addAt = (e: PointerEvent) => {
      const { pos } = posOf(this._local(e, i));
      let near = 0;
      stops.forEach((p, k) => {
        if (Math.abs(p - pos) < Math.abs(stops[near] - pos)) near = k;
      });
      const colors = [...g.colors, g.colors[near]];
      const st = [...stops, pos];
      drag(e, colors.length - 1, colors, st);
      this._emit("lc-patch", { index: i, patch: send({ ...g, colors, stops: st }), commit: false });
    };
    const stopsHtml = g.colors.map((c, k) => {
      const [px, py] = at(stops[k]);
      return html`<span class="gstop ${this._removing === k ? "removing" : ""}" title="Drag along the ${conic ? "ring" : "line"}; drag away to remove"
        style="left:${px}px;top:${py}px;background:${c}" @pointerdown=${(e: PointerEvent) => drag(e, k, [...g.colors], [...stops])}></span>`;
    });
    const off = 18 / (this.scale || 1);
    if (conic) {
      const t = ((a0 - 90) * Math.PI) / 180;
      const hx = w / 2 + (R + off) * Math.cos(t);
      const hy = h / 2 + (R + off) * Math.sin(t);
      return html`<svg class="grad-line" width=${w} height=${h}>
          <circle cx=${w / 2} cy=${h / 2} r=${R} class="shadow"></circle>
          <circle cx=${w / 2} cy=${h / 2} r=${R}></circle>
          <line x1=${w / 2} y1=${h / 2} x2=${hx} y2=${hy}></line>
          <circle cx=${w / 2} cy=${h / 2} r=${R} class="hit" @pointerdown=${addAt}><title>Click to add a colour</title></circle>
        </svg>
        <span class="gend" title="Drag to turn the gradient" style="left:${hx}px;top:${hy}px" @pointerdown=${(e: PointerEvent) => turn(e, "end")}></span>
        ${stopsHtml}`;
    }
    const [x1, y1] = at(0);
    const [x2, y2] = at(100);
    // The turn handles sit just past the line's ends, so they never hide the end colour stops.
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / len;
    const uy = (y2 - y1) / len;
    return html`<svg class="grad-line" width=${w} height=${h}>
        <line x1=${x1} y1=${y1} x2=${x2} y2=${y2} class="shadow"></line>
        <line x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>
        <line x1=${x1} y1=${y1} x2=${x2} y2=${y2} class="hit" @pointerdown=${addAt}><title>Click to add a colour</title></line>
      </svg>
      ${radial ? nothing : html`<span class="gend" title="Drag to turn the gradient" style="left:${x1 - ux * off}px;top:${y1 - uy * off}px" @pointerdown=${(e: PointerEvent) => turn(e, "start")}></span>
        <span class="gend" title="Drag to turn the gradient" style="left:${x2 + ux * off}px;top:${y2 + uy * off}px" @pointerdown=${(e: PointerEvent) => turn(e, "end")}></span>`}
      ${stopsHtml}`;
  }

  /** Rulers along the top and left edges, in canvas px. */
  private _renderRulers() {
    const s = this.scale || 1;
    // Pick a tick spacing that stays readable at this zoom.
    const step = [10, 25, 50, 100, 200, 250, 500].find((n) => n * s >= 45) ?? 1000;
    const xs: number[] = [];
    for (let x = 0; x <= this.W; x += step) xs.push(x);
    const ys: number[] = [];
    for (let y = 0; y <= this.H; y += step) ys.push(y);
    const sel = this.rects[this.selected];
    return html`<div class="ruler top">
        ${xs.map((x) => html`<span class="tick" style="left:${x}px"><i>${x}</i></span>`)}
        ${sel ? html`<span class="mark" style="left:${sel.left}px;width:${sel.width}px"></span>` : nothing}
      </div>
      <div class="ruler left">
        ${ys.map((y) => html`<span class="tick" style="top:${y}px"><i>${y}</i></span>`)}
        ${sel ? html`<span class="mark" style="top:${sel.top}px;height:${sel.height}px"></span>` : nothing}
      </div>`;
  }

  protected render() {
    const inv = 1 / (this.scale || 1);
    return html`<div
      class="overlay"
      tabindex="0"
      style="width:${this.W}px;height:${this.H}px;--inv:${inv}"
      @pointermove=${this._move}
      @pointerup=${this._up}
      @pointercancel=${this._up}
      @keydown=${this._key}
      @pointerdown=${(e: PointerEvent) => {
        if (e.button === 2) return;
        this._setMulti([]);
        this._select(-1);
      }}
      @contextmenu=${(e: MouseEvent) => {
        e.preventDefault();
        this._emit("lc-context", { index: -1, x: e.clientX, y: e.clientY, under: this._under(e.clientX, e.clientY) });
      }}
    >
      ${this.layers.map((l, i) => {
        const r = this.rects[i];
        if (!r || !r.width) return nothing;
        const sel = i === this.selected;
        // A folder gets a box only while it is selected: dragging or scaling it moves and scales everything in it.
        if (l.folder && !(sel && this.mode !== "crop")) return nothing;
        // While a folder is being transformed, its contents' own boxes would only get in the way.
        if (!sel && this.mode === "transform" && this.layers[this.selected]?.folder) return nothing;
        const locked = this._locked(i);
        const og = this._origin(l);
        // The anchor point is moved in its own mode (⊕ Adjust); elsewhere it only shows where it is, when off-centre.
        const adjusting = sel && !locked && this.mode === "anchor" && !l._bound?.includes("rotation");
        const anchor = adjusting || (sel && !locked && (og.x !== 50 || og.y !== 50) && this.mode !== "crop");
        return html`<div
          class="box ${sel ? "selected" : ""} ${this.multi.includes(i) ? "multi" : ""} ${locked ? "locked" : ""} ${l.folder ? "folder" : ""} ${adjusting ? "anchoring" : ""}"
          data-i=${i}
          style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:${l.folder ? 10000 : sel ? 9000 : i + 1};transform:rotate(${Number(l.rotation ?? 0)}deg);transform-origin:${og.x}% ${og.y}%"
          @dblclick=${l.folder
            ? (e: MouseEvent) => {
                // Double-click inside a folder's box picks the layer under the pointer.
                const under = this._under(e.clientX, e.clientY).filter((j) => j !== i && !this.layers[j]?.folder);
                if (under.length) {
                  e.stopPropagation();
                  this._select(under[0]);
                }
              }
            : undefined}
          title=${l.name ?? l.card?.type ?? l.shape?.type ?? (l.text ? "Text" : l.adjust ? "Adjustment" : "Layer")}
          @pointerdown=${(e: PointerEvent) => e.button !== 2 && this._start(e, i, "move")}
          @contextmenu=${(e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            if (!this.multi.includes(i)) {
              this._setMulti([]);
              this._select(i);
            }
            this._emit("lc-context", { index: i, x: e.clientX, y: e.clientY, under: this._under(e.clientX, e.clientY) });
          }}
        >
          ${l.share
            ? html`<button class="gear" title="Shared space options" @pointerdown=${(e: Event) => e.stopPropagation()}
                @click=${(e: Event) => { e.stopPropagation(); this._emit("lc-share", i); }}>⚙</button>`
            : nothing}
          ${sel && !locked && this.mode === "transform" ? this._renderTransform(i, l, r) : nothing}
          ${sel && !locked && this.mode === "crop" ? this._renderCrop(i, l, r) : nothing}
          ${sel && !locked && this.mode === "move" && this.gradEdit?.index === i ? this._renderGradient(i, l, r) : nothing}
          ${sel && !locked && this.mode === "move" && l.mask?.type && !this.multi.length ? this._renderMask(i, l, r) : nothing}
          ${anchor
            ? adjusting
              ? html`<span class="anchor" style="left:${og.x}%;top:${og.y}%" title="Anchor point: drag it, or click anywhere in the layer (snaps to corners, edges and middle; Ctrl: no snap); double-click for the middle"
                  @pointerdown=${(e: PointerEvent) => this._anchorDrag(e, i)}
                  @dblclick=${(e: MouseEvent) => {
                    e.stopPropagation();
                    this._emit("lc-patch", { index: i, patch: this._anchorPatch(i, 50, 50), commit: true });
                  }}></span>`
              : html`<span class="anchor passive" style="left:${og.x}%;top:${og.y}%"></span>`
            : nothing}
          ${sel && !locked && this.mode === "move"
            ? html`${HANDLES.map((h) => html`<span class="handle ${h}" @pointerdown=${(e: PointerEvent) => this._start(e, i, h)}></span>`)}${l._bound?.includes("rotation")
                ? nothing
                : html`<span class="rotate" @pointerdown=${(e: PointerEvent) => this._start(e, i, "rotate")}></span>`}`
            : nothing}
          ${sel ? html`<span class="tag">${l.name ?? l.card?.type ?? l.shape?.type}</span>` : nothing}
        </div>`;
      })}
      ${this.gradEdit?.index === -1 && this.mode === "move" && this.W && this.H
        ? html`<div class="card-grad" style="width:${this.W}px;height:${this.H}px">${this._renderGradient(-1, undefined, { left: 0, top: 0, width: this.W, height: this.H })}</div>`
        : nothing}
      ${this.grid > 0
        ? html`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`
        : nothing}
      ${this.rulers ? this._renderRulers() : nothing}
      ${this._readout
        ? html`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`
        : nothing}
      ${this._guides.x.map((x) => html`<div class="guide v" style="left:${x}px"></div>`)}
      ${this._guides.y.map((y) => html`<div class="guide h" style="top:${y}px"></div>`)}
      ${this._marks.map((m) => {
        const v = m.x1 === m.x2;
        return html`<div class="gap ${v ? "v" : "h"} ${m.eq ? "eq" : ""}" style=${v ? `left:${m.x1}px;top:${m.y1}px;height:${m.y2 - m.y1}px` : `left:${m.x1}px;top:${m.y1}px;width:${m.x2 - m.x1}px`}
          ><span>${m.text}</span></div>`;
      })}
    </div>`;
  }

  static styles = css`
    :host {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 10001;
      --lc-accent: var(--primary-color, #03a9f4);
    }
    .overlay {
      position: relative;
      outline: none;
      touch-action: none;
      user-select: none;
    }
    .grid {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background-image: linear-gradient(to right, rgba(127, 127, 127, 0.25) calc(1px * var(--inv, 1)), transparent 0),
        linear-gradient(to bottom, rgba(127, 127, 127, 0.25) calc(1px * var(--inv, 1)), transparent 0);
    }
    .ruler {
      position: absolute;
      pointer-events: none;
      background: rgba(30, 30, 30, 0.75);
      color: #fff;
      overflow: hidden;
    }
    .ruler.top {
      left: 0;
      right: 0;
      top: calc(-16px * var(--inv, 1));
      height: calc(16px * var(--inv, 1));
    }
    .ruler.left {
      top: 0;
      bottom: 0;
      left: calc(-16px * var(--inv, 1));
      width: calc(16px * var(--inv, 1));
    }
    .ruler .tick {
      position: absolute;
      border-left: calc(1px * var(--inv, 1)) solid rgba(255, 255, 255, 0.6);
      height: 100%;
    }
    .ruler.left .tick {
      border-left: none;
      border-top: calc(1px * var(--inv, 1)) solid rgba(255, 255, 255, 0.6);
      width: 100%;
      height: auto;
    }
    .ruler i {
      position: absolute;
      font: normal calc(9px * var(--inv, 1)) sans-serif;
      left: calc(2px * var(--inv, 1));
      top: 0;
    }
    .ruler.left i {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      left: 0;
      top: calc(2px * var(--inv, 1));
    }
    .ruler .mark {
      position: absolute;
      background: var(--lc-accent);
      opacity: 0.6;
    }
    .ruler.top .mark {
      top: 0;
      height: 100%;
    }
    .ruler.left .mark {
      left: 0;
      width: 100%;
    }
    .readout {
      position: absolute;
      z-index: 100000;
      margin-top: calc(6px * var(--inv, 1));
      padding: calc(2px * var(--inv, 1)) calc(6px * var(--inv, 1));
      border-radius: calc(4px * var(--inv, 1));
      background: rgba(0, 0, 0, 0.8);
      color: #fff;
      font: calc(11px * var(--inv, 1)) sans-serif;
      white-space: nowrap;
      pointer-events: none;
    }
    .box {
      position: absolute;
      box-sizing: border-box;
      /* Clean view: only the selected layer shows its box; others show a hint on hover. */
      border: calc(1px * var(--inv, 1)) solid transparent;
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: color-mix(in srgb, var(--lc-accent) 60%, transparent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
    }
    /* Locked layers let clicks through to the layers under them, even while selected (select them in the list). */
    .box.locked {
      pointer-events: none;
    }
    .box.folder.selected {
      border-style: dashed;
    }
    /* The anchor point layers turn and scale around. */
    .anchor {
      position: absolute;
      width: 14px;
      height: 14px;
      margin: -7px 0 0 -7px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: color-mix(in srgb, var(--card-background-color, #fff) 70%, transparent);
      box-sizing: border-box;
      cursor: crosshair;
      scale: calc(var(--inv, 1) * var(--lc-touch, 1));
      z-index: 2;
    }
    .anchor.passive {
      pointer-events: none;
      opacity: 0.75;
      width: 10px;
      height: 10px;
      margin: -5px 0 0 -5px;
    }
    .box.selected.anchoring {
      cursor: crosshair;
    }
    .anchor::before,
    .anchor::after {
      content: "";
      position: absolute;
      background: var(--lc-accent);
      left: 50%;
      top: 50%;
    }
    .anchor::before {
      width: 20px;
      height: 2px;
      margin: -1px 0 0 -10px;
    }
    .anchor::after {
      width: 2px;
      height: 20px;
      margin: -10px 0 0 -1px;
    }
    .box.multi {
      border: calc(2px * var(--inv, 1)) dashed var(--lc-accent);
    }
    .box.selected {
      border: calc(2px * var(--inv, 1)) solid var(--lc-accent);
    }
    .handle,
    .rotate,
    .tag {
      scale: var(--inv, 1);
    }
    /* Touch screens: bigger handles to grab (the workspace sets --lc-touch). */
    .handle,
    .rotate {
      scale: calc(var(--inv, 1) * var(--lc-touch, 1));
    }
    .handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--lc-accent);
      box-sizing: border-box;
      border-radius: 2px;
    }
    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; transform-origin: 100% 100%; }
    .handle.n { left: calc(50% - 5px); top: -6px; cursor: ns-resize; transform-origin: 50% 100%; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; transform-origin: 0 100%; }
    .handle.e { right: -6px; top: calc(50% - 5px); cursor: ew-resize; transform-origin: 0 50%; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; transform-origin: 0 0; }
    .handle.s { left: calc(50% - 5px); bottom: -6px; cursor: ns-resize; transform-origin: 50% 0; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; transform-origin: 100% 0; }
    .handle.w { left: -6px; top: calc(50% - 5px); cursor: ew-resize; transform-origin: 100% 50%; }
    .rotate {
      position: absolute;
      left: calc(50% - 6px);
      top: -30px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: var(--card-background-color, #fff);
      box-sizing: border-box;
      cursor: grab;
      transform-origin: 50% 100%;
    }
    .rotate::after {
      content: "";
      position: absolute;
      left: 3px;
      top: 10px;
      width: 2px;
      height: 16px;
      background: var(--lc-accent);
    }
    .tag {
      position: absolute;
      left: -2px;
      bottom: 100%;
      margin-bottom: 2px;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      white-space: nowrap;
      pointer-events: none;
      transform-origin: 0 100%;
      font-family: var(--ha-font-family-body, sans-serif);
    }
    .gear {
      position: absolute;
      right: 4px;
      top: 4px;
      z-index: 3;
      scale: var(--inv, 1);
      transform-origin: 100% 0;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: none;
      background: var(--lc-accent);
      color: #fff;
      font-size: 15px;
      line-height: 26px;
      padding: 0;
      cursor: pointer;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
    }
    .tx-outline,
    .grad-line {
      position: absolute;
      left: 0;
      top: 0;
      overflow: visible;
      pointer-events: none;
    }
    .tx-outline polygon {
      fill: none;
      stroke: var(--lc-accent);
      stroke-width: calc(1.5px * var(--inv, 1));
      stroke-dasharray: calc(5px * var(--inv, 1));
    }
    .txh,
    .croph,
    .gend,
    .gstop {
      position: absolute;
      box-sizing: border-box;
      translate: -50% -50%;
      scale: var(--inv, 1);
      z-index: 2;
    }
    .txh {
      width: 12px;
      height: 12px;
      background: #fff;
      border: 2px solid var(--lc-accent);
    }
    .txh.corner {
      cursor: crosshair;
    }
    .txh.slant {
      border-radius: 50%;
      background: var(--lc-accent);
    }
    .txh.slant.n,
    .txh.slant.s {
      cursor: ew-resize;
    }
    .txh.slant.e,
    .txh.slant.w {
      cursor: ns-resize;
    }
    .dim {
      position: absolute;
      background: rgba(0, 0, 0, 0.45);
      pointer-events: none;
    }
    .crop-frame {
      position: absolute;
      box-sizing: border-box;
      border: calc(1.5px * var(--inv, 1)) dashed #fff;
      outline: calc(1px * var(--inv, 1)) solid rgba(0, 0, 0, 0.5);
      pointer-events: none;
    }
    .croph {
      background: #fff;
      border: 1px solid #000;
    }
    .croph.h {
      width: 28px;
      height: 6px;
      cursor: ns-resize;
    }
    .croph.v {
      width: 6px;
      height: 28px;
      cursor: ew-resize;
    }
    .card-grad {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 9999;
      pointer-events: none;
    }
    .card-grad > * {
      pointer-events: auto;
    }
    .card-grad > svg {
      pointer-events: none;
    }
    .grad-line circle {
      fill: none;
      stroke: #fff;
      stroke-width: calc(2px * var(--inv, 1));
    }
    .grad-line circle.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(4px * var(--inv, 1));
    }
    .grad-line circle.hit {
      stroke: transparent;
      stroke-width: calc(14px * var(--inv, 1));
      pointer-events: stroke;
      cursor: copy;
    }
    .grad-line line {
      stroke: #fff;
      stroke-width: calc(2px * var(--inv, 1));
    }
    .grad-line line.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(4px * var(--inv, 1));
    }
    .grad-line line.hit {
      stroke: transparent;
      stroke-width: calc(14px * var(--inv, 1));
      pointer-events: stroke;
      cursor: copy;
    }
    .gend {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 2px solid #fff;
      background: rgba(0, 0, 0, 0.5);
      cursor: grab;
    }
    .gstop {
      width: 16px;
      height: 16px;
      border-radius: 3px;
      border: 2px solid #fff;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
      cursor: ew-resize;
    }
    .mask-line ellipse {
      fill: none;
      stroke: #fff;
      stroke-width: calc(1.5px * var(--inv, 1));
      stroke-dasharray: calc(5px * var(--inv, 1));
    }
    .mask-line ellipse.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(3px * var(--inv, 1));
      stroke-dasharray: none;
    }
    .mcentre,
    .msize,
    .mstop {
      position: absolute;
      box-sizing: border-box;
      translate: -50% -50%;
      scale: calc(var(--inv, 1) * var(--lc-touch, 1));
      z-index: 3;
    }
    .mcentre {
      width: 14px;
      height: 14px;
      rotate: 45deg;
      border: 2px solid #fff;
      background: #e91e63;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
      cursor: move;
    }
    .mcentre.fixed {
      cursor: default;
      pointer-events: none;
      width: 10px;
      height: 10px;
    }
    .msize {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid #e91e63;
      background: #fff;
      cursor: nwse-resize;
    }
    .mstop {
      width: 14px;
      height: 14px;
      border-radius: 3px;
      border: 2px solid #fff;
      background: #000;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
      cursor: grab;
    }
    .mstop.end {
      background: transparent;
    }
    .gstop.removing {
      opacity: 0.35;
    }
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: calc(1px * var(--inv, 1)); }
    .guide.h { left: 0; right: 0; height: calc(1px * var(--inv, 1)); }
    .gap {
      position: absolute;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
      --c: #ff4081;
    }
    .gap.eq { --c: #00b0ff; }
    .gap.h { height: 0; border-top: calc(1px * var(--inv, 1)) dashed var(--c); }
    .gap.v { width: 0; border-left: calc(1px * var(--inv, 1)) dashed var(--c); }
    .gap span {
      background: var(--c);
      color: #fff;
      font: 600 10px/1 system-ui, sans-serif;
      padding: 2px 4px;
      border-radius: 3px;
      white-space: nowrap;
      position: absolute;
      transform: scale(var(--inv, 1));
    }
  `;
}

if (!customElements.get("layer-card-overlay")) customElements.define("layer-card-overlay", LayerCardOverlay);
