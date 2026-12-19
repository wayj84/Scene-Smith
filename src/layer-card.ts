import { MotionPlayer, motionEntity } from "./motion";
import { constraintStyle } from "./responsive";
import { resolveComponents } from "./components";
import { isMediaSource, mediaUrl } from "./mediaurl";
import { LocalVisibility } from "./local-visibility";
import { LayerGestures } from "./gestures";
import { LitElement, css, html, nothing, render as litRender, svg, type PropertyValues } from "lit";
import { alphaBounds } from "./trim";
import { effectSvg, ghostSvg, isSvgEffect } from "./effects";
import { collectEntities, collectMediaQueries, hasTimeCondition, type MediaMatcher } from "./conditions";
import "./editor";
import "./overlay";
import type { OverlayLayer } from "./overlay";
import { BINDABLE, isBinding } from "./bind";
import { closeExpanded, isExpandedOpen, setExpandedHass } from "./expand";
import { bus, emit, type PatchDetail } from "./bus";
import { fitScale } from "./presets";
import { gradientCss, fade, renderShape } from "./shape";
import "./bg";
import { animationCss, backgroundOf } from "./style";
import { installTransformedPointer } from "./pointer";
import { ensureFonts, fontsIn } from "./richtext";
import { inlineFonts, pictureMask, shapeMask, textMask } from "./clipmask";
import "./video";
import "./control";
import { renderTemplate } from "./template";
import { checkConditions, TEMPLATE_EVENT } from "./conditions";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { containers, descendants, designFor, inLayout, inRule, inScene, layerTree, pageHeight, pageWidth, routeLayout, routeRule, routeScene, warpMatrix } from "./layout";
import { attachMap, clampView, mapLimits, startView, zoomAt, type MapBox, type MapView } from "./mapview";
import { templateEntities, templateTimed } from "./template";
import { cameraOf } from "./camera";
import { luminance, parseColor, pictureLuminance } from "./color";
import type { Rect } from "./geometry";
import { LowPower, pauseVideos } from "./lowpower";
import { applyTweaks } from "./analyze";
import { computeLayer, originOf, recolorFilter } from "./style";
import type { ActionConfig, Hass, LayerCardConfig, LayerConfig, LovelaceCard } from "./types";
import { toAspectRatio, toCssLength } from "./units";

/** A text layer's own styles. */
function textStyle(t: NonNullable<LayerConfig["text"]>): string {
  return [
    `font-size:${Number(t.size ?? 24)}px`,
    `font-weight:${t.weight ?? 400}`,
    t.font ? `font-family:${t.font}` : "",
    t.color ? `color:${t.color}` : "",
    `text-align:${t.align ?? "left"}`,
    t.align === "justify" ? `text-align-last:${t.align_last === "justify" ? "justify" : t.align_last ?? "left"}` : "",
    `justify-content:${t.align === "center" ? "center" : t.align === "right" ? "flex-end" : "flex-start"}`,
    `align-items:${t.valign === "middle" ? "center" : t.valign === "bottom" ? "flex-end" : "flex-start"}`,
    t.line_height ? `line-height:${t.line_height}` : "",
    t.letter_spacing ? `letter-spacing:${t.letter_spacing}px` : "",
    t.transform ? `text-transform:${t.transform}` : "",
    t.padding || t.padding_x !== undefined || t.padding_y !== undefined
      ? `padding:${Number(t.padding_y ?? t.padding ?? 0)}px ${Number(t.padding_x ?? t.padding ?? 0)}px;box-sizing:border-box`
      : "",
  ].filter(Boolean).join(";");
}

/** Paragraph and column settings for a text layer's inner box, or "" when there are none. */
export function paraStyle(t: NonNullable<LayerConfig["text"]>, columns = true): string {
  const n = (v: unknown) => Number(v) || 0;
  const cols = columns ? Math.max(1, Math.min(8, Math.round(n(t.columns)) || 1)) : 1;
  const any = t.align === "justify" || n(t.indent_left) || n(t.indent_right) || n(t.indent_first) || n(t.space_before) || n(t.space_after) || t.hyphenate || cols > 1;
  if (!any) return "";
  return [
    n(t.indent_left) ? `padding-left:${n(t.indent_left)}px` : "",
    n(t.indent_right) ? `padding-right:${n(t.indent_right)}px` : "",
    n(t.indent_first) ? `--lc-ti:${n(t.indent_first)}px` : "",
    n(t.space_before) ? `--lc-sb:${n(t.space_before)}px` : "",
    n(t.space_after) ? `--lc-sa:${n(t.space_after)}px` : "",
    t.hyphenate ? "hyphens:auto;-webkit-hyphens:auto" : "",
    cols > 1 ? `column-count:${cols};column-gap:${t.column_gap ?? 24}px` : "",
    cols > 1 && t.column_rule ? "column-rule:1px solid color-mix(in srgb, currentColor 30%, transparent)" : "",
  ].filter(Boolean).join(";");
}

export const CARD_VERSION = "1.0.5";

interface CardHelpers {
  createCardElement(config: unknown): LovelaceCard;
}

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<CardHelpers>;
    customCards?: Array<Record<string, unknown>>;
  }
}

interface ChildSlot {
  key: string;
  el?: LovelaceCard;
}

type LayerView = ReturnType<typeof computeLayer>;

/** Validates and normalises a user config. Throws with a readable message on errors. */
export function validateConfig(config: unknown): LayerCardConfig {
  if (!config || typeof config !== "object") throw new Error("Invalid configuration");
  const c = config as LayerCardConfig;
  if (!Array.isArray(c.layers)) throw new Error("layer-card needs a `layers` list");
  c.layers.forEach((l: LayerConfig, i: number) => {
    if (!l || typeof l !== "object") throw new Error(`Layer ${i + 1} is not an object`);
  });
  const resolved = resolveComponents(c);
  resolved.layers.forEach((l, i) => {
    if (l.shape) {
      if (typeof l.shape !== "object" || !l.shape.type) throw new Error(`Layer ${i + 1}: \`shape\` needs a \`type\``);
    } else if (l.folder || l.share || l.adjust || l.text || l.picture || l.video || l.control) {
      /* layers without a card */
    } else if (!l.card || typeof l.card !== "object" || !l.card.type)
      throw new Error(`Layer ${i + 1}${l.name ? ` (${l.name})` : ""} needs a \`card\` with a \`type\`, or a \`shape\``);
    if (l.overrides && !Array.isArray(l.overrides)) throw new Error(`Layer ${i + 1}: \`overrides\` must be a list`);
    if (l.visibility && !Array.isArray(l.visibility)) throw new Error(`Layer ${i + 1}: \`visibility\` must be a list`);
  });
  toAspectRatio(c.aspect_ratio);
  toCssLength(c.height);
  return resolved;
}

let fxCounter = 0;

/** The address of the biggest picture drawn inside an element, looking through cards' shadow roots. */
function biggestPicture(root: Element): string | undefined {
  let best: { url: string; area: number } | undefined;
  let seen = 0;
  const consider = (url: string | undefined, el: Element) => {
    if (!url || url.startsWith("data:image/svg")) return;
    const r = el.getBoundingClientRect();
    const area = r.width * r.height;
    if (area > 64 && (!best || area > best.area)) best = { url, area };
  };
  const walk = (n: Element | ShadowRoot) => {
    for (const el of Array.from(n.children)) {
      if (++seen > 3000) return;
      if (el.classList?.contains("ghost")) continue;
      if (el instanceof HTMLImageElement) consider(el.currentSrc || el.src, el);
      else if (el instanceof HTMLVideoElement) consider(el.poster, el);
      else if (el instanceof HTMLElement) {
        const bg = el.style.backgroundImage || (el.getBoundingClientRect().width > 40 ? getComputedStyle(el).backgroundImage : "");
        const m = bg && bg !== "none" ? /url\(["']?([^"')]+)["']?\)/.exec(bg) : null;
        if (m) consider(m[1], el);
      }
      if (el.shadowRoot) walk(el.shadowRoot);
      walk(el);
    }
  };
  walk(root);
  return best?.url;
}

/** Whether a folder has its own rotation, slant or perspective. */
function folderTransformed(s: { rotation?: unknown; skew_x?: unknown; skew_y?: unknown; warp?: unknown[] }): boolean {
  return !!(Number(s.rotation) || Number(s.skew_x) || Number(s.skew_y) || (Array.isArray(s.warp) && s.warp.some((n) => Number(n))));
}

/** A picture address worth loading: not empty and not an entity's "unknown" / "unavailable" / "None". */
function usablePicture(url: string | undefined): string | undefined {
  const u = (url ?? "").trim();
  if (!u || /^(unknown|unavailable|none|null|undefined)$/i.test(u)) return undefined;
  // An address has a slash or a scheme; a bare word is a value that didn't resolve to one.
  return /[/:]/.test(u) ? u : undefined;
}
/** Trimmed copies of pictures, by address: an object URL, the original address (couldn't trim) or a pending load. */
const trimCache = new Map<string, string | Promise<void>>();
const TRIM_KEEP = 24;

/**
 * A copy of the picture with its see-through edges cut off, made once per address. Returns undefined while it is
 * being made (and calls `ready` when done). Pictures that can't be read (another site without CORS) come back as is.
 */
export function trimmedPicture(url: string, ready: () => void): string | undefined {
  const hit = trimCache.get(url);
  if (typeof hit === "string") return hit;
  if (hit) {
    void hit.then(ready);
    return undefined;
  }
  const job = trimPicture(url)
    .catch(() => url)
    .then((out) => {
      trimCache.set(url, out);
      // Keep the newest few; free the oldest copies.
      while (trimCache.size > TRIM_KEEP) {
        const [k, v] = trimCache.entries().next().value as [string, string | Promise<void>];
        if (typeof v !== "string") break;
        if (v.startsWith("blob:")) URL.revokeObjectURL(v);
        trimCache.delete(k);
      }
      ready();
    });
  trimCache.set(url, job);
  return undefined;
}

async function trimPicture(url: string): Promise<string> {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.decoding = "async";
  await new Promise<void>((ok, fail) => {
    img.onload = () => ok();
    img.onerror = () => fail(new Error("load"));
    img.src = url;
  });
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  if (!w || !h) return url;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return url;
  ctx.drawImage(img, 0, 0);
  const b = alphaBounds(ctx.getImageData(0, 0, w, h).data, w, h); // throws for unreadable pictures
  if (!b || (b.x0 === 0 && b.y0 === 0 && b.x1 === w && b.y1 === h)) return url;
  const out = document.createElement("canvas");
  out.width = b.x1 - b.x0;
  out.height = b.y1 - b.y0;
  out.getContext("2d")!.drawImage(c, b.x0, b.y0, out.width, out.height, 0, 0, out.width, out.height);
  const blob = await new Promise<Blob | null>((ok) => out.toBlob(ok, "image/png"));
  return blob ? URL.createObjectURL(blob) : url;
}

/** A picture that fails to load hides itself (and its tint), and shows again once a new address loads. */
function hideBroken(e: Event): void {
  const img = e.target as HTMLElement;
  img.classList.add("broken");
  const t = img.nextElementSibling as HTMLElement | null;
  if (t?.classList.contains("tint")) t.classList.add("broken");
}
function showLoaded(e: Event): void {
  const img = e.target as HTMLElement;
  img.classList.remove("broken");
  const t = img.nextElementSibling as HTMLElement | null;
  if (t?.classList.contains("tint")) t.classList.remove("broken");
}

/** A CSS mask that is the picture's own shape, placed like the picture. */
function maskOf(url: string, position: string | undefined, size: string): string {
  return `url("${url.replace(/"/g, "%22")}") ${position ?? "center"} / ${size} no-repeat`;
}

export class LayerCard extends LitElement {
  static properties = {
    preview: { type: Boolean, reflect: true },
    expanded: { type: Boolean, reflect: true },
    _config: { state: true },
    _views: { state: true },
    _size: { state: true },
    _editMode: { state: true },
    _editing: { state: true },
    _inEditor: { state: true },
    _selected: { state: true },
    _multi: { state: true },
    _rects: { state: true },
    _scale: { state: true },
    _canvasH: { state: true },
    _offsetX: { state: true },
    _offsetY: { state: true },
  };

  preview = false;
  /** True for the copy shown in the big editing view. */
  expanded = false;
  /** The editor's Preview: shows this device layout whatever the screen. */
  forceLayout?: string;
  /** Scene picked by a tap ("" = the base arrangement); undefined = follow the scenes' conditions. */
  private _pickedScene?: string;
  /** Scene showing at the last compute. */
  private _scene?: string | null = null;
  /** Magic Move in progress: until when, and the layers showing when it started. */
  private _morph?: { until: number; shown: Set<number>; timer: number };
  private _config?: LayerCardConfig;
  private _hass?: Hass;
  private _motion = new MotionPlayer();
  private _motionIds: string[] = [];
  private _animated = false;
  private _views: LayerView[] = [];
  private _viewKey = "";
  private _slots: ChildSlot[] = [];
  private _childIndices: number[] = [];
  private _hasTweaks = false;
  private _tweakFrame = 0;
  private _helpers?: Promise<CardHelpers>;
  private _media: { mql: MediaQueryList; fn: () => void }[] = [];
  private _clockTimer?: number;
  private _matcher: MediaMatcher = (q) => window.matchMedia(q).matches;
  /** True when this is the preview beside an open SceneSmith editor: shows drag handles. */
  private _editing = false;
  /** This is the preview beside an open SceneSmith editor (Home Assistant's, or the workspace's). */
  private _inEditor = false;
  private _selected = -1;
  private _multi: number[] = [];
  private _rects: Rect[] = [];
  private _scale = 1;
  private _canvasH = 0;
  private _layoutW = 0;
  private _offsetX = 0;
  private _expandBaseW = 0;
  private _offsetY = 0;
  /** Workspace zoom (0 = fit) and pan, used only in the big editing view. */
  private _zoom = 0;
  private _panX = 0;
  private _panY = 0;
  private _fit = 1;
  /** Unique per card, so filter ids never clash once copied into the page. */
  private _fxPrefix = `lc-fx${++fxCounter}`;
  /** Copy of the SVG filters in the page itself: Safari does not find url(#id) filters inside a shadow root. */
  private _pageDefs?: SVGSVGElement;
  private _hostRo?: ResizeObserver;
  private _editTimer?: number;

  static getConfigElement(): HTMLElement {
    return document.createElement("layer-card-editor");
  }

  static getStubConfig(): Omit<LayerCardConfig, "type"> {
    return {
      aspect_ratio: "16:9",
      layers: [
        {
          name: "Background",
          card: { type: "markdown", content: " " },
          x: 0, y: 0, width: 100, height: 100,
        },
        {
          name: "Clock",
          card: { type: "clock" },
          x: 5, y: 10, width: 40, height: "auto",
          background: "transparent",
          shadow: { x: 0, y: 4, blur: 12, color: "rgba(0,0,0,0.4)" },
        },
      ],
    };
  }

  setConfig(config: unknown): void {
    const c = validateConfig(config);
    this._gestures.cancel();
    this._motion.clear();
    this._config = c;
    const animated = this._config.layers.filter(l => l.timeline || l.interactions);
    this._animated = animated.length > 0;
    this._motionIds = animated.map(motionEntity).filter(Boolean);
    this._configJson = JSON.stringify(config);
    this._deps = this._collectDeps(this._config);
    this._checkEditing();
    this._syncSlots();
    this._watchPower();
    this._listenMedia();
    this._recompute(true);
  }

  set hass(hass: Hass) {
    const prev = this._hass;
    this._hass = hass;
    if (this._inEditor && !this.expanded && isExpandedOpen()) setExpandedHass(hass);
    // Hidden layers catch up when they show again (see _recompute), like Home Assistant's conditional card.
    for (const i of this._childIndices) {
      const el = this._slots[i].el;
      if (el && this._views[i]?.visible !== false) el.hass = hass;
    }
    if (this._depsChanged(prev, hass)) this._recompute(false);
    if (this._animated && this._motionIds.some(id => prev?.states[id] !== hass.states[id])) this.requestUpdate();
    this._scheduleTweaks();
  }

  /** Entities the layers' conditions and bindings read; undefined means "check on every update". */
  private _deps?: string[];
  private _configJson = "";
  /** The config as JSON, for the editor to recognise this card on the dashboard. */
  get configJson(): string {
    return this._configJson;
  }

  private _collectDeps(c: LayerCardConfig): string[] | undefined {
    const out = new Set<string>();
    for (const scene of c.scenes ?? []) if (!collectEntities(scene.when, out)) return undefined;
    for (const l of c.layers) {
      if (!collectEntities(l.visibility, out)) return undefined;
      for (const o of l.overrides ?? []) {
        if (!collectEntities(o.conditions, out)) return undefined;
        for (const v of Object.values(o.set ?? {})) if (isBinding(v)) out.add(v.entity);
      }
      for (const k of BINDABLE) {
        const v = l[k];
        if (isBinding(v)) out.add(v.entity);
      }
      templateEntities(l.text?.content, out);
      templateEntities(l.picture?.url, out);
      templateEntities(l.background_image?.url, out);
      templateEntities(l.video?.url, out);
      templateEntities(l.background_video?.url, out);
      for (const id of [l.picture?.fade_with, l.video?.entity, l.background_video?.entity, l.control?.entity]) if (id) out.add(id);
      for (const cond of [...(l.video?.play_when ?? []), ...(l.background_video?.play_when ?? []), ...(l.animation?.when ?? [])])
        for (const id of [cond.entity, cond.entity_id]) if (typeof id === "string") out.add(id);
    }
    templateEntities(c.background_image?.url, out);
    templateEntities(c.background_video?.url, out);
    if (c.background_video?.entity) out.add(c.background_video.entity);
    return [...out];
  }

  private _depsChanged(prev: Hass | undefined, next: Hass): boolean {
    if (!prev || !this._deps || prev.user !== next.user) return true;
    for (const id of this._deps) if (prev.states[id] !== next.states[id]) return true;
    return false;
  }

  get hass(): Hass | undefined {
    return this._hass;
  }

  /** Masonry dashboards: about how tall the card is, in 50 px units, so columns balance. */
  getCardSize(): number {
    const c = this._config;
    const h = c?.height;
    if (typeof h === "string" && h.endsWith("px")) return Math.max(1, Math.ceil(parseFloat(h) / 50));
    const d = c?.design;
    if (d && d.width > 0 && d.height > 0) {
      // A masonry column is about 400-500 px wide; a design keeps its shape.
      const w = Math.min(d.width, 450);
      return Math.max(1, Math.min(30, Math.ceil(((w * d.height) / d.width) / 50)));
    }
    return 6;
  }

  /**
   * Sections dashboards: a design starts as wide as its shape suits (a phone-shaped one takes half a section,
   * a wide one the whole width) and grows rows to keep its shape; a fixed height asks for that many rows.
   */
  getGridOptions() {
    const c = this._config;
    const d = c?.design;
    const h = c?.height;
    const fixed = typeof h === "string" && h.endsWith("px") ? parseFloat(h) : 0;
    // A section row is 56 px with an 8 px gap.
    const rows = fixed > 0 ? Math.max(1, Math.round((fixed + 8) / 64)) : "auto";
    if (d && d.width > 0 && d.height > 0) {
      const tall = d.height / d.width;
      const columns = tall > 1.2 ? 6 : 12;
      return { columns, rows, min_columns: tall > 1.2 ? 3 : 6, min_rows: 1 };
    }
    return { columns: 12, rows, min_columns: 3, min_rows: 1 };
  }

  /** Camera streams stop while any SceneSmith editor is open, and while the card is off screen or the tab is hidden. */
  private _editorOpen = false;
  private _showAll = bus().showAll;
  /** Children are in preview mode (which shows all their conditional cards) only while the editor's conditions switch is off. */
  private _childPreview(): boolean {
    return this.preview && bus().showAll;
  }
  private _offscreen = false;
  private _io?: IntersectionObserver;
  private _camerasPaused(): boolean {
    return this._offscreen || (this._editorOpen && this._config?.layers.some((l) => cameraOf(l) && l.live_in_editor !== true) === true);
  }
  /** A template condition's answer came back from Home Assistant. */
  private _onTemplate = (): void => {
    if (this._config) this._recompute(false);
  };
  private _onVisibility = (): void => this._setOffscreen(document.visibilityState === "hidden" || this._outOfView);
  private _outOfView = false;
  private _setOffscreen(v: boolean): void {
    if (v) this._gestures.cancel();
    if (v === this._offscreen) return;
    this._offscreen = v;
    this._motion.pause(v || this.hasAttribute("low-power"));
    if (this._config?.layers.some((l) => cameraOf(l))) this.requestUpdate();
  }

  /** A video that the browser wouldn't start is lifted above the layers covering it until it plays, so a tap reaches it. */
  private _onVideoBlocked = (e: Event): void => {
    e.stopPropagation();
    const on = !!(e as CustomEvent<{ blocked: boolean }>).detail?.blocked;
    const root = this.renderRoot as ShadowRoot | undefined;
    for (const el of e.composedPath()) {
      if (!(el instanceof HTMLElement) || el.getRootNode() !== root) continue;
      if (el.tagName === "LAYER-CARD-VIDEO" || el.classList.contains("layer")) el.classList.toggle("lc-raise", on && !this._editing);
    }
  };

  /** Low-power mode (wall tablets): resting pauses animations, videos and blurs. Never while editing. */
  private _lowPower = new LowPower((rest) => {
    this.toggleAttribute("low-power", rest);
    this._motion.pause(rest || this._offscreen);
    if (rest) this._resumeVideos = pauseVideos(this.renderRoot);
    else {
      this._resumeVideos?.();
      this._resumeVideos = undefined;
    }
  });
  private _resumeVideos?: () => void;
  private _watchPower(): void {
    if (this.isConnected && !this.preview && !this._editing) this._lowPower.set(this._config?.low_power);
    else this._lowPower.stop();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._local.resume();
    if (this._animated) this.requestUpdate();
    window.addEventListener("blur", this._gestures.cancel);
    queueMicrotask(() => this._watchPower());
    this.addEventListener("lc-video-blocked", this._onVideoBlocked);
    this.addEventListener("lc-local-action", this._onLocalAction as EventListener);
    this._mapOff ??= attachMap({
      el: this,
      viewport: () => (this._moveMode() === "map" ? (this.renderRoot?.querySelector("ha-card") as HTMLElement | null) : null),
      box: () => (this._moveMode() === "map" ? this._mapBox() : undefined),
      cfg: () => this._config?.map,
      get: () => this._mapView ?? { s: this._scale || 1, x: 0, y: 0 },
      set: (v, animate) => this._setMapView(v, animate),
      cancelTap: this._gestures.cancel,
      idle: () => this._mapIdle(),
    });
    this._editorOpen = bus().active > 0;
    if (!this._io && typeof IntersectionObserver !== "undefined") {
      this._io = new IntersectionObserver(([e]) => {
        this._outOfView = !e.isIntersecting;
        this._onVisibility();
      });
      this._io.observe(this);
    }
    document.addEventListener("visibilitychange", this._onVisibility);
    window.addEventListener("resize", this._layout);
    if (!this._hostRo) {
      // Laid out on the next frame: a map or horizontal card sets its own height from its width, which would
      // otherwise trip the browser's "ResizeObserver loop" warning.
      this._hostRo = new ResizeObserver(() => {
        cancelAnimationFrame(this._roFrame);
        this._roFrame = requestAnimationFrame(() => this._layout());
      });
      this._hostRo.observe(this);
    }
    this._checkEditMode();
    window.addEventListener("location-changed", this._checkEditMode);
    window.addEventListener("popstate", this._checkEditMode);
    window.addEventListener(TEMPLATE_EVENT, this._onTemplate);
    this._listenMedia();
    const b = bus();
    if (!this.preview) b.cards.add(this);
    b.addEventListener("select", this._onBusSelect);
    b.addEventListener("multi", this._onBusMulti);
    b.addEventListener("state", this._onBusState);
    b.addEventListener("edit-text-request", this._onTextRequest);
    b.addEventListener("edit-text-end", this._onTextEnd);
    this._checkEditing();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("blur", this._gestures.cancel);
    this._local.pause();
    this._motion.clear();
    window.cancelAnimationFrame(this._roFrame);
    this._gestures.cancel();
    window.clearTimeout(this._tweakTimer);
    window.cancelAnimationFrame(this._tweakFrame);
    this._tweakFrame = 0;
    this._lowPower.stop();
    this._mapOff?.();
    this._mapOff = undefined;
    window.clearTimeout(this._springTimer);
    window.clearTimeout(this._snapTimer);
    this._unlistenScroll();
    window.clearInterval(this._picTimer);
    this._picTimer = undefined;
    this._io?.disconnect();
    this._io = undefined;
    document.removeEventListener("visibilitychange", this._onVisibility);
    window.removeEventListener("resize", this._layout);
    this._hostRo?.disconnect();
    this._hostRo = undefined;
    window.removeEventListener("location-changed", this._checkEditMode);
    window.removeEventListener("popstate", this._checkEditMode);
    window.removeEventListener(TEMPLATE_EVENT, this._onTemplate);
    this._sizeRo?.disconnect();
    this._sizeRo = undefined;
    this._unlistenMedia();
    const b = bus();
    b.cards.delete(this);
    b.removeEventListener("select", this._onBusSelect);
    b.removeEventListener("multi", this._onBusMulti);
    b.removeEventListener("state", this._onBusState);
    b.removeEventListener("edit-text-request", this._onTextRequest);
    b.removeEventListener("edit-text-end", this._onTextEnd);
    this._stopEditTimer();
    this._pageDefs?.remove();
    this._pageDefs = undefined;
  }

  // ---------- editing in Home Assistant's preview ----------

  private _onBusSelect = (e: Event): void => {
    if (!this._editing) return;
    this._selected = (e as CustomEvent<number>).detail;
  };

  private _onBusMulti = (e: Event): void => {
    if (!this._editing) return;
    this._multi = (e as CustomEvent<number[]>).detail ?? [];
  };

  private _onOverlayMulti = (e: Event): void => {
    e.stopPropagation();
    const m = (e as CustomEvent<number[]>).detail;
    this._multi = m;
    bus().multi = m;
    emit("multi", m);
  };

  private _onBusState = (): void => {
    // The scene being edited changed: glide there.
    if (this.preview && this._config?.scenes?.length && (bus().scene || undefined) !== (this._scene ?? undefined)) this._recompute(true);
    // A state being edited changed: show it, animating the way it will on the dashboard.
    const re = this._ruleEdit();
    const rk = re ? `${re.layer}:${re.rule}` : "";
    if (rk !== this._ruleKey) {
      this._ruleKey = rk;
      if (this._config) {
        this._playStates();
        this._recompute(true);
      }
    }
    const editing = bus().active > 0;
    if (editing !== this._editorOpen) {
      this._editorOpen = editing;
      if (this._config?.layers.some((l) => cameraOf(l))) this.requestUpdate();
    }
    if (bus().showAll !== this._showAll) {
      this._showAll = bus().showAll;
      // Cards inside layers (stacks, conditional cards, per-card visibility) follow the same switch:
      // Home Assistant shows every conditional card to a card in preview mode.
      for (const sl of this._slots) if (sl.el) sl.el.preview = this._childPreview();
      if (this.expanded) this._recompute(true);
    }
    if (this.expanded) {
      const b = bus();
      if (b.active === 0) {
        closeExpanded();
        return;
      }
      if (b.configJson && b.configJson !== this._configJson) {
        try {
          this.setConfig(JSON.parse(b.configJson));
        } catch {
          /* keep the last good config */
        }
      }
    }
    this._checkEditing();
    if (this._editing) {
      this._measureEdit();
      this.requestUpdate();
    }
  };

  /** Only the preview whose config matches the open editor's gets the handles. */
  private _checkEditing(): void {
    const b = bus();
    const inEditor = !!this.preview && b.active > 0 && !!this._config && b.configJson === this._configJson;
    if (inEditor !== this._inEditor) {
      this._inEditor = inEditor;
      this._layout();
    }
    // Handles only in the workspace; Home Assistant's own preview stays a clean view of the card.
    const on = inEditor && this.expanded;
    if (on !== this._editing) {
      this._editing = on;
      if (on) {
        this._selected = b.selected;
        this._multi = b.multi;
        this._editTimer = window.setInterval(() => this._measureEdit(), 1000);
      } else {
        this._stopEditTimer();
      }
      this._layout();
    }
  }

  private _stopEditTimer(): void {
    if (this._editTimer) window.clearInterval(this._editTimer);
    this._editTimer = undefined;
  }

  /** Width the canvas is laid out at while editing: the dashboard's, a custom one, or none (fit). */
  private _wantedWidth(): number {
    const b = bus();
    if (b.widthMode === "custom") return Math.max(100, b.customWidth);
    if (b.widthMode === "auto") return b.dashWidth;
    return 0;
  }

  /** Height left for the card on screen below Home Assistant's header. */
  private _availHeight(): number {
    const header = parseFloat(getComputedStyle(this).getPropertyValue("--header-height")) || 56;
    return window.innerHeight - header - 16;
  }

  /**
   * Works out the width the canvas is laid out at and the single scale applied to it.
   * A fixed design size always wins; otherwise the editor's preview may lay out at the dashboard width.
   */
  private _layout = (): void => {
    const c = this._config;
    if (!c) return;
    const design = this._design();
    const hostW = this.clientWidth;
    let layoutW = 0;
    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;
    if (this.expanded) {
      // Workspace: lay out at the design (or dashboard) width; zoom is the user's, or fit to the view.
      const hostH = this.clientHeight || this._availHeight();
      const pad = 48;
      const hasDesign = !!(design && design.width > 0 && design.height > 0);
      layoutW = hasDesign ? design!.width : this._wantedWidth() || this._expandBaseW || bus().canvas.width || hostW - pad * 2;
      if (!this._expandBaseW) this._expandBaseW = layoutW;
      // With scrolling pages, fit one screen; the wheel scrolls to the others.
      const h = hasDesign ? pageHeight(design) : this._canvasH;
      let fit = Math.min((hostW - pad * 2) / layoutW, h > 0 ? (hostH - pad * 2) / h : Infinity);
      if (!isFinite(fit) || fit <= 0) fit = 1;
      this._fit = fit;
      scale = this._zoom > 0 ? this._zoom : fit;
      offsetX = (hostW - layoutW * scale) / 2 + this._panX;
      offsetY = Math.max(pad / 2, (hostH - h * scale) / 2) + this._panY;
    } else if (design && design.width > 0 && design.height > 0) {
      layoutW = design.width;
      const mode = this._moveMode();
      const one = fitScale({ width: pageWidth(design), height: pageHeight(design) }, hostW, this._availHeight(), c.fit ?? "width");
      if (mode === "map" && hostW > 0) {
        // Map style: a viewport one screen big; the canvas moves and zooms inside it.
        const vp = { w: hostW, h: Math.round(pageHeight(design) * one) };
        if (vp.w !== this._vp.w || vp.h !== this._vp.h) this._vp = vp;
        const box = this._mapBox();
        if (box) this._mapView = !this._mapView || !this._mapTouched ? startView(box, c.map) : clampView(this._mapView, box, c.map);
        scale = this._mapView?.s ?? one;
        offsetX = 0;
      } else if (mode === "horizontal" && hostW > 0) {
        scale = one;
        offsetX = 0;
        const vp = { w: hostW, h: Math.round(design.height * one) };
        if (vp.w !== this._vp.w || vp.h !== this._vp.h) this._vp = vp;
      } else {
        scale = fitScale({ width: design.width, height: pageHeight(design) }, hostW, this._availHeight(), c.fit ?? "width");
        offsetX = Math.max(0, (hostW - design.width * scale) / 2);
      }
    } else if (this._inEditor) {
      const want = this._wantedWidth();
      if (want && hostW) {
        layoutW = want;
        scale = Math.min(1, hostW / want);
      }
    }
    if (layoutW !== this._layoutW) this._layoutW = layoutW;
    if (Math.abs(scale - this._scale) > 0.0005) this._scale = scale;
    if (Math.abs(offsetX - this._offsetX) > 0.5) this._offsetX = offsetX;
    if (Math.abs(offsetY - this._offsetY) > 0.5) this._offsetY = offsetY;
    if (this.expanded && Math.abs(scale - this._lastZoomSent) > 0.0005) {
      this._lastZoomSent = scale;
      this.dispatchEvent(new CustomEvent("lc-zoom", { detail: { scale, fit: this._zoom === 0 } }));
    }
    if (this.expanded) {
      const key = `${scale.toFixed(4)}|${Math.round(offsetX)}|${Math.round(offsetY)}|${hostW}|${this.clientHeight}|${this._canvasH}`;
      if (key !== this._lastViewSent) {
        this._lastViewSent = key;
        this.dispatchEvent(new CustomEvent("lc-view"));
      }
    }
    const canvas = this.renderRoot?.querySelector(".canvas") as HTMLElement | null;
    if (canvas && canvas.clientHeight !== this._canvasH) this._canvasH = canvas.clientHeight;
  };

  private _lastZoomSent = 0;
  private _lastViewSent = "";

  // ---- Horizontal pages and map style (dashboard only; the editor always shows the whole canvas) ----
  private _vp = { w: 0, h: 0 };
  private _roFrame = 0;
  private _mapView?: MapView;
  private _mapTouched = false;
  private _mapOff?: () => void;
  private _springTimer?: number;
  private _snapTimer?: number;
  private _hPage = 0;
  private _vPage = 0;

  /** How the card moves on the dashboard, or undefined when it doesn't (or is being edited). */
  private _moveMode(): "vertical" | "horizontal" | "map" | undefined {
    const c = this._config;
    if (!c || this.expanded || this._inEditor || this._editing) return undefined;
    const d = this._design();
    if (!d || !(d.width > 0 && d.height > 0)) return undefined;
    const m = c.movement ?? ((d.pages ?? 1) > 1 ? "vertical" : undefined);
    if (m === "horizontal") return (d.pages_across ?? 1) > 1 ? "horizontal" : undefined;
    if (m === "vertical") return (d.pages ?? 1) > 1 ? "vertical" : undefined;
    return m === "map" ? "map" : undefined;
  }

  private _mapBox(): MapBox | undefined {
    const d = this._design();
    if (!d || !this._vp.w || !this._vp.h) return undefined;
    return { vw: this._vp.w, vh: this._vp.h, cw: d.width, ch: d.height, pw: pageWidth(d), ph: pageHeight(d) };
  }

  private _setMapView(v: MapView, animate = false): void {
    this._mapView = v;
    this._mapTouched = true;
    this._scale = v.s;
    window.clearTimeout(this._springTimer);
    this._applyMap(animate);
  }

  /** Moves the canvas without a full render (gestures run at 60 fps). */
  private _applyMap(animate = false): void {
    const v = this._mapView;
    const sc = this.renderRoot?.querySelector(".scaler") as HTMLElement | null;
    if (!v || !sc) return;
    sc.style.transition = animate ? "transform 0.35s ease" : "";
    sc.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.s})`;
    if (animate) window.setTimeout(() => (sc.style.transition = ""), 400);
    const box = this._mapBox();
    const mm = this.renderRoot?.querySelector(".mm-view") as HTMLElement | null;
    if (mm && box) {
      const l = Math.max(0, -v.x / v.s / box.cw);
      const t = Math.max(0, -v.y / v.s / box.ch);
      mm.style.left = `${l * 100}%`;
      mm.style.top = `${t * 100}%`;
      mm.style.width = `${Math.min(1 - l, box.vw / v.s / box.cw) * 100}%`;
      mm.style.height = `${Math.min(1 - t, box.vh / v.s / box.ch) * 100}%`;
    }
    const reset = this.renderRoot?.querySelector(".map-reset") as HTMLElement | null;
    if (reset && box) {
      const st = startView(box, this._config?.map);
      reset.classList.toggle("off", Math.abs(st.s - v.s) < 0.001 && Math.abs(st.x - v.x) < 1 && Math.abs(st.y - v.y) < 1);
    }
    this._applyPins();
  }

  /** The user let go: spring back after a while, if asked. */
  private _mapIdle(): void {
    window.clearTimeout(this._springTimer);
    const secs = Number(this._config?.map?.spring_back) || 0;
    if (secs > 0) this._springTimer = window.setTimeout(() => this._mapReset(), secs * 1000);
  }

  private _mapReset(): void {
    const box = this._mapBox();
    if (!box) return;
    this._setMapView(startView(box, this._config?.map), true);
    this._mapTouched = false;
  }

  private _mapZoom(k: number): void {
    const box = this._mapBox();
    if (!box || !this._mapView) return;
    this._setMapView(zoomAt(this._mapView, k, box.vw / 2, box.vh / 2, box, this._config?.map), true);
    this._mapIdle();
  }

  private _onHScroll = (e: Event): void => {
    const el = e.currentTarget as HTMLElement;
    const pw = this._vp.w || el.clientWidth;
    const page = pw ? Math.round(el.scrollLeft / pw) : 0;
    if (page !== this._hPage) this._hPage = page;
    this.renderRoot?.querySelectorAll(".dots span").forEach((d, k) => d.classList.toggle("on", k === page));
    this._applyPins();
  };

  private _goHPage(k: number): void {
    const el = this.renderRoot?.querySelector(".hscroller") as HTMLElement | null;
    if (!el) return;
    const left = k * (this._vp.w || el.clientWidth);
    el.scrollTo({ left, behavior: "smooth" });
    // A layout change can cancel a smooth scroll: make sure it gets there.
    window.setTimeout(() => {
      if (Math.abs(el.scrollLeft - left) > 2) el.scrollTo({ left });
    }, 700);
  }

  /** Vertical pages: keeps the page dots on the part of the card on screen, and settles on whole pages. */
  private _vertical(): void {
    const c = this._config;
    const d = this._design();
    const canvas = this.renderRoot?.querySelector(".canvas") as HTMLElement | null;
    if (!c || !d || !canvas || this._moveMode() !== "vertical") return;
    const n = d.pages ?? 1;
    const r = canvas.getBoundingClientRect();
    const ph = r.height / n;
    const header = parseFloat(getComputedStyle(this).getPropertyValue("--header-height")) || 56;
    const page = Math.max(0, Math.min(n - 1, Math.round((header - r.top) / ph)));
    this._vPage = page;
    const dots = this.renderRoot?.querySelector(".dots") as HTMLElement | null;
    if (dots) {
      dots.querySelectorAll("span").forEach((s, k) => s.classList.toggle("on", k === page));
      const top = Math.max(0, header - r.top);
      const bottom = Math.min(r.height, window.innerHeight - r.top);
      const pos = c.page_dots;
      const y = pos === "top" ? top + 8 : pos === "bottom" ? bottom - 24 : (top + bottom) / 2;
      dots.style.top = `${Math.max(0, Math.min(r.height - 16, y))}px`;
    }
    if (c.pages_snap) {
      window.clearTimeout(this._snapTimer);
      this._snapTimer = window.setTimeout(() => {
        const r2 = canvas.getBoundingClientRect();
        // Only while the card fills the screen, so scrolling past it is never fought.
        if (r2.top > header + 2 || r2.bottom < window.innerHeight - 2) return;
        const k = Math.max(0, Math.min(n - 1, Math.round((header - r2.top) / (r2.height / n))));
        if (Math.abs(r2.top + k * (r2.height / n) - header) > 4) this._scrollToPage(k + 1);
      }, 180);
    }
  };

  /** Workspace: where the canvas sits in the view, for the navigator. */
  get viewInfo(): { scale: number; offsetX: number; offsetY: number; viewW: number; viewH: number; canvasW: number; canvasH: number } {
    const d = this._design();
    const h = d && d.width > 0 && d.height > 0 ? d.height : this._canvasH;
    return { scale: this._scale || 1, offsetX: this._offsetX, offsetY: this._offsetY, viewW: this.clientWidth, viewH: this.clientHeight, canvasW: this._layoutW, canvasH: h };
  }

  /** Workspace: zoom to a scale, keeping the point (px, py) of the view still. 0 fits the view. */
  zoomTo(next: number, px?: number, py?: number): void {
    if (!this.expanded) return;
    if (next <= 0) {
      this._zoom = 0;
      this._panX = 0;
      this._panY = 0;
      this._layout();
      return;
    }
    next = Math.min(32, Math.max(0.05, next));
    const s = this._scale || 1;
    const W = this.clientWidth;
    const H = this.clientHeight;
    const x = px ?? W / 2;
    const y = py ?? H / 2;
    // The canvas point under (x, y) stays under it after the zoom.
    const cx = (x - this._offsetX) / s;
    const cy = (y - this._offsetY) / s;
    // The same placement as _layout(), so the point really stays put (a mismatch made pinching jump about).
    const d = this._design();
    const h = d && d.width > 0 && d.height > 0 ? pageHeight(d) : this._canvasH;
    const pad = 48;
    this._zoom = next;
    this._panX = x - cx * next - (W - this._layoutW * next) / 2;
    this._panY = y - cy * next - Math.max(pad / 2, (H - h * next) / 2);
    this._layout();
  }

  /** Phone: drags the selected layer from anywhere on the canvas. */
  remoteDrag(e: PointerEvent, factor = 0.5): boolean {
    return this._overlayEl()?.remoteDrag(e, factor) ?? false;
  }

  private _overlayEl(): (HTMLElement & { cancelDrag(): void; nudge(k: string, big?: boolean): void; remoteDrag(e: PointerEvent, f: number): boolean }) | null {
    return this.renderRoot?.querySelector("layer-card-overlay") as never;
  }

  /** Drops a layer drag that has started (a second finger arrived to pinch). */
  cancelDrag(): void {
    this._overlayEl()?.cancelDrag();
  }

  /** Nudges the selected layers like an arrow key. */
  nudge(key: string, big = false): void {
    this._overlayEl()?.nudge(key, big);
  }

  zoomBy(factor: number, px?: number, py?: number): void {
    this.zoomTo((this._scale || 1) * factor, px, py);
  }

  panBy(dx: number, dy: number): void {
    if (!this.expanded) return;
    if (this._zoom === 0) this._zoom = this._scale;
    this._panX += dx;
    this._panY += dy;
    this._layout();
  }

  get zoom(): number {
    return this._scale;
  }

  get fitZoom(): number {
    return this._fit;
  }

  private _measureEdit(): void {
    if (!this._editing) return;
    const canvas = this.renderRoot?.querySelector(".canvas") as HTMLElement | null;
    if (!canvas) return;
    this._layout();
    const layers = this._config?.layers ?? [];
    const ids = containers(layers);
    const zero = { left: 0, top: 0, width: 0, height: 0 };
    const rects = layers.map((l, i) => {
      // A folder's box is the area its contents fill (for Free Transform); members of a shared space get no handles.
      if (l.folder) {
        const b = this._folderBox(i);
        return b ? { left: b.x, top: b.y, width: b.w, height: b.h } : zero;
      }
      const p = l.parent !== undefined ? ids.get(l.parent) : undefined;
      if (p !== undefined && layers[p]?.share && !l.share) return zero;
      const el = this.renderRoot?.querySelector(`.layer[data-layer="${i}"]`) as HTMLElement | null;
      if (!el || el.style.display === "none" || !el.offsetParent) return zero;
      let left = el.offsetLeft;
      let top = el.offsetTop;
      let op = el.offsetParent as HTMLElement | null;
      while (op && op !== canvas && op.classList.contains("layer")) {
        left += op.offsetLeft;
        top += op.offsetTop;
        op = op.offsetParent as HTMLElement | null;
      }
      return { left, top, width: el.offsetWidth, height: el.offsetHeight };
    });
    if (JSON.stringify(rects) !== JSON.stringify(this._rects)) this._rects = rects;
    const b = bus();
    const cw = { width: canvas.clientWidth, height: canvas.clientHeight };
    if (JSON.stringify(b.rects) !== JSON.stringify(rects) || JSON.stringify(b.canvas) !== JSON.stringify(cw)) {
      b.rects = rects;
      b.canvas = cw;
      emit("measured");
    }
  }

  private _onOverlayPatch = (e: Event): void => {
    e.stopPropagation();
    let d = (e as CustomEvent<PatchDetail>).detail;
    if (!this._config) return;
    if (d.index === -1) {
      // The card's own background gradient.
      this._config = { ...this._config, ...(d.patch as Partial<LayerCardConfig>) };
      this._configJson = JSON.stringify(this._config);
      bus().configJson = this._configJson;
      this._recompute(true);
      emit("patch", d);
      return;
    }
    const lay = this._layoutId();
    const sc = this.preview ? bus().scene || undefined : undefined;
    const re = this._ruleEdit();
    if (re && (re.layer === d.index || d.more?.some((m) => m.index === re.layer))) {
      // Editing a layer's state: what a state can hold goes into it.
      const ls = this._config.layers;
      const r = (index: number, patch: PatchDetail["patch"]) => (index === re.layer ? (routeRule(ls[index], patch, re.rule) as PatchDetail["patch"]) : patch);
      d = { ...d, patch: r(d.index, d.patch), more: d.more?.map((m) => ({ index: m.index, patch: r(m.index, m.patch) })) };
    } else if (sc) {
      // Editing a scene: position and size go into the scene.
      const ls = this._config.layers;
      d = {
        ...d,
        patch: routeScene(ls[d.index], d.patch, sc),
        more: d.more?.map((m) => ({ index: m.index, patch: routeScene(ls[m.index], m.patch, sc) })),
      };
    } else if (lay) {
      const ls = this._config.layers;
      d = {
        ...d,
        patch: routeLayout(ls[d.index], d.patch, lay),
        more: d.more?.map((m) => ({ index: m.index, patch: routeLayout(ls[m.index], m.patch, lay) })),
      };
    }
    const changes = [{ index: d.index, patch: d.patch }, ...(d.more ?? [])].filter((c) => Object.keys(c.patch).length && this._config!.layers[c.index]);
    if (changes.length) {
      const layers = [...this._config.layers];
      for (const c of changes) layers[c.index] = { ...layers[c.index], ...c.patch };
      this._config = { ...this._config, layers };
      this._configJson = JSON.stringify(this._config);
      bus().configJson = this._configJson;
      this._recompute(true);
    }
    emit("patch", d);
  };

  /** Double-click on a text layer: the editor opens a box over it to type in, with a small toolbar. */
  private _onOverlayDbl = (e: MouseEvent): void => {
    const i = this._selected;
    const l = this._config?.layers[i];
    if (!l?.text || !this.expanded || this._typing === i) return;
    const el = this.renderRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`) as HTMLElement | null;
    const r = el?.getBoundingClientRect();
    if (!r || e.clientX < r.left - 4 || e.clientX > r.right + 4 || e.clientY < r.top - 4 || e.clientY > r.bottom + 4) return;
    e.stopPropagation();
    this._startTextEdit(i, false);
  };

  /** Which text layer is being typed into on the canvas (its own text is hidden meanwhile), or -1. */
  private _typing = -1;

  private _onTextRequest = (e: Event): void => {
    const d = (e as CustomEvent<{ index: number; selectAll?: boolean }>).detail;
    if (this.expanded) requestAnimationFrame(() => this._startTextEdit(d.index, !!d.selectAll));
  };

  private _onTextEnd = (): void => {
    if (this._typing < 0) return;
    this._typing = -1;
    this.renderRoot?.querySelectorAll(".text.typing").forEach((t) => t.classList.remove("typing"));
  };

  /**
   * Typing on the canvas: tells the editor exactly where the text sits on screen and how it looks, so the
   * editor can put an editable copy right over it; the layer's own text hides until typing ends.
   */
  private _startTextEdit(i: number, selectAll: boolean): void {
    const el = this.renderRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`) as HTMLElement | null;
    const t = el?.querySelector(".text") as HTMLElement | null;
    if (!el || !t) return;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(t);
    const css = [
      `font-family:${cs.fontFamily}`, `font-size:${cs.fontSize}`, `font-weight:${cs.fontWeight}`, `font-style:${cs.fontStyle}`,
      `color:${cs.color}`, `line-height:${cs.lineHeight}`, `letter-spacing:${cs.letterSpacing}`, `text-align:${cs.textAlign}`,
      `text-transform:${cs.textTransform}`, `padding:${cs.padding}`, `white-space:${cs.whiteSpace}`, `overflow-wrap:${cs.overflowWrap}`,
      // The text box lays its lines out as a column: its vertical alignment becomes justify-content.
      `justify-content:${cs.alignItems === "center" ? "center" : cs.alignItems === "flex-end" ? "flex-end" : "flex-start"}`,
      `text-shadow:${cs.textShadow}`,
    ].join(";");
    const rot = Number(this._config?.layers[i]?.rotation) || 0;
    this._typing = i;
    t.classList.add("typing");
    emit("edit-text", {
      index: i, selectAll,
      cx: r.left + r.width / 2, cy: r.top + r.height / 2,
      w: t.offsetWidth, h: t.offsetHeight, scale: this._scale || 1, rotation: isBinding(rot) ? 0 : rot, css,
    });
  }

  private _onOverlaySelect = (e: Event): void => {
    e.stopPropagation();
    const i = (e as CustomEvent<number>).detail;
    this._selected = i;
    bus().selected = i;
    emit("select", i);
  };

  /** Layers for the drag handles, with values that follow entities replaced by their current values. */
  private _overlayLayers(): OverlayLayer[] {
    const lay = this._layoutId();
    const sc = this._sceneId();
    const re = this._ruleEdit();
    return (this._config?.layers ?? []).map((l0, i) => {
      const l = inRule(inScene(inLayout(l0, lay), sc), re && re.layer === i ? re.rule : undefined);
      const bound = BINDABLE.filter((k) => isBinding(l[k]));
      if (!bound.length) return l as OverlayLayer;
      const s = this._views[i]?.settings ?? {};
      const out: Record<string, unknown> = { ...l, _bound: bound };
      for (const k of bound) out[k] = (s as Record<string, unknown>)[k];
      return out as OverlayLayer;
    });
  }

  /** How far the page holding this card has scrolled, through every scrolling box around it. */
  private _scrolled(): number {
    let y = window.scrollY || 0;
    let n: Node | null = this;
    let hops = 0;
    while (n && hops++ < 200) {
      const p: Node | null = (n as Element).parentElement ?? ((n.getRootNode() as ShadowRoot).host || null);
      if (p instanceof HTMLElement && p.scrollTop > 0) y += p.scrollTop;
      n = p;
    }
    return y;
  }

  private _pinFrame = 0;
  /** Scroll events don't cross shadow roots, so every box around the card that scrolls is listened to. */
  private _scrollers = new Set<EventTarget>();

  private _listenScroll(): void {
    const want = new Set<EventTarget>([window]);
    let n: Node | null = this;
    let hops = 0;
    while (n && hops++ < 200) {
      const p: Node | null = (n as Element).parentElement ?? ((n.getRootNode() as ShadowRoot).host || null);
      if (p instanceof HTMLElement) {
        const o = getComputedStyle(p).overflowY;
        if (o === "auto" || o === "scroll" || o === "overlay") want.add(p);
      }
      n = p;
    }
    for (const t of this._scrollers) if (!want.has(t)) t.removeEventListener("scroll", this._onScroll);
    for (const t of want) if (!this._scrollers.has(t)) t.addEventListener("scroll", this._onScroll, { passive: true });
    this._scrollers = want;
  }

  private _unlistenScroll(): void {
    for (const t of this._scrollers) t.removeEventListener("scroll", this._onScroll);
    this._scrollers.clear();
  }
  private _onScroll = (): void => {
    if (this._pinFrame) return;
    this._pinFrame = requestAnimationFrame(() => {
      this._pinFrame = 0;
      this._vertical();
      this._applyPins();
    });
  };

  /** Pinned layers move down by what the page scrolled, so they stay put on screen (inside the card). */
  private _applyPins(): void {
    const ls = this._config?.layers ?? [];
    if (!ls.some((l) => l.pinned)) return;
    const mode = this._moveMode();
    if (mode === "map" || mode === "horizontal") {
      this._applyPinsMoving(mode);
      return;
    }
    const off = this.expanded || this._editing || this._inEditor;
    const s = this._scale || 1;
    const S = off ? 0 : this._scrolled() / s;
    const canvas = this.renderRoot?.querySelector(".canvas") as HTMLElement | null;
    const H = canvas?.clientHeight ?? 0;
    ls.forEach((l, i) => {
      if (!l.pinned || l.folder) return;
      const els = Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${i}"]`) ?? []) as HTMLElement[];
      const main = els.find((e) => !e.classList.contains("ghost"));
      if (!main) return;
      const top = main.offsetTop - (parseFloat(main.style.marginTop) || 0);
      const room = Math.max(0, H - (top + main.offsetHeight));
      const o = Math.min(S, room);
      for (const e of els) e.style.marginTop = o > 0 ? `${o}px` : "";
    });
  }

  /** Pinned layers on a horizontal or map card stay where they started on screen (and their size, on a map). */
  private _applyPinsMoving(mode: "map" | "horizontal"): void {
    const ls = this._config?.layers ?? [];
    const box = this._mapBox();
    const v = this._mapView;
    const st = mode === "map" && box ? startView(box, this._config?.map) : undefined;
    const hs = this.renderRoot?.querySelector(".hscroller") as HTMLElement | null;
    const sl = mode === "horizontal" && hs ? hs.scrollLeft / (this._scale || 1) : 0;
    ls.forEach((l, i) => {
      if (!l.pinned || l.folder) return;
      const els = Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${i}"]`) ?? []) as HTMLElement[];
      for (const e of els) {
        e.style.marginTop = "";
        if (mode === "horizontal") {
          e.style.translate = sl ? `${sl}px 0px` : "";
          continue;
        }
        if (!v || !st) continue;
        const cx = e.offsetLeft + e.offsetWidth / 2;
        const cy = e.offsetTop + e.offsetHeight / 2;
        const dx = (st.x + st.s * cx - v.x) / v.s - cx;
        const dy = (st.y + st.s * cy - v.y) / v.s - cy;
        e.style.translate = `${dx}px ${dy}px`;
        e.style.scale = String(st.s / v.s);
      }
    });
  }

  private _fitRo = new ResizeObserver((entries) => {
    for (const e of entries) this._fitOne(e.target as HTMLElement);
  });

  /** Text set to fit: scales each one to fill its box (see _fitOne). */
  private _shrinkText(): void {
    const els = this.renderRoot?.querySelectorAll<HTMLElement>(".text.fit") ?? [];
    for (const el of els) {
      this._fitRo.observe(el);
      this._fitOne(el);
    }
  }

  /**
   * Fits one text box: finds the largest scale at which the words fit (re-flowing the lines when wrap is on),
   * then draws them at that scale, placed by the text's alignment. Everything scales together: font size,
   * line spacing, letter spacing and any sizes set on single words.
   */
  private _fitOne(el: HTMLElement): void {
    const box = el.querySelector<HTMLElement>(":scope > .fitbox");
    if (!box) return;
    const cs = getComputedStyle(el);
    const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const W = el.clientWidth - padX;
    const H = el.clientHeight - padY;
    const key = `${W}x${H}|${box.innerHTML.length}|${box.textContent}|${el.dataset.fit}`;
    if (!(W > 0 && H > 0) || box.dataset.key === key) return;
    const wrap = el.dataset.wrap !== "0";
    const base = Number(el.dataset.size) || 24;
    const lo0 = Math.max(0.02, (Number(el.dataset.min) || 1) / base);
    const hi0 = el.dataset.fit === "shrink" ? 1 : Math.max(lo0, (Number(el.dataset.max) || base * 40) / base);
    box.style.transform = "none";
    const fits = (s: number) => {
      box.style.width = wrap ? `${W / s}px` : "max-content";
      return box.scrollHeight * s <= H + 0.5 && box.scrollWidth * s <= W + 0.5;
    };
    let lo = lo0;
    let hi = hi0;
    if (fits(hi)) lo = hi;
    else
      for (let k = 0; k < 18 && hi - lo > 0.002; k++) {
        const mid = (lo + hi) / 2;
        if (fits(mid)) lo = mid;
        else hi = mid;
      }
    const s = lo;
    fits(s);
    const w = (wrap ? W / s : box.scrollWidth) * s;
    const h = box.scrollHeight * s;
    const al = el.dataset.align ?? "left";
    const va = el.dataset.valign ?? "top";
    const x = parseFloat(cs.paddingLeft) + (al === "center" ? (W - w) / 2 : al === "right" ? W - w : 0);
    const y = parseFloat(cs.paddingTop) + (va === "middle" ? (H - h) / 2 : va === "bottom" ? H - h : 0);
    box.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    box.dataset.key = key;
  }

  /** A picture's dominant colour arrived: redraw the layers that use it. */
  /** The biggest picture each layer with a dominant colour fill shows on screen, found in its rendered card. */
  private _shownPics = new Map<number, string>();
  private _picTimer?: number;
  /** The last trimmed picture each layer showed (kept up while the next one is being trimmed). */
  private _lastTrim = new Map<number, string>();

  private _scanPictures(): void {
    const ls = this._config?.layers ?? [];
    let changed = false;
    ls.forEach((l, i) => {
      if (!(l.effects ?? []).some((e) => e.type === "dominant_color" && e.enabled !== false)) {
        if (this._shownPics.delete(i)) changed = true;
        return;
      }
      const el = this.renderRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`);
      const url = el ? biggestPicture(el) : undefined;
      if (url !== this._shownPics.get(i)) {
        if (url) this._shownPics.set(i, url);
        else this._shownPics.delete(i);
        changed = true;
      }
    });
    if (changed) this._onPicture();
  }

  private _onPicture = (): void => {
    this._recompute(false);
    this.requestUpdate();
  };

  /** Recomputes every layer's style; re-renders only if something changed. */
  private _recompute(force: boolean): void {
    if (!this._config) return;
    const hass = this._hass ?? ({ states: {} } as Hass);
    let views: LayerView[];
    try {
      const layout = this._layoutId();
      const now = Date.now();
      const showAll = this.expanded && bus().showAll;
      const onPicture = this._onPicture;
      const pics = this._shownPics;
      const scene = this._sceneId();
      // Magic Move: the scene changed, so every layer glides to its new place.
      if (this._scene !== null && (this._scene ?? undefined) !== scene && this._views.length) this._startMorph();
      if (this._animated && this._scene !== scene) this.requestUpdate();
      this._scene = scene ?? undefined;
      const fading = this._morph && now < this._morph.until ? this._morph.shown : undefined;
      const re = this._ruleEdit();
      const one = (l: LayerConfig, i: number, color?: string) =>
        computeLayer(l, i, hass, this._matcher, this._fxPrefix, { layout, scene, rule: re && re.layer === i ? re.rule : undefined, fadeHidden: fading?.has(i), now, color, showAll, onPicture, shownPicture: pics.get(i), local: this._local.values, light: this._config?.light });
      views = this._config.layers.map((l, i) => one(l, i));
      this._config.layers.forEach((l, i) => {
        if (l.auto_color !== true) return;
        const color = this._autoColor(i, views);
        if (color) views[i] = one(l, i, color);
      });
    } catch (e) {
      this._error = (e as Error).message;
      this.requestUpdate();
      return;
    }
    this._error = undefined;
    const key = JSON.stringify(views.map((v, i) => [v.visible, v.style, v.clip, v.effects, v.bg, v.text, v.picture, v.video, v.videoPlaying, v.bgVideo,
      v.layer !== this._config!.layers[i] ? [v.layer.shape, v.layer.text, v.layer.picture] : 0]));
    if (force || key !== this._viewKey) {
      this._viewKey = key;
      // Layers that just became visible get the hass they missed while hidden.
      if (this._hass) views.forEach((v, i) => {
        const el = this._slots[i]?.el;
        if (v.visible && el && (force || this._views[i]?.visible === false)) el.hass = this._hass;
      });
      this._views = views;
    }
  }

  private _error?: string;
  private _size = { w: 0, h: 0 };
  private _editMode = false;
  private _sizeRo?: ResizeObserver;

  /** The dashboard is in edit mode when its URL has ?edit=1. The editor's own preview never shows the label. */
  private _checkEditMode = (): void => {
    const on = !this.preview && new URLSearchParams(window.location.search).has("edit");
    if (on !== this._editMode) this._editMode = on;
  };

  private _getHelpers(): Promise<CardHelpers> {
    if (!this._helpers) {
      this._helpers = window.loadCardHelpers
        ? window.loadCardHelpers()
        : Promise.reject(new Error("Home Assistant card helpers are not available"));
    }
    return this._helpers;
  }

  /** Keeps child card elements in step with the config, reusing unchanged ones. */
  private _syncSlots(): void {
    const layers = this._config?.layers ?? [];
    const old = new Map<string, ChildSlot[]>();
    for (const s of this._slots) {
      const arr = old.get(s.key) ?? [];
      arr.push(s);
      old.set(s.key, arr);
    }
    this._childIndices = [];
    this._hasTweaks = layers.some(l => l.analyze?.parts?.length);
    this._slots = layers.map((l, i) => {
      // Shapes are drawn by the card itself, with no child card.
      if (!l.card) return { key: "none" };
      this._childIndices.push(i);
      const key = JSON.stringify(l.card);
      const reuse = old.get(key)?.shift();
      if (reuse) return reuse;
      const slot: ChildSlot = { key };
      this._createChild(slot, l);
      return slot;
    });
  }

  private async _createChild(slot: ChildSlot, layer: LayerConfig): Promise<void> {
    try {
      const helpers = await this._getHelpers();
      const el = helpers.createCardElement(layer.card);
      if (this._hass) el.hass = this._hass;
      el.preview = this._childPreview();
      el.addEventListener(
        "ll-rebuild",
        (ev) => {
          ev.stopPropagation();
          this._createChild(slot, layer);
        },
        { once: true },
      );
      slot.el = el;
    } catch (e) {
      const div = document.createElement("div") as unknown as LovelaceCard;
      div.className = "child-error";
      div.textContent = `Layer "${layer.name ?? layer.card?.type}": ${(e as Error).message}`;
      slot.el = div;
    }
    this.requestUpdate();
  }

  private _listenMedia(): void {
    this._unlistenMedia();
    if (!this._config || !this.isConnected || typeof window.matchMedia !== "function") return;
    const queries = new Set<string>();
    let timed = false;
    for (const scene of this._config.scenes ?? []) {
      collectMediaQueries(scene.when, queries);
      timed ||= hasTimeCondition(scene.when);
    }
    for (const l of this._config.layers) {
      collectMediaQueries(l.visibility, queries);
      timed ||= hasTimeCondition(l.visibility);
      for (const o of l.overrides ?? []) {
        collectMediaQueries(o.conditions, queries);
        timed ||= hasTimeCondition(o.conditions);
      }
    }
    for (const l of this._config.layouts ?? []) if (l.media) queries.add(l.media);
    // Text showing the time or "5 minutes ago" is redrawn as time passes.
    timed ||= this._config.layers.some((l) => templateTimed(l.text?.content));
    const turns = this._config.layers.some((l) => l.share?.arrange === "turns");
    const refresh = this._config.layers.some((l) => Number(l.background_image?.refresh) > 0 || Number(l.picture?.refresh) > 0) || Number(this._config.background_image?.refresh) > 0;
    if (turns || timed || refresh) {
      let tick = 0;
      this._clockTimer = window.setInterval(() => {
        tick++;
        if (turns) this.requestUpdate();
        if (tick % 30 === 0) this._recompute(false);
      }, 1000);
    }
    for (const q of queries) {
      const mql = window.matchMedia(q);
      const fn = () => {
        this._recompute(false);
        this._layout();
      };
      mql.addEventListener("change", fn);
      this._media.push({ mql, fn });
    }
  }

  private _unlistenMedia(): void {
    for (const { mql, fn } of this._media) mql.removeEventListener("change", fn);
    this._media = [];
    if (this._clockTimer) window.clearInterval(this._clockTimer);
    this._clockTimer = undefined;
  }

  private _syncPageDefs(): void {
    const used = this.isConnected && this._views.some((v) => v.effects.some((e) => e.enabled !== false && isSvgEffect(e)));
    if (!used) {
      this._pageDefs?.remove();
      this._pageDefs = undefined;
      return;
    }
    if (!this._pageDefs) {
      this._pageDefs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      this._pageDefs.setAttribute("aria-hidden", "true");
      this._pageDefs.setAttribute("width", "0");
      this._pageDefs.setAttribute("height", "0");
      this._pageDefs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      document.body.appendChild(this._pageDefs);
    }
    litRender(
      svg`${this._views.map((v, i) =>
        [
          v.effects.map((e, j) => (e.enabled !== false ? effectSvg(e, `${this._fxPrefix}-${i}-${j}`, this._fxSize(i)) ?? nothing : nothing)),
          v.ghosts.map(({ e, j }) => ghostSvg(e, `${this._fxPrefix}-${i}-g${j}`, this._fxSize(i)) ?? nothing),
        ],
      )}`,
      this._pageDefs,
    );
  }

  /** Zooms each lock-scale layer's card from its base size to the layer's current size. */
  private _scaleRo = new ResizeObserver((entries) => {
    for (const en of entries) {
      const el = en.target as HTMLElement;
      const box = el.querySelector(":scope > .scale-box, :scope > .clip > .scale-box") as HTMLElement | null;
      const bw = Number(el.dataset.bw);
      const bh = Number(el.dataset.bh);
      if (!box || !bw || !bh) continue;
      box.style.transform = `scale(${el.clientWidth / bw}, ${el.clientHeight / bh})`;
    }
  });

  /** Analyze card tweaks: put into each child card, again whenever it may have redrawn. Missing parts are skipped. */
  private _tweakTimer?: number;
  private _tweakMissing: number[][] = [];
  private _applyTweaks = (): void => {
    this._config?.layers.forEach((l, i) => {
      const el = this._slots[i]?.el as HTMLElement | undefined;
      if (!el) return;
      if (!l.analyze?.parts?.length && !el.dataset.lcTweaked) return;
      el.dataset.lcTweaked = "1";
      this._tweakMissing[i] = applyTweaks(el, l.analyze).missing;
    });
  };
  private _scheduleTweaks(): void {
    if (!this.isConnected || (!this._hasTweaks && !this._childIndices.some(i => this._slots[i].el?.dataset?.lcTweaked))) return;
    window.clearTimeout(this._tweakTimer);
    // Cards draw a moment after they get their config or hass; nested parts even later.
    if (!this._tweakFrame) this._tweakFrame = requestAnimationFrame(() => {
      this._tweakFrame = 0;
      this._applyTweaks();
    });
    this._tweakTimer = window.setTimeout(() => {
      this._applyTweaks();
      this._tweakTimer = window.setTimeout(this._applyTweaks, 1500);
    }, 300);
  }
  /** For the editor: the child card element of layer i, and which of its tweaks found no part. */
  childCard(i: number): HTMLElement | undefined {
    return this._slots[i]?.el as HTMLElement | undefined;
  }
  tweaksMissing(i: number): number[] {
    const el = this.childCard(i);
    const l = this._config?.layers[i];
    return el && l ? applyTweaks(el, l.analyze).missing : [];
  }

  protected updated(changed: PropertyValues): void {
    if (this._animated && this._config && this.isConnected && !this._editing)
      this._motion.sync(this.renderRoot, this._config.layers, this._hass, this._scene ?? undefined);
    this._scheduleTweaks();
    const vert = this._moveMode() === "vertical" && !!(this._config?.page_dots && this._config.page_dots !== "none" || this._config?.pages_snap);
    const pins = !!this._config?.layers.some((l) => l.pinned);
    if (pins || vert) this._listenScroll();
    else this._unlistenScroll();
    if (pins) this._applyPins();
    if (vert) this._vertical();
    // Cards draw their pictures later (album art changes with the song), so look again every couple of seconds.
    const wantScan = (this._config?.layers ?? []).some((l) => (l.effects ?? []).some((e) => e.type === "dominant_color"));
    if (wantScan && !this._picTimer) {
      this._picTimer = window.setInterval(() => this._scanPictures(), 2000);
      requestAnimationFrame(() => this._scanPictures());
    } else if (!wantScan && this._picTimer) {
      window.clearInterval(this._picTimer);
      this._picTimer = undefined;
    }
    this.renderRoot?.querySelectorAll(".scale-locked").forEach((el) => this._scaleRo.observe(el));
    this.renderRoot?.querySelectorAll(".warped, .gradfx").forEach((el) => this._warpRo.observe(el));
    this._measureClips();
    this._syncPageDefs();
    this._shrinkText();
    if (this._moveMode() === "map") this._applyMap();
    if (!this._sizeRo) {
      const canvas = this.renderRoot?.querySelector(".canvas");
      if (canvas) {
        this._sizeRo = new ResizeObserver(([e]) => {
          const w = Math.round(e.contentRect.width);
          const h = Math.round(e.contentRect.height);
          if (w !== this._size.w || h !== this._size.h) this._size = { w, h };
        });
        this._sizeRo.observe(canvas);
      }
    }
    if (changed.has("preview")) {
      if (this.preview) bus().cards.delete(this);
      else if (this.isConnected) bus().cards.add(this);
      for (const s of this._slots) if (s.el) s.el.preview = this._childPreview();
      this._checkEditing();
    }
    requestAnimationFrame(() => this._measureFolders());
    if (this._editing) requestAnimationFrame(() => this._measureEdit());
    else requestAnimationFrame(() => this._layout());
  }

  /** The layer state being edited in the open editor, if any. */
  private _ruleEdit(): { layer: number; rule: number } | undefined {
    const r = this.preview && bus().active > 0 ? bus().ruleEdit : undefined;
    return r && this._config?.layers[r.layer]?.overrides?.[r.rule] ? r : undefined;
  }

  /** Last state shown for editing, to notice a switch and play its transition. */
  private _ruleKey = "";
  private _playTimer = 0;

  /** The editor switched between a layer's states: let the layers animate as they will on the dashboard. */
  private _playStates(): void {
    const canvas = this.renderRoot?.querySelector(".canvas") as HTMLElement | null;
    if (!canvas) return;
    canvas.classList.add("play");
    window.clearTimeout(this._playTimer);
    this._playTimer = window.setTimeout(() => canvas.classList.remove("play"), 3000);
  }

  /** Scene showing: the one being edited, the one a tap picked, or the first whose conditions pass. */
  private _sceneId(): string | undefined {
    const sc = this._config?.scenes;
    if (!sc?.length) return undefined;
    if (this.preview && bus().active > 0) return bus().scene || undefined;
    if (this._pickedScene !== undefined) return this._pickedScene || undefined;
    const hass = this._hass ?? ({ states: {} } as Hass);
    for (const x of sc) if (x.when?.length && checkConditions(x.when, hass, this._matcher)) return x.id;
    return undefined;
  }

  /** Switches scene from a tap: an id, "" for the base, or "next" to go round them all. */
  pickScene(id: string): void {
    const sc = this._config?.scenes ?? [];
    if (id === "next") {
      const order = ["", ...sc.map((x) => x.id)];
      const cur = this._sceneId() ?? "";
      id = order[(order.indexOf(cur) + 1) % order.length];
    }
    this._pickedScene = id;
    this._recompute(true);
  }

  private _mm() {
    const m = this._config?.magic_move ?? {};
    return { dur: Math.max(0, Number(m.duration ?? 700)), ease: m.easing || "cubic-bezier(.4,0,.2,1)", stagger: Math.max(0, Number(m.stagger ?? 0)) };
  }

  private _startMorph(): void {
    const { dur, stagger } = this._mm();
    if (this._morph) window.clearTimeout(this._morph.timer);
    const shown = new Set<number>();
    this._views.forEach((v, i) => v.visible && !v.settings.hidden && shown.add(i));
    const total = dur + stagger * (this._config?.layers.length ?? 0);
    this._morph = {
      until: Date.now() + total,
      shown,
      timer: window.setTimeout(() => {
        this._morph = undefined;
        this._recompute(true);
      }, total + 30),
    };
    // Layers that appear fade in once they are drawn.
    this.updateComplete.then(() => {
      this._views.forEach((v, i) => {
        if (shown.has(i) || !v.visible || v.settings.hidden) return;
        const el = this.renderRoot?.querySelector(`.layer[data-layer="${i}"]`) as HTMLElement | null;
        el?.animate?.([{ opacity: 0 }, {}], { duration: dur, delay: stagger * i, easing: this._mm().ease, fill: "backwards" });
      });
    });
  }

  /** Device layout in use: the one being edited, or the first whose media query matches. */
  private _layoutId(): string | undefined {
    const ls = this._config?.layouts;
    if (!ls?.length) return undefined;
    if (this.forceLayout !== undefined) return this.forceLayout || undefined;
    if (this.preview && bus().active > 0) return bus().layout || undefined;
    for (const l of ls) if (l.media && this._matcher(l.media)) return l.id;
    return undefined;
  }

  private _design(): LayerCardConfig["design"] {
    return this._config ? designFor(this._config, this._layoutId()) : undefined;
  }

  /** Works out light or dark text for a layer from the backgrounds of the layers under its centre. */
  private _autoColor(i: number, views: LayerView[]): string | undefined {
    const c = this._config!;
    const d = this._design();
    const W = d?.width || this._size.w || 1000;
    const H = d?.height || this._size.h || 600;
    const len = (v: unknown, basis: number, def: number): number => {
      if (typeof v === "number") return (v / 100) * basis;
      const sv = String(v ?? "");
      if (sv.endsWith("px")) return parseFloat(sv);
      if (sv.endsWith("%")) return (parseFloat(sv) / 100) * basis;
      return def;
    };
    const box = (j: number) => {
      const st = views[j].settings;
      const x = len(st.x, W, 0);
      const y = len(st.y, H, 0);
      const w = len(st.width, W, W);
      const h = len(st.height, H, 40);
      return { x, y, w, h };
    };
    const me = box(i);
    const cx = me.x + me.w / 2;
    const cy = me.y + Math.min(me.h, 40) / 2;
    const ids = containers(c.layers);
    // Reading the theme forces a style calculation, so it is done at most once per pass.
    let cs: CSSStyleDeclaration | undefined;
    const theme = (name: string) => (cs ??= getComputedStyle(this)).getPropertyValue(name).trim();
    const again = () => this._recompute(true);
    const gradLum = (g: { colors?: string[] } | undefined) => {
      const cols = (g?.colors ?? []).map(parseColor).filter((x): x is [number, number, number, number] => !!x && x[3] > 0.3);
      return cols.length ? cols.reduce((a, x) => a + luminance(x), 0) / cols.length : undefined;
    };
    const lumOf = (bgc: unknown, grad: { colors?: string[] } | undefined, img: { url?: string } | undefined): number | null | undefined => {
      if (img?.url) return pictureLuminance(img.url, again) ?? null;
      if (grad) return gradLum(grad);
      if (typeof bgc === "string" && bgc !== "default") {
        if (bgc === "transparent" || bgc === "none") return undefined;
        const p = parseColor(bgc);
        return p && p[3] > 0.4 ? luminance(p) : undefined;
      }
      return undefined;
    };
    for (let j = i - 1; j >= 0; j--) {
      const l = c.layers[j];
      const v = views[j];
      if (!v?.visible || v.settings.hidden || l.folder || l.adjust || l.text || l.share) continue;
      const p = l.parent !== undefined ? ids.get(l.parent) : undefined;
      if (p !== undefined && c.layers[p]?.share) continue;
      const b = box(j);
      if (cx < b.x || cx > b.x + b.w || cy < b.y || cy > b.y + b.h) continue;
      let lum: number | null | undefined;
      if (l.shape) lum = l.shape.gradient ? gradLum(l.shape.gradient) : luminance(parseColor(l.shape.fill ?? "#03a9f4") ?? [3, 169, 244, 1]);
      else {
        lum = lumOf(v.settings.background, v.settings.background_gradient, v.settings.background_image);
        if (lum === undefined && (v.settings.background === undefined || v.settings.background === "default")) {
          const t = parseColor(theme("--ha-card-background") || theme("--card-background-color") || "#ffffff");
          lum = t ? luminance(t) : undefined;
        }
      }
      if (lum === null) return undefined;
      if (lum !== undefined) return lum > 0.3 ? "#141414" : "#ffffff";
    }
    let lum = lumOf(c.background, c.background_gradient, c.background_image);
    if (lum === null) return undefined;
    if (lum === undefined) {
      const t = parseColor(c.background === "transparent" ? theme("--primary-background-color") || "#fafafa" : theme("--ha-card-background") || theme("--card-background-color") || "#ffffff");
      lum = t ? luminance(t) : 1;
    }
    return lum > 0.3 ? "#141414" : "#ffffff";
  }

  // ---------- tap, hold and double tap on any layer ----------

  private _gestures = new LayerGestures((i, action) => this._fireAction(i, action));

  // ---------- actions inside the card: show, hide and toggle layers, scroll to a page ----------

  /** Layers shown (true) or hidden (false) by taps inside the card, by id or name. Kept until the page reloads. */
  private _local = new LocalVisibility(() => {
    this._recompute(true);
    this.requestUpdate();
  });

  /** A control in this card asked for a `layer-card` action. */
  private _onLocalAction = (e: CustomEvent<ActionConfig>): void => {
    e.stopPropagation();
    if (!this._editing) this.runLocalAction(e.detail);
  };

  /** Runs a `layer-card` action. */
  runLocalAction(a: ActionConfig): void {
    this._local.apply(a, this._config?.layers ?? []);
    if (a.page !== undefined) this._scrollToPage(Number(a.page));
    if (a.scene !== undefined && a.scene !== "next") this._pickedScene = String(a.scene);
    if (a.scene === "next") {
      this.pickScene("next");
      return;
    }
    this._recompute(true);
    this.requestUpdate();
  }

  /** Scrolls whatever holds the card so page `n` of a scrolling design is at the top of the screen. */
  private _scrollToPage(n: number): void {
    const d = designFor(this._config!, this._layoutId());
    const pages = d?.pages ?? 1;
    const canvas = this.renderRoot?.querySelector(".canvas") as HTMLElement | null;
    if (!canvas || !d) return;
    const page = Math.max(1, Math.min(pages, Math.round(n) || 1));
    const r = canvas.getBoundingClientRect();
    const target = r.top + (r.height / pages) * (page - 1);
    // The innermost box around the card that scrolls, else the window.
    let n2: Node | null = this;
    let hops = 0;
    while (n2 && hops++ < 200) {
      const p: Node | null = (n2 as Element).parentElement ?? ((n2.getRootNode() as ShadowRoot).host || null);
      if (p instanceof HTMLElement && /auto|scroll|overlay/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight) {
        p.scrollBy({ top: target - p.getBoundingClientRect().top, behavior: "smooth" });
        return;
      }
      n2 = p;
    }
    window.scrollBy({ top: target, behavior: "smooth" });
  }

  private _fireAction(i: number, action: "tap" | "hold" | "double_tap"): void {
    const l = this._config?.layers[i];
    if (!l) return;
    const own = l[`${action}_action`];
    if (own?.action === "layer-card") return this.runLocalAction(own);
    const entity = l.entity ?? (l.card as { entity?: string } | undefined)?.entity;
    // An action with no target works on the layer's entity, as the editor says.
    const aim = (a: ActionConfig | undefined): ActionConfig | undefined => {
      if (!a || !entity || (a.action !== "perform-action" && a.action !== "call-service")) return a;
      const t = a.target as Record<string, unknown> | undefined;
      const d = a.data as Record<string, unknown> | undefined;
      const hasTarget = (t && Object.values(t).some((v) => (Array.isArray(v) ? v.length : v))) || d?.entity_id || (a as { service_data?: { entity_id?: unknown } }).service_data?.entity_id;
      return hasTarget ? a : { ...a, target: { entity_id: entity } };
    };
    const config = { entity, tap_action: aim(l.tap_action), hold_action: aim(l.hold_action), double_tap_action: aim(l.double_tap_action) };
    this.dispatchEvent(new CustomEvent("hass-action", { detail: { config, action }, bubbles: true, composed: true }));
  }

  /** What a screen reader says for a layer that acts as a button. */
  private _actionLabel(l: LayerConfig): string {
    const ent = l.entity ?? (l.card as { entity?: string } | undefined)?.entity;
    const name = ent ? this._hass?.states?.[ent]?.attributes?.friendly_name : undefined;
    return String(l.name || name || ent || "Button");
  }

  private _clipping = -1;
  /** Where each clipping mask's base layer sits, measured after rendering (in its parent's px). */
  private _clipBoxes = new Map<number, { x: number; y: number; w: number; h: number; pw: number; ph: number }>();

  /** The layer a clipped layer is clipped to: the nearest one below it in the same folder. */
  private _clipBase(i: number): number {
    const ls = this._config?.layers ?? [];
    for (let k = i - 1; k >= 0; k--) if (ls[k] && ls[k].parent === ls[i].parent && !ls[k].clip_to_below) return k;
    return -1;
  }

  /** The mask and placement for a clipped layer, or undefined when its base can't be a mask (cards) or isn't measured yet. */
  /** A picture address the browser can load: media-source addresses become signed ones (undefined while asked for). */
  private _served(url: string | undefined): string | undefined {
    return url && isMediaSource(url) ? mediaUrl(url, this._hass, () => this.requestUpdate()) : url;
  }

  private _clipMask(i: number) {
    const b = this._clipBase(i);
    const bv = this._views[b];
    const base = bv?.layer ?? this._config?.layers[b];
    const box0 = this._clipBoxes.get(i);
    if (!base || !bv || !box0 || !box0.w || !box0.h) return undefined;
    // A cropped base: its content (picture, shape, text) may reach past its box (a finished crop), and only part
    // of it shows. The mask covers the whole content and is cut to the part that shows.
    const fr = (s: { top?: number; right?: number; bottom?: number; left?: number } | undefined) =>
      [s?.top, s?.right, s?.bottom, s?.left].map((n) => Math.max(0, Math.min(100, Number(n) || 0)) / 100);
    const [bt, br, bb, bl] = fr(bv.settings.bleed);
    const [ct, cr, cb, cl] = fr(bv.settings.crop);
    const box = { ...box0, x: box0.x - bl * box0.w, y: box0.y - bt * box0.h, w: box0.w * (1 + bl + br), h: box0.h * (1 + bt + bb) };
    const cut = bt || br || bb || bl || ct || cr || cb || cl
      ? `, linear-gradient(#000, #000) ${(bl + cl) * box0.w}px ${(bt + ct) * box0.h}px / ${Math.max(0, box0.w * (1 - cl - cr))}px ${Math.max(0, box0.h * (1 - ct - cb))}px no-repeat`
      : "";
    let mask: string | undefined;
    if (base.shape) mask = shapeMask(base.shape, box.w, box.h);
    else if (base.picture && bv.picture) {
      const u = this._served(bv.picture);
      if (u) mask = pictureMask(base.picture, u);
    }
    else if (base.text) {
      const fonts = inlineFonts(fontsIn(base.text.content, base.text.font), () => this.requestUpdate());
      mask = textMask(bv.text ?? "", textStyle(base.text), fonts, box.w, box.h);
    }
    if (!mask) return undefined;
    const t = bv.transform || "none";
    let inv = "none";
    try {
      if (t !== "none") inv = new DOMMatrix(t).inverse().toString();
    } catch {
      /* a transform the browser can't invert here: the clipped layer turns with its base */
    }
    // The base turns around its own anchor point, in its own box.
    const og = originOf(bv.settings.origin);
    const ax = box0.x + (box0.w * og.x) / 100;
    const ay = box0.y + (box0.h * og.y) / 100;
    return { ...box, mask: mask + cut, composite: cut ? ";-webkit-mask-composite:source-in;mask-composite:intersect" : "", t, inv, ax, ay };
  }

  /** Measures each clipped layer's base after rendering; renders again when one moved. */
  private _measureClips(): void {
    const ls = this._config?.layers ?? [];
    let changed = false;
    const seen = new Set<number>();
    ls.forEach((l, i) => {
      if (!l.clip_to_below) return;
      const b = this._clipBase(i);
      const el = b >= 0 ? (this.renderRoot?.querySelector(`.layer[data-layer="${b}"]`) as HTMLElement | null) : null;
      if (!el || !el.offsetParent) return;
      seen.add(i);
      const p = el.offsetParent as HTMLElement;
      const box = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, pw: p.clientWidth, ph: p.clientHeight };
      if (JSON.stringify(box) !== JSON.stringify(this._clipBoxes.get(i))) {
        this._clipBoxes.set(i, box);
        changed = true;
      }
      this._warpRo.observe(el);
    });
    for (const k of [...this._clipBoxes.keys()]) if (!seen.has(k)) { this._clipBoxes.delete(k); changed = true; }
    if (changed) this.requestUpdate();
  }

  /** A layer's size for effects drawn to fit it (gradient overlays). */
  private _fxSize(i: number): { width: number; height: number } | undefined {
    const sz = this._sizes.get(i);
    return sz ? { width: sz.w, height: sz.h } : this._rects[i];
  }

  /** Layer sizes for Free Transform's perspective and gradient overlays, which need pixels. */
  private _sizes = new Map<number, { w: number; h: number }>();
  /** Box (canvas px, before transforms) that each transformed folder's contents fill. */
  private _folderBoxes = new Map<number, { x: number; y: number; w: number; h: number }>();
  private _folderRo = new ResizeObserver(() => this._measureFolders());

  /** The area a folder's contents fill, from their untransformed layout positions. */
  private _folderBox(i: number): { x: number; y: number; w: number; h: number } | undefined {
    const ls = this._config?.layers ?? [];
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const k of descendants(ls, i)) {
      if (ls[k]?.folder) continue;
      const el = this.renderRoot?.querySelector(`.layer[data-layer="${k}"]`) as HTMLElement | null;
      if (!el || el.style.display === "none" || !el.offsetParent) continue;
      let left = el.offsetLeft, top = el.offsetTop;
      let op = el.offsetParent as HTMLElement | null;
      while (op && op.classList.contains("layer")) {
        left += op.offsetLeft;
        top += op.offsetTop;
        op = op.offsetParent as HTMLElement | null;
      }
      x0 = Math.min(x0, left); y0 = Math.min(y0, top);
      x1 = Math.max(x1, left + el.offsetWidth); y1 = Math.max(y1, top + el.offsetHeight);
    }
    return x1 > x0 && y1 > y0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : undefined;
  }

  /** Re-measures transformed folders; re-renders when a box moved. */
  private _measureFolders(): void {
    const ls = this._config?.layers ?? [];
    let changed = false;
    const seen = new Set<number>();
    ls.forEach((l, i) => {
      const st = this._views[i]?.settings;
      if (!l.folder || !st || !(folderTransformed(st) || animationCss(st.animation))) return;
      seen.add(i);
      for (const k of descendants(ls, i)) {
        const el = this.renderRoot?.querySelector(`.layer[data-layer="${k}"]`);
        if (el) this._folderRo.observe(el);
      }
      const b = this._folderBox(i);
      const old = this._folderBoxes.get(i);
      if (JSON.stringify(b) !== JSON.stringify(old)) {
        if (b) this._folderBoxes.set(i, b);
        else this._folderBoxes.delete(i);
        changed = true;
      }
    });
    for (const k of [...this._folderBoxes.keys()]) if (!seen.has(k)) { this._folderBoxes.delete(k); changed = true; }
    if (changed) this.requestUpdate();
  }
  private _warpRo = new ResizeObserver((entries) => {
    let changed = false;
    for (const en of entries) {
      const el = en.target as HTMLElement;
      const i = Number(el.dataset.layer);
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const old = this._sizes.get(i);
      if (!old || old.w !== w || old.h !== h) {
        this._sizes.set(i, { w, h });
        changed = true;
      }
    }
    if (changed) this.requestUpdate();
  });

  private _renderLayer(i: number, tree: ReturnType<typeof layerTree>, member?: { arrange: string; shown: boolean }): unknown {
    const c = this._config!;
    const v = this._views[i];
    // The layer as its active state has it: a state can change the shape, text or picture.
    const l = v?.layer ?? c.layers[i];
    if (!l || !v) return nothing;
    if (l.clip_to_below && this._clipping !== i && !member) {
      const m = this._clipMask(i);
      if (m) {
        this._clipping = i;
        const inner = this._renderLayer(i, tree, member);
        this._clipping = -1;
        // The clipped layer's blend mode goes on the masked group, so it still mixes with the base and everything
        // under it (inside the group it would only have itself to blend with).
        const blend = v.settings.blend_mode && v.settings.blend_mode !== "normal" ? `;mix-blend-mode:${v.settings.blend_mode}` : "";
        return html`<div class="cm" data-clip=${i} style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;z-index:${i + 1};transform-origin:${m.ax - m.x}px ${m.ay - m.y}px;transform:${m.t};-webkit-mask:${m.mask};mask:${m.mask}${m.composite}${blend}${v.visible && !v.settings.hidden ? "" : ";display:none"}">
          <div class="cm-in" style="left:${-m.x}px;top:${-m.y}px;width:${m.pw}px;height:${m.ph}px;transform-origin:${m.ax}px ${m.ay}px;transform:${m.inv}">${inner}</div>
        </div>`;
      }
    }
    let style = v.style;
    if (l.constraints && !member && !l.folder && !l.adjust) style += constraintStyle(l.constraints, this.expanded);
    // Inside a clipping mask the blend mode is on the mask's group instead (see above).
    if (this._clipping === i) style = style.replace(/(^|; )mix-blend-mode: [^;]+/, "");
    if (member) {
      style += member.arrange === "turns"
        ? "; left: 0; top: 0; width: 100%; height: 100%"
        : "; position: relative; left: auto; top: auto; width: auto; height: auto; flex: 1 1 0; min-width: 0; min-height: 0";
      if (!member.shown) style += "; display: none";
    }
    const warp = v.settings.warp;
    let warped = false;
    if (!l.folder && warp?.some((n) => Number(n))) {
      warped = true;
      const sz = this._sizes.get(i);
      const m = sz ? warpMatrix(sz.w, sz.h, warp) : undefined;
      // The perspective matrix works in the box's own pixels; move it to the anchor point the layer turns around.
      const og = originOf(v.settings.origin);
      const ox = m ? (sz!.w * og.x) / 100 : 0;
      const oy = m ? (sz!.h * og.y) / 100 : 0;
      if (m) style += `; transform: ${v.transform} translate(${-ox}px, ${-oy}px) ${m} translate(${ox}px, ${oy}px)`;
    }
    const kids = tree.kids.get(i) ?? [];
    if (l.folder) {
      // Rotation, slant and perspective turn everything in the folder as one, around the box its contents fill.
      const b = this._folderBoxes.get(i);
      const og = originOf(v.settings.origin);
      if (b && folderTransformed(v.settings)) {
        const cx = b.x + (b.w * og.x) / 100;
        const cy = b.y + (b.h * og.y) / 100;
        const m = warp?.some((n) => Number(n)) ? warpMatrix(b.w, b.h, warp) : undefined;
        const t = `${v.transform}${m ? ` translate(${-(cx - b.x)}px, ${-(cy - b.y)}px) ${m} translate(${cx - b.x}px, ${cy - b.y}px)` : ""}`;
        style += `; transform-origin: ${cx}px ${cy}px; transform: ${t.trim() || "none"}`;
      } else {
        // An animated folder sways, pulses or spins around the middle of what it holds.
        if (b) style += `; transform-origin: ${b.x + (b.w * og.x) / 100}px ${b.y + (b.h * og.y) / 100}px`;
        style += "; transform: none";
      }
      const tf = !!b && folderTransformed(v.settings);
      return html`<div class="layer folder ${tf ? "tf" : ""}" data-layer=${i} style=${style}>${kids.map((k) => this._renderLayer(k, tree))}</div>`;
    }
    const bg = v.bgVideo
      ? html`<layer-card-video class="lc-bg" .config=${v.bgVideo.config} .hass=${this._hass} url=${v.bgVideo.url} .playing=${v.bgVideo.playing}
          .still=${this._camerasPaused()} style="opacity:${v.settings.background_opacity ?? 1}"></layer-card-video>`
      : v.bg
        ? html`<layer-card-bg class="lc-bg" .url=${v.bg.url} .fit=${v.bg.fit} .position=${v.bg.position} .under=${v.bg.under} style="opacity:${v.bg.opacity}"></layer-card-bg>`
        : nothing;
    const actions = !this._editing && [l.tap_action, l.hold_action, l.double_tap_action].some((a) => a && a.action !== "none");
    // A decorative layer's rectangular box can cover controls even where its image is transparent.
    // Keep native cards, controls and deliberate pointer interactions reachable.
    const decorative = l.shape || l.picture || l.text;
    const usesPointer = actions || l.timeline?.trigger === "tap" || l.interactions?.hover ||
      l.interactions?.pressed || (l.text?.scroll && !l.text.scroll_auto);
    if (decorative && v.settings.interactive == null && !usesPointer && !this._editing) {
      style += "; pointer-events: none";
    }
    const catcher = actions
      ? html`<div class="tap" role="button" tabindex="0" aria-label=${this._actionLabel(l)}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            e.preventDefault();
            e.stopPropagation();
            // Enter or Space is a tap, or a hold when the layer only has a hold action.
            this._fireAction(i, l.tap_action && l.tap_action.action !== "none" ? "tap" : l.hold_action && l.hold_action.action !== "none" ? "hold" : "double_tap");
          }}
          @pointerdown=${(e: PointerEvent) => this._gestures.down(e, i, l)} @pointerup=${(e: PointerEvent) => this._gestures.up(e, i, l)}
          @pointermove=${this._gestures.move} @pointercancel=${this._gestures.interrupt}
          @pointerleave=${this._gestures.interrupt} @lostpointercapture=${this._gestures.interrupt}
          @click=${(e: Event) => e.stopPropagation()} @contextmenu=${(e: Event) => l.hold_action && e.preventDefault()}></div>`
      : nothing;
    const gradFx = v.effects.some((e) => e.type === "gradient_overlay" && e.enabled !== false);
    const cls = `layer ${warped ? "warped" : ""} ${gradFx ? "gradfx" : ""} ${warped || v.transform ? "tf" : ""}`;
    if (l.share) {
      const sh = l.share;
      const arrange = sh.arrange ?? "row";
      const live = kids.filter((k) => this._views[k]?.visible && !this._views[k]?.settings.hidden);
      let shownTurn = -1;
      if (arrange === "turns" && live.length) shownTurn = live[Math.floor(Date.now() / 1000 / Math.max(1, Number(sh.interval) || 5)) % live.length];
      if (v.visible && !v.settings.hidden) {
        const gap = Number(sh.gap ?? 8);
        const al = sh.align && sh.align !== "stretch" ? `; align-items: ${sh.align === "start" ? "flex-start" : sh.align === "end" ? "flex-end" : "center"}` : "";
        if (arrange === "row" || arrange === "column") style += `; display: flex; flex-direction: ${arrange}; gap: ${gap}px${al}`;
        else if (arrange === "grid") {
          if (sh.min_cell && sh.min_cell > 0) {
            const min = this.expanded ? Number(sh.min_cell) + "px" : `calc(${Number(sh.min_cell)}px * var(--inv, 1))`;
            style += `; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%, ${min}),1fr)); grid-auto-rows:minmax(0,1fr); gap:${gap}px`;
          } else {
          const cols = Math.max(1, Math.ceil(Math.sqrt(live.length)));
          const rows = Math.max(1, Math.ceil(live.length / cols));
          style += `; display: grid; grid-template-columns: repeat(${cols}, minmax(0, 1fr)); grid-template-rows: repeat(${rows}, minmax(0, 1fr)); gap: ${gap}px`;
          }
        }
      }
      return html`<div class="${cls} share ${arrange}" data-layer=${i} style=${style}>${bg}${kids.map((k) =>
        this._renderLayer(k, tree, { arrange, shown: arrange !== "turns" || k === shownTurn }),
      )}${catcher}</div>`;
    }
    let content: unknown = nothing;
    if (typeof l.font === "string" && l.font) ensureFonts([l.font]);
    if (l.shape) content = renderShape(l.shape);
    else if (l.picture) {
      const pc = l.picture;
      const fit = pc.fit === "cover" ? "cover" : pc.fit === "stretch" ? "fill" : "contain";
      const rc = recolorFilter(pc);
      const tint = pc.tint ? (pc.tint === "theme" ? "var(--primary-color, #03a9f4)" : pc.tint) : "";
      const mfit = fit === "fill" ? "100% 100%" : fit;
      // Nothing at all until there is a real address that loads: no placeholder, no broken-picture icon.
      // Pictures kept in Home Assistant's media (SVGs stay vectors there) need a signed address first.
      const raw = this._served(usablePicture(v.picture));
      // Crop to content: wait for the trimmed copy (a moment), or show the original if its pixels can't be read.
      // Until a new picture's copy is ready, the previous one stays up, so a song change doesn't flash empty.
      let src = raw;
      if (raw && pc.trim) {
        src = trimmedPicture(raw, () => this.requestUpdate()) ?? this._lastTrim.get(i);
        if (src) this._lastTrim.set(i, src);
      }
      content = src
        ? html`<img class="picture" src=${src} alt=${l.name ?? ""} draggable="false" @error=${hideBroken} @load=${showLoaded} style="object-fit:${fit};object-position:${pc.position ?? "center"}${rc ? `;filter:${rc}` : ""}" />${tint
            ? html`<div class="picture tint" style=${`background:${tint};opacity:${Math.max(0, Math.min(1, pc.tint_amount ?? 1))};-webkit-mask:${maskOf(src, pc.position, mfit)};mask:${maskOf(src, pc.position, mfit)}`}></div>`
            : nothing}`
        : nothing;
    }
    else if (l.control) {
      content = html`<layer-card-control .config=${l.control} .hass=${this._hass} .editing=${this._editing}></layer-card-control>`;
    } else if (l.video) {
      content = html`<layer-card-video class="video" .config=${l.video} .hass=${this._hass} url=${v.video ?? ""} .playing=${v.videoPlaying}
        .still=${l.video.source === "camera" && this._camerasPaused() && l.live_in_editor !== true}></layer-card-video>`;
    } else if (l.text) {
      const t = l.text;
      const ts = textStyle(t);
      ensureFonts(fontsIn(t.content, t.font));
      const ps = paraStyle(t, !t.fit);
      const lang = this._hass?.language || "en";
      // Paragraph settings need each line as a block: plain text is split at its line breaks.
      const body = ps
        ? html`<div class="tbody" lang=${lang} style=${ps}>${v.rich
            ? html`<div class="rt-body">${unsafeHTML(v.text ?? "")}</div>`
            : String(v.text ?? "").split("\n").map((line) => html`<div class="tp">${line || "\u200b"}</div>`)}</div>`
        : v.rich ? html`<div class="rt-body">${unsafeHTML(v.text ?? "")}</div>` : v.text;
      content = t.fit
        ? html`<div class="text fit ${this._typing === i ? "typing" : ""}" data-fit=${t.fit} data-wrap=${t.fit_wrap === false ? "0" : "1"}
            data-size=${Number(t.size ?? 24)} data-min=${t.fit_min ?? ""} data-max=${t.fit_max ?? ""} data-align=${t.align ?? "left"} data-valign=${t.valign ?? "top"}
            style=${ts}><div class="fitbox" style="white-space:${t.fit_wrap === false ? "pre" : "pre-wrap"}">${body}</div></div>`
        : t.scroll
          ? this._scrollText(t, ts, body, i)
          : html`<div class="text ${this._typing === i ? "typing" : ""}" data-size=${Number(t.size ?? 24)} style=${ts}>${body}</div>`;
    } else if (l.card) {
      const cam = cameraOf(l);
      if (cam && this._camerasPaused()) {
        // A still picture instead of the stream while editing or off screen: no video is decoded.
        const pic = this._offscreen ? undefined : (this._hass?.states?.[cam]?.attributes?.entity_picture as string | undefined);
        content = html`<div class="cam-snap">${pic ? html`<img src=${pic} alt="" />` : nothing}${this._offscreen ? nothing : html`<span class="cam-tag">📷 snapshot while editing</span>`}</div>`;
      } else content = this._slots[i]?.el ?? nothing;
    }
    // Crop and mask go on an inner wrapper so the layer's effects (on the outer element) follow the cut shape.
    const clip = (inner: unknown) => (v.clip ? html`<div class="clip" style=${v.clip}>${inner}</div>` : inner);
    const ls = l.lock_scale;
    if (ls && ls.width > 0 && ls.height > 0)
      return html`<div class="${cls} fill scale-locked" data-layer=${i} data-bw=${ls.width} data-bh=${ls.height}
          style=${style.replace(/(^|; )height: auto/, "$1height: " + ls.height + "px")}
        >${clip(html`${bg}<div class="scale-box" style="width:${ls.width}px;height:${ls.height}px">${content}</div>`)}${catcher}</div>`;
    const main = html`<div class="${cls} ${v.autoHeight && !member ? "auto-height" : "fill"} ${v.autoWidth && !member ? "auto-width" : ""} ${l.adjust ? "adjust" : ""}" data-layer=${i} style=${style}>${clip(html`${bg}${content}`)}${catcher}</div>`;
    if (!v.ghosts.length || !v.visible) return main;
    // Blended outer effects: a copy of the layer drawn behind it, showing only the effect, mixed with what is below.
    const base = style
      .split(";")
      .filter((d) => !/^\s*(filter|mix-blend-mode|backdrop-filter|-webkit-backdrop-filter)\s*:/.test(d))
      .join(";");
    const ghosts = v.ghosts.map(
      ({ e, j }) => html`<div class="${cls} ghost ${v.autoHeight && !member ? "auto-height" : "fill"} ${v.autoWidth && !member ? "auto-width" : ""}" aria-hidden="true"
        style="${base}; filter: url(#${this._fxPrefix}-${i}-g${j}); mix-blend-mode: ${String(e.blend)}; pointer-events: none">${clip(content)}</div>`,
    );
    return html`${ghosts}${main}`;
  }

  /**
   * Text that scrolls in its box: by hand (wheel, finger, scroll bar) or by itself like a ticker, which shows the
   * text twice in a row so the loop has no gap.
   */
  private _scrollText(t: NonNullable<LayerConfig["text"]>, ts: string, body: unknown, i: number): unknown {
    const h = t.scroll === "horizontal";
    const secs = Number(t.scroll_auto) || 0;
    const cols = (Number(t.columns) || 1) > 1;
    const typing = this._typing === i ? "typing" : "";
    if (secs > 0)
      return html`<div class="text scroll auto ${h ? "sh" : "sv"} ${typing}" data-size=${Number(t.size ?? 24)} style=${ts}>
        <div class="marq" style="animation-duration:${secs}s"><div class="mq">${body}</div><div class="mq" aria-hidden="true">${body}</div></div></div>`;
    return html`<div class="text scroll ${h ? "sh" : "sv"} ${h && cols ? "cols" : ""} ${typing}" data-size=${Number(t.size ?? 24)} style=${ts}>${body}</div>`;
  }

  /** Wraps the canvas for horizontal pages (a scroller with snap points) and adds dots, mini map and zoom buttons. */
  private _moveWrap(move: ReturnType<LayerCard["_moveMode"]>, inner: unknown): unknown {
    const c = this._config!;
    const d = this._design();
    const dotsAt = c.page_dots && c.page_dots !== "none" ? c.page_dots : undefined;
    const dots = (n: number, on: number, go: (k: number) => void) =>
      dotsAt && n > 1
        ? html`<div class="dots map-ui dots-${dotsAt}">${Array.from({ length: n }, (_, k) => html`<span class=${k === on ? "on" : ""} @click=${(e: Event) => {
            e.stopPropagation();
            go(k);
          }}></span>`)}</div>`
        : nothing;
    if (move === "horizontal" && d) {
      const across = d.pages_across ?? 1;
      const pw = this._vp.w;
      return html`<div class="hscroller ${c.pages_snap === false ? "" : "snap"}" @scroll=${this._onHScroll}>
          ${inner}
          <div class="hspace" style="width:${pw * across}px"></div>
          ${Array.from({ length: across }, (_, k) => html`<div class="snap-pt" style="left:${k * pw}px;width:${pw}px"></div>`)}
        </div>
        ${dots(across, this._hPage, (k) => this._goHPage(k))}`;
    }
    if (move === "vertical" && d) return html`${inner}${dots(d.pages ?? 1, this._vPage, (k) => this._scrollToPage(k + 1))}`;
    if (move === "map" && d) {
      const mm = c.map?.minimap && c.map.minimap !== "none" ? c.map.minimap : undefined;
      const stop = (e: Event) => e.stopPropagation();
      return html`${inner}
        ${mm ? html`<div class="minimap map-ui mm-${mm}" style="aspect-ratio:${d.width} / ${d.height}"><div class="mm-view"></div></div>` : nothing}
        <div class="map-btns map-ui ${mm === "bottom-left" ? "right" : ""}" @pointerdown=${stop} @pointerup=${stop}>
          <button aria-label="Zoom in" @click=${() => this._mapZoom(1.5)}>＋</button>
          <button aria-label="Zoom out" @click=${() => this._mapZoom(1 / 1.5)}>－</button>
          <button class="map-reset off" aria-label="Back to the start" @click=${() => this._mapReset()}>⤢</button>
        </div>`;
    }
    return inner;
  }

  protected render() {
    if (!this._config) return nothing;
    if (this._error) return html`<ha-card><div class="config-error">${this._error}</div></ha-card>`;
    const c = this._config;
    const ratio = toAspectRatio(c.aspect_ratio);
    const height = toCssLength(c.height);
    const design = this._design();
    const canvasStyle = design && design.width > 0 && design.height > 0
      ? `height: ${design.height}px`
      : height && height !== "auto"
        ? `height: ${height}`
        : `aspect-ratio: ${ratio ?? "16 / 9"}`;
    const bg = c.background;
    const cop = typeof c.background_opacity === "number" && c.background_opacity < 1 ? c.background_opacity : undefined;
    const cpic = backgroundOf(c, undefined, this._hass);
    const cgrad = gradientCss(c.background_gradient, cop);
    // Pictures, gradients and faded backgrounds are set on the card itself, so the layers' cards keep their own.
    const cardStyle = cpic || c.background_video?.url || c.background_video?.entity
      ? "background: transparent"
      : cgrad
        ? `background: ${cgrad}`
        : bg === "transparent" || bg === "none"
          ? "--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0"
          : bg && bg !== "default"
            ? cop !== undefined ? `background: ${fade(bg, cop)}` : `--ha-card-background: ${bg}`
            : cop !== undefined
              ? `background: ${fade("var(--ha-card-background, var(--card-background-color, #fff))", cop)}`
              : "";
    const tree = layerTree(c.layers);
    const scaled = this._layoutW > 0;
    const ex = this.expanded;
    const move = this._moveMode();
    const mv = move === "map" ? this._mapView : undefined;
    const scalerStyle = mv
      ? `width:${this._layoutW}px;transform:translate(${mv.x}px, ${mv.y}px) scale(${mv.s});--inv:${1 / mv.s}`
      : scaled
        ? `width:${this._layoutW}px;transform:scale(${this._scale});${ex || move === "horizontal" ? "" : `margin-left:${this._offsetX}px;`}--inv:${1 / (this._scale || 1)}`
        : "";
    let heightStyle = (move === "map" || move === "horizontal") && this._vp.h
      ? `; height:${this._vp.h}px`
      : scaled && this._canvasH ? `; height:${Math.ceil(this._canvasH * this._scale)}px` : "";
    if (ex && scaled) heightStyle += `; width:${this._layoutW * this._scale}px; position:absolute; left:${this._offsetX}px; top:${this._offsetY}px`;
    const d = design && design.width > 0 && design.height > 0 ? design : undefined;
    return html`
      <ha-card style=${cardStyle + heightStyle} class="${move ? `move-${move}` : ""} ${this._editing ? "editing" : ""} ${this._inEditor ? "in-editor" : ""} ${ex ? "workspace" : ""} ${c.show_outside ? "spill" : ""}">
        ${this._moveWrap(move, html`        <div class="scaler ${scaled ? "scaled" : ""}" style=${scalerStyle}>
        <div class="canvas ${this._morph ? "morph" : ""}" style=${canvasStyle + (this._morph ? `;--lc-mm-d:${this._mm().dur}ms;--lc-mm-e:${this._mm().ease};--lc-mm-s:${this._mm().stagger}ms` : "")}>
          ${this._views.some((v) => v.ghosts.length || v.effects.some((e) => e.enabled !== false && isSvgEffect(e)))
            ? html`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((v, i) => [
                  v.effects.map((e, j) => (e.enabled !== false ? effectSvg(e, `${this._fxPrefix}-${i}-${j}`, this._fxSize(i)) ?? nothing : nothing)),
                  v.ghosts.map(({ e, j }) => ghostSvg(e, `${this._fxPrefix}-${i}-g${j}`, this._fxSize(i)) ?? nothing),
                ])}
              </svg>`
            : nothing}
          ${c.background_video && (c.background_video.url || c.background_video.entity)
            ? html`<layer-card-video class="card-bg" .config=${c.background_video} .hass=${this._hass}
                url=${renderTemplate(String(c.background_video.url ?? ""), this._hass)}
                .playing=${checkConditions(c.background_video.play_when, this._hass as Hass, this._matcher)} .still=${this._camerasPaused()}
                style="opacity:${typeof c.background_opacity === "number" ? c.background_opacity : 1}"></layer-card-video>`
            : nothing}
          ${cpic
            ? html`<layer-card-bg class="card-bg" .url=${cpic.url} .fit=${cpic.fit} .position=${cpic.position} .under=${cpic.under} style="opacity:${cpic.opacity}"></layer-card-bg>`
            : nothing}
          ${tree.top.map((i) => this._renderLayer(i, tree))}
          ${this._inEditor && d
            ? html`<div class="frame"><span class="frame-label">${pageWidth(d)} × ${pageHeight(d)} px${(d.pages ?? 1) * (d.pages_across ?? 1) > 1 ? ` · ${(d.pages ?? 1) * (d.pages_across ?? 1)} ${c.movement === "map" ? "screens" : "pages"}` : ""}</span>
                ${Array.from({ length: (d.pages ?? 1) - 1 }, (_, k) => html`<div class="page-line" style="top:${(100 * (k + 1)) / (d.pages ?? 1)}%"><span>${(d.pages_across ?? 1) > 1 ? "" : `Page ${k + 2}`}</span></div>`)}
                ${Array.from({ length: (d.pages_across ?? 1) - 1 }, (_, k) => html`<div class="page-line across" style="left:${(100 * (k + 1)) / (d.pages_across ?? 1)}%"></div>`)}
                ${ex
                  ? html`<div class="page-ctl" @pointerdown=${(e: Event) => e.stopPropagation()}>
                      <button title="Make the page one screen taller, for a scrolling page" @click=${() => bus().dispatchEvent(new CustomEvent("pages", { detail: 1 }))}>＋ Add page</button>
                      ${(d.pages ?? 1) > 1 ? html`<button title="Remove the last page" @click=${() => bus().dispatchEvent(new CustomEvent("pages", { detail: -1 }))}>－ Remove page</button>` : nothing}
                    </div>`
                  : nothing}
              </div>`
            : nothing}
          ${this._editMode && this._size.w
            ? html`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`
            : nothing}
        </div>
        ${this._editing
          ? html`<layer-card-overlay
              .layers=${this._overlayLayers()}
              .rects=${this._rects}
              .W=${this._rects.length ? (this.renderRoot?.querySelector(".canvas") as HTMLElement | null)?.clientWidth ?? 0 : 0}
              .H=${this._canvasH}
              .scale=${this._scale}
              .selected=${this._selected}
              .multi=${this._multi}
              .grid=${bus().grid}
              .rulers=${bus().rulers}
              .mode=${bus().mode}
              .gradEdit=${bus().gradEdit}
              .cardGradient=${this._config?.background_gradient}
              @lc-multi=${this._onOverlayMulti}
              @lc-patch=${this._onOverlayPatch}
              @lc-select=${this._onOverlaySelect}
              @dblclick=${this._onOverlayDbl}
              @lc-context=${(e: CustomEvent) => {
                e.stopPropagation();
                emit("context", e.detail);
              }}
              @lc-share=${(e: CustomEvent) => {
                e.stopPropagation();
                emit("share", e.detail);
              }}
            ></layer-card-overlay>`
          : nothing}
        </div>`)}
      </ha-card>
    `;
  }

  static styles = css`
    :host([low-power]) *,
    :host([low-power]) *::before,
    :host([low-power]) *::after {
      animation-play-state: paused !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    :host {
      display: block;
    }
    /* Magic Move: layers glide to their places in the new scene. */
    .canvas.morph .layer {
      transition-property: left, top, width, height, transform, opacity, color, background-color, background, border-radius, filter !important;
      transition-duration: var(--lc-mm-d, 700ms) !important;
      transition-timing-function: var(--lc-mm-e, ease) !important;
      transition-delay: calc(var(--lc-mm-s, 0ms) * var(--lc-i, 0)) !important;
    }
    ha-card {
      display: block;
      overflow: hidden;
      height: 100%;
    }
    ha-card.editing {
      overflow: visible;
      position: relative;
    }
    .expand-btn {
      position: absolute;
      top: -14px;
      right: 8px;
      z-index: 10001;
      padding: 3px 10px;
      border-radius: 12px;
      border: none;
      font: 500 12px var(--ha-font-family-body, sans-serif);
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      cursor: pointer;
    }
    :host([expanded]) {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    :host([expanded]) ha-card {
      box-shadow: 0 6px 30px rgba(0, 0, 0, 0.35);
    }
    /* The dashboard and HA's preview cut layers off at the frame (unless show_outside); the workspace shows the pasteboard. */
    ha-card:not(.workspace):not(.spill) .canvas {
      overflow: hidden;
    }
    .frame {
      position: absolute;
      inset: 0;
      z-index: 9999;
      pointer-events: none;
      outline: calc(1px * var(--inv, 1)) solid var(--primary-color, #03a9f4);
    }
    ha-card.workspace .frame {
      box-shadow: 0 0 0 100000px rgba(38, 38, 38, 0.62);
    }
    .frame-label {
      position: absolute;
      left: 0;
      bottom: 100%;
      margin-bottom: calc(4px * var(--inv, 1));
      font: calc(11px * var(--inv, 1)) / 1.2 var(--ha-font-family-body, sans-serif);
      color: var(--primary-color, #03a9f4);
      white-space: nowrap;
    }
    .page-line {
      position: absolute;
      left: 0;
      right: 0;
      border-top: calc(2px * var(--inv, 1)) dashed rgba(3, 169, 244, 0.7);
    }
    .page-line.across {
      top: 0;
      bottom: 0;
      right: auto;
      border-top: none;
      border-left: calc(2px * var(--inv, 1)) dashed rgba(3, 169, 244, 0.7);
    }
    .page-line span:empty {
      display: none;
    }
    .page-line span {
      position: absolute;
      right: 0;
      top: 0;
      padding: calc(2px * var(--inv, 1)) calc(6px * var(--inv, 1));
      font: calc(11px * var(--inv, 1)) / 1.2 var(--ha-font-family-body, sans-serif);
      color: #fff;
      background: rgba(3, 169, 244, 0.8);
      border-radius: 0 0 0 calc(4px * var(--inv, 1));
    }
    ha-card:not(.workspace) .page-line {
      display: none;
    }
    .page-ctl {
      position: absolute;
      top: 100%;
      left: 50%;
      translate: -50% 0;
      margin-top: calc(10px * var(--inv, 1));
      display: flex;
      gap: calc(8px * var(--inv, 1));
      pointer-events: auto;
    }
    .page-ctl button {
      font: 500 calc(13px * var(--inv, 1)) / 1 var(--ha-font-family-body, sans-serif);
      padding: calc(7px * var(--inv, 1)) calc(14px * var(--inv, 1));
      border-radius: calc(16px * var(--inv, 1));
      border: none;
      background: #3a3a3a;
      color: #eee;
      cursor: pointer;
      white-space: nowrap;
    }
    .page-ctl button:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    ha-card:not(.workspace) .frame-label {
      display: none;
    }
    ha-card.workspace .frame-label {
      color: #ddd;
    }
    .scaler {
      position: relative;
      width: 100%;
    }
    .scaler.scaled {
      transform-origin: 0 0;
    }
    /* Horizontal pages: the card is a sideways scroller; map style: a fixed viewport the canvas moves in. */
    ha-card.move-horizontal,
    ha-card.move-map {
      position: relative;
      overflow: hidden;
    }
    ha-card.move-map {
      touch-action: none;
      user-select: none;
    }
    ha-card.move-map .scaler {
      transform-origin: 0 0;
      will-change: transform;
    }
    .hscroller {
      position: relative;
      width: 100%;
      height: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      overscroll-behavior-x: contain;
    }
    .hscroller::-webkit-scrollbar {
      display: none;
    }
    .hscroller.snap {
      scroll-snap-type: x mandatory;
    }
    .hscroller > .scaler {
      position: absolute;
      top: 0;
      left: 0;
    }
    .hspace {
      height: 1px;
    }
    .snap-pt {
      position: absolute;
      top: 0;
      height: 1px;
      scroll-snap-align: start;
      pointer-events: none;
    }
    .dots {
      position: absolute;
      z-index: 10000;
      display: flex;
      gap: 7px;
      padding: 5px 8px;
      border-radius: 99px;
      background: rgba(0, 0, 0, 0.25);
      left: 50%;
      transform: translateX(-50%);
    }
    .dots-bottom {
      bottom: 8px;
    }
    .dots-top {
      top: 8px;
    }
    .dots-right {
      right: 8px;
      left: auto;
      transform: translateY(-50%);
      flex-direction: column;
      top: 50%;
    }
    ha-card.move-vertical .dots {
      bottom: auto;
    }
    ha-card.move-vertical .dots-right {
      transform: translateY(-50%);
    }
    .dots span {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.5);
      cursor: pointer;
    }
    .dots span.on {
      background: #fff;
    }
    .minimap {
      position: absolute;
      z-index: 10000;
      width: 90px;
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.5);
      border-radius: 4px;
      pointer-events: none;
    }
    .mm-bottom-right {
      right: 8px;
      bottom: 8px;
    }
    .mm-bottom-left {
      left: 8px;
      bottom: 8px;
    }
    .mm-top-right {
      right: 8px;
      top: 8px;
    }
    .mm-top-left {
      left: 8px;
      top: 8px;
    }
    .mm-view {
      position: absolute;
      border: 1.5px solid #ff5252;
      box-sizing: border-box;
    }
    .map-btns {
      position: absolute;
      z-index: 10000;
      left: 8px;
      bottom: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .map-btns.right {
      left: auto;
      right: 8px;
    }
    .map-btns button {
      width: 30px;
      height: 30px;
      border: none;
      border-radius: 6px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      font-size: 16px;
      cursor: pointer;
    }
    .map-btns button.off {
      display: none;
    }
    .canvas {
      position: relative;
      width: 100%;
    }
    .layer[data-lc-state-scale] { scale: var(--lc-state-scale) !important; }
    .layer[data-lc-state-opacity] { opacity: var(--lc-state-opacity) !important; }
    .layer[data-lc-state-color] { background-color: var(--lc-state-color) !important; }
    .layer[data-lc-hover-scale]:hover { scale: var(--lc-hover-scale) !important; }
    .layer[data-lc-hover-opacity]:hover { opacity: var(--lc-hover-opacity) !important; }
    .layer[data-lc-hover-color]:hover { background-color: var(--lc-hover-color) !important; }
    .layer[data-lc-pressed-scale]:active { scale: var(--lc-pressed-scale) !important; }
    .layer[data-lc-pressed-opacity]:active { opacity: var(--lc-pressed-opacity) !important; }
    .layer[data-lc-pressed-color]:active { background-color: var(--lc-pressed-color) !important; }
    .layer {
      position: absolute;
      box-sizing: border-box;
      transform-origin: center center;
    }
    .layer > .clip {
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }
    .layer.auto-height > .clip {
      position: relative;
    }
    .layer.fill > *,
    .layer.fill > .clip > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    .layer > .picture,
    .layer > .clip > .picture {
      display: block;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      user-select: none;
    }
    .layer.auto-height > .picture,
    .layer.auto-height > .clip > .picture {
      position: relative;
      height: auto;
    }
    .layer > .picture.tint,
    .layer > .clip > .picture.tint {
      position: absolute;
      inset: 0;
      height: 100%;
      mix-blend-mode: color;
      pointer-events: none;
    }
    .picture.broken {
      visibility: hidden;
    }
    .picture.empty {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      border: 2px dashed rgba(127, 127, 127, 0.5);
      border-radius: 8px;
      box-sizing: border-box;
    }
    .layer > .shape,
    .layer > .clip > .shape {
      display: block;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }
    .layer > .lc-bg,
    .layer > .clip > .lc-bg {
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .card-bg {
      z-index: 0;
    }
    layer-card-video.card-bg,
    layer-card-video.lc-bg {
      position: absolute;
      inset: 0;
      width: auto;
      height: auto;
      pointer-events: none;
      border-radius: inherit;
    }
    layer-card-video.lc-bg {
      z-index: -1;
    }
    .lc-raise,
    layer-card-video.lc-raise {
      z-index: 100000 !important;
      pointer-events: auto !important;
    }
    .layer > layer-card-video.video,
    .layer > .clip > layer-card-video.video {
      position: absolute;
      inset: 0;
      width: auto;
      height: auto;
    }
    .layer > .tap {
      position: absolute;
      inset: 0;
      z-index: 5;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      border-radius: inherit;
    }
    .layer > .tap:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    /* People who ask their system for less motion get no looping animations or long transitions. */
    @media (prefers-reduced-motion: reduce) {
      .layer,
      .layer * {
        animation-duration: 0.001s !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001s !important;
      }
    }
    .layer.folder > .layer {
      pointer-events: auto;
    }
    .layer.share.turns > .layer {
      position: absolute;
    }
    .layer.share > .layer.auto-height,
    .layer.share > .layer {
      box-sizing: border-box;
    }
    .layer > .text,
    .layer > .clip > .text {
      display: flex;
      position: absolute;
      inset: 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      line-height: 1.2;
      font-family: var(--ha-font-family-body, Roboto, sans-serif);
      color: var(--primary-text-color);
    }
    .cam-snap {
      position: relative;
      overflow: hidden;
      border-radius: var(--ha-card-border-radius, 12px);
      background: #000;
      min-height: 60px;
    }
    .cam-snap img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .layer.auto-height .cam-snap img {
      height: auto;
      aspect-ratio: 16 / 9;
    }
    .cam-tag {
      position: absolute;
      left: 8px;
      bottom: 8px;
      padding: 2px 8px;
      border-radius: 10px;
      font: 11px var(--ha-font-family-body, sans-serif);
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    .rt-body {
      width: 100%;
    }
    .text.scroll {
      align-items: flex-start !important;
      overscroll-behavior: contain;
      scrollbar-width: thin;
    }
    .text.scroll.sv {
      overflow: hidden auto;
      touch-action: pan-y;
    }
    .text.scroll.sh {
      overflow: auto hidden;
      touch-action: pan-x;
      white-space: pre;
    }
    .text.scroll.sh.cols {
      white-space: pre-wrap;
    }
    .text.scroll.sh.cols > .tbody {
      height: 100%;
      column-fill: auto;
      width: auto;
      min-width: 100%;
    }
    .text.scroll.sh > .tbody {
      width: max-content;
      min-width: 100%;
    }
    .text.scroll.auto {
      overflow: hidden;
    }
    .text.scroll.auto .marq {
      display: flex;
      animation: lc-marq linear infinite;
    }
    .text.scroll.auto.sv .marq {
      flex-direction: column;
      width: 100%;
      animation-name: lc-marq-v;
    }
    .text.scroll.auto.sh .marq {
      flex-direction: row;
      width: max-content;
    }
    .text.scroll.auto.sh .mq {
      padding-right: 2em;
    }
    .text.scroll.auto.sv .mq {
      padding-bottom: 1em;
    }
    @keyframes lc-marq {
      to {
        transform: translateX(-50%);
      }
    }
    @keyframes lc-marq-v {
      to {
        transform: translateY(-50%);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .text.scroll.auto .marq {
        animation: none;
      }
    }
    .tbody {
      width: 100%;
      box-sizing: border-box;
    }
    .tbody > .tp,
    .tbody > .rt-body > * {
      text-indent: var(--lc-ti, 0);
      padding-top: var(--lc-sb, 0);
      padding-bottom: var(--lc-sa, 0);
    }
    .rt-body > div {
      min-height: 1em;
    }
    .layer.auto-height > .text,
    .cm {
      position: absolute;
      transform-origin: center;
      pointer-events: none;
    }
    .cm-in {
      position: absolute;
    }
    .cm-in > * {
      pointer-events: auto;
    }
    .text.fit {
      overflow: hidden;
    }
    .text.fit > .fitbox {
      position: absolute;
      left: 0;
      top: 0;
      transform-origin: 0 0;
      /* Words stay whole: a word too long for the line makes the text smaller instead of breaking. */
      overflow-wrap: normal;
      word-break: normal;
    }
    .text.typing {
      visibility: hidden;
    }
    .layer.auto-height > .clip > .text {
      position: relative;
    }
    .layer.scale-locked > .scale-box,
    .layer.scale-locked > .clip > .scale-box {
      transform-origin: 0 0;
    }
    .layer.scale-locked > .scale-box > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    /* Text keeps its flex box so Align and In the box still place it. */
    .layer.scale-locked > .scale-box > .text {
      display: flex;
    }
    .layer.auto-height > * {
      display: block;
      width: 100%;
    }
    /* Text that sizes itself: the box hugs the words (plus padding) and never wraps them. */
    .layer.auto-width {
      white-space: pre;
    }
    .layer.auto-width > .clip {
      position: relative;
      height: 100%;
    }
    .layer.auto-width.fill > .text,
    .layer.auto-width.fill > .clip > .text,
    .layer.auto-width.auto-height > .text,
    .layer.auto-width.auto-height > .clip > .text {
      position: relative;
      inset: auto;
      display: flex;
      width: max-content;
      white-space: pre;
      overflow-wrap: normal;
    }
    .layer.auto-width.fill > .text,
    .layer.auto-width.fill > .clip > .text {
      height: 100%;
    }
    ha-card.editing .layer {
      transition: none !important;
    }
    /* The editor switched a layer's state: play its transition, as the dashboard will. */
    ha-card.editing .canvas.play .layer {
      transition-property: left, top, width, height, transform, transform-origin, opacity, filter, backdrop-filter, color, background, border-radius, box-shadow !important;
      transition-duration: var(--lc-td, 0ms) !important;
      transition-timing-function: var(--lc-te, ease) !important;
      transition-delay: var(--lc-tl, 0ms) !important;
    }
    /* Shapes and text change colour with their layer's transition. */
    .layer .shape,
    .layer .shape polygon,
    .layer .text {
      transition: background var(--lc-td, 0ms) var(--lc-te, ease) var(--lc-tl, 0ms), fill var(--lc-td, 0ms) var(--lc-te, ease) var(--lc-tl, 0ms),
        border-radius var(--lc-td, 0ms) var(--lc-te, ease) var(--lc-tl, 0ms), color var(--lc-td, 0ms) var(--lc-te, ease) var(--lc-tl, 0ms);
    }
    @keyframes lc-spin {
      to {
        rotate: 360deg;
      }
    }
    @keyframes lc-spin_reverse {
      to {
        rotate: -360deg;
      }
    }
    @keyframes lc-pulse {
      0%, 100% {
        scale: 1;
      }
      50% {
        scale: var(--lc-as, 1.08);
      }
    }
    @keyframes lc-breathe {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: var(--lc-ao, 0.35);
      }
    }
    @keyframes lc-float {
      0%, 100% {
        translate: 0 0;
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -6%);
      }
    }
    @keyframes lc-bounce {
      0%, 100% {
        translate: 0 0;
        animation-timing-function: cubic-bezier(0.3, 0, 0.7, 0);
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -15%);
        animation-timing-function: cubic-bezier(0.3, 1, 0.7, 1);
      }
    }
    @keyframes lc-shake {
      0%, 100% {
        translate: 0 0;
      }
      25% {
        translate: calc(-1 * var(--lc-ax, 2%)) calc(-1 * var(--lc-ay, 0%));
      }
      75% {
        translate: var(--lc-ax, 2%) var(--lc-ay, 0%);
      }
    }
    @keyframes lc-wobble {
      0%, 100% {
        rotate: 0deg;
      }
      25% {
        rotate: calc(-1 * var(--lc-ar, 6deg));
      }
      75% {
        rotate: var(--lc-ar, 6deg);
      }
    }
    @keyframes lc-glow {
      0%, 100% {
        filter: brightness(1);
      }
      50% {
        filter: brightness(var(--lc-ab, 1.5)) drop-shadow(0 0 var(--lc-gs, 12px) var(--lc-gc, rgba(255, 255, 255, 0.9)));
      }
    }
    @keyframes lc-ring {
      0%, 40%, 100% {
        rotate: 0deg;
      }
      5%, 15%, 25% {
        rotate: calc(-1 * var(--lc-ar, 12deg));
      }
      10%, 20%, 30% {
        rotate: var(--lc-ar, 12deg);
      }
    }
    @keyframes lc-blink {
      0%, 49% {
        opacity: 1;
      }
      50%, 100% {
        opacity: var(--lc-ao, 0);
      }
    }
    @keyframes lc-move {
      0%, 100% {
        translate: 0 0;
        scale: 1;
        rotate: 0deg;
        opacity: 1;
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -10%);
        scale: var(--lc-as, 1);
        rotate: var(--lc-ar, 0deg);
        opacity: var(--lc-ao, 1);
      }
    }
    .defs {
      position: absolute;
      width: 0;
      height: 0;
    }
    .size-label {
      position: absolute;
      right: 6px;
      bottom: 6px;
      z-index: 10000;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 12px;
      font-family: var(--ha-font-family-body, sans-serif);
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      pointer-events: none;
    }
    .config-error,
    .child-error {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
      font-size: 14px;
    }
  `;
}

if (!customElements.get("layer-card")) customElements.define("layer-card", LayerCard);

// Browser element names require a hyphen. Keep the original registration for saved dashboards.
if (!customElements.get("scene-smith")) {
  const RegisteredLayerCard = customElements.get("layer-card");
  if (RegisteredLayerCard) customElements.define("scene-smith", class extends RegisteredLayerCard {});
}

installTransformedPointer();
window.customCards = window.customCards ?? [];
for (let i = window.customCards.length - 1; i >= 0; i--) {
  if (String(window.customCards[i].type) === "layer-card") window.customCards.splice(i, 1);
}
if (!window.customCards.some((card) => String(card.type) === "scene-smith")) {
  window.customCards.push({
    type: "scene-smith",
    name: "SceneSmith",
    description: "Design dashboards with layers, live controls and animation. Formerly Layer Card.",
    preview: true,
    documentationURL: "https://github.com/wayj84/Scene-Smith",
  });
}
(window as unknown as { __layerCardVersion?: string }).__layerCardVersion = CARD_VERSION;
if (!((window as unknown as { __sceneSmithRegistered?: boolean }).__sceneSmithRegistered)) {
  (window as unknown as { __sceneSmithRegistered?: boolean }).__sceneSmithRegistered = true;
  console.info(`%c SceneSmith %c ${CARD_VERSION} `, "color: white; background: #3b6ee8; font-weight: 700", "color: #3b6ee8");
}
