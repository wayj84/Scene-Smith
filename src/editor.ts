import { Library } from "./library";
import { mergeVariables } from "./components";
import { Inspector } from "./inspector";
import { Studio } from "./studio";
import { resolveComponents } from "./components";
import type { Command } from "./workspace-tools";
import { CardDrafts, type Draft } from "./drafts";
import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { bus, emit, type PatchDetail } from "./bus";
import { alignRects, convertUnit, distributeRects, fromPx, moveItem, originShift, unitOf, type AlignMode, type Unit } from "./geometry";
import { PRESETS, presetSize } from "./presets";
import { openExpanded, workspaceCard } from "./expand";
import { findParts, locate, type FoundPart, type PartKind, type PartTweak } from "./analyze";
import { DEFAULT_PATH, SHAPES, type GradientConfig, type ShapeConfig } from "./shape";
import { ADJUST_DEFAULTS, ANIMATIONS, ANIM_EASINGS, TRANSITION_EASINGS, originOf, originValue } from "./style";
import { containers, descendants, designFor, inLayout, inRule, inScene, keepInPlace, layerTree, newId, rescaleY, routeLayout, routeRule, routeScene } from "./layout";
import { renderTemplate } from "./template";
import { valueOptions } from "./rte";
import { GOOGLE_FONTS, ensureFonts } from "./richtext";
import { cameraOf } from "./camera";
import { isBinding, type Binding, type BindableKey } from "./bind";
import type { ActionConfig, AdjustConfig, Condition, Hass, LayerCardConfig, LayerConfig, LayerSettings, Length, ControlConfig, Override, TransitionConfig, VideoConfig } from "./types";
import { isStreamName, videoKind } from "./video";
import { CONTROL_PARTS, CONTROL_STYLES, controlChoices, controlTarget } from "./control";
import "./iconpicker";
import { entitySelector, haSelector, haSelectorReady, loadHaSelector } from "./haselect";
import { activeState, applyChange, nudge, r2, stripAlign } from "./edithelp";
import { analysePerformance, pictureBytes } from "./perf";
import { applyFixes, planOptimise, shrinkPicture, type Fix, type PicInfo } from "./optimise";
import { prefs, savePrefs, loadPrefs, onPrefs, textStyles, type NewLayerLook, type TextStyle } from "./prefs";
import { toYaml } from "./yamlish";
import { deconstruct } from "./deconstruct";
import { contentBox, cropToContent } from "./trim";
import { canFinishCrop, finishCrop, openCrop, wholeRect } from "./crop";
import { readPsdFile, readSvgFile, type ImportResult } from "./importfile";
import { BG_MODELS, cutAuto, cutColour, fitPng, type BgMethod } from "./bgremove";
import { fetchPicture, isLocal, localPath, mayHoldPicture, nameFrom, pictureSize, placePicture, prepareForUpload, readTransfer, type Dropped } from "./dropimport";
import { aiTaskEntities, runAiTask } from "./ai";
import { modes, propose, studioRequest, inspectLayers, type Draft as AiDraft, type Mode as AiMode } from "./ai-studio";
import { simulatedHass } from "./simulation";
import { describeChange } from "./history";
import { areaOf, assetFile, fetchLocal, designConfig, designFileName, entitiesIn, exportDesign, parseDesign, renameIds, replaceEntities, slotsFor, suggestEntities, type DesignFile } from "./design";
import { BUILTIN_TEMPLATES, mergeTemplates, remoteTemplates, templatePacks } from "./templates";
import { BLENDABLE, BLEND_MODES, CONTOURS, DEFAULT_LIGHT, OUTER_FX, EFFECTS, LIT, flag, layerEffects, newEffect, overlayGradient, param, upgradeEffect, type Effect, type EffectType, type ParamDef } from "./effects";

const fire = (el: HTMLElement, type: string, detail: unknown) =>
  el.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));

const stop = (e: Event) => e.stopPropagation();

/** File > New: screen sizes by kind of device, in CSS pixels. `rotate`: the device turns, so orientation applies. */
interface NewPreset { id: string; label: string; w: number; h: number; rotate?: boolean }
const NEW_CATS: { id: string; label: string; icon: string; presets: NewPreset[] }[] = [
  { id: "phone", label: "Phone", icon: "📱", presets: [
    { id: "iphone", label: "iPhone", w: 393, h: 852, rotate: true },
    { id: "iphone_max", label: "iPhone Pro Max / Plus", w: 430, h: 932, rotate: true },
    { id: "iphone_se", label: "iPhone SE / mini", w: 375, h: 667, rotate: true },
    { id: "android", label: "Android phone", w: 412, h: 915, rotate: true },
    { id: "pixel_fold", label: "Foldable, open", w: 840, h: 900, rotate: true },
  ] },
  { id: "tablet", label: "Tablet", icon: "📟", presets: [
    { id: "ipad_11", label: "iPad 11\" / Air", w: 1180, h: 820, rotate: true },
    { id: "ipad_102", label: "iPad 10.2\"", w: 1080, h: 810, rotate: true },
    { id: "ipad_97", label: "iPad 9.7\" (older)", w: 1024, h: 768, rotate: true },
    { id: "ipad_pro_13", label: "iPad Pro 13\"", w: 1366, h: 1024, rotate: true },
    { id: "ipad_mini", label: "iPad mini", w: 1133, h: 744, rotate: true },
    { id: "android_tab", label: "Android / Fire HD 10", w: 1280, h: 800, rotate: true },
  ] },
  { id: "wall", label: "Wall panel & TV", icon: "🖼", presets: [
    { id: "panel_7", label: "7\" wall panel", w: 1024, h: 600, rotate: true },
    { id: "panel_10", label: "10\" wall panel", w: 1280, h: 800, rotate: true },
    { id: "hd_16_9", label: "TV / monitor 16:9", w: 1920, h: 1080 },
    { id: "4_3", label: "4:3 screen", w: 1024, h: 768, rotate: true },
    { id: "ultrawide", label: "Ultrawide 21:9", w: 2560, h: 1080 },
  ] },
  { id: "desktop", label: "Computer", icon: "💻", presets: [
    { id: "laptop", label: "Laptop", w: 1440, h: 900 },
    { id: "laptop_s", label: "Small laptop", w: 1280, h: 800 },
    { id: "desktop_hd", label: "Desktop 1080p", w: 1920, h: 1080 },
    { id: "macbook", label: "MacBook Air", w: 1470, h: 956 },
  ] },
  { id: "card", label: "Dashboard card", icon: "▦", presets: [
    { id: "square", label: "Square", w: 400, h: 400 },
    { id: "tile", label: "Tile", w: 400, h: 200 },
    { id: "wide", label: "Wide card", w: 800, h: 400 },
    { id: "banner", label: "Banner", w: 1200, h: 300 },
    { id: "tall", label: "Tall card", w: 400, h: 800 },
    { id: "column", label: "Sidebar column", w: 360, h: 1200 },
  ] },
];
const NEW_BGS: [string, string, string][] = [
  ["", "Theme", "var(--card-background-color, #fff)"],
  ["transparent", "Transparent", "repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px"],
  ["#111111", "Dark", "#111"],
  ["#ffffff", "White", "#fff"],
];
const NEW_GRADIENTS: [string, string, string[]][] = [
  ["g:night", "Night", ["#0f2027", "#203a43", "#2c5364"]],
  ["g:dusk", "Dusk", ["#41295a", "#2f0743"]],
  ["g:ocean", "Ocean", ["#1e3c72", "#2a5298"]],
  ["g:warm", "Warm", ["#3a1c1c", "#8e3e1e"]],
  ["g:mint", "Mint", ["#d4fc79", "#96e6a1"]],
];

const clean = <T extends object>(o: T): T => {
  const out = { ...o } as Record<string, unknown>;
  for (const k of Object.keys(out)) if (out[k] === undefined || out[k] === "") delete out[k];
  return out as T;
};

/**
 * The settings form. Layers are dragged in Home Assistant's own card preview beside it: the card
 * draws the handles there and the two talk through the shared bus (see bus.ts).
 */
export class LayerCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    lovelace: { attribute: false },
    workspace: { type: Boolean, reflect: true },
    sheet: { type: String, reflect: true },
    _picEntity: { state: true },
    _config: { state: true },
    _selected: { state: true },
    _multi: { state: true },
    _note: { state: true },
    _addMenu: { state: true },
    _addFind: { state: true },
    _inline: { state: true },
    _styleName: { state: true },
    _panel: { state: true },
    _sub: { state: true },
    _yamlText: { state: true },
    _yamlBusy: { state: true },
    _swapEnts: { state: true },
    _myDesigns: { state: true },
    _renaming: { state: true },
    _viewSec: { state: true },
    _pops: { state: true },
    _popTop: { state: true },
    _haReady: { state: true },
    _pickerReady: { state: true },
    _dashWidth: { state: true },
    _widthMode: { state: true },
    _customWidth: { state: true },
    _measured: { state: true },
    _fxMenu: { state: true },
    _fxOpen: { state: true },
    _menu: { state: true },
    _dropMenu: { state: true },
    _ai: { state: true },
    _imp: { state: true },
    _new: { state: true },
    _modal: { state: true },
    _addTab: { state: true },
    _areaQuery: { state: true },
    _picked: { state: true },
    _open: { state: true },
  };

  lovelace?: unknown;
  /**
   * Home Assistant's card editor only shows an Edit button (the launcher); the full editor lives in the
   * workspace. The launcher passes the workspace's changes on to Home Assistant.
   */
  workspace = false;
  /** On a phone the side panel is a bottom sheet showing one part: "layers" or "settings". */
  sheet?: string;
  private _hass?: Hass;
  private _config?: LayerCardConfig;
  private _selected = -1;
  private _multi: number[] = [];
  private _styleClip?: Partial<LayerConfig>;
  /** A short message after copy, paste or saving a style. */
  private _note = "";
  private _addMenu = false;
  private _panel: "settings" | "card" | "picker" | "shape" = "settings";
  /** Which part of the layer's settings shows: Layer, Effects, Actions or When. */
  private _sub: "layer" | "effects" | "actions" | "when" = "layer";
  /** Paste YAML: the parsed value (or text when Home Assistant's YAML editor isn't there) and progress. */
  private _yamlText: unknown = "";
  private _yamlBusy = "";
  /** Swap entities: old entity → new one, and the room picked to match them in. */
  private _swapEnts: { map: Record<string, string>; area: string } = { map: {}, area: "" };
  /** Designs the person saved, kept in their Home Assistant account. */
  private _myDesigns: DesignFile[] = [];
  /** The layer whose name is being typed over in the layers list. */
  private _renaming = -1;
  /** The section the View and Config window shows. */
  private _viewSec = "size";
  /** The floating window in front. */
  private _popTop = "";
  /** Panels popped out into floating windows, with where they are. */
  private _pops: Record<string, { x: number; y: number; w: number; h: number }> = (() => {
    try {
      return JSON.parse(localStorage.getItem("layer-card-pops") ?? "{}");
    } catch {
      return {};
    }
  })();
  private _haReady = false;
  private _pickerReady = false;
  private _widthMode: "auto" | "fit" | "custom" = "auto";
  private _customWidth = 1200;
  private _dashWidth = 0;
  private _measured = 0;
  private _fxMenu = false;
  private _fxOpen?: string;
  private _dragFx?: number;
  private _origJson?: string;
  private _dragRow?: number;
  private _timer?: number;
  private _registered = false;
  /** Right-click menu at a screen position, for a layer (or -1 for the empty canvas). */
  private _menu?: { index: number; x: number; y: number; under?: number[] };
  /** A picture was dropped on a layer that can take it: what to do with it. */
  private _dropMenu?: { items: Dropped[]; index: number; part?: string; x: number; y: number; at?: { x: number; y: number } };
  /** Pop-up: the card editor, adding a layer (or changing a layer's card), or a shared space's options. */
  /** AI Studio proposals live in this editor session. */
  private _aiRequest = 0;
  private _ai: {
    text: string; area: string; entity: string; mode: AiMode; history: string[];
    busy?: boolean; error?: string; advice?: string; draft?: AiDraft; base?: string; reference?: File;
  } = { text:"", area:"", entity:"", mode:"Edit", history:[] };
  /** File > New. */
  private _new: {
    cat: string; preset: string; orientation: "portrait" | "landscape"; width: number; height: number; fit: "width" | "screen";
    movement: "static" | "vertical" | "horizontal" | "map"; pages: number; across: number; snap: boolean; dots: boolean;
    background: string; color: string; grid: number; start: string;
  } = {
    cat: "tablet", preset: "ipad_11", orientation: "landscape", width: 1180, height: 820, fit: "width",
    movement: "static", pages: 2, across: 2, snap: true, dots: true, background: "", color: "#1e2a38", grid: 0, start: "blank",
  };
  /** Photoshop / Figma import. */
  private _imp?: { file: File; result?: ImportResult; busy?: string; error?: string; canvas: boolean; folder: boolean; text: boolean };
  private _studio = new Studio();
  private _modal?: { kind: "studio" | "new" | "ai" | "import-layers" | "card" | "add" | "change" | "share" | "designs" | "design" | "export" | "view" | "perf" | "tips" | "yaml" | "save-design" | "swap" | "repeat" | "bg-remove" | "history"; index: number };
  /** The design being opened (starter design or file), with the entities and pictures picked for it. */
  private _design?: { file: DesignFile; map: Record<string, string>; pics: Record<string, File>; busy?: string; error?: string };
  private _templates: DesignFile[] = BUILTIN_TEMPLATES;
  private _thumbs = new Map<string, HTMLElement & { hass?: unknown; setConfig?: (c: unknown) => void; _lcJson?: string }>();
  private _picUrls = new Map<File, string>();
  private _galleryOffered = false;
  private _export?: { name: string; busy?: boolean; note?: string };
  private _addTab: "card" | "entity" = "card";
  private _areaQuery = "";
  /** Entities ticked in the Add by entity tab. */
  private _picked: string[] = [];
  /** Areas and devices opened in the Add by entity tree. */
  private _open = new Set<string>();
  private _previews = new Map<string, HTMLElement>();

  private _hassTimer?: number;
  set hass(h: Hass | undefined) {
    const first = !this._hass;
    this._hass = h;
    // Preferences are kept per Home Assistant user; read them once a connection is there.
    if (first && h) void loadPrefs(h).then(() => this.requestUpdate());
    // Home Assistant sends new states many times a second; the form only shows a few live values,
    // so it catches up at most once a second instead of re-rendering on every change.
    if (first || !this.workspace) {
      this.requestUpdate("hass");
      return;
    }
    if (!this._hassTimer)
      this._hassTimer = window.setTimeout(() => {
        this._hassTimer = undefined;
        this.requestUpdate("hass");
      }, 1000);
  }

  private _idCache: { n: number; ids: string[]; list?: TemplateResult } = { n: -1, ids: [] };
  /** Entity ids, sorted; rebuilt only when entities are added or removed. */
  private _entityIds(): string[] {
    const st = this._hass?.states ?? {};
    const n = Object.keys(st).length;
    if (n !== this._idCache.n) this._idCache = { n, ids: Object.keys(st).sort() };
    return this._idCache.ids;
  }

  private _entityList(): TemplateResult {
    this._entityIds();
    if (!this._idCache.list)
      this._idCache.list = html`<datalist id="lc-entities">${this._idCache.ids.map((id) => html`<option value=${id}></option>`)}</datalist>`;
    return this._idCache.list;
  }
  get hass() {
    return this._hass;
  }

  setConfig(config: LayerCardConfig): void {
    this._config = resolveComponents({ ...config, layers: [...(config.layers ?? [])] });
    if (this._origJson === undefined) this._origJson = JSON.stringify(config);
    if (this._selected >= this._config.layers.length) this._selected = this._config.layers.length - 1;
    // A change made outside this form (YAML mode, another editor) becomes an undo step too.
    const json = JSON.stringify(this._config);
    if (this._savedJson !== undefined && json !== this._savedJson) this._pushUndo(this._savedJson);
    this._savedJson = json;
    this._publish();
  }

  // ---------- render throttling while dragging ----------

  private _live = false;
  private _lastRender = 0;
  private _trail?: number;

  protected shouldUpdate(): boolean {
    const now = performance.now();
    if (this._live && now - this._lastRender < 150) {
      if (!this._trail)
        this._trail = window.setTimeout(() => {
          this._trail = undefined;
          this.requestUpdate();
        }, 160);
      return false;
    }
    this._lastRender = now;
    return true;
  }

  // ---------- undo and redo ----------

  private _undo: string[] = [];
  private _redo: string[] = [];
  /** What each undo and redo step did, for the History list (same order as _undo / _redo). */
  private _undoLabels: string[] = [];
  private _redoLabels: string[] = [];
  /** The config as Home Assistant last received it; an undo step is recorded against it. */
  private _savedJson?: string;

  // ---------- draft recovery ----------

  private _drafts?: CardDrafts;
  private _draftOffer?: Draft | null;

  private _checkDraft(): void {
    if (this._drafts || !this.workspace || !this._config || !this._origJson) return;
    this._drafts = new CardDrafts(this._origJson, location.pathname, this._hass?.user?.id ?? "");
    this._draftOffer = this._drafts.offer(JSON.stringify(this._config));
  }

  private _renderDraftOffer(): TemplateResult | typeof nothing {
    const d = this._draftOffer;
    if (!d) return nothing;
    let n = 0;
    try {
      n = (JSON.parse(d.json) as LayerCardConfig).layers?.length ?? 0;
    } catch {
      return nothing;
    }
    const when = new Date(d.t);
    const today = when.toDateString() === new Date().toDateString();
    const at = today ? when.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : when.toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" });
    return html`<div class="draft-offer">
      <div><b>Unsaved changes found</b> from ${at} (${n} layer${n === 1 ? "" : "s"}). The editor closed before they were saved.</div>
      <div class="row">
        <button class="primary-btn" @click=${() => {
          this._draftOffer = null;
          this._commit(JSON.parse(d.json) as LayerCardConfig);
          this._note = "Restored your unsaved changes. Undo puts it back";
        }}>Restore</button>
        <button @click=${() => {
          this._draftOffer = null;
          this._drafts?.discard();
          this.requestUpdate();
        }}>Discard</button>
      </div>
    </div>`;
  }

  private _pushUndo(json: string, label = "Change"): void {
    this._undo.push(json);
    this._undoLabels.push(label);
    if (this._undo.length > 100) {
      this._undo.shift();
      this._undoLabels.shift();
    }
    this._redo = [];
    this._redoLabels = [];
  }

  /** Sends a finished change to Home Assistant and records the state before it as one undo step. */
  /** Names the next undo step (instead of working it out from the change). */
  private _nextLabel?: string;

  private _fireChanged(config: LayerCardConfig): void {
    const json = JSON.stringify(config);
    if (this._savedJson !== undefined && json !== this._savedJson) {
      let label = this._nextLabel ?? "Change";
      if (!this._nextLabel)
        try {
          label = describeChange(JSON.parse(this._savedJson), config);
        } catch {
          /* keep the plain name */
        }
      this._nextLabel = undefined;
      this._pushUndo(this._savedJson, label);
    }
    this._savedJson = json;
    this._drafts?.save(json);
    this._send(config);
    this.requestUpdate();
  }

  /** The workspace hands changes to the launcher, which is the editor Home Assistant listens to. */
  private _send(config: LayerCardConfig): void {
    if (this.workspace) bus().dispatchEvent(new CustomEvent("config", { detail: config }));
    else fire(this, "config-changed", { config });
  }

  private _onBusConfig = (e: Event): void => {
    const config = (e as CustomEvent<LayerCardConfig>).detail;
    this._config = config;
    this._savedJson = JSON.stringify(config);
    this._publish();
    fire(this, "config-changed", { config });
  };

  /** The workspace follows changes made outside it, such as in YAML mode. */
  private _onBusState = (): void => {
    const j = bus().configJson;
    if (j && j !== JSON.stringify(this._config)) {
      try {
        this.setConfig(JSON.parse(j));
      } catch {
        /* ignore */
      }
    }
    this._watchCrop();
  };

  /** The canvas mode last seen, and the layer open in Crop. */
  private _lastMode = "move";
  private _cropAt = -1;

  /**
   * Crop opens a finished crop out to the whole content (so it can be uncropped), and leaving Crop, or picking
   * another layer, finishes it: the layer's box shrinks to what shows.
   */
  private _watchCrop(): void {
    if (!this.workspace || !this._config) return;
    const m = bus().mode;
    const sel = this._selected;
    if (m === this._lastMode && (m !== "crop" || sel === this._cropAt) && (m !== "anchor" || sel === this._anchorStart?.i)) return;
    this._lastMode = m;
    if (this._cropAt >= 0 && (m !== "crop" || sel !== this._cropAt)) {
      const i = this._cropAt;
      this._cropAt = -1;
      this._cropBox(i, "finish");
    }
    if (m === "crop" && sel >= 0 && this._cropAt !== sel) {
      this._cropAt = sel;
      this._cropBox(sel, "open");
    }
    // Adjusting the anchor point: remember where it was, for Cancel.
    if (m !== "anchor") this._anchorStart = undefined;
    else if (sel >= 0 && this._anchorStart?.i !== sel && this._layers[sel]) {
      const v = this._view(this._layers[sel], sel);
      this._anchorStart = { i: sel, origin: v.origin, x: v.x, y: v.y };
    }
  }

  private _cropBox(i: number, how: "open" | "finish"): void {
    const b = bus();
    // Scenes and device layouts keep their own boxes: there the crop stays a plain crop.
    if (b.scene || b.layout) return;
    const raw = this._layers[i];
    const r = b.rects[i];
    if (!raw || !r?.width) return;
    const l = this._view(raw, i);
    const patch = how === "open" ? openCrop(l, r, b.canvas.width, b.canvas.height) : finishCrop(l, r, b.canvas.width, b.canvas.height);
    if (patch) this._patchLayer(i, patch);
  }

  private _onBusUndo = (): void => this.undo();
  /** ＋ / － page under the canvas: the layout's canvas grows or shrinks by one screen, layers stay where they are. */
  private _onBusPages = (e: Event): void => {
    if (!this.workspace) return;
    const c = this._config;
    if (!c?.design) return;
    const lay = bus().layout || undefined;
    const from = designFor(c, lay)?.pages ?? 1;
    const to = Math.max(1, from + Number((e as CustomEvent<number>).detail || 0));
    if (to === from) return;
    const withPages = (d: NonNullable<LayerCardConfig["design"]>): NonNullable<LayerCardConfig["design"]> => {
      const { pages: _old, ...rest } = d;
      return to > 1 ? { ...rest, pages: to } : rest;
    };
    const layers = keepInPlace(c, { width: 1, height: from }, { width: 1, height: to }, lay);
    if (lay) {
      const list = (c.layouts ?? []).map((x) => (x.id === lay ? { ...x, design: withPages(x.design && x.design.width > 0 ? x.design : c.design!) } : x));
      this._commit(clean({ ...c, layouts: list, layers }));
    } else this._commit(clean({ ...c, design: withPages(c.design), layers }));
  };
  private _onBusRedo = (): void => this.redo();

  private _restore(json: string): void {
    const config = JSON.parse(json) as LayerCardConfig;
    this._config = config;
    this._savedJson = json;
    this._drafts?.save(json);
    if (this._selected >= config.layers.length) this._selected = config.layers.length - 1;
    this._publish();
    this._send(config);
    this.requestUpdate();
  }

  undo(): void {
    if (!this._config || !this._undo.length) return;
    const prev = this._undo.pop()!;
    this._redo.push(JSON.stringify(this._config));
    this._redoLabels.push(this._undoLabels.pop() ?? "Change");
    this._restore(prev);
  }

  redo(): void {
    if (!this._config || !this._redo.length) return;
    const next = this._redo.pop()!;
    this._undo.push(JSON.stringify(this._config));
    this._undoLabels.push(this._redoLabels.pop() ?? "Change");
    this._restore(next);
  }

  /** History: goes back or forward to just after step n (0 = as the editor opened, or as far back as it remembers). */
  private _jumpTo(n: number): void {
    while (this._undo.length > n && this._undo.length) this.undo();
    while (this._undo.length < n && this._redo.length) this.redo();
  }

  private _renderHistory(): TemplateResult {
    const done = this._undoLabels;
    const ahead = [...this._redoLabels].reverse();
    const row = (label: string, n: number, cls: string) =>
      html`<button class="hist-row ${cls}" @click=${() => this._jumpTo(n)}>${label}</button>`;
    return html`<div class="history">
      <div class="muted">Click a step to go back to it. Steps after it stay listed (greyed) until you change something.</div>
      <div class="hist-list">
        ${row(this._undo.length >= 100 ? "Oldest remembered" : "Opened", 0, done.length === 0 ? "now" : "")}
        ${done.map((l, k) => row(l, k + 1, k === done.length - 1 ? "now" : ""))}
        ${ahead.map((l, k) => row(l, done.length + k + 1, "ahead"))}
      </div>
    </div>`;
  }

  private _onKey = (e: KeyboardEvent): void => {
    if (e.composedPath().some(n => n instanceof HTMLElement && n.classList.contains("lc-tool"))) return;
    if (e.key === "Escape" && (this._modal || this._menu)) {
      e.preventDefault();
      e.stopPropagation();
      this._menu = undefined;
      this._openModal(undefined);
      return;
    }
    if (this._modal) return;
    if ((e.key === "Delete" || e.key === "Backspace") && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = e.composedPath()[0] as HTMLElement | undefined;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest?.(".cm-editor"))) return;
      if (this._selected < 0 && !this._multi.length) return;
      e.preventDefault();
      e.stopPropagation();
      this._delete(this._selected);
      return;
    }
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    if (["g", "[", "]", "{", "}"].includes(k) || e.code === "BracketLeft" || e.code === "BracketRight") {
      const t = e.composedPath()[0] as HTMLElement | undefined;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest?.(".cm-editor"))) return;
      if (this._selected < 0 && !this._multi.length) return;
      e.preventDefault();
      e.stopPropagation();
      if (k === "g") return e.shiftKey ? this._unwrap() : this._folderSelection();
      // Ctrl+] up one, Ctrl+[ down one; with Shift, to the top or bottom.
      const up = e.code === "BracketRight" || k === "]" || k === "}";
      return this._restack(up, e.shiftKey);
    }
    if (!["z", "y", "c", "v", "d", "a"].includes(k)) return;
    const t = e.composedPath()[0] as HTMLElement | undefined;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest?.(".cm-editor"))) return;
    // Copy and paste only when nothing else on the page has a text selection to copy.
    if ((k === "c" || k === "v") && (window.getSelection()?.toString() ?? "") !== "") return;
    e.stopPropagation();
    if (k === "v") {
      // Let the browser's paste event through: it carries a picture copied from anywhere. Layers copied
      // here are pasted if no paste event comes (Safari sends none outside text boxes).
      window.clearTimeout(this._pasteTimer);
      this._pasteTimer = window.setTimeout(() => {
        this._pasteTimer = undefined;
        this._pasteLayers();
      }, 120);
      return;
    }
    e.preventDefault();
    if (k === "c") this._copyLayers();
    else if (k === "d") this._duplicateSelection();
    else if (k === "a") this._selectAll();
    else if (k === "y" || e.shiftKey) this.redo();
    else this.undo();
  };

  connectedCallback(): void {
    super.connectedCallback();
    this._loadHaEditors();
    if (!haSelectorReady()) loadHaSelector().then((ok) => ok && this.requestUpdate());
    const b = bus();
    if (!this.workspace) {
      if (!this._registered) {
        b.active++;
        this._registered = true;
      }
      b.widthMode = this._widthMode;
      b.customWidth = this._customWidth;
      b.addEventListener("config", this._onBusConfig);
      this._detectDashWidth();
      this._timer = window.setInterval(() => this._detectDashWidth(), 2000);
      this._publish();
      return;
    }
    b.selected = this._selected;
    b.addEventListener("patch", this._onBusPatch);
    b.addEventListener("set-layer", this._onSetLayer);
    b.addEventListener("select", this._onBusSelect);
    b.addEventListener("multi", this._onBusMulti);
    b.addEventListener("measured", this._onBusMeasured);
    b.addEventListener("state", this._onBusState);
    b.addEventListener("undo", this._onBusUndo);
    b.addEventListener("pages", this._onBusPages);
    b.addEventListener("redo", this._onBusRedo);
    b.addEventListener("context", this._onBusContext);
    b.addEventListener("share", this._onBusShare);
    b.addEventListener("edit-text", this._onEditText);
    b.addEventListener("mode-reset", this._onModeReset);
    b.addEventListener("mode-cancel", this._onModeCancel);
    b.addEventListener("menu", this._onMenu);
    window.addEventListener("keydown", this._onKey, true);
    window.addEventListener("paste", this._onPaste, true);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._inspector.stop();
    window.clearTimeout(this._trail);
    window.clearTimeout(this._hassTimer);
    this._trail = this._hassTimer = undefined;
    const b = bus();
    if (this._registered) {
      b.active = Math.max(0, b.active - 1);
      this._registered = false;
    }
    b.removeEventListener("config", this._onBusConfig);
    b.removeEventListener("state", this._onBusState);
    b.removeEventListener("undo", this._onBusUndo);
    b.removeEventListener("redo", this._onBusRedo);
    b.removeEventListener("pages", this._onBusPages);
    b.removeEventListener("patch", this._onBusPatch);
    b.removeEventListener("set-layer", this._onSetLayer);
    b.removeEventListener("select", this._onBusSelect);
    b.removeEventListener("multi", this._onBusMulti);
    b.removeEventListener("measured", this._onBusMeasured);
    b.removeEventListener("context", this._onBusContext);
    b.removeEventListener("share", this._onBusShare);
    b.removeEventListener("mode-reset", this._onModeReset);
    b.removeEventListener("mode-cancel", this._onModeCancel);
    b.removeEventListener("menu", this._onMenu);
    b.removeEventListener("edit-text", this._onEditText);
    if (this.workspace) {
      b.gradEdit = undefined;
      b.layout = "";
      b.scene = "";
      b.ruleEdit = undefined;
    }
    if (this._timer) window.clearInterval(this._timer);
    window.removeEventListener("keydown", this._onKey, true);
    window.removeEventListener("paste", this._onPaste, true);
    emit("state");
  }

  private _onBusContext = (e: Event): void => {
    const d = (e as CustomEvent<{ index: number; x: number; y: number; under?: number[] }>).detail;
    if (d.index >= 0 && d.index !== this._selected && !this._multi.includes(d.index)) this._selected = d.index;
    this._menu = d;
  };

  private _onBusShare = (e: Event): void => {
    const i = (e as CustomEvent<number>).detail;
    this._select(i);
    this._openModal({ kind: "share", index: i });
  };

  private _onModeReset = (e: Event): void => {
    const m = (e as CustomEvent<string>).detail;
    const i = this._selected;
    if (i < 0) return;
    if (m === "transform") this._patchLayer(i, { skew_x: undefined, skew_y: undefined, warp: undefined });
    else if (m === "crop") this._patchLayer(i, { crop: undefined });
    else if (m === "anchor") {
      const l = this._layers[i];
      if (l) this._setOrigin(i, this._view(l, i), 50, 50);
    }
  };

  /** Cancel while adjusting the anchor point: back to where it was when Adjust began. */
  private _onModeCancel = (e: Event): void => {
    if (!this.workspace || (e as CustomEvent<string>).detail !== "anchor") return;
    const a = this._anchorStart;
    this._anchorStart = undefined;
    if (a && this._layers[a.i]) this._patchLayer(a.i, { origin: a.origin, x: a.x, y: a.y });
  };

  /** The anchor point and place of the layer when Adjust began, for Cancel. */
  private _anchorStart?: { i: number; origin?: string; x: LayerConfig["x"]; y: LayerConfig["y"] };

  private _openModal(m: LayerCardEditor["_modal"]): void {
    this._inspector.stop();
    if (this._modal?.kind === "ai" && m?.kind !== "ai") {
      this._aiRequest++;
      this._ai = { ...this._ai, busy:false };
    }
    if (m?.kind === "ai" && !this._ai.draft && !this._layers.length) this._ai = { ...this._ai, mode:"Create" };
    this._modal = m;
    this._menu = undefined;
    this._cp = undefined;
    (bus() as unknown as { modal?: boolean }).modal = !!m;
    if (m && (m.kind === "add" || m.kind === "change")) {
      this._picked = [];
      this._previews.clear();
    }
  }

  /** Lets the canvas show gradient handles for the gradient open in the side panel. */
  protected updated(): void {
    if (!this.workspace) return;
    this._watchCrop();
    const b = bus();
    // A state is edited on its own layer: picking another layer (or removing the state) stops editing it.
    if (b.ruleEdit && (b.ruleEdit.layer !== this._selected || !this._layers[b.ruleEdit.layer]?.overrides?.[b.ruleEdit.rule])) {
      b.ruleEdit = undefined;
      emit("state");
    }
    const i = this._selected;
    const l = this._layers[i];
    let g: typeof b.gradEdit;
    const fxJ = l && this._fxOpen?.startsWith(`${i}:`) ? Number(this._fxOpen.split(":")[1]) : -1;
    const openFx = fxJ >= 0 ? layerEffects(l!)[fxJ] : undefined;
    if (!l && this._config?.background_gradient && !this._config.background_image?.url) g = { index: -1, key: "card" };
    else if (openFx?.type === "gradient_overlay" && openFx.enabled !== false) g = { index: i, key: `fx:${fxJ}` };
    else if (l && this._panel === "shape" && l.shape?.gradient) g = { index: i, key: "shape" };
    else if (l && this._panel !== "shape" && this._panel !== "card" && l.background_gradient && !l.background_image?.url) g = { index: i, key: "background" };
    if (JSON.stringify(g) !== JSON.stringify(b.gradEdit)) {
      b.gradEdit = g;
      emit("state");
    }
  }

  /** Tells the preview card what the editor holds now, so it shows the handles. */
  private _publish(): void {
    const b = bus();
    if (this._config) b.configJson = JSON.stringify(this._config);
    if (this._origJson) b.origJson = this._origJson;
    emit("state");
  }

  /** The phone's quick controls change the selected layer (into the scene or layout being edited). */
  private _onSetLayer = (e: Event): void => {
    if (!this.workspace || this._selected < 0) return;
    const d = (e as CustomEvent<{ patch: Partial<LayerConfig>; commit?: boolean }>).detail;
    this._patchLayer(this._selected, d.patch, d.commit !== false);
  };

  private _onBusPatch = (e: Event): void => {
    const d = (e as CustomEvent<PatchDetail>).detail;
    if (this._config && d.index === -1) {
      // The card's own background gradient, dragged on the canvas.
      this._live = !d.commit;
      this._commit(clean({ ...this._config, ...(d.patch as Partial<LayerCardConfig>) }), d.commit);
      return;
    }
    if (!this._config || !this._layers[d.index]) return;
    // While a drag is running the form only needs to catch up a few times a second.
    this._live = !d.commit;
    const changes = [{ index: d.index, patch: d.patch }, ...(d.more ?? [])].filter((c) => Object.keys(c.patch).length && this._layers[c.index]);
    if (d.commit && d.dup && !bus().layout && !bus().scene && !bus().ruleEdit) {
      // Alt+drag: what was dragged becomes a copy, and the originals go back where they were.
      const layers = [...this._layers];
      for (const c of changes) layers[c.index] = clean({ ...layers[c.index], ...c.patch });
      const { layers: out, picked } = this._copiesOf(layers, d.dup.select);
      for (const b of d.dup.back) if (out[b.index]) out[b.index] = clean({ ...out[b.index], ...b.patch });
      this._setLayers(out);
      this._setMulti(picked.length > 1 ? picked : []);
      this._select(picked[picked.length - 1]);
      this._note = `Copied ${d.dup.select.length} layer${d.dup.select.length > 1 ? "s" : ""}`;
      return;
    }
    if (changes.length) {
      const layers = [...this._layers];
      for (const c of changes) layers[c.index] = clean({ ...layers[c.index], ...c.patch });
      this._setLayers(layers, d.commit);
    } else if (d.commit) this._fireChanged(this._config);
  };

  private _onBusSelect = (e: Event): void => {
    const i = (e as CustomEvent<number>).detail;
    if (i !== this._selected) {
      this._selected = i;
      if (this._panel === "picker") this._panel = "settings";
    }
  };

  // ---------- copy, paste and saved styles ----------

  private _selection(): number[] {
    return this._multi.length ? this._multi : this._selected >= 0 ? [this._selected] : [];
  }

  /** Copies the selected layers; they can be pasted into this or any other SceneSmith in this browser. */
  private _copyLayers(): void {
    const layers = this._selection().map((i) => this._layers[i]).filter(Boolean);
    if (!layers.length) return;
    const text = JSON.stringify({ layerCard: 1, layers });
    try {
      localStorage.setItem("layer-card-clipboard", text);
    } catch {
      /* private mode */
    }
    navigator.clipboard?.writeText(text).catch(() => undefined);
    this._note = `Copied ${layers.length} layer${layers.length > 1 ? "s" : ""}`;
  }

  private _pasteTimer?: number;

  /** Ctrl+V: a picture on the clipboard becomes a picture layer; otherwise copied layers are pasted. */
  private _onPaste = (e: ClipboardEvent): void => {
    if (this._pasteTimer === undefined) return;
    window.clearTimeout(this._pasteTimer);
    this._pasteTimer = undefined;
    const items = readTransfer(e.clipboardData);
    e.preventDefault();
    if (items.length) void this.importDropped(items);
    else this._pasteLayers();
  };

  /** Edit > Paste: reads a picture from the clipboard where the browser allows it, else pastes layers. */
  private async _pasteFromMenu(): Promise<void> {
    try {
      const clip = navigator.clipboard as Clipboard | undefined;
      if (clip?.read) {
        const files: File[] = [];
        for (const it of await clip.read()) {
          const t = it.types.find((x) => x.startsWith("image/"));
          if (t) files.push(new File([await it.getType(t)], `Pasted picture.${t.split("/")[1].replace("svg+xml", "svg")}`, { type: t }));
        }
        if (files.length) return void (await this.importDropped(files.map((file) => ({ kind: "file" as const, file }))));
      }
    } catch {
      /* not allowed: paste layers */
    }
    this._pasteLayers();
  }

  private _pasteLayers(): void {
    let data: { layers?: LayerConfig[] } | undefined;
    try {
      data = JSON.parse(localStorage.getItem("layer-card-clipboard") ?? "null");
    } catch {
      data = undefined;
    }
    const add = (data?.layers ?? []).filter((l) => l && ((l.card && l.card.type) || l.shape || l.text || l.picture || l.video || l.control || l.adjust || l.folder || l.share));
    if (!add.length) {
      this._note = "Nothing to paste yet: copy a layer first";
      return;
    }
    const names = new Set(this._layers.map((l) => l.name));
    const taken = new Set(this._layers.map((l) => l.id).filter((x): x is string => !!x));
    const inIds = new Set(add.map((l) => l.id).filter(Boolean));
    const copies = renameIds(add.map((l) => JSON.parse(JSON.stringify(l)) as LayerConfig), taken).map((c, k) => {
      const src = add[k];
      const top = !src.parent || !inIds.has(src.parent);
      if (top && src.parent && !this._layers.some((x) => x.id === src.parent)) delete c.parent;
      const clash = !!src.name && names.has(src.name);
      if (clash) c.name = `${c.name} copy`;
      return top && clash ? nudge(c) : c;
    });
    const layers = [...this._layers, ...copies];
    this._setLayers(layers);
    const first = this._layers.length - copies.length;
    this._setMulti(copies.length > 1 ? copies.map((_, k) => first + k) : []);
    this._select(layers.length - 1);
    this._note = `Pasted ${copies.length} layer${copies.length > 1 ? "s" : ""}`;
  }

  private static STYLE_KEYS = ["opacity", "background", "background_gradient", "background_image", "color", "tint", "effects", "shadow", "blur", "backdrop_blur",
    "blend_mode", "radius", "mask", "transition", "animation"] as const;

  private _styleOf(l: LayerConfig): Partial<LayerConfig> {
    const out: Record<string, unknown> = {};
    for (const k of LayerCardEditor.STYLE_KEYS) if (l[k] !== undefined) out[k] = JSON.parse(JSON.stringify(l[k]));
    return out as Partial<LayerConfig>;
  }

  /** Replaces the look of every selected layer with a style; position, size and card stay. */
  private _applyStyle(style: Partial<LayerConfig>): void {
    const sel = this._selection();
    const layers = this._layers.map((l, i) => {
      if (!sel.includes(i)) return l;
      const next: Record<string, unknown> = { ...l };
      for (const k of LayerCardEditor.STYLE_KEYS) delete next[k];
      return clean({ ...(next as unknown as LayerConfig), ...JSON.parse(JSON.stringify(style)) });
    });
    this._setLayers(layers);
  }

  /** Copies the selected layer's look; it can be pasted in any SceneSmith in this browser. */
  private _copyStyle(): void {
    const l = this._layers[this._selected];
    if (!l) return;
    this._styleClip = this._styleOf(l);
    try {
      localStorage.setItem("layer-card-style-clip", JSON.stringify(this._styleClip));
    } catch {
      /* private mode */
    }
    this._note = "Style copied";
  }

  private _pasteStyle(): void {
    if (!this._styleClip) {
      try {
        this._styleClip = JSON.parse(localStorage.getItem("layer-card-style-clip") ?? "null") ?? undefined;
      } catch {
        /* nothing */
      }
    }
    if (!this._styleClip) {
      this._note = "Copy a layer's style first";
      return;
    }
    this._applyStyle(this._styleClip);
    this._note = "Style pasted";
  }

  private _savedStyles(): Record<string, Partial<LayerConfig>> {
    return prefs().styles ?? {};
  }

  private _saveStyles(styles: Record<string, Partial<LayerConfig>>): void {
    savePrefs(this._hass, { styles });
    this.requestUpdate();
  }

  private _renderStyles(i: number, l: LayerConfig): TemplateResult {
    const styles = this._savedStyles();
    const names = Object.keys(styles).sort();
    return html`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${() => this._copyStyle()}>Copy style</button>
        <button title="Give the selected layers the copied look" @click=${() => this._pasteStyle()}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${(e: Event) => {
          const input = (e.target as HTMLElement).parentElement?.querySelector(".style-name") as HTMLInputElement | null;
          const name = input?.value.trim();
          if (!name) return;
          this._saveStyles({ ...styles, [name]: this._styleOf(l) });
          if (input) input.value = "";
          this._note = `Saved style "${name}"`;
        }}>Save style</button>
      </div>
      ${names.length
        ? html`<div class="saved-styles">
            ${names.map(
              (n) => html`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${() => this._applyStyle(styles[n])}>${n}</button>
                <button class="chip-x" title="Forget this style" @click=${() => {
                  const next = { ...styles };
                  delete next[n];
                  this._saveStyles(next);
                }}>✕</button>
              </span>`,
            )}
          </div>`
        : html`<div class="muted">Saved styles are kept in this browser and work in every SceneSmith.</div>`}
    </details>`;
  }

  /** Grid and rulers are editor preferences, kept in this browser rather than in the card's config. */
  private _setView(v: { grid?: number; rulers?: boolean }): void {
    const b = bus();
    if (v.grid !== undefined) b.grid = v.grid;
    if (v.rulers !== undefined) b.rulers = v.rulers;
    try {
      localStorage.setItem("layer-card-view", JSON.stringify({ grid: b.grid, rulers: b.rulers, showAll: b.showAll }));
    } catch {
      /* private mode */
    }
    emit("state");
    this.requestUpdate();
  }

  private _onBusMulti = (e: Event): void => {
    this._multi = (e as CustomEvent<number[]>).detail ?? [];
  };

  private _setMulti(m: number[]): void {
    const next = m.length > 1 ? [...new Set(m)].sort((a, b) => a - b) : [];
    this._multi = next;
    bus().multi = next;
    emit("multi", next);
  }

  /** Lines the selected layers up, or spreads them out evenly, keeping each value in its own unit. */
  private _arrange(how: AlignMode | "dist-x" | "dist-y"): void {
    const b = bus();
    const idx = this._multi.filter((i) => this._layers[i] && !this._layers[i].locked && b.rects[i]?.width);
    if (idx.length < 2) return;
    const rects = idx.map((i) => b.rects[i]);
    const out = how === "dist-x" ? distributeRects(rects, "x") : how === "dist-y" ? distributeRects(rects, "y") : alignRects(rects, how);
    const layers = [...this._layers];
    idx.forEach((i, k) => {
      const l = layers[i];
      const patch: Partial<LayerConfig> = {};
      if (out[k].left !== rects[k].left && !isBinding(l.x)) patch.x = fromPx(out[k].left, b.canvas.width, l.x as LayerConfig["x"] & (string | number));
      if (out[k].top !== rects[k].top && !isBinding(l.y)) patch.y = fromPx(out[k].top, b.canvas.height, l.y as LayerConfig["y"] & (string | number));
      layers[i] = { ...l, ...patch };
    });
    this._setLayers(layers);
  }

  private _gap = 16;

  /** Lines the selected layers up in a row (or column) in their current order, `_gap` px apart. */
  private _lineUp(dir: "x" | "y"): void {
    const b = bus();
    const idx = this._multi.filter((i) => this._layers[i] && !this._layers[i].locked && b.rects[i]?.width);
    if (idx.length < 2) return;
    const key = dir === "x" ? "left" : "top";
    const size = dir === "x" ? "width" : "height";
    idx.sort((a, c) => b.rects[a][key] - b.rects[c][key]);
    const first = b.rects[idx[0]];
    let at = first[key] + first[size] + this._gap;
    const layers = [...this._layers];
    for (const i of idx.slice(1)) {
      const r = b.rects[i];
      const l = layers[i];
      const patch: Partial<LayerConfig> = {};
      if (dir === "x") {
        if (!isBinding(l.x)) patch.x = fromPx(at, b.canvas.width, l.x as LayerConfig["x"] & (string | number));
        if (!isBinding(l.y)) patch.y = fromPx(first.top, b.canvas.height, l.y as LayerConfig["y"] & (string | number));
      } else {
        if (!isBinding(l.y)) patch.y = fromPx(at, b.canvas.height, l.y as LayerConfig["y"] & (string | number));
        if (!isBinding(l.x)) patch.x = fromPx(first.left, b.canvas.width, l.x as LayerConfig["x"] & (string | number));
      }
      layers[i] = { ...l, ...patch };
      at += r[size] + this._gap;
    }
    this._setLayers(layers);
  }

  /** Puts the selected layers in a new folder (or shared space), placed where the topmost of them was. */
  private _wrap(kind: "folder" | "share"): void {
    const sel = this._selection();
    if (!sel.length) return;
    const ls = this._layers;
    const id = newId(kind === "folder" ? "folder" : "space");
    const top = Math.max(...sel);
    const parent = ls[sel[0]]?.parent;
    const names = new Set(ls.map((l) => l.name));
    let n = 1;
    const base = kind === "folder" ? "Folder" : "Shared space";
    while (names.has(`${base} ${n}`)) n++;
    const box: LayerConfig = kind === "folder"
      ? { name: `${base} ${n}`, id, folder: {} }
      : (() => {
          const b = bus();
          const rs = sel.map((i) => b.rects[i]).filter((r) => r && r.width);
          const W = b.canvas.width || 1;
          const H = b.canvas.height || 1;
          const l = rs.length ? Math.min(...rs.map((r) => r.left)) : 0;
          const t = rs.length ? Math.min(...rs.map((r) => r.top)) : 0;
          const r2 = rs.length ? Math.max(...rs.map((r) => r.left + r.width)) : W;
          const b2 = rs.length ? Math.max(...rs.map((r) => r.top + r.height)) : H;
          const pc = (v: number, of: number) => Math.round((v / of) * 1000) / 10;
          return { name: `${base} ${n}`, id, share: { arrange: "row", gap: 8 }, x: `${pc(l, W)}%`, y: `${pc(t, H)}%`, width: `${pc(r2 - l, W)}%`, height: `${pc(b2 - t, H)}%` } as LayerConfig;
        })();
    if (parent && kind === "folder") box.parent = parent;
    const layers = ls.map((l, i) => (sel.includes(i) ? clean({ ...l, parent: id, group: undefined }) : l));
    layers.splice(top + 1, 0, box);
    this._setMulti([]);
    this._setLayers(layers);
    this._select(top + 1);
    if (kind === "share") this._openModal({ kind: "share", index: top + 1 });
  }

  /** Takes layers out of their folder or shared space; on a container, empties it and removes it. */
  private _unwrap(): void {
    const sel = this._selection();
    const ls = this._layers;
    const boxes = sel.filter((i) => ls[i]?.folder || ls[i]?.share);
    const ids = new Set(boxes.map((i) => ls[i].id));
    const layers = ls
      .map((l, i) => {
        if (boxes.includes(i)) return undefined;
        if (l.parent && ids.has(l.parent)) return clean({ ...l, parent: ls[boxes.find((b) => ls[b].id === l.parent)!].parent });
        if (sel.includes(i) && l.parent) {
          const p = containers(ls).get(l.parent);
          return clean({ ...l, parent: p !== undefined ? ls[p].parent : undefined });
        }
        if (sel.includes(i) && l.group) return clean({ ...l, group: undefined });
        return l;
      })
      .filter((l): l is LayerConfig => !!l);
    this._setMulti([]);
    this._setLayers(layers);
    this._select(-1);
  }

  /** Moves a layer into a folder or shared space (or out to the top with ""). */
  private _setParent(i: number, parent: string): void {
    this._patchLayer(i, { parent: parent || undefined, group: undefined });
  }

  private _renderArrange(): TemplateResult {
    const m = this._multi;
    const anyGroup = (m.length ? m : [this._selected]).some((i) => this._layers[i]?.group || this._layers[i]?.parent);
    if (m.length < 2 && !anyGroup) return html``;
    const btn = (how: AlignMode | "dist-x" | "dist-y", icon: string, title: string, need = 2) =>
      html`<button title=${title} ?disabled=${m.length < need} @click=${() => this._arrange(how)}>${icon}</button>`;
    return html`<div class="arrange">
      ${m.length >= 2 ? html`<div class="muted">${m.length} layers selected</div>` : nothing}
      <div class="arrange-row">
        ${btn("left", "⇤", "Align left edges")}${btn("hcenter", "↔", "Align centres across")}${btn("right", "⇥", "Align right edges")}
        ${btn("top", "⤒", "Align top edges")}${btn("vcenter", "↕", "Align middles")}${btn("bottom", "⤓", "Align bottom edges")}
        ${btn("dist-x", "⋯", "Spread out evenly across", 3)}${btn("dist-y", "⋮", "Spread out evenly down", 3)}
      </div>
      ${m.length >= 2
        ? html`<div class="arrange-row gap-row">
            <span class="muted">Line up with a gap of</span>
            <input type="number" min="0" max="400" .value=${String(this._gap)} @change=${(e: Event) => (this._gap = Math.max(0, Number((e.target as HTMLInputElement).value) || 0))} /> px
            <button title="One after another across, the same gap between each" @click=${() => this._lineUp("x")}>▤ Row</button>
            <button title="One under another, the same gap between each" @click=${() => this._lineUp("y")}>▥ Column</button>
          </div>`
        : nothing}
      <div class="arrange-row">
        ${m.length >= 2 ? html`<button title="Put them in a folder" @click=${() => this._wrap("folder")}>📁 Folder</button>` : nothing}
        ${m.length >= 2 ? html`<button title="Make them share one space" @click=${() => this._wrap("share")}>▦ Share space</button>` : nothing}
        ${anyGroup ? html`<button @click=${() => this._unwrap()}>Take out</button>` : nothing}
      </div>
    </div>`;
  }

  private _onBusMeasured = (): void => {
    this._measured++;
  };

  private _select(i: number): void {
    this._selected = i;
    bus().selected = i;
    emit("select", i);
  }

  /** Home Assistant's own card editor and picker have no public API; loading a stack card's editor defines them. */
  private async _loadHaEditors(): Promise<void> {
    // The card editor dialog may already have defined the element editor but not the picker,
    // so load the stack editor (which imports both) unless both exist.
    try {
      const missing = () => !customElements.get("hui-card-element-editor") || !customElements.get("hui-card-picker");
      if (missing() && window.loadCardHelpers) {
        const helpers = await window.loadCardHelpers();
        const stack = helpers.createCardElement({ type: "vertical-stack", cards: [] });
        let ctor = stack.constructor as unknown as { getConfigElement?: () => Promise<unknown> };
        if (!ctor.getConfigElement) {
          await customElements.whenDefined("hui-vertical-stack-card");
          ctor = customElements.get("hui-vertical-stack-card") as unknown as typeof ctor;
        }
        await ctor.getConfigElement?.();
      }
    } catch {
      /* fall back to YAML */
    }
    this._haReady = !!customElements.get("hui-card-element-editor");
    this._pickerReady = !!customElements.get("hui-card-picker");
  }

  /** Home Assistant's icon picker, with our own grid (which also has emoji) as a fallback and for emoji. */
  private _iconField(value: string | undefined, set: (v: string) => void): TemplateResult {
    const own = (): TemplateResult => html`<layer-card-icon-picker .value=${value ?? ""} @value-changed=${(e: CustomEvent<{ value: string }>) => {
      e.stopPropagation();
      set(e.detail.value);
    }}></layer-card-icon-picker>`;
    if (!this._hass || !haSelectorReady()) return own();
    const emoji = !!value && !value.includes(":");
    return html`${haSelector(this._hass, { icon: {} }, emoji ? undefined : value || undefined, (v) => set(typeof v === "string" ? v : ""), { label: "Icon", fallback: own })}
      <details class="emoji-pick" ?open=${emoji}><summary>Emoji or icon grid${emoji ? html` · ${value}` : nothing}</summary>${own()}</details>`;
  }

  /** Chooses between a Home Assistant action and one that works inside this card. */
  private _actionWhere(label: string, a: ActionConfig | undefined, set: (v: ActionConfig | undefined) => void): TemplateResult {
    const local = a?.action === "layer-card";
    return html`<div class="seg-row" role="radiogroup" aria-label=${`${label}: what it does`}>
      <button class=${local ? "" : "on"} role="radio" aria-checked=${local ? "false" : "true"} title="Control a device or open something in Home Assistant" @click=${() => local && set(undefined)}>Control a device</button>
      <button class=${local ? "on" : ""} role="radio" aria-checked=${local ? "true" : "false"} title="Show, hide or toggle layers of this card, or scroll it (popups)" @click=${() => !local && set({ action: "layer-card" })}>Show or hide layers</button>
    </div>`;
  }

  /**
   * A `layer-card` action: for each layer (by id or name), leave it, show it, hide it or toggle it; scroll to a
   * page; and put things back after some seconds. Popups are a hidden folder and a button that shows it.
   */
  private _localActionEditor(a: ActionConfig, set: (v: ActionConfig | undefined) => void): TemplateResult {
    const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : v ? [String(v)] : []);
    const show = list(a.show);
    const hide = list(a.hide);
    const toggle = list(a.toggle);
    const keys = [...new Set(this._layers.map((l) => (l.id as string | undefined) || l.name).filter((x): x is string => !!x))];
    const what = (k: string) => (show.includes(k) ? "show" : hide.includes(k) ? "hide" : toggle.includes(k) ? "toggle" : "");
    const put = (k: string, v: string) => {
      const out = (arr: string[], on: boolean) => {
        const n = arr.filter((x) => x !== k);
        if (on) n.push(k);
        return n.length ? (n.length === 1 ? n[0] : n) : undefined;
      };
      const next: Record<string, unknown> = { ...a, show: out(show, v === "show"), hide: out(hide, v === "hide"), toggle: out(toggle, v === "toggle") };
      for (const key of Object.keys(next)) if (next[key] === undefined) delete next[key];
      set(next as ActionConfig);
    };
    const d = this._config ? designFor(this._config, bus().layout) : undefined;
    const pages = d?.pages ?? 1;
    const num = (key: "page" | "reset_after", v: string) => {
      const next: Record<string, unknown> = { ...a, [key]: v === "" ? undefined : Number(v) };
      if (next[key] === undefined) delete next[key];
      set(next as ActionConfig);
    };
    return html`<div class="local-action">
      <div class="muted">Show, hide or toggle layers in this card, without a helper in Home Assistant. For a popup, put its layers in a hidden folder and show the folder from a button; a button inside it can hide it again. They reset when the page reloads.</div>
      ${keys.length
        ? html`<div class="local-list">${keys.map(
            (k) => html`<label class="inline">${k}
              <select @change=${(e: Event) => put(k, (e.target as HTMLSelectElement).value)}>
                ${[["", "Leave"], ["show", "Show"], ["hide", "Hide"], ["toggle", "Toggle"]].map(([v, t]) => html`<option value=${v} ?selected=${what(k) === v}>${t}</option>`)}
              </select></label>`,
          )}</div>`
        : html`<div class="muted">Give layers names to show or hide them here.</div>`}
      ${pages > 1 || a.page !== undefined
        ? html`<label>Scroll to page <input type="number" min="1" max=${pages} .value=${a.page === undefined ? "" : String(a.page)} placeholder="stay"
            @change=${(e: Event) => num("page", (e.target as HTMLInputElement).value)} /></label>`
        : nothing}
      ${this._config?.scenes?.length
        ? html`<label>Switch scene <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            const next: Record<string, unknown> = { ...a, scene: v === "-" ? undefined : v };
            if (next.scene === undefined) delete next.scene;
            set(next as ActionConfig);
          }}>
            <option value="-" ?selected=${a.scene === undefined}>Stay</option>
            <option value="" ?selected=${a.scene === ""}>Base</option>
            ${this._config.scenes.map((x) => html`<option value=${x.id} ?selected=${a.scene === x.id}>${x.name ?? x.id}</option>`)}
            <option value="next" ?selected=${a.scene === "next"}>Next scene (go round)</option>
          </select></label>`
        : nothing}
      <label>Put back after <input type="number" min="0" step="1" .value=${a.reset_after === undefined ? "" : String(a.reset_after)} placeholder="never"
        @change=${(e: Event) => num("reset_after", (e.target as HTMLInputElement).value)} /> seconds</label>
    </div>`;
  }

  /**
   * Home Assistant's own action editor (toggle, more info, navigate with its view picker, URL, perform action
   * with its action, target and data editors, assist…). `undefined` means none or the default.
   */
  private _haAction(label: string, value: ActionConfig | undefined, set: (v: ActionConfig | undefined) => void, helper?: string): TemplateResult {
    return haSelector(
      this._hass,
      { ui_action: {} },
      value,
      (v) => {
        const a = v as ActionConfig | undefined;
        set(a && typeof a === "object" && a.action ? a : undefined);
      },
      { label, helper, fallback: () => html`` },
    );
  }

  /** The device picked to narrow a layer's entity list (not saved in the card: it only helps pick). */
  private _devicePick = new Map<number | string, string>();

  private _deviceEntities(i: number | string): string[] | undefined {
    // Only a device the user picked narrows the list: starting on the entity's own device hid every other device's entities.
    const dev = this._devicePick.get(i);
    if (!dev) return undefined;
    const ents = (this._hass as unknown as { entities?: Record<string, { device_id?: string }> })?.entities ?? {};
    return Object.keys(ents).filter((e) => ents[e]?.device_id === dev);
  }

  /** Optional "Device" picker above an entity field: pick the device first, then only its entities show. */
  private _deviceField(i: number | string): TemplateResult {
    const devs = (this._hass as unknown as { devices?: Record<string, { name?: string; name_by_user?: string }> })?.devices ?? {};
    if (!Object.keys(devs).length) return html``;
    const cur = this._devicePick.get(i) ?? "";
    const setDev = (v: unknown) => {
      this._devicePick.set(i, typeof v === "string" ? v : "");
      this.requestUpdate();
    };
    return haSelector(this._hass, { device: {} }, cur || undefined, setDev, {
      label: "Device (optional, narrows the list)",
      fallback: () => html`<label>Device (optional, narrows the list) <select @change=${(e: Event) => setDev((e.target as HTMLSelectElement).value)}>
          <option value="">Any device</option>
          ${Object.entries(devs)
            .map(([id, d]) => [id, d.name_by_user || d.name || id] as const)
            .sort((a, b) => a[1].localeCompare(b[1]))
            .map(([id, n]) => html`<option value=${id} ?selected=${id === cur}>${n}</option>`)}</select></label>`,
    });
  }

  /**
   * An entity field: Home Assistant's own entity picker (search, icons, areas) when it is loaded,
   * otherwise a text box that suggests entity ids. `domains` limits what it offers.
   */
  private _entityField(label: string, value: string | undefined, set: (id: string) => void, domains?: string[], placeholder = "", include?: string[]): TemplateResult {
    const id = `lc-ents-${(domains ?? ["all"]).join("-")}${include ? `-${include.length}` : ""}`;
    return haSelector(this._hass, entitySelector(domains, false, include), value || undefined, (v) => set(typeof v === "string" ? v : ""), {
      label,
      placeholder,
      fallback: () => html`<label>${label} <input type="text" list=${id} .value=${value ?? ""} placeholder=${placeholder}
          @change=${(e: Event) => set((e.target as HTMLInputElement).value.trim())} /></label>
        <datalist id=${id}>${this._entityIds()
          .filter((e) => (!domains?.length || domains.includes(e.split(".")[0])) && (!include || include.includes(e)))
          .map((e) => html`<option value=${e}>${(this._hass?.states?.[e]?.attributes?.friendly_name as string) ?? ""}</option>`)}</datalist>`,
    });
  }

  // ---------- config helpers ----------

  private get _layers(): LayerConfig[] {
    return this._config?.layers ?? [];
  }

  private _commit(config: LayerCardConfig, fireEvent = true): void {
    this._config = resolveComponents(config);
    this._publish();
    if (fireEvent) this._fireChanged(this._config);
  }

  private _setLayers(layers: LayerConfig[], fireEvent = true): void {
    if (!this._config) return;
    this._commit({ ...this._config, layers }, fireEvent);
  }

  /** The state (override) of layer i being edited on the canvas, if any. */
  private _ruleOf(i: number): number | undefined {
    const r = bus().ruleEdit;
    return r && r.layer === i && this._layers[i]?.overrides?.[r.rule] ? r.rule : undefined;
  }

  /** The layer as the canvas shows it now: in the device layout, scene and state being edited. */
  private _view(l: LayerConfig, i: number): LayerConfig {
    return inRule(inScene(inLayout(l, bus().layout || undefined), bus().scene || undefined), this._ruleOf(i));
  }

  /** Shows one of a layer's states on the canvas (changes then go into it), or none. */
  private _setRuleEdit(i: number, rule: number | undefined): void {
    bus().ruleEdit = rule === undefined ? undefined : { layer: i, rule };
    emit("state");
    this.requestUpdate();
  }

  private _patchLayer(i: number, patch: Partial<LayerConfig>, fireEvent = true): void {
    const layers = [...this._layers];
    const before = layers[i];
    const rule = this._ruleOf(i);
    patch = rule !== undefined
      ? routeRule(layers[i], patch, rule)
      : bus().scene ? routeScene(layers[i], patch, bus().scene) : routeLayout(layers[i], patch, bus().layout || undefined);
    layers[i] = clean({ ...layers[i], ...patch });
    // Several layers selected and the change came from the settings panel: it goes to all of them.
    if (rule === undefined && this._fanOut && i === this._selected && this._multi.length > 1) {
      for (const j of this._multi) if (j !== i && layers[j] && !layers[j].locked) layers[j] = clean(applyChange(layers[j], before, layers[i]));
    }
    this._setLayers(layers, fireEvent);
  }

  /** True while an edit made in the settings panel is being handled (see _patchLayer). */
  private _fanOut = false;
  private _fanTimer?: number;
  /** Capture phase, so the flag is up before the field's own handler runs. */
  private _fanCap = { handleEvent: (): void => this._markFanOut(), capture: true };
  private _markFanOut = (): void => {
    this._fanOut = true;
    window.clearTimeout(this._fanTimer);
    this._fanTimer = window.setTimeout(() => (this._fanOut = false), 0);
  };

  /** Changes the canvas size; layers keep their place and size in px instead of stretching with it. */
  private _resizeCanvas(design: NonNullable<LayerCardConfig["design"]>, extra: Partial<LayerCardConfig> = {}): void {
    const c = this._config;
    if (!c) return;
    const old = c.design;
    const layers = old && old.width > 0 && old.height > 0 ? keepInPlace(c, old, design) : c.layers;
    this._commit(clean({ ...c, ...extra, design, layers }));
  }

  private _patchCard(patch: Partial<LayerCardConfig>): void {
    if (!this._config) return;
    this._commit(clean({ ...this._config, ...patch }));
  }

  /**
   * Finds this card on the dashboard behind the edit dialog and reads its width, so the preview can lay
   * the layers out at the same size. Prefers the card whose config matches the one being edited.
   */
  private _detectDashWidth(): void {
    // Dashboard cards register themselves on the bus, so there is no need to search the page.
    const found: { json: string; w: number }[] = [];
    for (const el of bus().cards) {
      const w = el.isConnected ? el.getBoundingClientRect().width : 0;
      if (w > 0) found.push({ json: el.configJson, w });
    }
    const match = found.find((f) => f.json === this._origJson) ?? (found.length === 1 ? found[0] : undefined);
    const w = Math.round(match?.w ?? 0);
    if (w !== this._dashWidth) {
      this._dashWidth = w;
      bus().dashWidth = w;
      emit("state");
    }
  }

  // ---------- layer list actions ----------

  private _addLayer(): void {
    if (this._multi.length) this._setMulti([]);
    const layers = [
      ...this._layers,
      { name: `Layer ${this._layers.length + 1}`, card: { type: "markdown", content: "New layer" }, x: 10, y: 10, width: 40, height: "auto" } as LayerConfig,
    ];
    this._setLayers(layers);
    this._select(layers.length - 1);
    this._panel = "picker";
  }

  private _addShape(type: ShapeConfig["type"], gradient = false): void {
    if (this._multi.length) this._setMulti([]);
    const shape: ShapeConfig = gradient
      ? { type: "rectangle", gradient: { type: "linear", angle: 180, colors: ["#03a9f4", "rgba(3,169,244,0)"] } }
      : type === "line"
        ? { type, stroke: "#ffffff", stroke_width: 3 }
        : type === "path"
          ? { type, fill: "#03a9f4", d: DEFAULT_PATH }
          : { type, fill: "#03a9f4" };
    const full = gradient || type === "rectangle";
    const layers = [
      ...this._layers,
      {
        name: gradient ? "Gradient" : SHAPES[type],
        shape,
        x: full ? 0 : 35,
        y: full ? 0 : 30,
        width: full ? 100 : 30,
        height: type === "line" ? 4 : full ? 100 : 40,
        interactive: false,
      } as LayerConfig,
    ];
    this._setLayers(layers);
    this._select(layers.length - 1);
    this._panel = "shape";
  }

  /** Gradient controls: type (optional), angle, and colour stops. */
  private _gradientEditor(g: GradientConfig, set: (g: GradientConfig) => void, withType = true): TemplateResult {
    const colors = g.colors ?? [];
    return html`${withType
        ? html`<label>Gradient type <select @change=${(e: Event) => set({ ...g, type: (e.target as HTMLSelectElement).value as GradientConfig["type"] })}>
            ${[["linear", "Linear"], ["radial", "Radial"], ["conic", "Angle"]].map(([v, t]) => html`<option value=${v} ?selected=${(g.type ?? "linear") === v}>${t}</option>`)}
          </select></label>`
        : nothing}
      ${g.type !== "radial" ? this._range("Angle", Number(g.angle ?? 180), 0, 360, 1, "°", (n) => set({ ...g, angle: n })) : nothing}
      ${colors.map((c, k) => {
        const pos = typeof g.stops?.[k] === "number" ? g.stops[k] : colors.length > 1 ? Math.round((k / (colors.length - 1)) * 100) : 0;
        const allStops = () => colors.map((_, j) => (typeof g.stops?.[j] === "number" ? g.stops[j] : colors.length > 1 ? Math.round((j / (colors.length - 1)) * 100) : 0));
        return html`<div class="with-link">
          ${this._colorField(`Colour ${k + 1}`, c, (v) => set({ ...g, colors: colors.map((x, j) => (j === k ? v ?? "transparent" : x)) }))}
          <span class="pair stop-pos"><input type="number" class="small" min="0" max="100" .value=${String(pos)} title="Where this colour sits (%)"
            @change=${(e: Event) => {
              const st = allStops();
              st[k] = Math.max(0, Math.min(100, Number((e.target as HTMLInputElement).value) || 0));
              set({ ...g, stops: st });
            }} /><span class="muted">%</span></span>
          ${colors.length > 2
            ? html`<button class="link-btn" title="Remove this colour" @click=${() => set({ ...g, colors: colors.filter((_, j) => j !== k), stops: g.stops?.filter((_, j) => j !== k) })}>✕</button>`
            : nothing}
        </div>`;
      })}
      <button @click=${() => set({ ...g, colors: [...colors, colors[colors.length - 1] ?? "#ffffff"], stops: g.stops ? [...g.stops, 100] : undefined })}>+ Colour stop</button>
      <div class="muted">Tip: drag the gradient's ends and colours on the canvas. Click its line to add a colour.</div>`;
  }

  private _renderShapeEditor(i: number, l: LayerConfig): TemplateResult {
    const sh = l.shape!;
    const set = (patch: Partial<ShapeConfig>) => {
      const next: Record<string, unknown> = { ...sh, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
      this._patchLayer(i, { shape: next as unknown as ShapeConfig });
    };
    const g = sh.gradient;
    const mode = g ? g.type ?? "linear" : "solid";
    const colors = g?.colors ?? [];
    return html`<div class="section">
      <div class="grid2">
        <label>Shape
          <select @change=${(e: Event) => set({ type: (e.target as HTMLSelectElement).value as ShapeConfig["type"] })}>
            ${(Object.keys(SHAPES) as ShapeConfig["type"][]).map((t) => html`<option value=${t} ?selected=${sh.type === t}>${SHAPES[t]}</option>`)}
          </select>
        </label>
        <label>Fill
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            if (v === "solid") set({ gradient: undefined, fill: sh.fill ?? colors[0] ?? "#03a9f4" });
            else set({ gradient: { type: v as "linear", angle: g?.angle ?? 180, colors: colors.length >= 2 ? colors : [sh.fill ?? "#03a9f4", "rgba(0,0,0,0)"] } });
          }}>
            ${[["solid", "Solid colour"], ["linear", "Linear gradient"], ["radial", "Radial gradient"], ["conic", "Angle gradient"]].map(
              ([v, t]) => html`<option value=${v} ?selected=${mode === v}>${t}</option>`,
            )}
          </select>
        </label>
      </div>
      ${g
        ? this._gradientEditor(g, (gradient) => set({ gradient }), false)
        : sh.type === "line"
          ? nothing
          : this._colorField("Fill colour", sh.fill, (v) => set({ fill: v }))}
      ${this._colorField(sh.type === "line" ? "Line colour" : "Outline colour", sh.stroke, (v) => set({ stroke: v }))}
      ${this._range(sh.type === "line" ? "Thickness" : "Outline width", Number(sh.stroke_width ?? (sh.type === "line" ? 2 : 0)), 0, 40, 1, "px", (n) => set({ stroke_width: n || undefined }))}
      ${sh.type === "rectangle" ? this._range("Corner radius", Number(sh.radius ?? 0), 0, 200, 1, "px", (n) => set({ radius: n || undefined })) : nothing}
      ${sh.type === "polygon" || sh.type === "star"
        ? this._range(sh.type === "star" ? "Points" : "Sides", Number(sh.sides ?? (sh.type === "star" ? 5 : 6)), 3, 24, 1, "", (n) => set({ sides: n }))
        : nothing}
      ${sh.type === "path"
        ? html`<label>Path (SVG d)
            <textarea rows="3" spellcheck="false" .value=${sh.d ?? ""} placeholder=${DEFAULT_PATH}
              @change=${(e: Event) => set({ d: (e.target as HTMLTextAreaElement).value.trim() || undefined })}></textarea></label>
          <div class="grid2">
            <label title="minX minY width height. Leave empty to draw in 0 to 100 across and down the layer.">View box
              <input type="text" .value=${sh.view_box ?? ""} placeholder="0 0 100 100" @change=${(e: Event) => set({ view_box: (e.target as HTMLInputElement).value.trim() || undefined })} /></label>
            <label>Overlaps
              <select @change=${(e: Event) => set({ fill_rule: (e.target as HTMLSelectElement).value === "evenodd" ? "evenodd" : undefined })}>
                <option value="nonzero" ?selected=${sh.fill_rule !== "evenodd"}>Fill</option>
                <option value="evenodd" ?selected=${sh.fill_rule === "evenodd"}>Cut holes</option>
              </select></label>
          </div>
          <label class="check"><input type="checkbox" .checked=${!!sh.keep_aspect} @change=${(e: Event) => set({ keep_aspect: (e.target as HTMLInputElement).checked || undefined })} /> Keep proportions (don't stretch)</label>
          <div class="muted">Paste the d of a path from any SVG (Inkscape, Figma, Illustrator) with its view box, or draw in 0 to 100.</div>`
        : nothing}
    </div>`;
  }

  /**
   * A linked copy: it shows the original's look and follows every change to it, with its own name, place and
   * entities (Studio › Components picks which entities and fields are its own).
   */
  private _linkedCopy(i: number): void {
    const ls = [...this._layers];
    const l = ls[i];
    if (!l || l.folder || l.share || l.adjust) return;
    if (this._multi.length) this._setMulti([]);
    let link = l.instance;
    if (!link) {
      const id = l.id || newId("component");
      ls[i] = { ...l, id };
      link = { source: id };
    }
    const base = ls[i];
    ls.splice(i + 1, 0, { ...base, name: `${l.name || "Layer"} copy`, id: newId("instance"), instance: link.entities ? { ...link, entities: { ...link.entities } } : { ...link } });
    this._setLayers(ls);
    this._select(i + 1);
    this._note = "Linked copy added: change the original and every copy follows. Studio › Components sets each copy's entities.";
  }

  /** Lock scale keeps the card's current size as its base size, so turning it on changes nothing until you resize. */
  private _toggleLockScale(i: number): void {
    const l = this._layers[i];
    if (!l) return;
    if (l.lock_scale) {
      this._patchLayer(i, { lock_scale: undefined });
      return;
    }
    const r = bus().rects[i];
    if (!r || !r.width || !r.height) {
      this._note = "Show the layer first, so its size can be measured";
      return;
    }
    const patch: Partial<LayerConfig> = { lock_scale: { width: Math.round(r.width), height: Math.round(r.height) } };
    if (l.height === undefined || l.height === "auto") patch.height = `${Math.round(r.height)}px`;
    this._patchLayer(i, patch);
  }

  private _duplicate(i: number): void {
    if (this._multi.length) this._setMulti([]);
    const src = this._layers[i];
    const copy = JSON.parse(JSON.stringify(src)) as LayerConfig;
    copy.name = `${copy.name ?? "Layer"} copy`;
    const layers = [...this._layers];
    // A folder or shared space is copied with everything in it, under new ids.
    const inner = (src.folder || src.share) ? descendants(this._layers, i) : [];
    const ids = new Map<string, string>();
    const fresh = (l: LayerConfig) => {
      if (l.id) {
        const n = newId(l.folder ? "folder" : "space");
        ids.set(l.id, n);
        l.id = n;
      }
    };
    // The copy goes exactly where the original is, like Photoshop's Duplicate Layer.
    fresh(copy);
    const kids = inner.map((k) => {
      const c = JSON.parse(JSON.stringify(this._layers[k])) as LayerConfig;
      fresh(c);
      return c;
    });
    for (const c of kids) {
      if (c.parent && ids.has(c.parent)) c.parent = ids.get(c.parent);
      if (c.instance && ids.has(c.instance.source)) c.instance.source = ids.get(c.instance.source)!;
    }
    layers.splice(i + 1, 0, ...kids, copy);
    this._setLayers(layers);
    this._select(i + 1 + kids.length);
  }

  private _delete(i: number): void {
    const base = this._multi.length ? [...new Set([...this._multi, i])] : [i];
    const gone = [...new Set(base.flatMap((j) => [j, ...descendants(this._layers, j)]))].filter((j) => j >= 0);
    if (this._multi.length) this._setMulti([]);
    const layers = this._layers.filter((_, j) => !gone.includes(j));
    this._setLayers(layers);
    this._select(Math.min(i, layers.length - 1));
  }

  private _move(from: number, to: number): void {
    if (this._multi.length) this._setMulti([]);
    if (to < 0 || to >= this._layers.length || from === to) return;
    this._setLayers(moveItem(this._layers, from, to));
    this._select(to);
  }

  // ---------- render ----------

  protected render() {
    if (!this._config) return nothing;
    if (!this.workspace) {
      const d = this._config.design;
      const n = this._config.layers.length;
      return html`<div class="launcher">
        <button class="edit-btn" @click=${() => openExpanded(this.hass, this.renderRoot, this.lovelace)}>Edit</button>
        <div class="muted">${n} layer${n === 1 ? "" : "s"}${d ? html` · canvas ${d.width} × ${d.height} px` : " · fluid canvas"}</div>
      </div>`;
    }
    if (!this._galleryOffered && this._config.layers.length === 0) {
      this._galleryOffered = true;
      queueMicrotask(() => this._openGallery());
    } else this._galleryOffered = true;
    this._checkDraft();
    return html`
      <div class="editor">
        <div class="panels">
          ${this._renderDraftOffer()}
          ${this._popped("layers") ? nothing : this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
        ${this._renderFloats()}
        ${this._menu ? this._renderMenu() : nothing}
        ${this._dropMenu ? this._renderDropMenu() : nothing}
        ${this._modal ? this._renderModal() : nothing}
        ${this._inline ? this._renderInlineText() : nothing}
      </div>
    `;
  }

  /**
   * Typing on the canvas: an editable copy of the text sits exactly over the layer (same font, size, colour,
   * alignment, zoom and rotation) while the layer's own text hides; the formatting bar floats above it.
   */
  private _renderInlineText(): TemplateResult {
    const box = this._inline!;
    const l = this._layers[box.index];
    if (!l?.text) {
      queueMicrotask(() => this._closeInline());
      return html``;
    }
    const t = l.text;
    const s = box.scale;
    const W = box.w * s;
    const H = box.h * s;
    const left = box.cx - W / 2;
    const top = box.cy - H / 2;
    // The editable box is the layer's own size, scaled and rotated about its centre like on the canvas.
    const boxStyle = `left:${(W - box.w) / 2}px;top:${(H - box.h) / 2}px;width:${box.w}px;height:${box.h}px;transform:scale(${s}) rotate(${box.rotation}deg);transform-origin:center`;
    return html`<div class="inline-back" @pointerdown=${() => this._closeInline()}></div>
      <div class="inline-text" style="left:${left}px;top:${top}px;width:${W}px;height:${H}px"
        @keydown=${(e: KeyboardEvent) => {
          if (e.key !== "Escape") e.stopPropagation();
        }}>
        <layer-card-rte inline .content=${t.content ?? ""} .hass=${this._hass} .entityIds=${this._entityIds()}
          .baseFont=${t.font} .baseColor=${t.color} .textCss=${box.css} .boxStyle=${boxStyle} .selectAll=${box.selectAll}
          @content-changed=${(e: CustomEvent<string>) => {
            const cur = this._layers[box.index]?.text;
            if (cur && cur.content !== e.detail) this._patchLayer(box.index, { text: { ...cur, content: e.detail } });
          }}></layer-card-rte>
      </div>`;
  }

  /** Card-wide settings, device layouts and view aids: the top of the side panel. */
  private _renderCanvasUnit(): TemplateResult {
    return html`
        ${this._renderCardSettings()}
        ${this._renderLayouts()}
        ${this._config!.design ? nothing : this._renderWidthControl()}
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${(e: Event) => this._setView({ grid: Number((e.target as HTMLSelectElement).value) })}>
              ${[0, 5, 10, 20, 25, 50].map((g) => html`<option value=${g} ?selected=${bus().grid === g}>${g ? `${g} px` : "Off"}</option>`)}
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${bus().rulers}
            @change=${(e: Event) => this._setView({ rulers: (e.target as HTMLInputElement).checked })} /> Rulers</label>
          <span class="muted">Layers snap to the grid while it shows. Hold Ctrl to turn snapping off.</span>
        </div>
        <div class="hint">
          Drag layers on the canvas: drag to move, corners resize (Shift keeps the shape), the round handle rotates
          (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the layer, arrow keys nudge.
          Right-click for more, T for Free Transform, C to crop, ? for every shortcut.
        </div>`;
  }

  private _renderWidthControl(): TemplateResult {
    const label =
      this._widthMode === "auto"
        ? this._dashWidth
          ? `Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`
          : "Card not found on the dashboard, so the preview's own width is used"
        : this._widthMode === "fit"
          ? "Laid out at the preview's own width"
          : `Laid out at ${this._customWidth}px and scaled to fit`;
    const setMode = (m: typeof this._widthMode) => {
      this._widthMode = m;
      bus().widthMode = m;
      this._detectDashWidth();
      emit("state");
    };
    return html`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${(e: Event) => setMode((e.target as HTMLSelectElement).value as typeof this._widthMode)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${this._widthMode === "custom"
        ? html`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${(e: Event) => {
              this._customWidth = Number((e.target as HTMLInputElement).value) || 1200;
              bus().customWidth = this._customWidth;
              emit("state");
            }} /><span class="muted">px</span>`
        : nothing}
      <span class="muted">${label}</span>
    </div>`;
  }

  /** Canvas: fluid (fills the width, layers in %) or a fixed design size scaled as one piece. */
  private _renderCanvasSettings(): TemplateResult {
    const c = this._config!;
    const d = c.design;
    const mode = !d ? "fluid" : d.preset && PRESETS.some((p) => p.id === d.preset) ? d.preset : "custom";
    const orientation = d?.orientation ?? (d && d.width >= d.height ? "landscape" : "portrait");
    const setMode = (m: string) => {
      if (m === "fluid") return this._patchCard({ design: undefined, fit: undefined });
      if (m === "custom") return this._resizeCanvas({ ...(d ?? {}), preset: "custom", width: d?.width ?? 1280, height: d?.height ?? 800 });
      const p = PRESETS.find((x) => x.id === m)!;
      this._resizeCanvas({ ...(d ?? {}), preset: p.id, orientation: p.orientation, ...presetSize(p, p.orientation) }, { aspect_ratio: undefined, height: undefined });
    };
    const setOrientation = (o: "portrait" | "landscape") => {
      if (!d) return;
      const p = PRESETS.find((x) => x.id === d.preset);
      const size = p ? presetSize(p, o) : { width: o === "portrait" ? Math.min(d.width, d.height) : Math.max(d.width, d.height), height: o === "portrait" ? Math.max(d.width, d.height) : Math.min(d.width, d.height) };
      this._resizeCanvas({ ...d, orientation: o, ...size });
    };
    return html`
      <label>Canvas
        <select @change=${(e: Event) => setMode((e.target as HTMLSelectElement).value)}>
          <option value="fluid" ?selected=${mode === "fluid"}>Fluid (fills the width)</option>
          ${PRESETS.map((p) => html`<option value=${p.id} ?selected=${mode === p.id}>${p.label}</option>`)}
          <option value="custom" ?selected=${mode === "custom"}>Custom size</option>
        </select>
      </label>
      ${!d
        ? html`<label>Shape
              <input type="text" placeholder="16:9" .value=${String(c.aspect_ratio ?? "")}
                @change=${(e: Event) => this._patchCard({ aspect_ratio: (e.target as HTMLInputElement).value || undefined })} />
            </label>
            <label>Fixed height
              <input type="text" placeholder="e.g. 320px" .value=${String(c.height ?? "")}
                @change=${(e: Event) => this._patchCard({ height: (e.target as HTMLInputElement).value || undefined })} />
            </label>`
        : html`${mode === "custom"
              ? html`<label>Width (px)
                    <input type="number" min="100" .value=${String(d.width)}
                      @change=${(e: Event) => this._resizeCanvas({ ...d, width: Number((e.target as HTMLInputElement).value) || d.width })} />
                  </label>
                  <label>Height (px)
                    <input type="number" min="100" .value=${String(d.height)}
                      @change=${(e: Event) => this._resizeCanvas({ ...d, height: Number((e.target as HTMLInputElement).value) || d.height })} />
                  </label>`
              : nothing}
            <label>Orientation
              <select @change=${(e: Event) => setOrientation((e.target as HTMLSelectElement).value as "portrait" | "landscape")}>
                <option value="landscape" ?selected=${orientation === "landscape"}>Landscape</option>
                <option value="portrait" ?selected=${orientation === "portrait"}>Portrait</option>
              </select>
            </label>
            <label>Fit
              <select @change=${(e: Event) => this._patchCard({ fit: (e.target as HTMLSelectElement).value === "screen" ? "screen" : undefined })}>
                <option value="width" ?selected=${c.fit !== "screen"}>Fill the card's width</option>
                <option value="screen" ?selected=${c.fit === "screen"}>Fit the screen (no scrolling)</option>
              </select>
            </label>
            <div class="muted design-size">Designed at ${d.width} × ${d.height} px, scaled as one piece.</div>`}
      <label class="check"><input type="checkbox" .checked=${!!c.show_outside}
        @change=${(e: Event) => this._patchCard({ show_outside: (e.target as HTMLInputElement).checked || undefined })} />
        Show layers past the edge on the dashboard</label>
      <div class="muted">Off: anything outside the frame (a swaying folder, a glow, a layer hanging over the edge) is cut off at the edge.</div>
    `;
  }

  // ---------- menu bar ----------

  private _onMenu = (e: Event): void => {
    const a = (e as CustomEvent<string>).detail;
    const b = bus();
    switch (a) {
      case "crop-trim": return void this._cropToContent(this._selected);
      case "flip-x":
      case "flip-y": {
        const k = a === "flip-x" ? "flip_x" : "flip_y";
        const l = this._layers[this._selected];
        if (l) this._patchLayer(this._selected, { [k]: l[k] ? undefined : true });
        return;
      }
      case "studio": return this._openModal({ kind: "studio", index: -1 });
      case "gallery": return this._openGallery();
      case "ai": return this._openModal({ kind: "ai", index: -1 });
      case "new": return this._openModal({ kind: "new", index: -1 });
      case "import-layers": return this._pickLayeredFile();
      case "import-design": return this._pickDesignFile();
      case "import-yaml": this._yamlText = ""; return this._openModal({ kind: "yaml", index: -1 });
      case "import-picture": return this._importPicture();
      case "export": return this._openModal({ kind: "export", index: -1 });
      case "save-design": return this._openModal({ kind: "save-design", index: -1 });
      case "copy-yaml": {
        const text = `type: ${this._config?.type ?? "custom:scene-smith"}\n${toYaml(Object.fromEntries(Object.entries(this._config ?? {}).filter(([k]) => k !== "type")))}\n`;
        navigator.clipboard?.writeText(text).then(
          () => (this._note = "Card YAML copied"),
          () => (this._note = "The browser blocked the clipboard"),
        );
        return;
      }
      case "copy": return this._copyLayers();
      case "paste": return void this._pasteFromMenu();
      case "duplicate": return this._duplicateSelection();
      case "delete": return this._selected >= 0 || this._multi.length ? this._delete(this._selected) : undefined;
      case "select-all": return this._selectAll();
      case "repeat": return this._openRepeat();
      case "swap": return this._openSwap();
      case "missing":
        this._setMulti([]);
        this._select(-1);
        return this._openSwap();
      case "group": return this._folderSelection();
      case "ungroup": return this._unwrap();
      case "copy-style": return this._copyStyle();
      case "paste-style": return this._pasteStyle();
      case "history": return this._openModal({ kind: "history", index: -1 });
      case "deselect":
        this._setMulti([]);
        return this._select(-1);
      case "view-page": return this._openView("size");
      case "scenes": return this._openView("scenes");
      case "close-popups":
        this._addMenu = false;
        this._menu = undefined;
        return;
      case "forward": return this._selected >= 0 && this._selected < this._layers.length - 1 ? this._move(this._selected, this._selected + 1) : undefined;
      case "backward": return this._selected > 0 ? this._move(this._selected, this._selected - 1) : undefined;
      case "add": {
        this._addAt = { top: Math.max(60, window.innerHeight * 0.3), right: 8 };
        this._addMenu = true;
        return;
      }
      case "grid": return this._setView({ grid: b.grid ? 0 : prefs().grid || 10 });
      case "rulers": return this._setView({ rulers: !b.rulers });
      case "config": return this._openView("editing");
      case "config-look": return this._openView("look");
      case "config-styles": return this._openView("styles");
      case "tips": return this._openModal({ kind: "tips", index: -1 });
      case "perf": return this._openModal({ kind: "perf", index: -1 });
    }
  };

  private _selectAll(): void {
    const all = this._layers.map((_, i) => i).filter((i) => !this._layers[i].locked);
    if (!all.length) return;
    this._setMulti(all.length > 1 ? all : []);
    this._select(all[all.length - 1]);
  }

  /** File > Picture: uploads pictures and adds each as a layer in the middle of the canvas. */
  private _importPicture(): void {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = true;
    input.onchange = () => {
      const files = Array.from(input.files ?? []);
      if (files.length) void this.importDropped(files.map((file) => ({ kind: "file" as const, file })));
    };
    input.click();
  }

  /**
   * Adds what was dragged in or pasted: each picture becomes a picture layer centred on `at` (canvas %),
   * a Photoshop file opens the layered import, a design file opens the design import. Pictures are kept
   * on Home Assistant; one from a site that won't share it is linked by its address instead.
   */
  async importDropped(items: Dropped[], at?: { x: number; y: number }): Promise<void> {
    if (!items.length || !this._config) return;
    const file = (d: Dropped) => (d.kind === "file" ? d.file : undefined);
    const psd = items.map(file).find((f) => f && /\.psd$/i.test(f.name));
    if (psd) return this._openLayered(psd);
    const json = items.map(file).find((f) => f && (/\.json$/i.test(f.name) || f.type === "application/json"));
    if (json) {
      try {
        this._openDesign(parseDesign(await json.text(), this._hass));
      } catch (e) {
        this._note = (e as Error).message;
      }
      return;
    }
    const canvas = { width: bus().canvas.width || 1000, height: bus().canvas.height || 600 };
    const added: LayerConfig[] = [];
    const failed: string[] = [];
    let linked = 0;
    for (const [k, d] of items.entries()) {
      this._note = items.length > 1 ? `Adding picture ${k + 1} of ${items.length}…` : "Adding the picture…";
      this.requestUpdate();
      try {
        const { url, size, name, linked: l } = await this._resolvePicture(d);
        if (l) linked++;
        // Several at once fan out a little from the drop point.
        const spot = { x: (at?.x ?? 50) + k * 3, y: (at?.y ?? 50) + k * 3 };
        added.push({ name, picture: { url, fit: "contain" }, ...placePicture(size, canvas, spot) });
      } catch (e) {
        failed.push(`${d.kind === "file" ? d.file.name : nameFrom(d.url)} (${(e as Error).message})`);
      }
    }
    if (added.length) this._insertLayers(added);
    const n = added.length;
    this._note = [
      n ? `Added ${n} picture${n > 1 ? "s" : ""}` : "",
      linked ? `${n === 1 ? "it's" : `${linked} ${linked === 1 ? "is" : "are"}`} linked to the web address, because that site doesn't allow copying` : "",
      failed.length ? `couldn't add ${failed.join(", ")}` : "",
    ].filter(Boolean).join("; ");
    this.requestUpdate();
  }

  /** Where a dropped picture will be served from: uploaded to Home Assistant, or linked when that can't be done. */
  private async _resolvePicture(d: Dropped): Promise<{ url: string; size?: { width: number; height: number }; name: string; linked: boolean }> {
    const name = d.kind === "file" ? nameFrom(d.file.name) : d.name ?? nameFrom(d.url);
    let f = d.kind === "file" ? d.file : undefined;
    if (d.kind === "url") {
      if (isLocal(d.url)) return { url: localPath(d.url), size: await pictureSize(d.url), name, linked: false };
      try {
        f = await fetchPicture(d.url, name);
      } catch {
        // The site won't let other pages copy its pictures: link to it instead.
        const size = await pictureSize(d.url);
        if (!size) throw new Error("not a picture");
        return { url: d.url, size, name, linked: true };
      }
    }
    // SVGs stay drawings: kept in Home Assistant's media (its picture upload only takes PNG, JPEG and GIF),
    // so they stay sharp at any size and the card's settings hold only their address.
    const svgFile = f!.type === "image/svg+xml" || /\.svg$/i.test(f!.name);
    if (svgFile && (this._hass as unknown as { fetchWithAuth?: unknown } | undefined)?.fetchWithAuth) {
      try {
        const typed = f!.type ? f! : new File([await f!.text()], f!.name, { type: "image/svg+xml" });
        const local = URL.createObjectURL(typed);
        const size = await pictureSize(local);
        URL.revokeObjectURL(local);
        return { url: await this._uploadMedia(typed), size, name, linked: false };
      } catch {
        // Media isn't set up, or this user can't upload there: keep a sharp PNG instead.
      }
    }
    const p = await prepareForUpload(f!, { trim: prefs().trim_import !== false });
    return { url: await this._keepPicture(p.file), size: { width: p.width, height: p.height }, name, linked: false };
  }

  /** Uploads a picture to Home Assistant; without Home Assistant (a test page) it goes in the config. */
  private async _keepPicture(f: File): Promise<string> {
    const h = this._hass as unknown as { fetchWithAuth?: unknown } | undefined;
    if (!h?.fetchWithAuth)
      return new Promise((ok, bad) => {
        const r = new FileReader();
        r.onload = () => ok(String(r.result));
        r.onerror = () => bad(r.error);
        r.readAsDataURL(f);
      });
    return this._upload(f);
  }

  /** Adds several new layers in one undo step and selects them. */
  private _insertLayers(add: LayerConfig[]): void {
    if (add.length === 1) return this._insertLayer(add[0]);
    if (this._multi.length) this._setMulti([]);
    const ls = this._layers;
    const sel = ls[this._selected];
    const p = sel?.folder ? sel.id : sel?.parent && ls[containers(ls).get(sel.parent) ?? -1]?.folder ? sel.parent : undefined;
    const layers = [...ls, ...add.map((l) => this._withLook(p ? { ...l, parent: p } : l))];
    this._setLayers(layers);
    this._setMulti(add.map((_, k) => ls.length + k));
    this._select(layers.length - 1);
    this._panel = "shape";
  }

  /**
   * Adds a new layer: inside the folder that is selected (or that the selected layer is in), with the
   * default look from the preferences, and selects it.
   */
  private _insertLayer(layer: LayerConfig, panel: typeof this._panel = "shape"): void {
    if (this._multi.length) this._setMulti([]);
    const ls = this._layers;
    const sel = ls[this._selected];
    const p = sel?.folder ? sel.id : sel?.parent && ls[containers(ls).get(sel.parent) ?? -1]?.folder ? sel.parent : undefined;
    if (p && !layer.folder) layer.parent = p;
    // Don't drop it exactly on top of another new layer: step it down and right until the spot is free.
    let placed = layer;
    for (let k = 0; k < 12 && !placed.folder && ls.some((o) => o.parent === placed.parent && !o.folder && String(o.x) === String(placed.x) && String(o.y) === String(placed.y)); k++) placed = nudge(placed);
    const layers = [...ls, this._withLook(placed)];
    this._setLayers(layers);
    this._select(layers.length - 1);
    this._panel = panel;
  }

  /** Gives a new layer the default look from the preferences (font, colours, corners, shadow). */
  private _withLook(l: LayerConfig): LayerConfig {
    const look = prefs().look;
    if (!look) return l;
    const out: LayerConfig = { ...l };
    if (out.text) {
      out.text = { ...out.text };
      if (look.font && !out.text.font) out.text.font = look.font;
      if (look.text_color && !out.text.color) out.text.color = look.text_color;
    }
    if (out.control) {
      if (look.accent && out.control.color === undefined) out.control = { ...out.control, color: look.accent };
      if (look.background && out.background === undefined) out.background = look.background;
      if (look.text_color && out.color === undefined) out.color = look.text_color;
      if (look.font && out.font === undefined) out.font = look.font;
    }
    if (out.shape && look.accent && out.shape.fill && !out.shape.gradient) out.shape = { ...out.shape, fill: look.accent };
    if (out.card) {
      if (look.background && out.background === undefined) out.background = look.background;
      if (look.text_color && out.color === undefined) out.color = look.text_color;
      if (look.font && out.font === undefined) out.font = look.font;
    }
    if (look.radius !== undefined && out.radius === undefined && (out.card || out.picture || out.video)) out.radius = look.radius;
    if (look.shadow && !out.adjust && !out.folder && !(out.effects && out.effects.length))
      out.effects = [{ type: "drop_shadow", x: 0, y: 4, blur: 14, color: "rgba(0,0,0,0.35)" } as unknown as Effect];
    return out;
  }

  /** A font box: favourites and popular Google Fonts to pick from, or any name typed. */
  private _fontField(label: string, value: string | undefined, set: (f: string | undefined) => void): TemplateResult {
    const favs = prefs().fonts ?? [];
    const id = "lc-font-list";
    return html`<label>${label} <input type="text" list=${id} placeholder="Theme font" .value=${value ?? ""}
        style=${value ? `font-family:'${value}'` : ""}
        @change=${(e: Event) => {
          const v = (e.target as HTMLInputElement).value.trim();
          if (v) ensureFonts([v]);
          set(v || undefined);
        }} /></label>
      <datalist id=${id}>${[...favs, ...GOOGLE_FONTS.filter((f) => !favs.includes(f))].map((f) => html`<option value=${f}></option>`)}</datalist>`;
  }

  // ---------- paste YAML and Deconstruct ----------

  private _renderYamlImport(): TemplateResult {
    const v = this._yamlText;
    const parsed = typeof v === "string" ? (() => {
      try {
        return v.trim() ? JSON.parse(v) : undefined;
      } catch {
        return undefined;
      }
    })() : v;
    const ok = !!parsed && typeof parsed === "object";
    return html`<div class="yaml-import">
      <div class="muted">Paste the YAML of a card (a grid, a stack, anything), a list of cards, or a whole view from a dashboard's raw configuration editor.</div>
      ${customElements.get("ha-yaml-editor")
        ? html`<ha-yaml-editor .hass=${this._hass} @value-changed=${(e: CustomEvent) => {
            e.stopPropagation();
            this._yamlText = e.detail.isValid === false ? "" : e.detail.value;
          }}></ha-yaml-editor>`
        : html`<textarea rows="12" placeholder='{"type": "grid", "cards": [...]}' @input=${(e: Event) => (this._yamlText = (e.target as HTMLTextAreaElement).value)}></textarea>
            <div class="muted">Home Assistant's YAML editor isn't here, so paste JSON.</div>`}
      <div class="actions">
        <button class="primary-btn" ?disabled=${!ok || !!this._yamlBusy} title="One layer for each card, laid out like on the dashboard, in a new folder"
          @click=${() => this._runDeconstruct(parsed)}>${this._yamlBusy || "⧉ Deconstruct into layers"}</button>
        <button ?disabled=${!ok || !!this._yamlBusy || Array.isArray(parsed) || !(parsed as { type?: string })?.type} title="Keep it as one card in one layer"
          @click=${() => {
            this._insertLayer({ name: String((parsed as { type: string }).type).replace(/^custom:/, ""), card: parsed as LayerConfig["card"], x: 5, y: 5, width: 90, height: "auto" }, "card");
            this._openModal(undefined);
          }}>Add as one card</button>
      </div>
    </div>`;
  }

  private async _runDeconstruct(input: unknown): Promise<void> {
    const b = bus();
    const d = this._config?.design;
    const W = d?.width || b.canvas.width || 1000;
    const H = d?.height || b.canvas.height || 600;
    this._yamlBusy = "Measuring each card…";
    try {
      const { layers, height } = await deconstruct(input, W, this._hass);
      if (!layers.length) {
        this._yamlBusy = "";
        this._note = "No cards found in that YAML";
        return;
      }
      // Fit it into the canvas as one piece, then use % so it follows the card's size.
      const k = Math.min(1, H / Math.max(1, height));
      const pct = (px: string, of: number) => r2((parseFloat(px) * k * 100) / of);
      const folder: LayerConfig = { name: "Deconstructed", id: newId("folder"), folder: {} };
      const kids = layers.map((l) => ({ ...l, parent: folder.id, x: pct(String(l.x), W), y: pct(String(l.y), H), width: pct(String(l.width), W), height: pct(String(l.height), H) }));
      this._setMulti([]);
      const all = [...this._layers, folder, ...kids];
      this._setLayers(all);
      this._select(this._layers.length - kids.length - 1);
      this._note = `${kids.length} cards, each in its own layer${k < 1 ? ` (shrunk to ${Math.round(k * 100)}% to fit)` : ""}`;
      this._openModal(undefined);
    } catch (err) {
      this._note = `Couldn't take it apart: ${(err as Error).message}`;
    }
    this._yamlBusy = "";
  }

  // ---------- my designs ----------

  private async _loadMyDesigns(): Promise<void> {
    const conn = (this._hass as unknown as { connection?: { sendMessagePromise?: (m: unknown) => Promise<unknown> } } | undefined)?.connection;
    try {
      const r = (await conn?.sendMessagePromise?.({ type: "frontend/get_user_data", key: "layer_card_designs" })) as { value?: DesignFile[] } | undefined;
      if (Array.isArray(r?.value)) this._myDesigns = r!.value;
      else this._myDesigns = JSON.parse(localStorage.getItem("layer-card-designs") ?? "[]");
    } catch {
      try {
        this._myDesigns = JSON.parse(localStorage.getItem("layer-card-designs") ?? "[]");
      } catch {
        /* nothing saved */
      }
    }
  }

  private _storeMyDesigns(list: DesignFile[]): void {
    this._myDesigns = list;
    try {
      localStorage.setItem("layer-card-designs", JSON.stringify(list));
    } catch {
      /* too big or private mode */
    }
    const conn = (this._hass as unknown as { connection?: { sendMessagePromise?: (m: unknown) => Promise<unknown> } } | undefined)?.connection;
    conn?.sendMessagePromise?.({ type: "frontend/set_user_data", key: "layer_card_designs", value: list })?.catch(() => undefined);
  }

  private _renderSaveDesign(): TemplateResult {
    const sel = this._selection();
    const whole = !sel.length;
    const picked = whole ? this._layers.map((_, i) => i) : [...new Set(sel.flatMap((i) => [i, ...descendants(this._layers, i)]))].sort((a, b) => a - b);
    const st = this._hass?.states ?? {};
    const known = Object.keys(st).length > 0;
    // Entities Home Assistant no longer has come first, marked.
    const ents = entitiesIn(sel.length ? picked.map((i) => this._layers[i]) : this._config).sort((a, b) => Number(known && !!st[a]) - Number(known && !!st[b]));
    return html`<div class="save-design">
      <div class="muted">${whole ? "The whole card" : `${picked.length} selected layer${picked.length === 1 ? "" : "s"}`} will be saved to your designs, in your Home Assistant account.
        When you use it again you pick the entities for it${ents.length ? html` (it uses ${ents.length}: ${ents.slice(0, 4).join(", ")}${ents.length > 4 ? "…" : ""})` : ""}.</div>
      <label>Name <input type="text" class="dname" placeholder="e.g. Room status pills" /></label>
      <label>Description <input type="text" class="ddesc" placeholder="optional" /></label>
      <div class="actions"><button class="primary-btn" @click=${(e: Event) => {
        const root = (e.target as HTMLElement).closest(".save-design") as HTMLElement;
        const name = (root.querySelector(".dname") as HTMLInputElement).value.trim() || "My design";
        const desc = (root.querySelector(".ddesc") as HTMLInputElement).value.trim();
        const layers = JSON.parse(JSON.stringify(picked.map((i) => this._layers[i]))) as LayerConfig[];
        const ids = new Set(layers.map((l) => l.id).filter(Boolean));
        for (const l of layers) if (l.parent && !ids.has(l.parent)) delete l.parent;
        for (const l of layers) if (l.instance && !ids.has(l.instance.source)) delete l.instance;
        const config = whole ? { ...this._config!, layers } : { type: "custom:layer-card", design: this._config!.design, variables:this._config!.variables, layers };
        const { type: _t, ...rest } = config;
        const file: DesignFile = { layer_card_design: 1, id: `my-${Date.now().toString(36)}`, name, description: desc || undefined, config: rest as DesignFile["config"], slots: slotsFor(rest, this._hass), assets: {} };
        this._storeMyDesigns([file, ...this._myDesigns.filter((x) => x.name !== name)]);
        this._note = `Saved “${name}” to your designs`;
        this._openModal(undefined);
      }}>Save</button></div>
    </div>`;
  }

  // ---------- repeat a layer for each entity ----------

  private _repeat: { ents: string[]; dir: "x" | "y" | "grid"; gap: number; cols: number } = { ents: [], dir: "x", gap: 16, cols: 3 };

  private _openRepeat(): void {
    if (this._selected < 0) {
      this._note = "Select the layer to repeat first: a slider, button or card that uses one entity.";
      return;
    }
    this._repeat = { ...this._repeat, ents: [] };
    this._openModal({ kind: "repeat", index: this._selected });
  }

  private _renderRepeat(): TemplateResult {
    const i = this._modal?.index ?? -1;
    const l = this._layers[i];
    if (!l) return html`<div class="muted">Select a layer first.</div>`;
    const own = entitiesIn([l, ...descendants(this._layers, i).map((k) => this._layers[k])]);
    const main = own[0];
    if (!main) return html`<div class="muted">This layer doesn't use an entity, so there is nothing to repeat it for.</div>`;
    const dom = main.split(".")[0];
    const r = this._repeat;
    const set = (p: Partial<typeof r>) => (this._repeat = { ...r, ...p });
    const areas = Object.values((this._hass as unknown as { areas?: Record<string, { area_id: string; name: string }> } | undefined)?.areas ?? {});
    const sameDomain = this._entityIds().filter((e) => e.startsWith(`${dom}.`) && e !== main);
    return html`<div class="swap">
      <div class="muted">Makes a copy of “${l.name ?? "this layer"}” for each entity you pick, pointed at it, lined up after the original. ${own.length > 1 ? `Only ${main} changes; its other entities stay.` : ""}</div>
      ${areas.length
        ? html`<label>Every ${dom.replace(/_/g, " ")} in a room <select @change=${(e: Event) => {
            const a = (e.target as HTMLSelectElement).value;
            if (a) set({ ents: sameDomain.filter((x) => areaOf(x, this._hass) === a) });
          }}><option value="">Pick a room…</option>${areas.map((a) => html`<option value=${a.area_id}>${a.name}</option>`)}</select></label>`
        : nothing}
      ${haSelector(this._hass, entitySelector([dom], true), r.ents, (v) => set({ ents: Array.isArray(v) ? (v as string[]) : [] }), {
        label: "Entities",
        fallback: () => html`<div class="rep-list">${sameDomain.map((e) => html`<label class="check"><input type="checkbox" .checked=${r.ents.includes(e)}
            @change=${(ev: Event) => set({ ents: (ev.target as HTMLInputElement).checked ? [...r.ents, e] : r.ents.filter((x) => x !== e) })} />
            ${(this._hass?.states?.[e]?.attributes?.friendly_name as string) ?? e}</label>`)}</div>`,
      })}
      <div class="grid2">
        <label>Lay them out <select @change=${(e: Event) => set({ dir: (e.target as HTMLSelectElement).value as "x" })}>
          <option value="x" ?selected=${r.dir === "x"}>In a row</option><option value="y" ?selected=${r.dir === "y"}>In a column</option><option value="grid" ?selected=${r.dir === "grid"}>In a grid</option></select></label>
        <label>Gap (px) <input type="number" min="0" .value=${String(r.gap)} @change=${(e: Event) => set({ gap: Math.max(0, Number((e.target as HTMLInputElement).value) || 0) })} /></label>
        ${r.dir === "grid" ? html`<label>Columns <input type="number" min="1" max="12" .value=${String(r.cols)} @change=${(e: Event) => set({ cols: Math.max(1, Number((e.target as HTMLInputElement).value) || 1) })} /></label>` : nothing}
      </div>
      <div class="row-btns"><button class="primary-btn" ?disabled=${!r.ents.length} @click=${() => this._runRepeat(i, main)}>Make ${r.ents.length || ""} ${r.ents.length === 1 ? "copy" : "copies"}</button></div>
    </div>`;
  }

  private _runRepeat(i: number, main: string): void {
    const r = this._repeat;
    const b = bus();
    const ls = this._layers;
    const rect = b.rects[i];
    const W = b.canvas.width || 1;
    const H = b.canvas.height || 1;
    const fam = [i, ...descendants(ls, i)];
    const out: LayerConfig[] = [];
    const names = new Set(ls.map((l) => l.name));
    const taken = new Set(ls.flatMap((l) => (l.id ? [l.id] : [])));
    r.ents.forEach((ent, k) => {
      const n = k + 1;
      const col = r.dir === "grid" ? n % r.cols : 0;
      const row = r.dir === "grid" ? Math.floor(n / r.cols) : 0;
      const dx = rect ? (r.dir === "x" ? n : r.dir === "grid" ? col : 0) * (rect.width + r.gap) : 0;
      const dy = rect ? (r.dir === "y" ? n : r.dir === "grid" ? row : 0) * (rect.height + r.gap) : 0;
      const copies = renameIds(fam.map((j) => replaceEntities(JSON.parse(JSON.stringify(ls[j])) as LayerConfig, { [main]: ent })), taken);
      copies.forEach((c, m) => {
        if (m === 0) {
          const friendly = (this._hass?.states?.[ent]?.attributes?.friendly_name as string) ?? ent;
          let nm = friendly;
          for (let q = 2; names.has(nm); q++) nm = `${friendly} ${q}`;
          names.add(nm);
          c.name = nm;
          if (rect && !isBinding(c.x)) c.x = fromPx(rect.left + dx, W, c.x as LayerConfig["x"] & (string | number));
          if (rect && !isBinding(c.y)) c.y = fromPx(rect.top + dy, H, c.y as LayerConfig["y"] & (string | number));
        }
        out.push(c);
      });
    });
    const at = Math.max(...fam) + 1;
    const layers = [...ls.slice(0, at), ...out, ...ls.slice(at)];
    this._setLayers(layers);
    this._openModal(undefined);
    this._note = `Made ${r.ents.length} ${r.ents.length === 1 ? "copy" : "copies"}. Tip: line them up again with Row or Column when they're selected.`;
  }

  // ---------- swap entities (another room) ----------

  private _openSwap(): void {
    this._swapEnts = { map: {}, area: "" };
    this._openModal({ kind: "swap", index: -1 });
  }

  private _renderSwap(): TemplateResult {
    const sel = this._selection();
    const picked = sel.length ? [...new Set(sel.flatMap((i) => [i, ...descendants(this._layers, i)]))] : this._layers.map((_, i) => i);
    const st = this._hass?.states ?? {};
    const known = Object.keys(st).length > 0;
    // Entities Home Assistant no longer has come first, marked.
    const ents = entitiesIn(sel.length ? picked.map((i) => this._layers[i]) : this._config).sort((a, b) => Number(known && !!st[a]) - Number(known && !!st[b]));
    const areas = Object.values((this._hass as unknown as { areas?: Record<string, { area_id: string; name: string }> } | undefined)?.areas ?? {});
    const map = this._swapEnts.map;
    const matchRoom = (area: string) => {
      const slots = slotsFor({ layers: picked.map((i) => this._layers[i]) }, this._hass);
      const next = suggestEntities(slots.map((s) => ({ ...s, id: s.id })), this._hass, area, true);
      this._swapEnts = { area, map: Object.fromEntries(ents.map((e) => [e, next[e] && next[e] !== e ? next[e] : ""])) };
    };
    return html`<div class="swap">
      <div class="muted">${sel.length ? "The selected layers" : "The whole card"} use these entities. Pick a room to match them all at once, or choose each one.</div>
      ${areas.length
        ? html`<label>Match in room <select @change=${(e: Event) => matchRoom((e.target as HTMLSelectElement).value)}>
            <option value="">Choose a room…</option>${areas.map((a) => html`<option value=${a.area_id} ?selected=${this._swapEnts.area === a.area_id}>${a.name}</option>`)}</select></label>`
        : nothing}
      ${known && ents.some((e) => !st[e]) ? html`<div class="muted warn-text">⚠ marks entities Home Assistant doesn't have any more (renamed or removed). Pick what replaces them.</div>` : nothing}
      <div class="swap-list">${ents.map((e) => html`<div class="swap-row"><span class="ent-id ${known && !st[e] ? "missing" : ""}" title=${e}>${known && !st[e] ? "⚠ " : ""}${String(st[e]?.attributes?.friendly_name ?? e)}</span><span>→</span>
        ${this._entityField("", map[e] || undefined, (id) => (this._swapEnts = { ...this._swapEnts, map: { ...map, [e]: id } }), [e.split(".")[0]], e)}</div>`)}</div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!Object.values(map).some(Boolean)} @click=${() => {
          const m = Object.fromEntries(Object.entries(map).filter(([, v]) => v));
          const set = new Set(picked);
          // The whole card: states, scenes, links and card settings too; selected layers: just those.
          if (!sel.length && this._config) this._commit(replaceEntities(this._config, m));
          else this._setLayers(this._layers.map((l, i) => (set.has(i) ? replaceEntities(l, m) : l)));
          this._note = `Swapped ${Object.keys(m).length} entit${Object.keys(m).length === 1 ? "y" : "ies"}`;
          this._openModal(undefined);
        }}>Swap</button>
        <button title="Duplicate the selected layers first, then swap the copy" ?disabled=${!sel.length || !Object.values(map).some(Boolean)} @click=${() => {
          const m = Object.fromEntries(Object.entries(map).filter(([, v]) => v));
          const before = this._layers.length;
          this._duplicateSelection();
          const fresh = new Set(this._layers.map((_, i) => i).filter((i) => i >= picked.reduce((a, b) => Math.max(a, b), 0) + 1 && i < picked.reduce((a, b) => Math.max(a, b), 0) + 1 + (this._layers.length - before)));
          this._setLayers(this._layers.map((l, i) => (fresh.has(i) ? replaceEntities(l, m) : l)));
          this._openModal(undefined);
        }}>Copy for that room</button>
      </div>
    </div>`;
  }

  /** The View and Config window: this card's settings and the person's own preferences, picked on the left. */
  /** Low-power mode for wall tablets. */
  private _renderLowPower(): TemplateResult {
    const lp = this._config?.low_power ?? {};
    const set = (patch: Partial<NonNullable<LayerCardConfig["low_power"]>>) => {
      const next = { ...lp, ...patch };
      for (const k of Object.keys(next) as (keyof typeof next)[]) if (!next[k]) delete next[k];
      this._patchCard({ low_power: Object.keys(next).length ? next : undefined });
    };
    return html`<div class="vsub">Low-power mode</div>
      <div class="muted">For wall tablets. The card rests by pausing its animations, videos and background blurs; a touch wakes it at once. The editor never rests.</div>
      <label class="check"><input type="checkbox" class="lp-idle" .checked=${Number(lp.idle) > 0} @change=${(e: Event) => set({ idle: (e.target as HTMLInputElement).checked ? 5 : undefined })} />
        Rest when nobody has touched the screen for</label>
      ${Number(lp.idle) > 0
        ? html`<label>Minutes <input type="number" min="1" max="240" .value=${String(lp.idle)} @change=${(e: Event) => set({ idle: Math.max(1, Number((e.target as HTMLInputElement).value) || 5) })} /></label>`
        : nothing}
      <label class="check"><input type="checkbox" .checked=${Number(lp.battery) > 0} @change=${(e: Event) => set({ battery: (e.target as HTMLInputElement).checked ? 20 : undefined })} />
        Rest when the battery is low and not charging</label>
      ${Number(lp.battery) > 0
        ? html`<label>At or below (%) <input type="number" min="5" max="100" .value=${String(lp.battery)} @change=${(e: Event) => set({ battery: Math.max(5, Math.min(100, Number((e.target as HTMLInputElement).value) || 20)) })} /></label>
            <div class="muted">Only Chrome, Edge and other Chromium browsers (including the Home Assistant app on Android) tell web pages the battery level; elsewhere this does nothing.</div>`
        : nothing}`;
  }

  private _renderViewWindow(): TemplateResult {
    const sec = this._viewSec;
    const item = (id: string, label: string) =>
      html`<button class="vnav ${sec === id ? "on" : ""}" @click=${() => (this._viewSec = id)}>${label}</button>`;
    let body: TemplateResult;
    let head = "";
    switch (sec) {
      case "size":
        head = "Size and devices";
        body = html`<div class="vsec">${this._renderCanvasSettings()}</div>
          ${this._config!.design ? nothing : html`<div class="vsec">${this._renderWidthControl()}</div>`}
          <div class="vsec"><div class="vsub">Device layouts</div>${this._renderLayouts()}</div>`;
        break;
      case "scenes":
        head = "Scenes: Magic Move";
        body = this._renderScenes();
        break;
      case "background":
        head = "Background";
        body = html`<div class="vsec">${this._renderCardSettings()}</div>`;
        break;
      case "movement":
        head = "Movement";
        body = this._renderMovement();
        break;
      case "weight":
        head = "Performance";
        body = html`${this._renderPerf()}<div class="vsec">${this._renderLowPower()}</div>`;
        break;
      case "editing":
        head = "Editing";
        body = this._renderPrefsEditing();
        break;
      case "look":
        head = "Default look for new layers";
        body = this._renderPrefsLook();
        break;
      default:
        head = "Saved styles and fonts";
        body = this._renderPrefsStyles();
    }
    return html`<div class="vwin">
      <div class="vside">
        <div class="vgroup">View <span class="muted">this card</span></div>
        ${item("size", "Size and devices")}${item("background", "Background")}${item("movement", "Movement")}${item("scenes", "Scenes (Magic Move)")}${item("weight", "Performance")}
        <div class="vgroup">Config <span class="muted">you, every card</span></div>
        ${item("editing", "Editing")}${item("look", "New layer look")}${item("styles", "Styles and fonts")}
      </div>
      <div class="vmain"><h3>${head}</h3>${body}</div>
    </div>`;
  }

  private _renderMovement(): TemplateResult {
    const c = this._config!;
    const d = c.design;
    const mode = c.movement ?? (d?.pages && d.pages > 1 ? "vertical" : "static");
    const opts: [NonNullable<LayerCardConfig["movement"]>, string, string, string][] = [
      ["static", "▣", "Static", "Fits the screen, no movement"],
      ["vertical", "⇕", "Vertical scroll", "Pages stack downward"],
      ["horizontal", "⇔", "Horizontal scroll", "Pages side by side, swipe"],
      ["map", "✥", "Map style", "Pinch, zoom and drag anywhere"],
    ];
    const setDesign = (patch: Partial<NonNullable<LayerCardConfig["design"]>>) => {
      if (!d) return;
      const next: Record<string, unknown> = { ...d, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
      this._patchCard({ design: next as unknown as LayerCardConfig["design"] });
    };
    const setPages = (down: number, across: number) => {
      // `width`/`height` stay one screen; the canvas is pages_across × pages screens. Layers keep their px place.
      if (!d) return;
      const oldDown = Math.max(1, d.pages ?? 1);
      const oldAcross = Math.max(1, d.pages_across ?? 1);
      this._rescaleLayers(oldAcross / across, oldDown / down, { ...d, pages: down > 1 ? down : undefined, pages_across: across > 1 ? across : undefined });
    };
    const pick = (m: NonNullable<LayerCardConfig["movement"]>) => {
      if (!d && m !== "static") {
        this._note = "Pick a canvas size first (Size and devices): scrolling and map style need a fixed size.";
        this._viewSec = "size";
        return;
      }
      const down = Math.max(1, d?.pages ?? 1);
      const across = Math.max(1, d?.pages_across ?? 1);
      if (m === "static") setPages(1, 1);
      else if (m === "vertical") setPages(Math.max(2, down), 1);
      else if (m === "horizontal") setPages(1, Math.max(2, across));
      else if (m === "map" && down * across < 2) setPages(2, 2);
      this._patchCard({ movement: m === "static" || (m === "vertical" && !c.movement) ? (m === "static" ? undefined : "vertical") : m });
    };
    const down = Math.max(1, d?.pages ?? 1);
    const across = Math.max(1, d?.pages_across ?? 1);
    const map = c.map ?? {};
    const setMap = (patch: Partial<NonNullable<LayerCardConfig["map"]>>) => {
      const next: Record<string, unknown> = { ...map, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      this._patchCard({ map: Object.keys(next).length ? (next as LayerCardConfig["map"]) : undefined });
    };
    const num = (label: string, v: number, min: number, max: number, set: (n: number) => void) =>
      html`<label>${label} <input type="number" min=${min} max=${max} .value=${String(v)} @change=${(e: Event) => set(Math.max(min, Math.min(max, Math.round(Number((e.target as HTMLInputElement).value) || min))))} /></label>`;
    return html`<div class="vsec"><div class="vsub">How the card moves</div>
        <div class="move-opts">${opts.map(([v, ic, t, sub]) => html`<button class="move-opt ${mode === v ? "on" : ""}" @click=${() => pick(v)}>
          <span class="mi">${ic}</span><b>${t}</b><span class="muted">${sub}</span></button>`)}</div>
        ${!d ? html`<div class="muted">Scrolling and map style need a fixed canvas size: choose one under Size and devices.</div>` : nothing}
      </div>
      ${mode === "vertical" && d
        ? html`<div class="vsec"><div class="vsub">Vertical scroll</div><div class="grid2">
            ${num("Pages down", down, 2, 20, (n) => setPages(n, 1))}
            <label>Settle on whole pages <select @change=${(e: Event) => this._patchCard({ pages_snap: (e.target as HTMLSelectElement).value === "on" || undefined })}>
              <option value="off" ?selected=${!c.pages_snap}>Off: scroll freely</option><option value="on" ?selected=${!!c.pages_snap}>On, like phone home screens</option></select></label>
            ${this._dotsField(c)}</div>
            <div class="muted">Each page is one screen: ${d.width} × ${d.height} px. Pinned layers stay put while it scrolls.</div></div>`
        : nothing}
      ${mode === "horizontal" && d
        ? html`<div class="vsec"><div class="vsub">Horizontal scroll</div><div class="grid2">
            ${num("Pages across", across, 2, 20, (n) => setPages(down, n))}
            ${num("Rows of pages", down, 1, 10, (n) => setPages(n, across))}
            <label>Settle on whole pages <select @change=${(e: Event) => this._patchCard({ pages_snap: (e.target as HTMLSelectElement).value === "off" ? false : undefined })}>
              <option value="on" ?selected=${c.pages_snap !== false}>On, like phone home screens</option><option value="off" ?selected=${c.pages_snap === false}>Off: scroll freely</option></select></label>
            ${this._dotsField(c)}</div>
            ${this._pageGrid(down, across)}</div>`
        : nothing}
      ${mode === "map" && d
        ? html`<div class="vsec"><div class="vsub">Map style</div><div class="grid2">
            ${num("Screens across", across, 1, 20, (n) => setPages(down, n))}
            ${num("Screens down", down, 1, 20, (n) => setPages(n, across))}
            ${num("Smallest zoom (%)", map.min_zoom ?? 100, 10, 100, (n) => setMap({ min_zoom: n === 100 ? undefined : n }))}
            ${num("Biggest zoom (%)", map.max_zoom ?? 400, 100, 1000, (n) => setMap({ max_zoom: n === 400 ? undefined : n }))}
            <label>Start at <select @change=${(e: Event) => setMap({ start: (e.target as HTMLSelectElement).value === "center" ? "center" : undefined })}>
              <option value="fit" ?selected=${map.start !== "center"}>The whole canvas</option><option value="center" ?selected=${map.start === "center"}>The middle, one screen</option></select></label>
            <label>Double-tap <select @change=${(e: Event) => setMap({ double_tap: (e.target as HTMLSelectElement).value as "zoom" })}>
              ${[["zoom", "Zoom in"], ["reset", "Back to the start"], ["none", "Nothing"]].map(([v, t]) => html`<option value=${v} ?selected=${(map.double_tap ?? "zoom") === v}>${t}</option>`)}</select></label>
            <label>Spring back after <select @change=${(e: Event) => setMap({ spring_back: Number((e.target as HTMLSelectElement).value) || undefined })}>
              ${[0, 10, 30, 60, 300].map((v) => html`<option value=${v} ?selected=${(map.spring_back ?? 0) === v}>${v ? (v < 60 ? `${v} s` : `${v / 60} min`) : "Never"}</option>`)}</select></label>
            <label>Mini map <select @change=${(e: Event) => setMap({ minimap: (e.target as HTMLSelectElement).value as "none" })}>
              ${[["none", "None"], ["bottom-right", "Bottom right"], ["bottom-left", "Bottom left"], ["top-right", "Top right"], ["top-left", "Top left"]].map(([v, t]) => html`<option value=${v} ?selected=${(map.minimap ?? "none") === v}>${t}</option>`)}</select></label>
          </div>
          <div class="muted">Taps on controls still work. Pinned layers stay where they are on screen while the rest moves.</div></div>`
        : nothing}`;
  }

  private _dotsField(c: LayerCardConfig): TemplateResult {
    return html`<label>Page dots <select @change=${(e: Event) => this._patchCard({ page_dots: ((e.target as HTMLSelectElement).value || undefined) as LayerCardConfig["page_dots"] })}>
      ${[["", "None"], ["bottom", "Bottom"], ["top", "Top"], ["right", "Right side"]].map(([v, t]) => html`<option value=${v} ?selected=${(c.page_dots ?? "") === v}>${t}</option>`)}</select></label>`;
  }

  private _pageGrid(down: number, across: number): TemplateResult {
    return html`<div class="page-grid" style="grid-template-columns:repeat(${across},44px)">
      ${Array.from({ length: down * across }, (_, k) => html`<span class=${k === 0 ? "first" : ""}>${k + 1}</span>`)}</div>`;
  }

  /** A device layout's own canvas changes size; its layers keep their px place. */
  private _resizeLayout(id: string, size: { width?: number; height?: number }): void {
    const c = this._config!;
    const cur = designFor(c, id)!;
    const next = { ...cur, ...size };
    const layers = keepInPlace(c, cur, next, id);
    const layouts = (c.layouts ?? []).map((x) => (x.id === id ? { ...x, design: { ...(x.design ?? c.design!), ...size } } : x));
    this._commit(clean({ ...c, layouts, layers }));
  }

  /** Multiplies % positions and sizes by kx/ky (so they keep their px place) and sets the design. */
  private _rescaleLayers(kx: number, ky: number, design: NonNullable<LayerCardConfig["design"]>): void {
    const c = this._config!;
    const layers = keepInPlace(c, { width: kx, height: ky }, { width: 1, height: 1 });
    const next: Record<string, unknown> = { ...design };
    for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
    this._commit(clean({ ...c, design: next as unknown as LayerCardConfig["design"], layers }));
  }

  // ---------- Optimise ----------

  /** The fixes for the card as it is now (worked out in the background: picture sizes need loading). */
  private _opt?: { key: string; fixes: Fix[] };
  private _optPics = new Map<string, PicInfo | null>();
  private _optOpen = false;
  /** Ticks changed by hand, by fix id (others use the fix's default). */
  private _optTicks = new Map<string, boolean>();
  private _optBusy = "";

  private _optPlan(): Fix[] | undefined {
    const cfg = this._config!;
    const key = JSON.stringify([cfg.layers, cfg.background_image, cfg.background_video, cfg.low_power, cfg.design]);
    if (this._opt?.key === key) return this._opt.fixes;
    const urls = new Set<string>();
    const add = (u?: string) => u && !u.includes("{{") && !u.startsWith("data:") && urls.add(u);
    for (const l of cfg.layers ?? []) {
      add(l.picture?.url);
      add(l.background_image?.url);
    }
    add(cfg.background_image?.url);
    const todo = [...urls].filter((u) => !this._optPics.has(u));
    const make = () => {
      this._opt = { key, fixes: planOptimise(cfg, (u) => this._optPics.get(u) ?? undefined) };
      this.requestUpdate();
    };
    if (!todo.length) {
      make();
      return this._opt!.fixes;
    }
    for (const u of todo) this._optPics.set(u, null);
    void Promise.all(
      todo.map(async (u) => {
        const size = await pictureSize(u);
        this._optPics.set(u, size ? { ...size, bytes: pictureBytes(u) } : null);
      }),
    ).then(make);
    return undefined;
  }

  private _ticked(f: Fix): boolean {
    return this._optTicks.get(f.id) ?? f.on;
  }

  /** Makes the fixes, uploading smaller copies of big pictures first, as one undo step. */
  private async _applyFixes(fixes: Fix[]): Promise<void> {
    if (!fixes.length || this._optBusy) return;
    const urls: Record<string, string> = {};
    const shrink = fixes.filter((f) => f.kind === "shrink" && f.picture);
    let failed = 0;
    for (const [n, f] of shrink.entries()) {
      this._optBusy = `Making pictures smaller (${n + 1} of ${shrink.length})…`;
      this.requestUpdate();
      try {
        const h = this._hass as unknown as { fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response> } | undefined;
        let r = await fetch(f.picture!.url);
        if (!r.ok && h?.fetchWithAuth && f.picture!.url.startsWith("/")) r = await h.fetchWithAuth(f.picture!.url);
        if (!r.ok) throw new Error(String(r.status));
        const name = (this._config!.layers?.[f.index]?.name ?? "picture").toLowerCase();
        const file = await shrinkPicture(await r.blob(), f.picture!.side, name);
        if (file) urls[f.id] = await this._upload(file);
        else failed++;
      } catch {
        failed++;
      }
    }
    const svgs = fixes.filter((f) => f.kind === "svg" && f.picture);
    for (const [n, f] of svgs.entries()) {
      this._optBusy = `Moving drawings to media (${n + 1} of ${svgs.length})…`;
      this.requestUpdate();
      try {
        const blob = await (await fetch(f.picture!.url)).blob();
        const name = (this._config!.layers?.[f.index]?.name ?? "drawing").replace(/[^\w -]+/g, "").trim() || "drawing";
        urls[f.id] = await this._uploadMedia(new File([blob], `${name}.svg`, { type: "image/svg+xml" }));
      } catch {
        failed++;
      }
    }
    this._optBusy = "";
    const next = applyFixes(this._config!, fixes, urls);
    const made = fixes.length - failed;
    if (made > 0) {
      this._nextLabel = made === 1 ? "Optimise: 1 fix" : `Optimise: ${made} fixes`;
      this._commit(next);
    }
    this._note = failed
      ? `${made} fix${made === 1 ? "" : "es"} made; ${failed} picture${failed === 1 ? "" : "s"} couldn't be made smaller`
      : `${made} fix${made === 1 ? "" : "es"} made. Undo puts it all back.`;
    this._optOpen = false;
    this._optTicks.clear();
    this.requestUpdate();
  }

  private _renderOptimise(fixes: Fix[]): TemplateResult {
    const cfg = this._config!;
    const chosen = fixes.filter((f) => this._ticked(f));
    const fake = Object.fromEntries(chosen.filter((f) => f.kind === "shrink").map((f) => [f.id, `/__lc_smaller/${f.id}`]));
    const before = analysePerformance(cfg).score;
    const after = analysePerformance(applyFixes(cfg, chosen, fake)).score;
    const word = (n: number) => (n < 45 ? "Light" : n < 90 ? "Medium" : "Heavy");
    return html`<div class="opt-panel">
      <div class="opt-head"><b>Optimise</b>
        <span class="opt-score">${word(before)} ${Math.round(before)} → <b>${word(after)} ${Math.round(after)}</b></span></div>
      ${fixes.map((f) => html`<label class="check opt-fix" data-fix=${f.id}>
        <input type="checkbox" .checked=${this._ticked(f)} @change=${(e: Event) => {
          this._optTicks.set(f.id, (e.target as HTMLInputElement).checked);
          this.requestUpdate();
        }} />
        <span><span>${f.label}</span><span class="muted opt-detail">${f.detail}</span></span>
      </label>`)}
      <div class="row">
        <button class="primary opt-apply" ?disabled=${!chosen.length || !!this._optBusy} @click=${() => void this._applyFixes(chosen)}>
          ${chosen.length === 1 ? "Make 1 fix" : `Make ${chosen.length} fixes`}</button>
        <button class="link" @click=${() => {
          this._optOpen = false;
          this._optTicks.clear();
          this.requestUpdate();
        }}>Cancel</button>
      </div>
      <div class="muted">All of it is one step: Undo puts everything back.</div>
    </div>`;
  }

  private _inspector = new Inspector();
  private _renderPerf(): TemplateResult {
    const p = analysePerformance(this._config!);
    const fixes = this._optPlan();
    const rowFixes = (i: number) => (fixes ?? []).filter((f) => f.index === i);
    const pct = Math.min(100, (p.score / 120) * 100);
    const word = p.level === "light" ? "Light" : p.level === "medium" ? "Medium" : "Heavy";
    return html`<div class="vsec">
      ${this._inspector.render(this._config!, workspaceCard()?.shadowRoot ?? null, () => this.requestUpdate())}
      <div class="perf-bar"><span class=${p.level} style="width:${pct}%"></span></div>
      <p><b>${word}.</b> ${p.level === "light"
        ? "A wall tablet shows this card easily."
        : p.level === "medium"
          ? "Fine on most tablets. Older ones may stutter while it changes."
          : "Older or cheaper tablets will struggle. Start with the layers at the top of the list."}</p>
      ${this._optBusy
        ? html`<div class="muted opt-busy">${this._optBusy}</div>`
        : this._optOpen && fixes?.length
          ? this._renderOptimise(fixes)
          : fixes === undefined
            ? html`<div class="muted">Looking for fixes…</div>`
            : fixes.length
              ? html`<button class="primary opt-open" @click=${() => {
                  this._optOpen = true;
                  this.requestUpdate();
                }}>⚡ Optimise (${fixes.length} fix${fixes.length === 1 ? "" : "es"})</button>`
              : html`<div class="muted">Nothing left to optimise automatically.</div>`}
      ${p.items.length
        ? html`<div class="perf-list">${p.items.slice(0, 8).map((x) => html`<div class="perf-item">
            <button class="link" @click=${() => {
              this._setMulti([]);
              this._select(x.index);
              this._openModal(undefined);
            }}>${x.name}</button>
            <span class="muted">${x.why.join(" · ")}</span>
            ${rowFixes(x.index).length && !this._optBusy
              ? html`<button class="chip perf-fix" title=${rowFixes(x.index).map((f) => f.label).join("\n")}
                  @click=${() => void this._applyFixes(rowFixes(x.index))}>Fix</button>`
              : nothing}
            ${x.tip ? html`<div class="perf-tip">${x.tip}</div>` : nothing}
          </div>`)}</div>`
        : html`<div class="muted">Nothing heavy in this card.</div>`}
      <div class="muted">Picture sizes count once the browser has loaded them.</div>
    </div>`;
  }

  private _renderPrefsEditing(): TemplateResult {
    const pr = prefs();
    const b = bus();
    return html`<div class="vsec grid2">
        <label>Grid <select @change=${(e: Event) => {
          const g = Number((e.target as HTMLSelectElement).value);
          this._setView({ grid: g });
          if (g) savePrefs(this._hass, { grid: g });
        }}>${[0, 5, 10, 20, 25, 50].map((g) => html`<option value=${g} ?selected=${b.grid === g}>${g ? `${g} px` : "Off"}</option>`)}</select></label>
        <label class="check"><input type="checkbox" .checked=${b.rulers} @change=${(e: Event) => this._setView({ rulers: (e.target as HTMLInputElement).checked })} /> Rulers</label>
        <label>New positions and sizes in <select @change=${(e: Event) => savePrefs(this._hass, { units: (e.target as HTMLSelectElement).value === "px" ? "px" : undefined })}>
          <option value="%" ?selected=${pr.units !== "px"}>% (follow the card's size)</option><option value="px" ?selected=${pr.units === "px"}>px (fixed)</option></select></label>
        <label class="check" title="Pictures you add lose their empty see-through edges, so the layer hugs what shows"><input type="checkbox" .checked=${pr.trim_import !== false}
          @change=${(e: Event) => { savePrefs(this._hass, { trim_import: (e.target as HTMLInputElement).checked ? undefined : false }); this.requestUpdate(); }} /> Trim see-through edges on import</label>
      </div>
      <div class="muted">Layers snap to the grid while it shows; hold Ctrl to drag without snapping. These settings are saved in your Home Assistant account, so they follow you to every device.</div>`;
  }

  private _renderPrefsLook(): TemplateResult {
    const look = prefs().look ?? {};
    const set = (patch: Partial<NewLayerLook>) => {
      const next: Record<string, unknown> = { ...look, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      savePrefs(this._hass, { look: next as NewLayerLook });
      this.requestUpdate();
    };
    const ts = textStyles();
    const setTs = (name: string, patch: Partial<TextStyle>) => {
      savePrefs(this._hass, { text_styles: { ...(prefs().text_styles ?? {}), [name]: { ...ts[name], ...patch } } });
      this.requestUpdate();
    };
    return html`<div class="vsec">
        <div class="muted">New text, controls and shapes start with these, so you don't style each one.</div>
        <div class="grid2">
          ${this._fontField("Font", look.font, (f) => set({ font: f }))}
          ${this._colorField("Text colour", look.text_color, (v) => set({ text_color: v }))}
          ${this._colorField("Accent (controls, shapes)", look.accent, (v) => set({ accent: v }))}
          ${this._colorField("Background of controls and cards", look.background, (v) => set({ background: v }))}
          <label>Corner radius <input type="number" min="0" max="100" placeholder="theme" .value=${look.radius === undefined ? "" : String(look.radius)}
            @change=${(e: Event) => { const v = (e.target as HTMLInputElement).value; set({ radius: v === "" ? undefined : Number(v) }); }} /></label>
          <label class="check"><input type="checkbox" .checked=${!!look.shadow} @change=${(e: Event) => set({ shadow: (e.target as HTMLInputElement).checked || undefined })} /> Soft shadow</label>
        </div>
      </div>
      <div class="vsec"><div class="vsub">Text styles <span class="muted">one click on a text layer</span></div>
        <div class="ts-table">
          <span class="muted">Style</span><span class="muted">Size</span><span class="muted">Weight</span><span class="muted">Font</span>
          ${Object.entries(ts).map(([n, t]) => html`<b>${n}</b>
            <input type="number" min="6" max="400" .value=${String(t.size)} @change=${(e: Event) => setTs(n, { size: Number((e.target as HTMLInputElement).value) || t.size })} />
            <select @change=${(e: Event) => setTs(n, { weight: Number((e.target as HTMLSelectElement).value) })}>${[300, 400, 500, 600, 700, 800].map((w) => html`<option value=${w} ?selected=${t.weight === w}>${w}</option>`)}</select>
            <span class="muted">${t.font ?? look.font ?? "theme"}</span>`)}
        </div>
      </div>`;
  }

  private _renderPrefsStyles(): TemplateResult {
    const styles = this._savedStyles();
    const fonts = prefs().fonts ?? [];
    return html`<div class="vsec"><div class="vsub">Saved styles</div>
        ${Object.keys(styles).length
          ? html`<div class="saved-styles">${Object.keys(styles).sort().map((n) => html`<span class="chip"><span class="chip-apply">${n}</span>
              <button class="chip-x" title="Forget this style" @click=${() => {
                const next = { ...styles };
                delete next[n];
                this._saveStyles(next);
                this.requestUpdate();
              }}>✕</button></span>`)}</div>`
          : html`<div class="muted">None yet. Select a layer, open its Effects tab, and use Styles › Save style.</div>`}
      </div>
      <div class="vsec"><div class="vsub">Favourite fonts <span class="muted">shown first in every font list</span></div>
        <div class="saved-styles">${fonts.map((f) => html`<span class="chip"><span class="chip-apply" style="font-family:${f}">${f}</span>
          <button class="chip-x" @click=${() => savePrefs(this._hass, { fonts: fonts.filter((x) => x !== f) })}>✕</button></span>`)}</div>
        ${this._fontField("Add a font", undefined, (f) => f && !fonts.includes(f) && savePrefs(this._hass, { fonts: [...fonts, f] }))}
      </div>`;
  }

  private _renderTips(): TemplateResult {
    return html`<div class="tips">
      <p><b>Move</b>: drag a layer. <b>Resize</b>: drag a corner (Shift keeps the shape, Alt resizes from the centre). <b>Rotate</b>: the round handle (Shift snaps to 15°).</p>
      <p>Hold <b>Ctrl</b> to drag without snapping. <b>Arrow keys</b> nudge 1 px, with Shift 10 px. <b>Delete</b> removes.</p>
      <p><b>Right-click</b> a layer for its menu. <b>Alt+click</b> picks the layer underneath; locked layers let clicks through.</p>
      <p><b>T</b> Free Transform (slant and perspective), <b>C</b> crop, <b>Space</b>+drag pans, <b>Ctrl</b>+wheel zooms.</p>
      <p>In the layers list: drag ⋮⋮ to reorder or drop onto a folder, double-click a name to rename it, Shift or Ctrl click to select several.</p>
      <p>Drag pictures in from anywhere (files, another app, a web page) or paste one with Ctrl+V: each becomes a picture layer.</p>
      <p><b>Touch screens (iPad)</b>: pinch to zoom, drag the empty canvas or use two fingers to pan. Hold a layer, or its row in the
        list, for its menu (rename, order, lock, Free Transform, crop). Double-tap text to type. Edit › Paste pastes a copied picture.</p>
    </div>`;
  }

  private _renderCardSettings(): TemplateResult {
    const c = this._config!;
    const bg = c.background ?? "default";
    const kind = c.background_video ? "video" : c.background_image ? "picture" : c.background_gradient ? "gradient" : bg === "default" || bg === "transparent" ? bg : "custom";
    const img = c.background_image;
    return html`
      <div class="row card-settings">
        <label>Card background
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            const off = { background_gradient: undefined, background_image: undefined, background_video: undefined };
            if (v === "video") this._patchCard({ ...off, background: undefined, background_video: { source: "url", url: "", fit: "cover" } });
            else if (v === "gradient") this._patchCard({ ...off, background: undefined, background_gradient: { type: "linear", angle: 180, colors: ["#3b6ee8", "#141e30"] } });
            else if (v === "picture") this._patchCard({ ...off, background: undefined, background_image: { url: "", fit: "cover" } });
            else this._patchCard({ ...off, background: v === "custom" ? "#00000080" : v === "default" ? undefined : v });
          }}>
            ${[["default", "Default"], ["transparent", "Transparent"], ["custom", "Colour"], ["gradient", "Gradient"], ["picture", "Picture"], ["video", "Video"]].map(
              ([v, t]) => html`<option value=${v} ?selected=${kind === v}>${t}</option>`,
            )}
          </select>
        </label>
        ${kind === "custom"
          ? html`<label>Colour <span class="pair"><input type="color" .value=${/^#[0-9a-f]{6}$/i.test(bg) ? bg : "#000000"}
                @input=${(e: Event) => this._patchCard({ background: (e.target as HTMLInputElement).value })} />
              <input type="text" .value=${bg} @change=${(e: Event) => this._patchCard({ background: (e.target as HTMLInputElement).value })} /></span></label>`
          : nothing}
        ${kind !== "transparent"
          ? html`<div class="card-bg-opacity">${this._range("Background opacity", Number(c.background_opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchCard({ background_opacity: n >= 1 ? undefined : n }))}</div>`
          : nothing}
      </div>
      ${kind === "video" && c.background_video
        ? html`<div class="card-bg-extra">${this._videoFields(c.background_video, (v) => this._patchCard({ background_video: v }), "cardbg")}</div>`
        : nothing}
      ${kind === "gradient" && c.background_gradient
        ? html`<div class="card-bg-extra">${this._gradientEditor(c.background_gradient, (g) => this._patchCard({ background_gradient: g }))}
            <div class="muted">The card's gradient handles show on the canvas while no layer is selected (click the empty area around the canvas).</div></div>`
        : nothing}
      ${kind === "picture" && img
        ? html`<div class="card-bg-extra">
            ${this._pictureField("Picture", img.url, "/local/wallpaper.jpg or https://…", (url) => this._patchCard({ background_image: { ...img, url } }))}
            <div class="grid2">
              <label>Fit <select @change=${(e: Event) => this._patchCard({ background_image: { ...img, fit: (e.target as HTMLSelectElement).value as "cover" } })}>
                ${[["cover", "Fill (crop)"], ["contain", "Fit inside"], ["stretch", "Stretch"], ["tile", "Tile"]].map(([v, t]) => html`<option value=${v} ?selected=${(img.fit ?? "cover") === v}>${t}</option>`)}
              </select></label>
              <label>Position <select @change=${(e: Event) => this._patchCard({ background_image: { ...img, position: (e.target as HTMLSelectElement).value } })}>
                ${["center", "top", "bottom", "left", "right", "top left", "top right", "bottom left", "bottom right"].map((v) => html`<option value=${v} ?selected=${(img.position ?? "center") === v}>${v}</option>`)}
              </select></label>
            </div>
            ${this._refreshField(img, (v) => this._patchCard({ background_image: v }))}
          </div>`
        : nothing}
    `;
  }

  private _kindIcon(l: LayerConfig): string {
    if (l.folder) return "📁";
    if (l.share) return "▦";
    if (l.adjust) return "◐";
    if (l.text) return "T";
    if (l.shape) return "◆";
    if (l.picture) return "🖼";
    if (l.video) return "🎬";
    if (l.control) return "🎚";
    return "";
  }

  /** Clicking a row: a folder or shared space selects everything in it, so it moves as one. */
  private _rowClick(e: MouseEvent, i: number): void {
    const l = this._layers[i];
    const sel = this._selected;
    if (e.shiftKey || e.ctrlKey || e.metaKey) {
      const cur = this._multi.length ? this._multi : sel >= 0 ? [sel] : [];
      const next = cur.includes(i) ? cur.filter((j) => j !== i) : [...cur, i];
      this._setMulti(next);
      this._select(next.includes(i) ? i : (next[next.length - 1] ?? -1));
    } else {
      const inner = l.folder && !e.altKey ? descendants(this._layers, i) : [];
      this._setMulti(inner.length ? [i, ...inner] : l.group && !e.altKey ? this._layers.flatMap((x, j) => (x.group === l.group ? [j] : [])) : []);
      this._select(i);
    }
    if (this._panel === "picker") this._panel = "settings";
  }

  /** Touch: holding a finger on a row opens its menu, like a right-click (Safari sends no contextmenu). */
  private _rowPress(e: PointerEvent, i: number): void {
    if (e.pointerType !== "touch" || (e.composedPath()[0] as HTMLElement)?.closest?.("button, input")) return;
    const x0 = e.clientX, y0 = e.clientY, id = e.pointerId;
    const stop = () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", stop, true);
      window.removeEventListener("pointercancel", stop, true);
    };
    const move = (m: PointerEvent) => {
      if (m.pointerId === id && Math.hypot(m.clientX - x0, m.clientY - y0) > 10) stop();
    };
    const timer = window.setTimeout(() => {
      stop();
      if (this._renaming === i) return;
      // The finger lifting would click the row (or the menu item that opens under it).
      const eat = (ev: Event) => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      window.addEventListener("click", eat, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", eat, { capture: true }), 900);
      if (!this._multi.includes(i)) this._rowClick(new MouseEvent("click"), i);
      this._menu = { index: i, x: x0, y: y0 };
    }, 550);
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", stop, true);
    window.addEventListener("pointercancel", stop, true);
  }

  /** Puts a name box over the layer's row. */
  private _startRename(i: number): void {
    this._renaming = i;
    this.updateComplete.then(() => {
      const inp = this.renderRoot.querySelector("input.rename") as HTMLInputElement | null;
      inp?.focus();
      inp?.select();
    });
  }

  private _renderRow(i: number, depth: number, tree: ReturnType<typeof layerTree>): TemplateResult {
    const l = this._layers[i];
    const sel = this._selected;
    const box = !!(l.folder || l.share);
    const kids = tree.kids.get(i) ?? [];
    const collapsed = !!l.folder?.collapsed || (!!l.share && !!(l.share as { collapsed?: boolean }).collapsed);
    return html`<div
        class="layer-row ${i === sel ? "selected" : ""} ${this._multi.includes(i) && i !== sel ? "multi" : ""} ${box ? "container" : ""}"
        style="padding-left:${4 + depth * 16 + (l.clip_to_below ? 18 : 0)}px"
        @dragover=${(e: DragEvent) => e.preventDefault()}
        @drop=${(e: DragEvent) => {
          // Something dragged in from outside (a picture): the workspace adds it.
          if (this._dragRow === undefined) return;
          e.preventDefault();
          const from = this._dragRow;
          this._dragRow = undefined;
          if (from === undefined || from === i) return;
          const moving = this._layers[from];
          // Dropping on a folder or shared space puts the layer inside it; elsewhere it takes that row's place.
          const into = box && !(moving.share && l.share) && !descendants(this._layers, from).includes(i) ? l.id : l.parent;
          let layers = moveItem(this._layers, from, i);
          const at = layers.indexOf(moving);
          layers = layers.map((x, k) => (k === at ? clean({ ...x, parent: into, group: undefined }) : x));
          this._setMulti([]);
          this._setLayers(layers);
          this._select(at);
        }}
        @click=${(e: MouseEvent) => {
          if (e.altKey && !box) {
            e.preventDefault();
            this._toggleClip(i);
            return;
          }
          this._rowClick(e, i);
        }}
        @contextmenu=${(e: MouseEvent) => {
          e.preventDefault();
          if (!this._multi.includes(i)) this._rowClick(new MouseEvent("click"), i);
          this._menu = { index: i, x: e.clientX, y: e.clientY };
        }}
        @pointerdown=${(e: PointerEvent) => this._rowPress(e, i)}
      >
        ${box
          ? html`<button class="twisty" title=${collapsed ? "Open" : "Close"} @click=${(e: Event) => {
              e.stopPropagation();
              if (l.folder) this._patchLayer(i, { folder: { ...l.folder, collapsed: collapsed ? undefined : true } });
              else this._patchLayer(i, { share: { ...l.share!, collapsed: collapsed ? undefined : true } as LayerConfig["share"] });
            }}>${collapsed ? "▸" : "▾"}</button>`
          : nothing}
        <span class="grip" title="Drag to reorder, or onto a folder" draggable="true" @dragstart=${(e: DragEvent) => {
          this._dragRow = i;
          e.dataTransfer?.setData("text/x-layer-card", "row");
        }}>⋮⋮</span>
        ${box || l.adjust || l.text ? html`<span class="kind">${this._kindIcon(l)}</span>` : this._thumb(i, l)}
        ${l.clip_to_below ? html`<span class="clip-mark" title="Clipped to the layer below. Alt+click to release">↳</span>` : nothing}
        ${this._renaming === i
          ? html`<input class="rename" .value=${l.name ?? ""} @click=${(e: Event) => e.stopPropagation()}
              @keydown=${(e: KeyboardEvent) => {
                e.stopPropagation();
                if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                else if (e.key === "Escape") {
                  this._renaming = -1;
                }
              }}
              @blur=${(e: Event) => {
                if (this._renaming !== i) return;
                const v = (e.target as HTMLInputElement).value.trim();
                this._renaming = -1;
                if (v !== (l.name ?? "")) this._patchLayer(i, { name: v || undefined });
              }} />`
          : nothing}
        <span class="name ${l.hidden ? "dim" : ""} ${this._renaming === i ? "gone" : ""}" @dblclick=${(e: Event) => {
          e.stopPropagation();
          this._startRename(i);
        }} ${this._layers[i + 1]?.clip_to_below && this._layers[i + 1]?.parent === l.parent ? "clip-base" : ""}"
          title=${this._layers[i + 1]?.clip_to_below && this._layers[i + 1]?.parent === l.parent ? "Clipping mask: the layers above with ↳ show only inside this one" : ""}>${l.name ?? l.card?.type ?? l.shape?.type ?? (l.picture ? "Picture" : l.text ? l.text.content.slice(0, 24) : l.adjust ? ADJUST_DEFAULTS[l.adjust.type]?.label : "Layer")}</span>
        ${l.share ? html`<button class="icon" title="Shared space options" @click=${(e: Event) => { e.stopPropagation(); this._select(i); this._openModal({ kind: "share", index: i }); }}>⚙</button>` : nothing}
        ${l.group ? html`<span class="group-tag" title="Group">${l.group}</span>` : nothing}
        ${(() => {
          const miss = box ? [] : this._missing(l);
          return miss.length
            ? html`<button class="icon warn" title=${`Home Assistant has no ${miss.join(", ")}. Click to pick a replacement`} @click=${(e: Event) => {
                e.stopPropagation();
                this._rowClick(new MouseEvent("click"), i);
                this._openSwap();
              }}>⚠</button>`
            : nothing;
        })()}
        ${box || l.adjust
          ? html`<span class="icon"></span>`
          : html`<button class="icon clip-btn ${l.clip_to_below ? "on" : ""}" ?disabled=${!l.clip_to_below && this._clipBase(i) < 0}
              title=${l.clip_to_below ? "Release clipping mask (Alt+click the row)" : this._clipBase(i) >= 0 ? `Clip to ${this._layers[this._clipBase(i)].name ?? "the layer below"} (Alt+click the row)` : "Nothing below to clip to"}
              @click=${(e: Event) => { e.stopPropagation(); this._toggleClip(i); }}>⬎</button>`}
        <button class="icon ${l.hidden ? "off" : ""}" title=${l.hidden ? "Show" : "Hide"}
          @click=${(e: Event) => { e.stopPropagation(); this._patchLayer(i, { hidden: l.hidden ? undefined : true }); }}>
          ${l.hidden ? "◌" : "◉"}
        </button>
        <button class="icon ${l.locked ? "on" : ""}" title=${l.locked ? "Unlock" : "Lock"}
          @click=${(e: Event) => { e.stopPropagation(); this._patchLayer(i, { locked: l.locked ? undefined : true }); }}>
          ${l.locked ? "🔒" : "🔓"}
        </button>
        ${box || l.adjust
          ? html`<span class="icon"></span>`
          : html`<button class="icon ${l.lock_scale ? "on" : ""}" title=${l.lock_scale ? "Lock scale is on: resizing zooms the card. Click to turn off" : "Lock scale: resizing zooms the card like a picture"}
              @click=${(e: Event) => { e.stopPropagation(); this._toggleLockScale(i); }}>
              ${l.lock_scale ? "⤡" : "↔"}
            </button>`}
      </div>
      ${box && !collapsed ? [...kids].reverse().map((k) => this._renderRow(k, depth + 1, tree)) : nothing}`;
  }

  private _addFind = "";
  /** Typing straight on the canvas: the text layer and where it is on screen. */
  private _inline?: { index: number; selectAll: boolean; cx: number; cy: number; w: number; h: number; scale: number; rotation: number; css: string };
  private _onEditText = (e: Event): void => {
    if (!this.workspace) return;
    this._inline = (e as CustomEvent<NonNullable<LayerCardEditor["_inline"]>>).detail;
    // Esc closes this box, not the workspace.
    (bus() as unknown as { modal?: boolean }).modal = true;
    window.addEventListener("keydown", this._inlineKey, true);
    this.updateComplete.then(() => {
      const rte = this.renderRoot.querySelector(".inline-text layer-card-rte") as HTMLElement | null;
      (rte?.shadowRoot?.querySelector("[contenteditable]") as HTMLElement | null)?.focus();
    });
  };
  private _inlineKey = (e: KeyboardEvent): void => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopPropagation();
    // Esc closes the value or font window first, then the typing.
    const rte = this.renderRoot.querySelector(".inline-text layer-card-rte") as (HTMLElement & { popupOpen?: boolean; closePopup?: () => void }) | null;
    if (rte?.popupOpen) return rte.closePopup?.();
    this._closeInline();
  };
  private _closeInline(): void {
    (this.renderRoot.querySelector(".inline-text layer-card-rte") as (HTMLElement & { flush?: () => void }) | null)?.flush?.();
    this._inline = undefined;
    emit("edit-text-end");
    window.removeEventListener("keydown", this._inlineKey, true);
    (bus() as unknown as { modal?: boolean }).modal = !!this._modal;
  }
  private _styleName?: string;
  private _addAt?: { top: number; right: number };

  /** Everything the Add menu offers, in groups. `key` is what "recently added" remembers. */
  private _addEntries(): { group: string; key: string; icon: string; label: string; tip?: string; run: () => void }[] {
    const ctl = (t: ControlConfig["type"]) => () => this._addSpecial("control", undefined, t);
    return [
      { group: "Controls", key: "control:slider", icon: "🎚", label: "Slider", tip: "Brightness, volume, position…", run: ctl("slider") },
      { group: "Controls", key: "control:knob", icon: "◔", label: "Knob", tip: "A round arc that changes a level", run: ctl("knob") },
      { group: "Controls", key: "control:toggle", icon: "⏻", label: "Toggle", tip: "On and off", run: ctl("toggle") },
      { group: "Controls", key: "control:button", icon: "🔘", label: "Button", tip: "Toggles, runs a scene or script, any action", run: ctl("button") },
      { group: "Controls", key: "control:stepper", icon: "±", label: "Stepper", tip: "− value + for thermostats and numbers", run: ctl("stepper") },
      { group: "Controls", key: "control:select", icon: "☰", label: "Choice", tip: "Modes, presets, sources", run: ctl("select") },
      { group: "Controls", key: "control:gauge", icon: "◕", label: "Gauge", tip: "Shows a value: temperature, battery, power", run: ctl("gauge") },
      { group: "Cards", key: "card", icon: "🃏", label: "Card…", tip: "Any Home Assistant card", run: () => this._openModal({ kind: "add", index: -1 }) },
      { group: "Cards", key: "design", icon: "✨", label: "Starter design…", tip: "Ready-made designs for your own entities", run: () => this._openGallery() },
      { group: "Cards", key: "yaml", icon: "⧉", label: "Paste YAML…", tip: "Add a card, or take a grid or view apart into layers", run: () => this._openModal({ kind: "yaml", index: -1 }) },
      { group: "Text and pictures", key: "text", icon: "T", label: "Text", run: () => this._addSpecial("text") },
      { group: "Text and pictures", key: "picture", icon: "🖼", label: "Picture", run: () => this._addSpecial("picture") },
      { group: "Text and pictures", key: "lighton", icon: "💡", label: "Light-on photo", tip: "Fades in as a light turns on", run: () => this._addSpecial("lighton") },
      { group: "Text and pictures", key: "video", icon: "🎬", label: "Video", tip: "File, YouTube, camera or WebRTC", run: () => this._addSpecial("video") },
      ...(Object.keys(SHAPES) as ShapeConfig["type"][]).map((t) => ({ group: "Shapes", key: `shape:${t}`, icon: "◆", label: SHAPES[t], run: () => this._addShape(t) })),
      { group: "Shapes", key: "shape:gradient", icon: "◆", label: "Gradient", run: () => this._addShape("rectangle", true) },
      ...Object.entries(ADJUST_DEFAULTS).map(([k, d]) => ({ group: "Adjustments", key: `adjust:${k}`, icon: "◐", label: d.label, run: () => this._addSpecial("adjust", k as AdjustConfig["type"]) })),
      { group: "Organise", key: "folder", icon: "📁", label: "Folder", run: () => this._addSpecial("folder") },
    ];
  }

  private _addMenuItems(): TemplateResult {
    const close = () => {
      this._addMenu = false;
      this._addFind = "";
    };
    const all = this._addEntries();
    const q = this._addFind.trim().toLowerCase();
    const hits = q ? all.filter((e) => `${e.label} ${e.tip ?? ""} ${e.group}`.toLowerCase().includes(q)) : all;
    const pick = (e: (typeof all)[number]) => {
      close();
      this._remember(e.key);
      e.run();
    };
    const btn = (e: (typeof all)[number]) => html`<button title=${e.tip ?? ""} @click=${() => pick(e)}><span class="am-ic">${e.icon}</span>${e.label}</button>`;
    const recent = q ? [] : this._recent.map((k) => all.find((e) => e.key === k)).filter((e): e is (typeof all)[number] => !!e);
    const groups = [...new Set(hits.map((e) => e.group))];
    const at = this.workspace && this._addAt ? `top:${this._addAt.top}px;right:${this._addAt.right}px` : "";
    return html`${this.workspace ? html`<div class="am-back" @pointerdown=${close}></div>` : nothing}<div class="fx-menu add-menu" style=${at}>
      <input class="am-find" type="search" placeholder="Find: slider, text, blur…" .value=${this._addFind}
        @input=${(e: Event) => (this._addFind = (e.target as HTMLInputElement).value)}
        @keydown=${(e: KeyboardEvent) => {
          e.stopPropagation();
          if (e.key === "Enter" && hits[0]) pick(hits[0]);
          if (e.key === "Escape") {
            e.preventDefault();
            close();
          }
        }} />
      ${recent.length ? html`<div class="am-group">Recent</div><div class="am-row">${recent.map(btn)}</div>` : nothing}
      ${groups.map((g) => html`<div class="am-group">${g}</div><div class="am-row">${hits.filter((e) => e.group === g).map(btn)}</div>`)}
      ${!hits.length ? html`<div class="muted" style="padding:6px">Nothing called that.</div>` : nothing}
    </div>`;
  }

  /** Adds a text, picture or adjustment layer, or an empty folder. */
  private _addSpecial(kind: "text" | "adjust" | "folder" | "picture" | "lighton" | "video" | "control", adjust?: AdjustConfig["type"], control?: ControlConfig["type"]): void {
    if (this._multi.length) this._setMulti([]);
    const ls = this._layers;
    let layer: LayerConfig;
    if (kind === "text") layer = { name: "Text", text: { content: "Hello", size: 32, weight: 500 }, x: 10, y: 10, width: 40, height: 15 };
    else if (kind === "folder") layer = { name: `Folder ${ls.filter((l) => l.folder).length + 1}`, id: newId("folder"), folder: {} };
    else if (kind === "picture") layer = { name: "Picture", picture: { url: "", fit: "contain" }, x: 30, y: 25, width: 40, height: 50 };
    else if (kind === "control") {
      const t = control ?? "slider";
      const ids = this._rankedEntities();
      const first = (re: RegExp) => ids.find((id) => re.test(id));
      const ent =
        t === "gauge" ? first(/^sensor\./) ?? ""
        : t === "select" ? first(/^(input_select|select)\./) ?? first(/^(climate|media_player)\./) ?? ""
        : t === "stepper" ? first(/^(climate|input_number|number|media_player)\./) ?? first(/^light\./) ?? ""
        : t === "button" ? first(/^(scene|script|light|switch)\./) ?? ""
        : first(/^light\./) ?? first(/^(fan|cover|media_player|input_number|switch)\./) ?? "";
      const size: Record<string, [number, string]> = { knob: [18, "30%"], toggle: [10, "9%"], button: [16, "14%"], stepper: [24, "10%"], select: [44, "10%"], gauge: [30, "10%"], slider: [40, "8%"] };
      const names: Record<string, string> = { knob: "Knob", toggle: "Toggle", button: "Button", stepper: "Stepper", select: "Choice", gauge: "Gauge", slider: "Slider" };
      layer = { name: names[t], control: { type: t, entity: ent }, x: 30, y: 40, width: size[t][0], height: size[t][1] };
    } else if (kind === "video") layer = { name: "Video", video: { source: "url", url: "", fit: "cover" }, x: 25, y: 20, width: 50, height: 50 };
    else if (kind === "lighton")
      layer = { name: "Light on", picture: { url: "", fit: "cover", fade_with: this._entityIds().find((id) => id.startsWith("light.")) ?? "" }, x: 0, y: 0, width: 100, height: 100, interactive: false };
    else layer = { name: ADJUST_DEFAULTS[adjust!].label, adjust: { type: adjust!, amount: ADJUST_DEFAULTS[adjust!].amount, ...(adjust === "colorize" ? { color: "#ff9800" } : {}) }, x: 0, y: 0, width: 100, height: 100 };
    this._insertLayer(layer, kind === "folder" ? "settings" : "shape");
    if (kind === "text" && this.workspace) {
      const at = this._layers.length - 1;
      // Wait for the canvas to draw it, then type over "Hello".
      window.setTimeout(() => bus().dispatchEvent(new CustomEvent("edit-text-request", { detail: { index: at, selectAll: true } })), 250);
    }
  }

  /** The room this card is about: the area most of its entities are in. */
  private _cardArea(): string | undefined {
    const count = new Map<string, number>();
    for (const l of this._layers) {
      const e = l.entity ?? l.control?.entity ?? (l.card as { entity?: string } | undefined)?.entity;
      const a = e ? areaOf(e, this._hass) : undefined;
      if (a) count.set(a, (count.get(a) ?? 0) + 1);
    }
    let best: string | undefined;
    for (const [a, n] of count) if (!best || n > (count.get(best) ?? 0)) best = a;
    return best;
  }

  /** Entity ids for a new layer's first guess: this card's room first, ones the card doesn't use yet first. */
  private _rankedEntities(): string[] {
    const area = this._cardArea();
    const used = new Set(this._layers.map((l) => l.entity ?? l.control?.entity).filter(Boolean));
    const score = (id: string) => (area && areaOf(id, this._hass) === area ? 0 : 2) + (used.has(id) ? 1 : 0);
    return this._entityIds()
      .map((id, k) => [id, score(id), k] as const)
      .sort((a, b) => a[1] - b[1] || a[2] - b[2])
      .map(([id]) => id);
  }

  /** Recently added kinds of layer, newest first, for the Add menu. */
  private _recent: string[] = (() => {
    try {
      return JSON.parse(localStorage.getItem("layer-card-recent") ?? "[]") as string[];
    } catch {
      return [];
    }
  })();

  private _remember(kind: string): void {
    if (kind === "control" || kind === "adjust") return;
    this._recent = [kind, ...this._recent.filter((k) => k !== kind)].slice(0, 4);
    try {
      localStorage.setItem("layer-card-recent", JSON.stringify(this._recent));
    } catch {
      /* ignore */
    }
  }

  private _renderLayersPanel(): TemplateResult {
    const n = this._layers.length;
    const sel = this._selected;
    const tree = layerTree(this._layers);
    const any = sel >= 0 || this._multi.length > 0;
    return html`
      <div class="panel layers" style=${this.workspace ? `height:${this._layersH}px` : ""}>
        <div class="panel-title">
          <span>Layers</span>
          <span class="head-actions">
            <button class="add-btn" title="Add a layer" @click=${(e: Event) => {
              const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
              this._addAt = { top: r.bottom + 4, right: window.innerWidth - r.right };
              this._addMenu = !this._addMenu;
              if (this._addMenu) this.updateComplete.then(() => (this.renderRoot.querySelector(".am-find") as HTMLInputElement | null)?.focus());
            }}>+ Add ▾</button>
            <button class="icon-btn" ?disabled=${!any} title="Duplicate (Ctrl+D)" @click=${() => this._duplicateSelection()}>⧉</button>
            <button class="icon-btn" ?disabled=${!any} title="Put the selected layers in a folder" @click=${() => this._folderSelection()}>📁</button>
            <button class="icon-btn danger" ?disabled=${!any} title="Delete (Del)" @click=${() => this._delete(sel)}>🗑</button>
            ${this._popped("layers") ? nothing : this._popBtn("layers")}
          </span>
        </div>
        ${this._addMenu ? this._addMenuItems() : nothing}
        ${n > 3 || this._layerFind
          ? html`<div class="layer-find"><input type="search" placeholder="Find layers: name, type or entity" .value=${this._layerFind}
              @input=${(e: Event) => {
                this._layerFind = (e.target as HTMLInputElement).value;
                this.requestUpdate();
              }}
              @keydown=${(e: KeyboardEvent) => {
                e.stopPropagation();
                if (e.key === "Escape") {
                  this._layerFind = "";
                  this.requestUpdate();
                } else if (e.key === "Enter") {
                  const hits = this._findLayers();
                  if (hits.length) {
                    this._setMulti(hits.length > 1 ? hits : []);
                    this._select(hits[hits.length - 1]);
                  }
                }
              }} />${this._layerFind ? html`<span class="muted">${this._findLayers().length} found · Enter selects them</span>` : nothing}</div>`
          : nothing}
        <div class="list">
          ${this._layerFind
            ? this._findLayers().reverse().map((i) => this._renderRow(i, 0, { ...tree, kids: new Map() }))
            : [...tree.top].reverse().map((i) => this._renderRow(i, 0, tree))}
          ${n === 0 ? html`<div class="muted empty">No layers yet. <button class="link" @click=${() => this._openGallery()}>✨ Start from a design</button></div>` : nothing}
        </div>
        ${this._note ? html`<div class="muted note">${this._note}</div>` : nothing}
        ${this._renderArrange()}
      </div>
      ${this.workspace && !this._popped("layers") ? html`<div class="split" title="Drag to give the layers more or less room" @pointerdown=${this._dragSplit}></div>` : nothing}
    `;
  }

  private _layerFind = "";

  /** Layers matching the search box: by name, kind, card type, entity or any setting's text. */
  private _findLayers(): number[] {
    const q = this._layerFind.trim().toLowerCase();
    if (!q) return [];
    return this._layers.flatMap((l, i) => {
      const kind = l.folder ? "folder" : l.share ? "shared space" : l.text ? "text" : l.picture ? "picture" : l.shape ? `shape ${l.shape.type}` : l.control ? `control ${l.control.type}` : l.video ? "video" : l.adjust ? "adjustment" : l.card ? `card ${l.card.type}` : "";
      const names = entitiesIn(l).map((e) => `${e} ${String(this._hass?.states?.[e]?.attributes?.friendly_name ?? "")}`).join(" ");
      const text = `${l.name ?? ""} ${kind} ${names} ${JSON.stringify(l).replace(/data:[^"]+/g, "")}`.toLowerCase();
      return q.split(/\s+/).every((w) => text.includes(w)) ? [i] : [];
    });
  }

  /** Entities a layer uses that Home Assistant doesn't have (renamed or removed). */
  private _missing(l: LayerConfig): string[] {
    const st = this._hass?.states;
    if (!st || !Object.keys(st).length) return [];
    return entitiesIn(l).filter((e) => !st[e]);
  }

  /** Height of the layers list in the workspace; drag the bar under it. */
  private _layersH = Number(localStorage.getItem("layer-card-layers-h")) || 260;

  private _dragSplit = (e: PointerEvent): void => {
    e.preventDefault();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    const y0 = e.clientY;
    const h0 = this._layersH;
    const move = (m: PointerEvent) => {
      this._layersH = Math.max(120, Math.min(window.innerHeight - 260, h0 + m.clientY - y0));
      this.requestUpdate();
    };
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      try {
        localStorage.setItem("layer-card-layers-h", String(this._layersH));
      } catch {
        /* private mode */
      }
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
  };

  /** Duplicates every selected layer (or the one selected), folders with their contents, just above and nudged. */
  private _duplicateSelection(): void {
    const sel = this._selection();
    if (!sel.length) return;
    const { layers, picked } = this._copiesOf(this._layers, sel);
    this._setLayers(layers);
    this._setMulti(picked.length > 1 ? picked : []);
    this._select(picked[picked.length - 1]);
  }

  /** Copies of the given layers (and what is inside folders among them), placed just above the last one. */
  private _copiesOf(src: LayerConfig[], sel: number[]): { layers: LayerConfig[]; picked: number[] } {
    const all = [...new Set(sel.flatMap((i) => [i, ...descendants(src, i)]))].sort((x, y) => x - y);
    const ids = new Set(all.map((i) => src[i].id).filter(Boolean));
    const taken = new Set(src.map((l) => l.id).filter((x): x is string => !!x));
    const copies = renameIds(all.map((i) => JSON.parse(JSON.stringify(src[i])) as LayerConfig), taken).map((c, k) => {
      const from = src[all[k]];
      const top = !from.parent || !ids.has(from.parent);
      if (top) c.name = `${c.name ?? "Layer"} copy`;
      // Copies go exactly where the originals are.
      return c;
    });
    const at = all[all.length - 1] + 1;
    const layers = [...src.slice(0, at), ...copies, ...src.slice(at)];
    // The top-level copies are what gets selected; things inside copied folders come along.
    const picked = copies.flatMap((c, k) => (sel.includes(all[k]) ? [at + k] : []));
    return { layers, picked };
  }

  /** Moves the selected layer up or down the stack (by one, or all the way), staying in its folder. */
  private _restack(up: boolean, all: boolean): void {
    const i = this._selected;
    if (i < 0) return;
    const ls = this._layers;
    const sib = ls.flatMap((l, j) => (l.parent === ls[i].parent ? [j] : []));
    const k = sib.indexOf(i);
    const to = all ? (up ? sib[sib.length - 1] : sib[0]) : sib[k + (up ? 1 : -1)];
    if (to === undefined || to === i) return;
    if (ls[i].folder || ls[to].folder) {
      // Folders move with what is in them: step one place at a time with the normal move.
      return this._move(i, up ? Math.min(ls.length - 1, i + 1) : Math.max(0, i - 1));
    }
    this._move(i, to);
  }

  private _folderSelection(): void {
    if (this._multi.length >= 2) this._wrap("folder");
    else if (this._selected >= 0) {
      this._setMulti([this._selected]);
      this._wrap("folder");
    }
  }

  /** A tiny map of the canvas showing where the layer sits, its shape, colour and angle. */
  private _thumb(i: number, l: LayerConfig): TemplateResult {
    const b = bus();
    const r = b.rects[i];
    const W = b.canvas.width;
    const H = b.canvas.height;
    if (!r || !W || !H) return html`<span class="thumb"></span>`;
    const tw = 40;
    const th = Math.max(14, Math.min(30, Math.round((tw * H) / W)));
    const bg = typeof l.background === "string" && l.background !== "default"
      ? l.background === "transparent" || l.background === "none"
        ? "transparent"
        : l.background
      : "var(--card-background-color, #fff)";
    const rot = typeof l.rotation === "number" ? l.rotation : 0;
    const op = typeof l.opacity === "number" ? Math.max(0.25, l.opacity) : 1;
    const style = `left:${(r.left / W) * 100}%;top:${(r.top / H) * 100}%;width:${Math.max(4, (r.width / W) * 100)}%;height:${Math.max(6, (r.height / H) * 100)}%;background:${bg};transform:rotate(${rot}deg);opacity:${op}`;
    return html`<span class="thumb" style="width:${tw}px;height:${th}px"><span class="thumb-layer" style=${style}></span></span>`;
  }

  /** The selected layer's tabs: its own content (card, text, shape…) and its layer settings. */
  private _layerTabs(): { key: "content" | "settings"; label: string; body: () => TemplateResult }[] {
    const i = this._selected;
    const raw = this._layers[i];
    if (!raw) return [];
    // While a device layout is being edited, position and size show that layout's values.
    const l = this._view(raw, i);
    if (l.folder) return [{ key: "settings", label: "Folder", body: () => this._renderFolderSettings(i, l) }];
    if (l.share)
      return [{
        key: "settings",
        label: "Shared space",
        body: () => html`<div class="section"><button class="primary-btn" @click=${() => this._openModal({ kind: "share", index: i })}>⚙ Shared space options…</button>
          <div class="muted">${(layerTree(this._layers).kids.get(i) ?? []).length} layers share this space.</div></div>
          ${this._renderSettings(i, l)}`,
      }];
    const settings = { key: "settings" as const, label: "Layer", body: () => this._renderSettings(i, l) };
    const content = l.control
      ? { label: "Control", body: () => this._renderControlEditor(i, l) }
      : l.video
      ? { label: "Video", body: () => html`<div class="section">${this._videoFields(l.video!, (v) => this._patchLayer(i, { video: v }), `v${i}`)}</div>` }
      : l.picture
      ? { label: "Picture", body: () => this._renderPictureEditor(i, l) }
      : l.text
        ? { label: "Text", body: () => this._renderTextEditor(i, l) }
        : l.adjust
          ? { label: "Adjustment", body: () => this._renderAdjustEditor(i, l) }
          : l.shape
            ? { label: "Shape", body: () => this._renderShapeEditor(i, l) }
            : { label: "Card", body: () => this._renderCardTab(i, l) };
    const c = { key: "content" as const, ...content };
    return l.shape || !(l.picture || l.text || l.adjust || l.video || l.control) ? [settings, c] : [c, settings];
  }

  /** The selected layer's panel on the right: its tabs that aren't popped out. */
  private _renderLayerPanel(): TemplateResult {
    const tabs = this._layerTabs();
    if (!tabs.length) return this._popped("settings") ? html`${nothing}` : this._renderCardSummary();
    const docked = tabs.filter((t) => !this._popped(t.key));
    if (!docked.length) return html`${nothing}`;
    const i = this._selected;
    const l = this._layers[i];
    const contentOn = this._panel === "shape" || this._panel === "card";
    const content = docked.find((t) => t.key === "content");
    const settings = docked.find((t) => t.key === "settings");
    const simple = !!(l?.folder || l?.share);
    type Tab = { id: string; label: TemplateResult | string; on: boolean; go: () => void; body: () => TemplateResult; pop: "content" | "settings" };
    const list: Tab[] = [];
    const toSettings = (sub: typeof this._sub) => () => {
      this._panel = "settings";
      this._sub = sub;
    };
    const badge = (n: number) => (n ? html` <span class="tab-badge">${n}</span>` : nothing);
    if (content)
      list.push({
        id: "content", label: content.label, pop: "content", on: contentOn || !settings,
        go: () => (this._panel = l?.card && !l.shape ? "card" : "shape"), body: content.body,
      });
    if (settings) {
      if (simple) list.push({ id: "layer", label: settings.label, pop: "settings", on: !contentOn || !content, go: toSettings("layer"), body: settings.body });
      else {
        const fx = Array.isArray(l?.effects) ? l!.effects!.length : 0;
        const when = (l?.visibility?.length ?? 0) + (l?.overrides?.length ?? 0);
        const acts = ["tap_action", "hold_action", "double_tap_action"].filter((k) => (l as Record<string, unknown> | undefined)?.[k]).length;
        const parts: [typeof this._sub, TemplateResult | string][] = [["layer", "Layer"], ["effects", html`Effects${badge(fx)}`]];
        if (!l?.adjust) parts.push(["actions", html`Actions${badge(acts)}`]);
        parts.push(["when", html`When${badge(when)}`]);
        for (const [sub, label] of parts)
          list.push({
            id: sub, label, pop: "settings", on: (!contentOn || !content) && this._sub === sub, go: toSettings(sub),
            body: () => this._renderSettings(i, this._view(l!, i), sub),
          });
      }
    }
    const active = list.find((t) => t.on) ?? list[0];
    return html`<div class="panel settings">
      <div class="tabs">
        ${list.map((t) => html`<button class=${t === active ? "active" : ""} @click=${t.go}>${t.label}</button>`)}
        ${this.workspace ? html`<span class="tab-gap"></span>${this._popBtn(active.pop)}` : nothing}
      </div>
      ${this._multi.length > 1
        ? html`<div class="multi-note">Editing ${this._multi.length} layers: changes here go to all of them (names, places and entities stay their own).</div>`
        : nothing}
      <div class="tab-body" @change=${this._fanCap} @input=${this._fanCap} @value-changed=${this._fanCap} @click=${this._fanCap}
        @pointerdown=${this._fanCap} @keydown=${this._fanCap}>${active.body()}</div>
    </div>`;
  }

  /** With nothing selected: a short summary of the card and the way to its settings. */
  private _renderCardSummary(): TemplateResult {
    const c = this._config!;
    const d = c.design;
    const n = c.layers.length;
    const mode = c.movement ?? (d?.pages && d.pages > 1 ? "vertical" : "static");
    const modeName: Record<string, string> = { static: "Static", vertical: "Vertical scroll", horizontal: "Horizontal scroll", map: "Map style" };
    return html`<div class="panel settings card-summary">
      <div class="sum-title">Card</div>
      <div class="sum-grid">
        <span class="muted">Canvas</span><span>${d ? `${d.width} × ${d.height} px` : "Fluid (fills the width)"}</span>
        <span class="muted">Layers</span><span>${n}</span>
        <span class="muted">Movement</span><span>${modeName[mode] ?? mode}</span>
        <span class="muted">Layouts</span><span>${(c.layouts ?? []).length ? (c.layouts ?? []).map((x) => x.name).join(", ") : "One for every device"}</span>
      </div>
      <div class="actions">
        <button class="primary-btn" @click=${() => this._openView("size")}>View settings…</button>
        <button @click=${() => this._openView("background")}>Background…</button>
      </div>
      <div class="muted small-hint">Select a layer on the canvas or in the list to change it.</div>
    </div>`;
  }

  /** Searchable destinations in the current workspace. */
  settingCommands(): Command[] {
    const views = [
      ["size", "Size and devices", "canvas width height layout responsive"],
      ["background", "Card background", "picture color gradient video"],
      ["movement", "Movement", "scroll pages map swipe"],
      ["weight", "Performance", "low power optimise tablet"],
    ];
    const commands = views.map(([id, label, keywords]) => ({
      section: "Card settings", label, keywords, run: () => this._openView(id),
    }));
    const layer = this._layers[this._selected];
    if (!layer || layer.folder || layer.share || this._popped("settings")) return commands;
    const add = (tab: typeof this._sub, id: string, keywords: string) => {
      if (this._popped("sec:" + id)) return;
      commands.push({
        section: "Layer settings", label: LayerCardEditor.SECTIONS[id] ?? ({ appearance: "Rotation and opacity", background: "Layer background", actions: "Actions" } as Record<string, string>)[id], keywords,
        run: () => {
          this._panel = "settings";
          this._sub = tab;
          void this.updateComplete.then(() => {
            const body = this.renderRoot.querySelector(".panel.settings .tab-body");
            const target = body?.querySelector<HTMLElement>(`[data-setting="${id}"]`) ?? body;
            target?.querySelector("details")?.setAttribute("open", "");
            target?.scrollIntoView({ block: "nearest" });
          });
        },
      });
    };
    add("layer", "position", "width height x y dimensions");
    add("layer", "appearance", "rotate transparency angle pivot origin");
    add("layer", "background", "colour color picture video gradient");
    add("layer", "transform", "scale skew flip");
    add("layer", "motion", "animation transition loop");
    add("effects", "effects", "shadow glow blur gradient");
    add("when", "visibility", "when hide show");
    add("when", "overrides", "when override rules");
    if (!layer.adjust) add("actions", "actions", "tap hold double toggle");
    return commands;
  }

  private _openView(sec: string): void {
    this._viewSec = sec;
    this._openModal({ kind: "view", index: -1 });
  }

  // ---------- pop-out panels ----------

  /** Layer tab sections that can pop out into their own windows. */
  private static SECTIONS: Record<string, string> = {
    position: "Position and size",
    transform: "Transform",
    motion: "Motion",
    effects: "Effects",
    visibility: "Visibility conditions",
    overrides: "States (conditional)",
  };

  private _secBody(id: string, i: number, l: LayerConfig): TemplateResult {
    switch (id) {
      case "position":
        return html`<div class="section grid2">
          ${this._lengthField(i, l, "x", "X")}
          ${this._lengthField(i, l, "y", "Y")}
          ${this._lengthField(i, l, "width", "Width")}
          ${this._lengthField(i, l, "height", "Height")}
        </div>`;
      case "transform":
        return l.folder ? this._renderTransform(i, l, true) : this._renderTransform(i, l);
      case "motion":
        return this._renderMotion(i, l);
      case "effects":
        return this._renderEffects(i, l);
      case "visibility":
        return html`<details class="section" ?open=${!!l.visibility?.length || this._popped("sec:visibility") || this._sub === "when"}>
          <summary>Visibility conditions ${l.visibility?.length ? html`<span class="badge">${l.visibility.length}</span>` : nothing}</summary>
          <div class="muted">The layer shows only when all of these pass.</div>
          ${this._conditionsEditor(l.visibility ?? [], (v) => this._patchLayer(i, { visibility: v.length ? v : undefined }))}
        </details>`;
      case "overrides":
        return html`<details class="section" ?open=${!!l.overrides?.length || this._popped("sec:overrides") || this._sub === "when"}>
          <summary>States ${l.overrides?.length ? html`<span class="badge">${l.overrides.length}</span>` : nothing}</summary>
          <div class="muted">A state is how the layer looks while its conditions pass: door open, light on, alarm armed. Press ✎ Edit on canvas,
            then move, resize, turn, recolour or fade the layer; when the state changes on the dashboard the layer animates between them.
            For each setting the first matching state wins.</div>
          ${(l.overrides ?? []).map((o, oi) => this._renderOverride(i, this._layers[i] ?? l, o, oi))}
          <button @click=${() => {
            const raw = this._layers[i] ?? l;
            const ent = raw.entity ?? (raw.card as { entity?: string } | undefined)?.entity ?? raw.control?.entity;
            const n = (raw.overrides ?? []).length;
            const conditions: Condition[] = ent ? [{ condition: "state", entity: ent, state: activeState(ent) }] : [];
            const layers = [...this._layers];
            layers[i] = { ...raw, overrides: [...(raw.overrides ?? []), { name: `State ${n + 1}`, conditions, set: {} }] };
            this._setLayers(layers);
            this._setRuleEdit(i, n);
          }}>+ Add state</button>
        </details>`;
    }
    return html``;
  }

  /** A Layer tab section with its pop-out button, or a note where it was while it is popped out. */
  private _sec(id: string, i: number, l: LayerConfig): TemplateResult {
    const key = `sec:${id}`;
    if (!this.workspace) return this._secBody(id, i, l);
    if (this._popped(key))
      return html`<div class="sec-out">↗ ${LayerCardEditor.SECTIONS[id]} is in its own window
        <button @click=${() => this._dock(key)}>⤡ Pop in</button></div>`;
    return html`<div class="popable" data-setting=${id}>${this._popBtn(key)}${this._secBody(id, i, l)}</div>`;
  }

  private _popped(id: string): boolean {
    return this.workspace && !!this._pops[id];
  }

  private _savePops(): void {
    try {
      localStorage.setItem("layer-card-pops", JSON.stringify(this._pops));
    } catch {
      /* private mode */
    }
  }

  private _popBtn(id: string): TemplateResult {
    return html`<button class="pop-btn" title="Pop out into its own window" @click=${() => {
      const n = Object.keys(this._pops).length;
      this._pops = { ...this._pops, [id]: { x: Math.max(60, window.innerWidth - 900 - n * 30), y: 80 + n * 30, w: 420, h: Math.min(640, window.innerHeight - 140) } };
      this._savePops();
    }}>⤢</button>`;
  }

  private _dock(id: string): void {
    const next = { ...this._pops };
    delete next[id];
    this._pops = next;
    this._savePops();
  }

  /** A floating window for a popped-out panel: drag it by its title, resize it from its corner. */
  private _float(id: string, title: string, body: TemplateResult): TemplateResult {
    const p = this._pops[id];
    const drag = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      e.preventDefault();
      const win = (e.currentTarget as HTMLElement).parentElement as HTMLElement;
      const sx = e.clientX - p.x;
      const sy = e.clientY - p.y;
      const move = (m: PointerEvent) => {
        p.x = Math.min(window.innerWidth - 80, Math.max(-p.w + 80, m.clientX - sx));
        p.y = Math.min(window.innerHeight - 30, Math.max(0, m.clientY - sy));
        win.style.left = `${p.x}px`;
        win.style.top = `${p.y}px`;
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        this._savePops();
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
    return html`<div class="float" data-pop=${id} style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;z-index:${this._popTop === id ? 51 : 50}"
      @pointerdown=${() => this._popTop !== id && (this._popTop = id)}
      @pointerup=${(e: PointerEvent) => {
        const el = e.currentTarget as HTMLElement;
        if (el.offsetWidth !== p.w || el.offsetHeight !== p.h) {
          p.w = el.offsetWidth;
          p.h = el.offsetHeight;
          this._savePops();
        }
      }}>
      <div class="float-bar" @pointerdown=${drag}>
        <span class="float-title">${title}</span>
        <button title="Put it back in the side panel" @click=${() => this._dock(id)}>⤡ Pop in</button>
      </div>
      <div class="float-body">${body}</div>
    </div>`;
  }

  private _renderFloats(): TemplateResult[] {
    if (!this.workspace) return [];
    const out: TemplateResult[] = [];
    if (this._pops.layers) out.push(this._float("layers", "Layers", this._renderLayersPanel()));
    const sel = this._layers[this._selected];
    for (const id of Object.keys(LayerCardEditor.SECTIONS)) {
      const key = `sec:${id}`;
      if (!this._pops[key]) continue;
      const title = `${LayerCardEditor.SECTIONS[id]}${sel?.name ? `: ${sel.name}` : ""}`;
      out.push(this._float(key, title, sel
        ? this._secBody(id, this._selected, this._view(sel, this._selected))
        : html`<div class="muted">Select a layer on the canvas or in the list.</div>`));
    }
    const tabs = this._layerTabs();
    for (const key of ["content", "settings"] as const) {
      if (!this._pops[key]) continue;
      const t = tabs.find((x) => x.key === key);
      const name = this._layers[this._selected]?.name;
      out.push(this._float(key, t ? `${t.label}${name ? `: ${name}` : ""}` : key === "content" ? "Layer content" : "Layer settings",
        t ? t.body() : html`<div class="muted">${tabs.length ? "This layer has nothing here." : "Select a layer on the canvas or in the list."}</div>`));
    }
    return out;
  }

  /** Uploads a picture to Home Assistant (Settings → Media isn't needed) and returns the address it is served at. */
  private async _upload(file: File): Promise<string> {
    const h = this._hass as unknown as { fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response> } | undefined;
    if (!h?.fetchWithAuth) throw new Error("Uploading needs Home Assistant");
    const body = new FormData();
    body.append("file", file);
    const r = await h.fetchWithAuth("/api/image/upload", { method: "POST", body });
    if (!r.ok) throw new Error(r.status === 413 ? "That picture is too big" : `Upload failed (${r.status})`);
    const { id } = (await r.json()) as { id: string };
    return `/api/image/serve/${id}/original`;
  }

  private _uploading = "";
  private _uploadError?: { key: string; text: string };
  private _picEntity?: { key: string; entity: string };

  /** A picture address with an Upload button next to it. */
  private _pictureField(label: string, url: string, placeholder: string, set: (url: string) => void): TemplateResult {
    const key = label + placeholder;
    const pick = (e: Event) => {
      const input = e.target as HTMLInputElement;
      const file = input.files?.[0];
      input.value = "";
      if (!file) return;
      this._uploading = key;
      this._uploadError = undefined;
      this.requestUpdate();
      this._resolvePicture({ kind: "file", file })
        .then((r) => set(r.url))
        .catch((err: Error) => (this._uploadError = { key, text: err.message }))
        .finally(() => {
          this._uploading = "";
          this.requestUpdate();
        });
    };
    const drop = (e: DragEvent) => {
      const items = readTransfer(e.dataTransfer);
      if (!items.length) return;
      e.preventDefault();
      e.stopPropagation();
      this._uploading = key;
      this._uploadError = undefined;
      this.requestUpdate();
      this._resolvePicture(items[0])
        .then((r) => set(r.url))
        .catch((err: Error) => (this._uploadError = { key, text: err.message }))
        .finally(() => {
          this._uploading = "";
          this.requestUpdate();
        });
    };
    return html`<div class="pic-field" title="Drop a picture here to use it"
      @dragover=${(e: DragEvent) => mayHoldPicture(e.dataTransfer) && (e.preventDefault(), e.stopPropagation())} @drop=${drop}>
      <label>${label} <input type="text" .value=${url} placeholder=${placeholder}
        @change=${(e: Event) => set((e.target as HTMLInputElement).value.trim())} /></label>
      <label class="upload-btn" title="Upload a picture from this device to Home Assistant">
        ${this._uploading === key ? "Uploading…" : "⤒ Upload"}
        <input type="file" accept="image/*" hidden @change=${pick} />
      </label>
      <button class="upload-btn" title="Use a picture from an entity, like album art" @click=${() => {
        this._picEntity = this._picEntity?.key === key ? undefined : { key, entity: /\{\{\s*([\w]+\.[\w]+)/.exec(url)?.[1] ?? "" };
      }}>◉ From entity</button>
    </div>${this._uploadError?.key === key ? html`<div class="upload-error">${this._uploadError.text}</div>` : nothing}
    ${this._picEntity?.key === key ? this._picEntityPicker(url, set) : nothing}
    ${url.includes("{{") ? html`<div class="muted">Now: ${renderTemplate(url, this._hass) || "(no picture right now)"}</div>` : nothing}`;
  }

  /** Entity + value picker that sets a picture URL to a live value, such as a media player's entity_picture. */
  private _picEntityPicker(url: string, set: (url: string) => void): TemplateResult {
    const pe = this._picEntity!;
    const attr = /\{\{\s*[\w]+\.[\w]+\.(\w+)/.exec(url)?.[1] ?? "";
    const opts = valueOptions(this._hass, pe.entity);
    return html`<div class="pic-entity">
      ${this._entityField("Entity", pe.entity, (id) => {
        this._picEntity = { ...pe, entity: id };
        const st = this._hass?.states?.[id];
        if (st && "entity_picture" in (st.attributes ?? {})) set(`{{ ${id}.entity_picture }}`);
        else this.requestUpdate();
      }, undefined, "media_player.living_room")}
      <label>Value <select ?disabled=${!pe.entity} @change=${(e: Event) => {
        const a = (e.target as HTMLSelectElement).value;
        set(`{{ ${pe.entity}${a ? `.${a}` : ""} }}`);
      }}>
        <option value="" disabled ?selected=${!url.includes("{{")}>Pick the value that holds the picture…</option>
        ${opts.map(([k, t]) => html`<option value=${k} ?selected=${url.includes("{{") && attr === k && k !== ""}>${t}</option>`)}
      </select></label>
      <div class="muted">Album art is usually <b>entity_picture</b>. The picture changes when the value does.</div>
    </div>`;
  }

  private _renderControlEditor(i: number, l: LayerConfig): TemplateResult {
    const c = l.control!;
    const set = (p: Partial<ControlConfig>) => {
      const next: Record<string, unknown> = { ...c, ...p };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      this._patchLayer(i, { control: next as unknown as ControlConfig });
    };
    const st = this._hass?.states?.[c.entity];
    const t = controlTarget(c, st, () => undefined);
    const ty = c.type;
    const okDomains =
      ty === "toggle" ? ["light", "switch", "fan", "input_boolean", "lock", "automation", "siren", "humidifier", "media_player", "cover", "valve", "remote", "climate", "water_heater", "vacuum"]
      : ty === "slider" || ty === "knob" || ty === "stepper" ? ["light", "fan", "cover", "media_player", "climate", "water_heater", "input_number", "number", "humidifier", "valve"]
      : ty === "button" ? ["light", "switch", "fan", "cover", "media_player", "input_boolean", "lock", "automation", "script", "scene", "button", "input_button", "siren", "humidifier", "climate", "vacuum"]
      : ty === "select" ? ["input_select", "select", "climate", "fan", "media_player", "light", "humidifier", "water_heater"]
      : ty === "gauge" ? ["sensor", "counter", "input_number", "number", "light", "fan", "cover", "media_player", "climate", "water_heater"]
      : ["light", "fan", "cover", "media_player", "climate", "water_heater", "input_number", "number", "switch", "input_boolean", "lock", "automation", "script", "siren", "humidifier"];
    const styles = CONTROL_STYLES[ty] ?? [];
    const valued = ty === "slider" || ty === "knob" || ty === "stepper" || ty === "gauge";
    const ch = ty === "select" ? controlChoices(c, st, () => undefined) : undefined;
    const a = c.action;
    const setAction = (patch: Partial<ActionConfig> | undefined) => {
      if (!patch) return set({ action: undefined });
      const next: Record<string, unknown> = { ...(a ?? {}), ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      set({ action: next as unknown as ActionConfig });
    };
    return html`<div class="section">
      <div class="grid2">
        <label>Kind <select @change=${(e: Event) => set({ type: (e.target as HTMLSelectElement).value as ControlConfig["type"], style: undefined })}>
          ${[["slider", "Slider"], ["knob", "Knob (arc)"], ["toggle", "Toggle"], ["button", "Button"], ["stepper", "Stepper (− +)"], ["select", "Choice"], ["gauge", "Gauge (shows a value)"]].map(
            ([k, n]) => html`<option value=${k} ?selected=${ty === k}>${n}</option>`,
          )}
        </select></label>
        <label>Style <select @change=${(e: Event) => {
          const v = (e.target as HTMLSelectElement).value;
          set({ style: v === styles[0]?.[0] ? undefined : v });
        }}>
          ${styles.map(([k, n]) => html`<option value=${k} ?selected=${(c.style ?? styles[0]?.[0]) === k}>${n}</option>`)}
        </select></label>
      </div>
      ${this._deviceField(i)}
      ${this._entityField(ty === "button" ? "Entity (optional with an action)" : "Entity", c.entity, (id) => set({ entity: id }), okDomains,
        ty === "gauge" ? "sensor.lounge_temperature" : ty === "select" ? "input_select.mode" : "light.lounge", this._deviceEntities(i))}
      <div class="muted">${{ toggle: "Shows things that switch on and off.", slider: "Shows things with a level: brightness, volume, position, temperature.", knob: "Shows things with a level: brightness, volume, position, temperature.", stepper: "Shows things with a level you step up and down.", button: "Shows things you can press, switch or run.", select: "Shows things with a list of choices.", gauge: "Shows things with a reading or level." }[ty] ?? ""}</div>
      ${t && valued
        ? html`<div class="muted">${ty === "gauge" ? "Shows" : "Changes"} ${{ light: "brightness", fan: "speed", cover: "position", media_player: "volume", climate: "target temperature", water_heater: "temperature", input_number: "the number", number: "the number", sensor: "the reading", counter: "the count" }[c.entity.split(".")[0]] ?? "on and off"} · now ${Math.round(t.value * 10) / 10}${t.unit} (${t.min} to ${t.max})</div>`
        : nothing}
      ${ty !== "select"
        ? html`${this._iconField(c.icon, (v) => set({ icon: v || undefined }))}
            <label class="check"><input type="checkbox" .checked=${!!c.icon_only}
              @change=${(e: Event) => set({ icon_only: (e.target as HTMLInputElement).checked || undefined })} />
              Icon only (no words or numbers)</label>
            ${c.icon_only && !c.icon ? html`<div class="muted">Pick an icon above to show in their place.</div>` : nothing}`
        : nothing}
      ${ty === "button"
        ? html`<div class="grid2">
            <label>Text <input type="text" .value=${c.text ?? ""} placeholder=${st ? String(st.attributes?.friendly_name ?? "") : "Goodnight"}
              @change=${(e: Event) => set({ text: (e.target as HTMLInputElement).value })} /></label>
          </div>
          ${this._actionWhere("When tapped", a, (v) => set({ action: v }))}
          ${a?.action === "layer-card"
            ? this._localActionEditor(a, (v) => set({ action: v }))
            : haSelectorReady() && this._hass
            ? this._haAction("When tapped", a, (v) => set({ action: v }), "Leave empty for the default: toggle, run the scene or script, or press.")
            : html`<label>When tapped <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            setAction(v === "default" ? undefined : { action: v as ActionConfig["action"] });
          }}>
            ${[["default", "Default: toggle, run the scene or script, or press"], ["toggle", "Toggle"], ["more-info", "Show more info"], ["navigate", "Go to a view"], ["url", "Open a web address"], ["perform-action", "Run an action or script"], ["assist", "Open Assist"]].map(
              ([v, n]) => html`<option value=${v} ?selected=${(a?.action ?? "default") === v}>${n}</option>`,
            )}
          </select></label>
          ${a?.action === "navigate" ? html`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${a.navigation_path ?? ""} @change=${(e: Event) => setAction({ navigation_path: (e.target as HTMLInputElement).value.trim() })} /></label>` : nothing}
          ${a?.action === "url" ? html`<label>Web address <input type="text" placeholder="https://…" .value=${a.url_path ?? ""} @change=${(e: Event) => setAction({ url_path: (e.target as HTMLInputElement).value.trim() })} /></label>` : nothing}
          ${a?.action === "perform-action" || a?.action === "call-service" ? this._actionPicker(a, setAction, c.entity) : nothing}`}`
        : nothing}
      ${ty === "select" && ch
        ? html`<div class="muted">Options: ${ch.options.length ? ch.options.join(", ") : "none (this kind of entity has nothing to pick)"}</div>
            <label>Only show <input type="text" .value=${(c.options ?? []).join(", ")} placeholder="all of them, or a list like heat, cool, off"
              @change=${(e: Event) => {
                const v = (e.target as HTMLInputElement).value.split(",").map((x) => x.trim()).filter(Boolean);
                set({ options: v.length ? v : undefined });
              }} /></label>`
        : nothing}
      ${ty === "slider" || (ty === "gauge" && (c.style ?? "bar") === "bar")
        ? html`<label class="check"><input type="checkbox" .checked=${!!c.vertical} @change=${(e: Event) => set({ vertical: (e.target as HTMLInputElement).checked || undefined })} /> Up and down</label>`
        : nothing}
      ${ty === "knob" && !["ring", "dial"].includes(c.style ?? "")
        ? html`${this._range("Arc starts at", Number(c.start_angle ?? 225), 0, 360, 1, "°", (n) => set({ start_angle: n === 225 ? undefined : n }))}
            ${this._range("Arc length", Number(c.sweep ?? 270), 30, 360, 1, "°", (n) => set({ sweep: n === 270 ? undefined : n }))}`
        : nothing}
      ${ty === "slider" || ty === "knob" || (ty === "gauge" && ["ring", "speedometer"].includes(c.style ?? ""))
        ? this._range("Thickness", Number(c.thickness ?? (ty === "knob" ? 10 : c.style === "pill" ? 40 : 8)), 2, 60, 1, "px", (n) => set({ thickness: n }))
        : nothing}
      ${ty === "slider" || ty === "knob" || ty === "gauge"
        ? html`<label class="check"><input type="checkbox" .checked=${ty === "slider" ? !!c.label : c.label !== false}
            @change=${(e: Event) => set({ label: ty === "slider" ? (e.target as HTMLInputElement).checked || undefined : (e.target as HTMLInputElement).checked ? undefined : false })} /> Show the value</label>`
        : nothing}
      ${this._colorField(ty === "toggle" || ty === "button" ? "On colour" : ty === "select" ? "Picked colour" : "Fill colour", c.color, (v) => set({ color: v }))}
      ${this._colorField(ty === "toggle" || ty === "button" ? "Off colour" : ty === "select" || ty === "stepper" ? "Background" : "Track colour", c.track, (v) => set({ track: v }))}
      ${ty === "slider" || ty === "knob" || ty === "toggle" ? this._colorField(ty === "knob" && c.style === "dial" ? "Face colour" : "Handle colour", c.thumb, (v) => set({ thumb: v })) : nothing}
      ${valued && st && (ty === "gauge" || /^(input_number|number|climate|water_heater)\./.test(c.entity))
        ? html`<div class="grid2">
            <label>Lowest <input type="number" .value=${c.min === undefined ? "" : String(c.min)} placeholder=${String(t?.min ?? "")}
              @change=${(e: Event) => set({ min: (e.target as HTMLInputElement).value === "" ? undefined : Number((e.target as HTMLInputElement).value) })} /></label>
            <label>Highest <input type="number" .value=${c.max === undefined ? "" : String(c.max)} placeholder=${String(t?.max ?? "")}
              @change=${(e: Event) => set({ max: (e.target as HTMLInputElement).value === "" ? undefined : Number((e.target as HTMLInputElement).value) })} /></label>
          </div>`
        : nothing}
      ${ty === "stepper"
        ? html`<label>Step <input type="number" .value=${c.step === undefined ? "" : String(c.step)} placeholder=${String(t?.step ?? 1)}
            @change=${(e: Event) => set({ step: (e.target as HTMLInputElement).value === "" ? undefined : Number((e.target as HTMLInputElement).value) })} /></label>`
        : nothing}
      ${this._controlPictures(c, set)}
      <div class="muted">Drawn by the card, so it matches your design: give it effects, rotate it, or clip a picture to it. It works on the dashboard; while editing, dragging moves the layer.</div>
    </div>`;
  }

  /** The parts of a control that can show a picture, for its type and style. */
  static controlParts(c: ControlConfig): [string, string][] {
    const all = CONTROL_PARTS[c.type] ?? [];
    const st = c.style ?? CONTROL_STYLES[c.type]?.[0]?.[0];
    return all.filter(([k]) => {
      if (c.type === "gauge") return k === "face" || (k === "needle" ? st === "ring" || st === "speedometer" : st === "bar" || st === "battery");
      if (c.type === "select" && st === "dropdown") return false;
      if (c.type === "slider" && k === "thumb") return st !== "flat" && st !== "pill";
      if (c.type === "knob" && k === "thumb") return st !== "ring" && st !== "segments";
      return true;
    });
  }

  /** Pictures for a control's parts: drop one on a field (or on the part on the canvas) or upload it. */
  private _controlPictures(c: ControlConfig, set: (p: Partial<ControlConfig>) => void): TemplateResult {
    const parts = LayerCardEditor.controlParts(c);
    if (!parts.length) return html``;
    const im = c.images ?? {};
    const n = parts.filter(([k]) => im[k]).length;
    const setImg = (k: string, u: string) => {
      const next = { ...im, [k]: u || undefined } as Record<string, string | undefined>;
      for (const key of Object.keys(next)) if (!next[key]) delete next[key];
      set({ images: Object.keys(next).length ? (next as Record<string, string>) : undefined });
    };
    const handle = (c.type === "slider" || c.type === "knob") && im.thumb;
    return html`<details class="section" ?open=${n > 0}>
      <summary>Pictures ${n ? html`<span class="badge">${n}</span>` : nothing}</summary>
      <div class="muted">Use your own pictures for the parts of this control. Drop a picture on a field below, or drag it onto the part on the canvas.
        Pictures that turn (knob, needle) should point straight up.</div>
      ${parts.map(([k, label]) => html`<div class="part-pic">
        ${this._pictureField(label, im[k] ?? "", "No picture: drawn by the card", (u) => setImg(k, u))}
        ${im[k] ? html`<button class="upload-btn" title="Go back to the drawn ${label.toLowerCase()}" @click=${() => setImg(k, "")}>✕ Remove</button>` : nothing}
      </div>`)}
      ${handle ? this._range("Handle picture size", Math.round((c.image_size ?? 0) * 100), 0, 100, 1, "%", (v) => set({ image_size: v ? v / 100 : undefined })) : nothing}
    </details>`;
  }

  /** Uploads to Home Assistant media and returns its media-source address. */
  private async _uploadMedia(file: File): Promise<string> {
    const h = this._hass as unknown as { fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response> } | undefined;
    if (!h?.fetchWithAuth) throw new Error("Uploading needs Home Assistant");
    const body = new FormData();
    body.append("media_content_id", "media-source://media_source/local/.");
    body.append("file", file);
    const r = await h.fetchWithAuth("/api/media_source/local_source/upload", { method: "POST", body });
    if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? "Only admins can upload media" : r.status === 413 ? "That file is too big" : `Upload failed (${r.status})`);
    const { media_content_id } = (await r.json()) as { media_content_id: string };
    return media_content_id;
  }

  /** Settings for a video: the video layer's and video backgrounds'. */
  private _videoFields(v: VideoConfig, set: (v: VideoConfig) => void, key: string): TemplateResult {
    const kind = videoKind(v);
    const put = (p: Partial<VideoConfig>) => {
      const next: Record<string, unknown> = { ...v, ...p };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      set(next as VideoConfig);
    };
    const pick = (e: Event) => {
      const input = e.target as HTMLInputElement;
      const file = input.files?.[0];
      input.value = "";
      if (!file) return;
      this._uploading = key;
      this._uploadError = undefined;
      this.requestUpdate();
      this._uploadMedia(file)
        .then((id) => put({ source: "url", url: id }))
        .catch((err: Error) => (this._uploadError = { key, text: err.message }))
        .finally(() => {
          this._uploading = "";
          this.requestUpdate();
        });
    };
    const cams = this._entityIds().filter((id) => id.startsWith("camera."));
    return html`
      <label>Video from <select @change=${(e: Event) => put({ source: (e.target as HTMLSelectElement).value as VideoConfig["source"], url: undefined, entity: undefined })}>
        ${[["url", "A file or link (mp4, webm)"], ["youtube", "YouTube"], ["camera", "A camera in Home Assistant (RTSP too)"], ["webrtc", "A WebRTC / go2rtc stream"]].map(
          ([k, t]) => html`<option value=${k} ?selected=${kind === k}>${t}</option>`,
        )}
      </select></label>
      ${kind === "camera"
        ? html`${haSelector(this._hass, entitySelector(["camera"]), v.entity || undefined, (id) => put({ entity: typeof id === "string" ? id : undefined }), {
              label: "Camera",
              fallback: () => html`<label>Camera <select @change=${(e: Event) => put({ entity: (e.target as HTMLSelectElement).value })}>
              <option value="" ?selected=${!v.entity}>Pick a camera…</option>
              ${cams.map((id) => html`<option value=${id} ?selected=${v.entity === id}>${(this._hass?.states?.[id]?.attributes?.friendly_name as string) ?? id}</option>`)}
            </select></label>`,
            })}
            <div class="muted">Uses Home Assistant's own live stream for the camera. RTSP cameras work this way: add them to Home Assistant (or go2rtc) first, since browsers can't play rtsp:// links.</div>`
        : html`<div class="pic-field">
            <label>${kind === "youtube" ? "YouTube link" : kind === "webrtc" ? "Stream name or page address" : "Video address"}
              <input type="text" .value=${v.url ?? ""} placeholder=${kind === "youtube" ? "https://youtu.be/…" : kind === "webrtc" ? "driveway, or http://go2rtc:1984/stream.html?src=front" : "/local/clip.mp4, https://… or {{ sensor.x.url }}"}
                @change=${(e: Event) => put({ url: (e.target as HTMLInputElement).value.trim() })} /></label>
            ${kind === "url"
              ? html`<label class="upload-btn" title="Upload a video into Home Assistant's media (Media → My media)">
                  ${this._uploading === key ? "Uploading…" : "⤒ Upload"}<input type="file" accept="video/*" hidden @change=${pick} /></label>`
              : nothing}
          </div>
          ${this._uploadError?.key === key ? html`<div class="upload-error">${this._uploadError.text}</div>` : nothing}
          ${kind === "url" ? html`<div class="muted">Transparent webm videos keep their see-through parts. {{ }} values work, like a picture's address.</div>` : nothing}
          ${kind === "webrtc"
            ? html`<div class="muted">A go2rtc stream name (like driveway) plays through the WebRTC Camera card (HACS), straight into the page: the fastest way. A page address plays in a frame.</div>
                ${isStreamName(v.url ?? "")
                  ? html`<label>Connect with <select @change=${(e: Event) => put({ mode: (e.target as HTMLSelectElement).value || undefined })}>
                      ${[["", "Best available (WebRTC, then MSE…)"], ["webrtc", "WebRTC (lowest delay)"], ["mse", "MSE (steady, light)"], ["hls", "HLS (works everywhere, slower)"], ["mjpeg", "MJPEG (pictures)"]].map(
                        ([k, t]) => html`<option value=${k} ?selected=${(v.mode ?? "") === k}>${t}</option>`)}
                    </select></label>`
                  : nothing}`
            : nothing}
          ${kind === "youtube" ? html`<div class="muted">Plays muted unless Sound is on (browsers only autoplay muted video). YouTube plays in a frame, so effects that need the video's own pixels (green screen) don't apply.</div>` : nothing}`}
      <div class="grid2">
        ${kind === "url" || kind === "youtube"
          ? html`<label class="check"><input type="checkbox" .checked=${v.loop !== false} @change=${(e: Event) => put({ loop: (e.target as HTMLInputElement).checked ? undefined : false })} /> Loop</label>`
          : nothing}
        ${kind !== "webrtc" || isStreamName(v.url ?? "")
          ? html`<label class="check"><input type="checkbox" .checked=${!!v.sound} @change=${(e: Event) => put({ sound: (e.target as HTMLInputElement).checked || undefined })} /> Sound</label>`
          : nothing}
        <label class="check"><input type="checkbox" .checked=${!!v.controls} @change=${(e: Event) => put({ controls: (e.target as HTMLInputElement).checked || undefined })} /> Show controls</label>
        ${kind === "camera" || kind === "webrtc"
          ? html`<label class="check" title="Off: the stream stops 5 seconds after the layer hides and starts again when it shows"><input type="checkbox" .checked=${!!v.keep_streaming}
              @change=${(e: Event) => put({ keep_streaming: (e.target as HTMLInputElement).checked || undefined })} /> Keep streaming while hidden</label>`
          : nothing}
        ${kind === "camera" || kind === "webrtc" || kind === "youtube"
          ? html`<label class="check" title="Lighter for wall tablets: the stream connects only when someone taps it"><input type="checkbox" class="still-tap-opt" .checked=${!!v.still_until_tap}
              @change=${(e: Event) => put({ still_until_tap: (e.target as HTMLInputElement).checked || undefined })} /> Still picture until tapped</label>`
          : nothing}
        ${kind === "url"
          ? html`<label class="check"><input type="checkbox" .checked=${v.tap === "toggle"} @change=${(e: Event) => put({ tap: (e.target as HTMLInputElement).checked ? "toggle" : undefined })} /> Tap to play or pause</label>`
          : nothing}
      </div>
      <div class="grid2">
        <label>Fit <select @change=${(e: Event) => put({ fit: (e.target as HTMLSelectElement).value as "cover" })}>
          ${[["cover", "Fill (crop)"], ["contain", "Whole video"], ["stretch", "Stretch"]].map(([k, t]) => html`<option value=${k} ?selected=${(v.fit ?? "cover") === k}>${t}</option>`)}
        </select></label>
        ${kind === "url"
          ? html`<label>Speed <select @change=${(e: Event) => put({ speed: Number((e.target as HTMLSelectElement).value) === 1 ? undefined : Number((e.target as HTMLSelectElement).value) })}>
              ${[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((n) => html`<option value=${n} ?selected=${(v.speed ?? 1) === n}>${n}×</option>`)}
            </select></label>`
          : nothing}
      </div>
      ${kind === "url" || kind === "youtube"
        ? html`<div class="grid2">
            <label>Start at (s) <input type="number" min="0" step="0.1" .value=${v.start ? String(v.start) : ""} placeholder="0"
              @change=${(e: Event) => put({ start: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
            <label>Stop at (s) <input type="number" min="0" step="0.1" .value=${v.end ? String(v.end) : ""} placeholder="the end"
              @change=${(e: Event) => put({ end: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
          </div>`
        : nothing}
      ${kind === "url" ? this._pictureField("Poster (shows before it plays)", v.poster ?? "", "optional", (u) => put({ poster: u || undefined })) : nothing}
      ${kind === "url" || kind === "camera"
        ? html`<div class="grid2">
            <label>Green screen <select @change=${(e: Event) => {
              const c = (e.target as HTMLSelectElement).value as "green" | "none";
              put({ chroma: c === "none" ? undefined : { ...(v.chroma ?? {}), color: c } });
            }}>
              ${[["none", "Off"], ["green", "Remove green"], ["blue", "Remove blue"], ["red", "Remove red"]].map(([k, t]) => html`<option value=${k} ?selected=${(v.chroma?.color ?? "none") === k}>${t}</option>`)}
            </select></label>
            ${v.chroma?.color ? this._range("Strength", Number(v.chroma.strength ?? 4), 1, 12, 0.5, "", (n) => put({ chroma: { ...v.chroma, strength: n } })) : html`<span></span>`}
          </div>`
        : nothing}
      <details class="sub" ?open=${!!v.play_when?.length}>
        <summary>Play only when ${v.play_when?.length ? html`<span class="badge">${v.play_when.length}</span>` : nothing}</summary>
        <div class="muted">For example only while the TV is on, or when motion is seen. Otherwise it pauses. Videos also pause while off screen.</div>
        ${this._conditionsEditor(v.play_when ?? [], (w) => put({ play_when: w.length ? w : undefined }))}
      </details>`;
  }

  private _renderPictureEditor(i: number, l: LayerConfig): TemplateResult {
    const pc = l.picture ?? { url: "" };
    const set = (patch: Partial<typeof pc>) => this._patchLayer(i, { picture: { ...pc, ...patch } });
    return html`<div class="section">
      ${this._pictureField("Picture", pc.url, "/local/logo.png or https://…", (url) => set({ url }))}
      ${pc.url && !pc.url.includes("{{")
        ? html`<button class="upload-btn bg-remove-btn" title="Cut the picture out of its background" @click=${() => this._openBgRemove(i)}>✂ Remove background</button>`
        : nothing}
      <div class="muted">Transparent PNGs, SVGs and GIFs keep their see-through parts, so shadows, glows and strokes follow the picture's outline.</div>
      ${this._entityField("Fade in with", pc.fade_with, (id) => set({ fade_with: id || undefined }),
        ["light", "switch", "fan", "cover", "media_player", "input_boolean", "binary_sensor"], "always shown (or pick a light)")}
      ${pc.fade_with
        ? html`<div class="muted">Light-on photo: take one photo of the room with this light on and one with it off (same spot, same zoom). Use the off photo as the background and this one here. It fades in with the light's brightness.</div>`
        : nothing}
      <div class="grid2">
        <label>Fit <select @change=${(e: Event) => set({ fit: (e.target as HTMLSelectElement).value as "contain" })}>
          ${[["contain", "Whole picture"], ["cover", "Fill (crop)"], ["stretch", "Stretch"]].map(([v, t]) => html`<option value=${v} ?selected=${(pc.fit ?? "contain") === v}>${t}</option>`)}
        </select></label>
        <label>Position <select @change=${(e: Event) => set({ position: (e.target as HTMLSelectElement).value })}>
          ${["center", "top", "bottom", "left", "right", "top left", "top right", "bottom left", "bottom right"].map((v) => html`<option value=${v} ?selected=${(pc.position ?? "center") === v}>${v}</option>`)}
        </select></label>
      </div>
      <label class="check"><input type="checkbox" class="pic-trim" .checked=${!!pc.trim}
        @change=${(e: Event) => set({ trim: (e.target as HTMLInputElement).checked || undefined })} /> Crop to content on every change</label>
      ${pc.trim
        ? html`<div class="muted">Each new picture has its see-through edges cut off, then Fit and Position place it in the box. Works for pictures from Home Assistant (entity pictures, /local) and sites that allow it; others show uncropped.</div>`
        : nothing}
      ${this._refreshField(pc as never, (img) => set({ refresh: (img as { refresh?: number }).refresh }))}
    </div>
    <details class="section recolor" ?open=${!!(pc.hue || pc.saturation || pc.lightness || pc.tint)}>
      <summary>Recolour</summary>
      ${this._range("Hue", Number(pc.hue ?? 0), -180, 180, 1, "°", (n) => set({ hue: n || undefined }))}
      ${this._range("Saturation", Number(pc.saturation ?? 0), -100, 100, 1, "%", (n) => set({ saturation: n || undefined }))}
      ${this._range("Lightness", Number(pc.lightness ?? 0), -100, 100, 1, "%", (n) => set({ lightness: n || undefined }))}
      <div class="row">
        <label class="check"><input type="checkbox" .checked=${pc.tint === "theme"}
          @change=${(e: Event) => set({ tint: (e.target as HTMLInputElement).checked ? "theme" : undefined })} /> Match theme colour</label>
      </div>
      ${pc.tint !== "theme" ? this._colorField("Tint", pc.tint, (v) => set({ tint: v || undefined })) : nothing}
      ${pc.tint ? this._range("Tint strength", Number(pc.tint_amount ?? 1), 0, 1, 0.01, "", (n) => set({ tint_amount: n === 1 ? undefined : n })) : nothing}
      ${pc.hue || pc.saturation || pc.lightness || pc.tint
        ? html`<button class="link" @click=${() => set({ hue: undefined, saturation: undefined, lightness: undefined, tint: undefined, tint_amount: undefined })}>Reset colours</button>`
        : nothing}
    </details>`;
  }

  // ---------- Analyze card ----------

  /** Parts found in a card layer by Analyze, for layer `index`. */
  private _analysis?: { index: number; parts: FoundPart[]; missing: number[] };
  private _missChecked = -1;
  private _hl?: { left: number; top: number; width: number; height: number };

  private _childOf(i: number): HTMLElement | undefined {
    return workspaceCard()?.childCard?.(i);
  }

  private _analyze(i: number): void {
    const el = this._childOf(i);
    if (!el) {
      this._note = "Open the workspace canvas to analyze a card";
      return;
    }
    let parts: FoundPart[] = [];
    try {
      parts = findParts(el);
    } catch {
      parts = [];
    }
    const missing = workspaceCard()?.tweaksMissing?.(i) ?? [];
    this._analysis = { index: i, parts, missing };
    this.requestUpdate();
  }

  private _setTweaks(i: number, parts: PartTweak[], off?: boolean): void {
    const l = this._layers[i];
    const keep = parts.filter((t) => t.hide || t.color || t.scale || t.size || t.font || t.dx || t.dy || (typeof t.opacity === "number" && t.opacity !== 1));
    this._patchLayer(i, { analyze: keep.length || off ? { ...(keep.length ? { parts: keep } : {}), ...(off ? { off: true } : {}) } : undefined } as Partial<LayerConfig>);
    if (l) this.updateComplete.then(() => setTimeout(() => this._refreshMissing(i), 400));
  }

  private _refreshMissing(i: number): void {
    if (this._analysis?.index === i) this._analysis = { ...this._analysis, missing: workspaceCard()?.tweaksMissing?.(i) ?? [] };
    this.requestUpdate();
  }

  private _tweak(i: number, p: { path: string[]; kind: PartKind; label: string }, patch: Partial<PartTweak>): void {
    const list = [...(this._layers[i]?.analyze?.parts ?? [])];
    const key = JSON.stringify(p.path);
    const k = list.findIndex((t) => JSON.stringify(t.path) === key);
    const next: PartTweak = { ...(k >= 0 ? list[k] : { path: p.path, kind: p.kind, label: p.label }), ...patch };
    for (const f of Object.keys(next) as (keyof PartTweak)[]) if (next[f] === undefined || next[f] === "") delete next[f];
    if (k >= 0) list[k] = next;
    else list.push(next);
    this._setTweaks(i, list, this._layers[i]?.analyze?.off);
  }

  private _highlight(el: HTMLElement | undefined): void {
    const r = el?.getBoundingClientRect();
    this._hl = r && r.width ? { left: r.left, top: r.top, width: r.width, height: r.height } : undefined;
    this.requestUpdate();
  }

  /** The entity a card layer is about. */
  private _cardEntity(l: LayerConfig): string | undefined {
    const c = l.card as { entity?: string } | undefined;
    return (typeof c?.entity === "string" && c.entity) || (typeof l.entity === "string" ? l.entity : undefined) || entitiesIn(l.card ?? {})[0];
  }

  /** Native layers made from parts of a card, placed where they show, and hidden in the card. */
  private _pullOut(i: number, parts: FoundPart[]): void {
    const l = this._layers[i];
    const wc = workspaceCard();
    const layerEl = wc?.shadowRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`) as HTMLElement | null;
    const r = bus().rects[i];
    const { width: W, height: H } = bus().canvas;
    if (!l || !layerEl || !r?.width || !W || !H) {
      this._note = "Can't measure the card right now";
      return;
    }
    const L = layerEl.getBoundingClientRect();
    const k = r.width / (L.width || 1);
    const ent = this._cardEntity(l);
    const pc = (v: number, of: number) => Math.round((v / of) * 1000) / 10;
    const made: LayerConfig[] = [];
    const pulled: FoundPart[] = [];
    const base = l.name ?? "Card";
    for (const p of parts) {
      const P = p.el.getBoundingClientRect();
      if (!P.width || !P.height) continue;
      const box = {
        x: pc(r.left + (P.left - L.left) * k, W),
        y: pc(r.top + (P.top - L.top) * k, H),
        width: pc(P.width * k, W),
        height: pc(P.height * k, H),
        ...(l.parent ? { parent: l.parent } : {}),
      };
      const cs = getComputedStyle(p.el);
      let made1: LayerConfig | undefined;
      if (p.kind === "icon") {
        const icon = p.el.getAttribute("icon") ?? (p.el as unknown as { icon?: string }).icon ?? (ent ? String(this._hass?.states?.[ent]?.attributes?.icon ?? "") : "");
        made1 = { name: `${base} icon`, control: { type: "button", ...(ent ? { entity: ent } : {}), ...(icon ? { icon } : {}), icon_only: true }, ...box } as LayerConfig;
      } else if (p.kind === "toggle" && ent) made1 = { name: `${base} toggle`, control: { type: "toggle", entity: ent }, ...box } as LayerConfig;
      else if (p.kind === "slider" && ent) made1 = { name: `${base} slider`, control: { type: "slider", entity: ent }, ...box } as LayerConfig;
      else if (p.kind === "button") made1 = { name: `${base} button`, control: { type: "button", ...(ent ? { entity: ent } : {}), text: p.label }, ...box } as LayerConfig;
      else if (p.kind === "picture") {
        const src = (p.el as HTMLImageElement).currentSrc || (p.el as HTMLImageElement).src;
        if (src) made1 = { name: `${base} picture`, picture: { url: src, fit: "contain" }, ...box } as LayerConfig;
      } else if (p.kind === "background") {
        const fill = cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)" ? cs.backgroundColor : "var(--ha-card-background, var(--card-background-color))";
        made1 = { name: `${base} background`, shape: { type: "rectangle", fill, radius: parseFloat(cs.borderTopLeftRadius) || 12 }, ...box } as LayerConfig;
      } else if (p.kind === "text") {
        const text = (p.el.textContent ?? "").replace(/\s+/g, " ").trim();
        const st = ent ? this._hass?.states?.[ent] : undefined;
        const friendly = String(st?.attributes?.friendly_name ?? "");
        const hint = `${p.el.tagName} ${p.el.className}`.toLowerCase();
        const content = ent && friendly && text === friendly
          ? `{{ ${ent}.friendly_name }}`
          : ent && st && (text.includes(String(st.state)) || /state|secondary|value/.test(hint))
            ? `{{ ${ent} | unit }}`
            : text;
        made1 = {
          name: `${base} ${text.slice(0, 16) || "text"}`,
          text: { content, size: Math.round(parseFloat(cs.fontSize) || 14), weight: Number(cs.fontWeight) || undefined, color: cs.color, font: cs.fontFamily.split(",")[0].replace(/["']/g, "") || undefined },
          ...box,
          width: pc(Math.max(P.width * k * 1.15, P.width * k + 8), W),
        } as LayerConfig;
      }
      if (made1) {
        made.push(clean(made1));
        pulled.push(p);
      }
    }
    if (!made.length) {
      this._note = "Nothing here can become a layer of its own";
      return;
    }
    // The pulled-out parts are hidden in the card, so they don't show twice.
    const tweaks = [...(l.analyze?.parts ?? [])];
    for (const p of pulled.filter((x) => x.kind !== "background")) {
      const key = JSON.stringify(p.path);
      const k2 = tweaks.findIndex((t) => JSON.stringify(t.path) === key);
      if (k2 >= 0) tweaks[k2] = { ...tweaks[k2], hide: true };
      else tweaks.push({ path: p.path, kind: p.kind, label: p.label, hide: true });
    }
    const layers = [...this._layers];
    layers[i] = clean({ ...l, analyze: { parts: tweaks } } as LayerConfig);
    layers.splice(i + 1, 0, ...made);
    this._setLayers(layers);
    const picked = made.map((_, n) => i + 1 + n);
    this._setMulti(picked.length > 1 ? picked : []);
    this._select(picked[picked.length - 1]);
    this._note = `Pulled out ${made.length} part${made.length > 1 ? "s" : ""} as layers`;
    this._analysis = undefined;
  }

  private _renderAnalyze(i: number, l: LayerConfig): TemplateResult {
    const a = this._analysis?.index === i ? this._analysis : undefined;
    const cfg = l.analyze;
    const tweaks = cfg?.parts ?? [];
    const missing = a?.missing ?? [];
    const tweakOf = (path: string[]) => tweaks.find((t) => JSON.stringify(t.path) === JSON.stringify(path));
    const icons: Record<PartKind, string> = { background: "▭", icon: "◉", text: "T", toggle: "⏻", slider: "━", button: "▢", picture: "🖼" };
    const failed = !cfg?.off && missing.length > 0;
    return html`<details class="section analyze" ?open=${!!a || !!tweaks.length}>
      <summary>🔍 Analyze card <span class="muted">tweak or split its parts</span></summary>
      ${cfg?.off
        ? html`<div class="an-note">Tweaks are off: the card shows as normal.
            <button @click=${() => this._setTweaks(i, tweaks, false)}>Turn tweaks back on</button></div>`
        : nothing}
      ${failed
        ? html`<div class="an-note warn">
            <div>⚠ ${missing.length} tweak${missing.length > 1 ? "s" : ""} no longer match${missing.length > 1 ? "" : "es"} this card (Home Assistant may have changed it). The dashboard shows the card normally with the rest.</div>
            <div class="row wrap">
              <button title="Turn all tweaks off" @click=${() => this._setTweaks(i, tweaks, true)}>Show as normal</button>
              <button title="Look for the parts again" @click=${() => this._analyze(i)}>Try again</button>
              <button title="Forget the tweaks that no longer match" @click=${() => this._setTweaks(i, tweaks.filter((_, k) => !missing.includes(k)))}>Keep matching tweaks</button>
              <button title="Make native layers from what the card shows now" @click=${() => {
                this._analyze(i);
                const parts = this._analysis?.parts ?? [];
                if (parts.length) this._pullOut(i, parts.filter((p) => p.kind !== "background"));
              }}>Pull out as layers</button>
            </div>
          </div>`
        : nothing}
      <div class="row wrap">
        <button @click=${() => this._analyze(i)}>${a ? "↻ Analyze again" : "🔍 Analyze"}</button>
        ${a?.parts.length
          ? html`<button title="Turn every part into a layer of its own, in the same place; the card stays behind as the background" @click=${() => this._pullOut(i, a.parts.filter((p) => p.kind !== "background"))}>✂ Split whole card</button>`
          : nothing}
      </div>
      ${a && !a.parts.length ? html`<div class="muted">No parts found. Some cards draw on a canvas or load slowly: try again in a moment.</div>` : nothing}
      ${a?.parts.length
        ? html`<div class="an-list" @pointerleave=${() => this._highlight(undefined)}>
            ${a.parts.map((p) => {
              const t = tweakOf(p.path) ?? ({} as Partial<PartTweak>);
              const set = (patch: Partial<PartTweak>) => this._tweak(i, p, patch);
              return html`<div class="an-part ${t.hide ? "hidden" : ""}" @pointerenter=${() => this._highlight(locate(this._childOf(i)!, p.path) ?? p.el)}>
                <div class="an-head">
                  <span class="an-kind" title=${p.kind}>${icons[p.kind]}</span>
                  <span class="an-label" title=${p.path.join(" ⟩ ")}>${p.label}</span>
                  <label class="check" title="Hide this part"><input type="checkbox" .checked=${!!t.hide} @change=${(e: Event) => set({ hide: (e.target as HTMLInputElement).checked || undefined })} /> Hide</label>
                  ${p.kind !== "background" ? html`<button class="link" title="Make this a layer of its own, on the same entity" @click=${() => this._pullOut(i, [p])}>Pull out</button>` : nothing}
                </div>
                ${t.hide
                  ? nothing
                  : html`<div class="an-grid">
                      ${this._colorField(p.kind === "background" ? "Fill" : "Colour", t.color, (v) => set({ color: v || undefined }))}
                      <label>Size % <input type="number" min="10" max="500" .value=${String(t.scale ?? 100)} @change=${(e: Event) => set({ scale: Number((e.target as HTMLInputElement).value) === 100 ? undefined : Number((e.target as HTMLInputElement).value) || undefined })} /></label>
                      <label>Opacity <input type="number" min="0" max="1" step="0.05" .value=${String(t.opacity ?? 1)} @change=${(e: Event) => set({ opacity: Number((e.target as HTMLInputElement).value) === 1 ? undefined : Number((e.target as HTMLInputElement).value) })} /></label>
                      ${p.kind === "text" || p.kind === "icon"
                        ? html`<label>${p.kind === "icon" ? "Icon size" : "Font size"} px <input type="number" min="4" max="300" .value=${t.size ? String(t.size) : ""} placeholder="as is" @change=${(e: Event) => set({ size: Number((e.target as HTMLInputElement).value) || undefined })} /></label>`
                        : nothing}
                      ${p.kind === "text"
                        ? html`<label>Font <input type="text" .value=${t.font ?? ""} placeholder="as is" @change=${(e: Event) => set({ font: (e.target as HTMLInputElement).value.trim() || undefined })} /></label>`
                        : nothing}
                      <label>Nudge x <input type="number" .value=${String(t.dx ?? 0)} @change=${(e: Event) => set({ dx: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
                      <label>Nudge y <input type="number" .value=${String(t.dy ?? 0)} @change=${(e: Event) => set({ dy: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
                    </div>`}
              </div>`;
            })}
          </div>`
        : nothing}
      ${tweaks.length && !a ? html`<div class="muted">${tweaks.length} part${tweaks.length > 1 ? "s" : ""} tweaked. Analyze to change them.</div>` : nothing}
    </details>
    ${this._hl ? html`<div class="an-hl" style="left:${this._hl.left}px;top:${this._hl.top}px;width:${this._hl.width}px;height:${this._hl.height}px"></div>` : nothing}`;
  }

  private _renderCardTab(i: number, l: LayerConfig): TemplateResult {
    if (this._analysis && this._analysis.index !== i) this._analysis = undefined;
    if (this._analysis === undefined && l.analyze?.parts?.length && !l.analyze.off && this._missChecked !== i) {
      // Check once whether saved tweaks still match, so a failure shows without pressing Analyze.
      this._missChecked = i;
      setTimeout(() => {
        const miss = workspaceCard()?.tweaksMissing?.(i) ?? [];
        if (miss.length && !this._analysis) this._analyze(i);
      }, 800);
    }
    return html`${this._renderAnalyze(i, l)}<div class="section">
        <div class="card-type"><b>${l.card?.type}</b></div>
        ${cameraOf(l)
          ? html`<label class="check"><input type="checkbox" .checked=${!!l.live_in_editor}
                @change=${(e: Event) => this._patchLayer(i, { live_in_editor: (e.target as HTMLInputElement).checked || undefined })} />
                Keep live video while editing</label>
              <div class="muted">Camera layers show a still snapshot while you edit and pause when off screen, so editing stays smooth.</div>`
          : nothing}
        <div class="row">
          <button @click=${() => this._openModal({ kind: "change", index: i })}>⇄ Change card…</button>
          <button title="Edit beside a preview at the layer's size" @click=${() => this._openModal({ kind: "card", index: i })}>✎ Big editor with preview…</button>
        </div>
        ${this._popped("content") ? nothing : html`<div class="muted">Short on room? ⤢ pops this out into its own window.</div>`}
      </div>
      ${this._haReady
        ? html`<div class="section card-inline">${this._renderCardEditor(i, l)}</div>
            <details class="section"><summary>Card YAML</summary>
              ${this._yaml(l.card, (v) => v && typeof v === "object" && (v as { type?: string }).type && this._patchLayer(i, { card: v as LayerConfig["card"] }))}
            </details>`
        : html`<div class="section">${this._renderCardEditor(i, l)}</div>`}`;
  }

  private _renderFolderSettings(i: number, l: LayerConfig): TemplateResult {
    const blends = BLEND_MODES;
    return html`<div class="section">
        <label>Folder name <input type="text" .value=${l.name ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { name: (e.target as HTMLInputElement).value || undefined })} /></label>
        <div class="muted">Everything in the folder gets these settings. An adjustment layer in a folder only changes the folder.</div>
      </div>
      <div class="section">
        ${this._range("Opacity", Number(l.opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchLayer(i, { opacity: n === 1 ? undefined : n }))}
        <label>Blend mode
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            this._patchLayer(i, { blend_mode: v === "normal" ? undefined : v });
          }}>${blends.map((b) => html`<option value=${b} ?selected=${(l.blend_mode ?? "normal") === b}>${b.replace("-", " ")}</option>`)}</select>
        </label>
      </div>
      ${this._sec("transform", i, l)}
      ${this._sec("motion", i, l)}
      ${this._sec("effects", i, l)}
      <details class="section" ?open=${!!l.visibility?.length}>
        <summary>Visibility conditions ${l.visibility?.length ? html`<span class="badge">${l.visibility.length}</span>` : nothing}</summary>
        <div class="muted">The whole folder shows only when all of these pass.</div>
        ${this._conditionsEditor(l.visibility ?? [], (v) => this._patchLayer(i, { visibility: v.length ? v : undefined }))}
      </details>`;
  }

  private _renderTextEditor(i: number, l: LayerConfig): TemplateResult {
    const t = l.text!;
    const set = (patch: Partial<NonNullable<LayerConfig["text"]>>) => {
      const next: Record<string, unknown> = { ...t, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      this._patchLayer(i, { text: next as unknown as LayerConfig["text"] });
    };
    const styles = textStyles();
    const isStyle = (st: TextStyle) =>
      Number(t.size ?? 24) === st.size && Number(t.weight ?? 400) === st.weight && (t.font ?? "") === (st.font ?? "");
    const saveStyle = (raw: string) => {
      const name = raw.trim();
      this._styleName = undefined;
      if (!name) return;
      const st: TextStyle = { size: Number(t.size ?? 24), weight: Number(t.weight ?? 400), font: t.font, line_height: t.line_height, letter_spacing: t.letter_spacing };
      savePrefs(this._hass, { text_styles: { ...(prefs().text_styles ?? {}), [name]: st } });
      this._note = `Saved the text style “${name}”: it's on every text layer now.`;
      this.requestUpdate();
    };
    const seg = <T extends string>(cur: T, opts: [T, string, string][], pick: (v: T) => void) =>
      html`<span class="seg">${opts.map(([v, ic, tip]) => html`<button class=${cur === v ? "on" : ""} title=${tip} @click=${() => pick(v)}>${ic}</button>`)}</span>`;
    return html`<div class="section text-tab">
      <div class="style-chips">
        ${Object.entries(styles).map(([name, st]) => html`<button class="chip ${isStyle(st) ? "on" : ""}" title="${st.size}px, weight ${st.weight}${st.font ? `, ${st.font}` : ""}"
          @click=${() => set({ size: st.size, weight: st.weight, font: st.font, line_height: st.line_height, letter_spacing: st.letter_spacing })}>${name}</button>`)}
        ${this._styleName === undefined
          ? html`<button class="chip add" title="Save this layer's size, weight and font as a style for every text layer" @click=${() => (this._styleName = "")}>＋ Save</button>`
          : html`<input class="chip-name" placeholder="Style name, Enter saves" .value=${this._styleName}
              @keydown=${(e: KeyboardEvent) => {
                e.stopPropagation();
                if (e.key === "Enter") saveStyle((e.target as HTMLInputElement).value);
                if (e.key === "Escape") {
                  e.preventDefault();
                  this._styleName = undefined;
                }
              }} @blur=${(e: Event) => saveStyle((e.target as HTMLInputElement).value)} />`}
      </div>
      <layer-card-rte .content=${t.content ?? ""} .hass=${this._hass} .entityIds=${this._entityIds()}
        .baseFont=${t.font} .baseColor=${t.color}
        @content-changed=${(e: CustomEvent<string>) => set({ content: e.detail })}></layer-card-rte>
      <div class="muted">Select words to format just those. ＋ Value inserts a live value from an entity. The settings below are for the whole layer.</div>
      <div class="typo-grid">
        ${this._fontField("Font", t.font, (f) => set({ font: f }))}
        <label>Weight <select @change=${(e: Event) => set({ weight: Number((e.target as HTMLSelectElement).value) })}>
          ${[[100, "Thin"], [300, "Light"], [400, "Regular"], [500, "Medium"], [600, "Semibold"], [700, "Bold"], [900, "Black"]].map(([w, n]) => html`<option value=${w} ?selected=${Number(t.weight ?? 400) === w}>${n}</option>`)}</select></label>
        <label>Size (px) <input type="number" min="4" max="600" .value=${String(t.size ?? 24)} @change=${(e: Event) => set({ size: Math.max(4, Number((e.target as HTMLInputElement).value) || 24) })} /></label>
        <label>Line height <input type="number" min="0.6" max="3" step="0.05" .value=${String(t.line_height ?? 1.2)} @change=${(e: Event) => set({ line_height: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
        <label>Letter spacing (px) <input type="number" min="-5" max="40" step="0.5" .value=${String(t.letter_spacing ?? 0)} @change=${(e: Event) => set({ letter_spacing: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
        <label>Capitals <select @change=${(e: Event) => set({ transform: ((e.target as HTMLSelectElement).value || undefined) as "uppercase" })}>
          ${[["", "As typed"], ["uppercase", "UPPER"], ["lowercase", "lower"], ["capitalize", "Each Word"]].map(([v, n]) => html`<option value=${v} ?selected=${(t.transform ?? "") === v}>${n}</option>`)}</select></label>
      </div>
      ${this._colorField("Colour", t.color, (v) => set({ color: v }))}
      <div class="align-row">
        <span class="muted">Align</span>
        ${seg(t.align === "justify" ? `j-${t.align_last ?? "left"}` : t.align ?? "left",
          [["left", "⯇", "Left"], ["center", "≡", "Centre"], ["right", "⯈", "Right"],
            ["j-left", "⇤▤", "Justify, last line left"], ["j-center", "▤", "Justify, last line centred"], ["j-right", "▤⇥", "Justify, last line right"], ["j-justify", "▦", "Justify all lines"]],
          // Every line follows: a paragraph's own alignment (from the formatting bar) is cleared.
          (v) => v.startsWith("j-")
            ? set({ align: "justify", align_last: v === "j-left" ? undefined : (v.slice(2) as "center"), content: stripAlign(t.content) })
            : set({ align: v === "left" ? undefined : (v as "center"), align_last: undefined, content: stripAlign(t.content) }))}
        <span class="muted">In the box</span>
        ${seg(t.valign ?? "top", [["top", "⤒", "Top"], ["middle", "↕", "Middle"], ["bottom", "⤓", "Bottom"]], (v) => {
          // An auto-height box hugs the text, so there is no room to move it in: give the box a height first.
          const hug = l.height === undefined || l.height === "auto";
          if (hug && v !== "top") {
            const r = bus().rects[i];
            const cv = bus().canvas;
            const h = r && cv?.height ? Math.max(r.height * 1.5, r.height + 40) : undefined;
            this._patchLayer(i, { height: h && cv ? `${Math.round((h / cv.height) * 1000) / 10}%` : "20%", text: { ...t, valign: v } as LayerConfig["text"] });
            return;
          }
          set({ valign: v === "top" ? undefined : v });
        })}
      </div>
      <details class="para" ?open=${!!(t.indent_left || t.indent_right || t.indent_first || t.space_before || t.space_after || t.hyphenate || (t.columns ?? 1) > 1 || t.scroll)}>
        <summary>Paragraphs, columns and scrolling</summary>
        <div class="grid3">
          <label title="Space on the left of every line, px">Indent left <input type="number" min="0" max="500" .value=${t.indent_left ? String(t.indent_left) : ""} placeholder="0"
            @change=${(e: Event) => set({ indent_left: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
          <label title="Space on the right of every line, px">Indent right <input type="number" min="0" max="500" .value=${t.indent_right ? String(t.indent_right) : ""} placeholder="0"
            @change=${(e: Event) => set({ indent_right: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
          <label title="Extra indent for the first line of each paragraph, px (negative hangs it out)">First line <input type="number" min="-200" max="500" .value=${t.indent_first ? String(t.indent_first) : ""} placeholder="0"
            @change=${(e: Event) => set({ indent_first: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
          <label title="Space above each paragraph, px">Space before <input type="number" min="0" max="300" .value=${t.space_before ? String(t.space_before) : ""} placeholder="0"
            @change=${(e: Event) => set({ space_before: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
          <label title="Space below each paragraph, px">Space after <input type="number" min="0" max="300" .value=${t.space_after ? String(t.space_after) : ""} placeholder="0"
            @change=${(e: Event) => set({ space_after: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
          <label class="check" title="Break long words at the end of a line with a hyphen"><input type="checkbox" .checked=${!!t.hyphenate}
            @change=${(e: Event) => set({ hyphenate: (e.target as HTMLInputElement).checked || undefined })} /> Hyphenate</label>
          <label title="Flow the text in columns">Columns <input type="number" min="1" max="8" .value=${String(t.columns ?? 1)}
            @change=${(e: Event) => { const v = Math.round(Number((e.target as HTMLInputElement).value) || 1); set({ columns: v > 1 ? Math.min(8, v) : undefined }); }} /></label>
          ${(t.columns ?? 1) > 1
            ? html`<label title="Space between columns, px">Gap <input type="number" min="0" max="200" .value=${String(t.column_gap ?? 24)}
                  @change=${(e: Event) => { const v = Number((e.target as HTMLInputElement).value); set({ column_gap: Number.isFinite(v) && v !== 24 ? v : undefined }); }} /></label>
                <label class="check" title="A thin line between columns"><input type="checkbox" .checked=${!!t.column_rule}
                  @change=${(e: Event) => set({ column_rule: (e.target as HTMLInputElement).checked || undefined })} /> Divider</label>`
            : nothing}
        </div>
        ${t.fit && (t.columns ?? 1) > 1 ? html`<div class="muted">Columns are off while Fit is on.</div>` : nothing}
        <div class="grid3">
          <label title="Text longer than its box scrolls">Scrolling <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            set({ scroll: (v || undefined) as "vertical", scroll_auto: v ? t.scroll_auto : undefined, ...(v ? { fit: undefined } : {}) });
          }}>
            ${[["", "Off"], ["vertical", "Up and down"], ["horizontal", "Sideways"]].map(([v, n]) => html`<option value=${v} ?selected=${(t.scroll ?? "") === v}>${n}</option>`)}
          </select></label>
          ${t.scroll
            ? html`<label class="check" title="Scrolls by itself, round and round like a news ticker"><input type="checkbox" .checked=${!!t.scroll_auto}
                  @change=${(e: Event) => set({ scroll_auto: (e.target as HTMLInputElement).checked ? 20 : undefined })} /> Auto-scroll</label>
                ${t.scroll_auto
                  ? html`<label title="Seconds for one pass: lower is faster">Seconds <input type="number" min="2" max="600" .value=${String(t.scroll_auto)}
                      @change=${(e: Event) => set({ scroll_auto: Math.max(2, Number((e.target as HTMLInputElement).value) || 20) })} /></label>`
                  : nothing}`
            : nothing}
        </div>
        ${t.scroll && !t.scroll_auto ? html`<div class="muted">On the dashboard it scrolls with a finger, the mouse wheel or the scroll bar.${t.scroll === "horizontal" && (t.columns ?? 1) > 1 ? " Columns run side by side past the edge of the box." : ""}</div>` : nothing}
      </details>
      <div class="grid2">
        <label class="check" title="The text grows or shrinks (size, line and letter spacing together) to fill the box"><input type="checkbox" .checked=${!!t.fit}
          @change=${(e: Event) => set({ fit: (e.target as HTMLInputElement).checked ? "fit" : undefined, ...((e.target as HTMLInputElement).checked ? { scroll: undefined, scroll_auto: undefined } : {}) })} /> Fit</label>
        <label>Padding (px) <input type="number" min="0" max="200" .value=${String(t.padding ?? 0)} @change=${(e: Event) => set({ padding: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
      </div>
      <div class="grid3">
        <label class="check" title="The box is as wide as the words plus padding, so a value like -10.5 °C never overflows. Set a height, or leave it auto.">
          <input type="checkbox" .checked=${l.width === "auto"} ?disabled=${!!t.fit} @change=${(e: Event) => {
            const on = (e.target as HTMLInputElement).checked;
            const r = bus().rects[i];
            this._patchLayer(i, { width: on ? "auto" : `${Math.round(r?.width || 120)}px` });
          }} /> Width fits text</label>
        <label title="Left and right padding (px), over Padding">Sides <input type="number" min="0" max="200" .value=${t.padding_x === undefined ? "" : String(t.padding_x)} placeholder=${String(t.padding ?? 0)}
          @change=${(e: Event) => { const v = (e.target as HTMLInputElement).value; set({ padding_x: v === "" ? undefined : Number(v) }); }} /></label>
        <label title="Top and bottom padding (px), over Padding">Top/bottom <input type="number" min="0" max="200" .value=${t.padding_y === undefined ? "" : String(t.padding_y)} placeholder=${String(t.padding ?? 0)}
          @change=${(e: Event) => { const v = (e.target as HTMLInputElement).value; set({ padding_y: v === "" ? undefined : Number(v) }); }} /></label>
      </div>
      ${t.fit
        ? html`<div class="grid3">
            <label class="check" title="On: lines re-flow to fill the box. Off: your lines stay as typed and only scale."><input type="checkbox" .checked=${t.fit_wrap !== false}
              @change=${(e: Event) => set({ fit_wrap: (e.target as HTMLInputElement).checked ? undefined : false })} /> Wrap</label>
            <label>Smallest (px) <input type="number" min="1" max="600" .value=${t.fit_min === undefined ? "" : String(t.fit_min)} placeholder="any"
              @change=${(e: Event) => set({ fit_min: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
            <label>Largest (px) <input type="number" min="1" max="2000" .value=${t.fit_max === undefined && t.fit !== "shrink" ? "" : String(t.fit_max ?? t.size ?? 24)} placeholder="any"
              @change=${(e: Event) => set({ fit: "fit", fit_max: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
          </div>`
        : nothing}
    </div>`;
  }

  private _renderAdjustEditor(i: number, l: LayerConfig): TemplateResult {
    const a = l.adjust!;
    const d = ADJUST_DEFAULTS[a.type];
    const set = (patch: Partial<AdjustConfig>) => this._patchLayer(i, { adjust: { ...a, ...patch } });
    return html`<div class="section">
      <label>Adjustment <select @change=${(e: Event) => {
        const t = (e.target as HTMLSelectElement).value as AdjustConfig["type"];
        set({ type: t, amount: ADJUST_DEFAULTS[t].amount, color: t === "colorize" ? a.color ?? "#ff9800" : undefined });
      }}>
        ${Object.entries(ADJUST_DEFAULTS).map(([k, v]) => html`<option value=${k} ?selected=${a.type === k}>${v.label}</option>`)}
      </select></label>
      ${d ? this._range(a.type === "colorize" ? "Strength" : "Amount", Number(a.amount ?? d.amount), d.min, d.max, 1, d.unit, (n) => set({ amount: n })) : nothing}
      ${a.type === "colorize" ? this._colorField("Colour", a.color, (v) => set({ color: v ?? "#ff9800" })) : nothing}
      <div class="muted">Changes everything under this layer, inside its box. Put it in a folder to change only that folder.</div>
    </div>`;
  }

  private _lengthField(i: number, l: LayerConfig, key: "x" | "y" | "width" | "height", label: string): TemplateResult {
    const raw = l[key];
    if (isBinding(raw)) return this._bindingEditor(i, key, label, raw);
    const v = raw;
    // Text can be as wide as its words (width auto), like a label or pill that never overflows.
    const allowAuto = key === "height" || (key === "width" && !!l.text && !l.text.fit);
    const unit = unitOf(v, key === "height" ? "auto" : "%");
    const b = bus();
    const basis = key === "x" || key === "width" ? b.canvas.width : b.canvas.height;
    const r = b.rects[i];
    const curPx = r ? (key === "x" ? r.left : key === "y" ? r.top : key === "width" ? r.width : r.height) : 0;
    const num = unit === "auto" ? "" : v === undefined ? (key === "width" ? "100" : "0") : String(parseFloat(String(v)));
    return html`<label class="len">${label}
      <span class="pair">
        <input type="number" step="0.1" .value=${num} ?disabled=${unit === "auto"}
          @change=${(e: Event) => {
            const n = (e.target as HTMLInputElement).value;
            if (n === "") return;
            const value = unit === "px" ? `${n}px` : typeof v === "string" ? `${n}%` : Number(n);
            this._patchLayer(i, { [key]: value });
          }} />
        <select .value=${unit} @change=${(e: Event) => {
          const to = (e.target as HTMLSelectElement).value as Unit;
          this._patchLayer(i, { [key]: convertUnit(v, to, basis, curPx) });
        }}>
          <option value="%" ?selected=${unit === "%"}>%</option>
          <option value="px" ?selected=${unit === "px"}>px</option>
          ${allowAuto ? html`<option value="auto" ?selected=${unit === "auto"}>auto</option>` : nothing}
        </select>
      </span>
      ${this._linkBtn(i, key)}
    </label>`;
  }

  private _renderMotion(i: number, l: LayerConfig): TemplateResult {
    const a = l.animation;
    return html`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            this._patchLayer(i, { animation: v === "none" ? undefined : ({ type: v } as LayerConfig["animation"]) });
          }}>
            <option value="none" ?selected=${!a}>None</option>
            ${Object.entries(ANIMATIONS).map(([k, d]) => html`<option value=${k} ?selected=${a?.type === k}>${d.label}</option>`)}
          </select>
        </label>
      </div>
      <div class="muted">Smooth changes: how the layer animates when its position, size, rotation, opacity or colour change (states, entity values)</div>
      ${this._transitionFields(l.transition, (t) => this._patchLayer(i, { transition: t }))}
      ${a && ANIMATIONS[a.type] ? this._renderAnimTuning(i, a) : nothing}
      ${a && ANIMATIONS[a.type]
        ? html`<details class="sub" ?open=${!!a.when?.length}>
            <summary>Play only when ${a.when?.length ? html`<span class="badge">${a.when.length}</span>` : nothing}</summary>
            <div class="muted">For alerts: shake on motion, ring when the doorbell is pressed, glow while the alarm is armed. Empty means always.</div>
            ${this._conditionsEditor(a.when ?? [], (w) => this._patchLayer(i, { animation: { ...a, when: w.length ? w : undefined } }))}
          </details>`
        : nothing}
    </div>`;
  }

  /** Per-loop settings: how far, how big, how fast, when it starts and which way it runs. */
  private _renderAnimTuning(i: number, a: NonNullable<LayerConfig["animation"]>): TemplateResult {
    const def = ANIMATIONS[a.type];
    const p = def.params ?? {};
    const set = (patch: Partial<NonNullable<LayerConfig["animation"]>>) => this._patchLayer(i, { animation: { ...a, ...patch } });
    const val = (k: keyof typeof p) => Number((a as unknown as Record<string, unknown>)[k] ?? p[k]);
    const has = (k: keyof typeof p) => k in p;
    const changed = ["x", "y", "scale", "angle", "fade", "brightness", "glow_size", "glow_color", "delay", "easing", "direction", "repeat"]
      .some((k) => (a as unknown as Record<string, unknown>)[k] !== undefined) || a.duration !== undefined;
    const speed = Number(a.duration ?? def.duration);
    return html`
      ${this._range("Loop length (lower is faster)", speed, 0.1, 20, 0.1, "s", (n) => set({ duration: n }))}
      ${has("x") ? this._range("Sideways distance", val("x"), -100, 100, 1, "%", (n) => set({ x: n })) : nothing}
      ${has("y") ? this._range("Up/down distance (minus is up)", val("y"), -100, 100, 1, "%", (n) => set({ y: n })) : nothing}
      ${has("scale") ? this._range("Size at the peak", Math.round(val("scale") * 100), 10, 300, 1, "%", (n) => set({ scale: n / 100 })) : nothing}
      ${has("angle") ? this._range(a.type === "move" ? "Tilt" : "Swing", val("angle"), a.type === "move" ? -360 : 0, a.type === "move" ? 360 : 90, 1, "°", (n) => set({ angle: n })) : nothing}
      ${has("fade") ? this._range("Faintest opacity", Math.round(val("fade") * 100), 0, 100, 1, "%", (n) => set({ fade: n / 100 })) : nothing}
      ${has("brightness") ? this._range("Brightness at the peak", Math.round(val("brightness") * 100), 100, 400, 5, "%", (n) => set({ brightness: n / 100 })) : nothing}
      ${has("glow_size") ? this._range("Glow size", val("glow_size"), 0, 60, 1, "px", (n) => set({ glow_size: n })) : nothing}
      ${has("glow_color")
        ? html`<label>Glow colour
            <input type="text" .value=${String(a.glow_color ?? p.glow_color)} @change=${(e: Event) => set({ glow_color: (e.target as HTMLInputElement).value || undefined })} />
          </label>`
        : nothing}
      <div class="grid2">
        <label>Movement feel
          <select @change=${(e: Event) => { const v = (e.target as HTMLSelectElement).value; set({ easing: v === "auto" ? undefined : v }); }}>
            ${Object.entries(ANIM_EASINGS).map(([k, t]) => html`<option value=${k} ?selected=${(a.easing ?? "auto") === k}>${t}</option>`)}
          </select>
        </label>
        <label>Direction
          <select @change=${(e: Event) => { const v = (e.target as HTMLSelectElement).value; set({ direction: v === "normal" ? undefined : (v as "reverse" | "alternate") }); }}>
            <option value="normal" ?selected=${!a.direction || a.direction === "normal"}>Forwards</option>
            <option value="reverse" ?selected=${a.direction === "reverse"}>Backwards</option>
            <option value="alternate" ?selected=${a.direction === "alternate"}>Back and forth</option>
          </select>
        </label>
        <label>Start delay
          <span class="pair"><input type="number" min="0" step="0.1" .value=${a.delay ? String(a.delay) : ""} placeholder="0"
            @change=${(e: Event) => { const n = Number((e.target as HTMLInputElement).value); set({ delay: n > 0 ? n : undefined }); }} /><span class="muted">s</span></span>
        </label>
        <label>Repeat
          <span class="pair"><input type="number" min="0" step="1" .value=${a.repeat ? String(a.repeat) : ""} placeholder="forever"
            @change=${(e: Event) => { const n = Math.round(Number((e.target as HTMLInputElement).value)); set({ repeat: n > 0 ? n : undefined }); }} /><span class="muted">times</span></span>
        </label>
      </div>
      ${changed
        ? html`<button @click=${() => this._patchLayer(i, { animation: { type: a.type, ...(a.when ? { when: a.when } : {}) } })}>↺ Reset to default</button>`
        : nothing}`;
  }

  /** A mask's adjustments: direction and fade, centre, size, soft edge, density, invert, and the picture for a picture mask. */
  private _maskFields(m: NonNullable<LayerConfig["mask"]>, setMask: (patch: Partial<NonNullable<LayerConfig["mask"]>>) => void): TemplateResult {
    const t = m.type;
    const centred = t === "radial" || t === "circle" || t === "ellipse" || t === "image";
    const num = (v: unknown, d: number) => (v === undefined || v === null || !Number.isFinite(Number(v)) ? d : Number(v));
    const reset = () => setMask({ x: undefined, y: undefined, width: undefined, height: undefined, feather: undefined, density: undefined });
    return html`
      ${t === "linear" ? this._range("Direction", num(m.angle, 180), 0, 360, 1, "°", (n) => setMask({ angle: n })) : nothing}
      ${t === "linear" || t === "radial"
        ? html`${this._range("Fade starts", num(m.start, 50), 0, 100, 1, "%", (n) => setMask({ start: n }))}
            ${this._range("Fade ends", num(m.end, 100), 0, 100, 1, "%", (n) => setMask({ end: n }))}`
        : nothing}
      ${centred
        ? html`<div class="grid2">
              ${this._range("Centre across", num(m.x, 50), 0, 100, 0.5, "%", (n) => setMask({ x: n }))}
              ${this._range("Centre down", num(m.y, 50), 0, 100, 0.5, "%", (n) => setMask({ y: n }))}
            </div>
            ${t === "circle"
              ? this._range("Size", num(m.width, 100), 1, 300, 1, "%", (n) => setMask({ width: n }))
              : html`<div class="grid2">
                  ${this._range("Width", num(m.width, 100), 1, 300, 1, "%", (n) => setMask({ width: n, height: m.height ?? num(m.width, 100) }))}
                  ${this._range("Height", num(m.height, num(m.width, 100)), 1, 300, 1, "%", (n) => setMask({ height: n }))}
                </div>`}`
        : nothing}
      ${t === "circle" || t === "ellipse" ? this._range("Soft edge", num(m.feather, 0), 0, 200, 1, "px", (n) => setMask({ feather: n || undefined })) : nothing}
      ${this._range("Density", num(m.density, 100), 0, 100, 1, "%", (n) => setMask({ density: n >= 100 ? undefined : n }))}
      ${t === "image"
        ? html`${this._pictureField("Mask picture", m.url ?? "", "/local/mask.png", (url) => setMask({ url: url || undefined }))}
            <label>Fit <select @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value;
              setMask({ fit: v === "stretch" ? undefined : (v as "contain") });
            }}>
              ${[["stretch", "Stretch to the layer"], ["contain", "Whole picture"], ["cover", "Fill (crop)"]].map(
                ([v, l]) => html`<option value=${v} ?selected=${(m.fit ?? "stretch") === v}>${l}</option>`,
              )}
            </select></label>`
        : html`<label class="check"><input type="checkbox" .checked=${!!m.invert} @change=${(e: Event) => setMask({ invert: (e.target as HTMLInputElement).checked || undefined })} /> Invert</label>`}
      <div class="row">
        <span class="muted">${centred ? "Drag the pink diamond on the canvas to move it, and the round handles to resize." : t === "linear" ? "On the canvas, drag the squares along the line and the round knob to turn it." : ""} Density below 100% lets the hidden part show through faintly.</span>
        <button @click=${reset}>↺ Reset</button>
      </div>`;
  }

  private _renderShape(i: number, l: LayerConfig): TemplateResult {
    const m = l.mask;
    const setMask = (patch: Partial<NonNullable<LayerConfig["mask"]>> | undefined) =>
      this._patchLayer(i, { mask: patch === undefined ? undefined : ({ ...(m ?? { type: "linear" }), ...patch } as LayerConfig["mask"]) });
    const blends = ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light",
      "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];
    return html`<div class="section">
      <div class="grid2">
        <label>Corner radius
          <span class="pair"><input type="number" min="0" .value=${l.radius === undefined ? "" : String(parseFloat(String(l.radius)))} placeholder="card default"
            @change=${(e: Event) => {
              const v = (e.target as HTMLInputElement).value;
              this._patchLayer(i, { radius: v === "" ? undefined : Number(v) });
            }} /><span class="muted">px</span></span>
        </label>
        <label>Blend mode
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            this._patchLayer(i, { blend_mode: v === "normal" ? undefined : v });
          }}>
            ${blends.map((b) => html`<option value=${b} ?selected=${(l.blend_mode ?? "normal") === b}>${b.replace("-", " ")}</option>`)}
          </select>
        </label>
      </div>
      <label>Mask
        <select @change=${(e: Event) => {
          const v = (e.target as HTMLSelectElement).value;
          if (v === "none") setMask(undefined);
          else this._patchLayer(i, { mask: { ...(m ?? {}), type: v } as LayerConfig["mask"] });
        }}>
          ${[["none", "None"], ["linear", "Fade in a direction"], ["radial", "Fade from the centre"], ["circle", "Circle"], ["ellipse", "Ellipse"], ["image", "Picture (uses its transparency)"]].map(
            ([v, t]) => html`<option value=${v} ?selected=${(m?.type ?? "none") === v}>${t}</option>`,
          )}
        </select>
      </label>
      ${m ? this._maskFields(m, setMask) : nothing}
    </div>`;
  }

  // ---------- values from entities ----------

  private _linkBtn(i: number, key: BindableKey): TemplateResult {
    return html`<button class="link-btn" title="Follow an entity" @click=${(e: Event) => {
      e.preventDefault();
      this._patchLayer(i, { [key]: this._defaultBinding(key) });
    }}>🔗</button>`;
  }

  private _defaultBinding(key: BindableKey): Binding {
    const states = Object.keys(this._hass?.states ?? {});
    const sensor = states.find((s) => s.startsWith("sensor.")) ?? states[0] ?? "";
    if (key === "color" || key === "background") {
      const light = states.find((s) => s.startsWith("light.") || s.startsWith("switch.")) ?? sensor;
      return { entity: light, map: { on: "#ffc107", off: key === "color" ? "#9e9e9e" : "rgba(0,0,0,0.3)" } };
    }
    if (key === "rotation") return { entity: sensor, min: 0, max: 100, from: 0, to: 360 };
    if (key === "opacity") return { entity: sensor, min: 0, max: 100, from: 0.2, to: 1 };
    return { entity: sensor, min: 0, max: 100, from: 0, to: 100 };
  }

  private _bindingEditor(i: number, key: BindableKey, label: string, b: Binding): TemplateResult {
    const set = (patch: Partial<Binding>) => {
      const next: Record<string, unknown> = { ...b, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      this._patchLayer(i, { [key]: next as unknown as Binding });
    };
    const mode = b.map ? "map" : b.min !== undefined && b.max !== undefined ? "range" : "raw";
    const num = (v: string) => (v === "" ? undefined : Number(v));
    const lengthKey = key === "x" || key === "y" || key === "width" || key === "height";
    const current = this._entityValue(b);
    return html`<div class="binding">
      <div class="binding-head">
        <b>${label}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${() => this._patchLayer(i, { [key]: undefined })}>Unlink</button>
      </div>
      ${this._deviceField(`bind:${i}:${key}`)}
      ${this._entityField("Entity", b.entity, (id) => set({ entity: id }), undefined, "", this._deviceEntities(`bind:${i}:${key}`))}
      ${haSelector(this._hass, { attribute: { entity_id: b.entity } }, b.attribute || undefined, (v) => set({ attribute: (typeof v === "string" && v) || undefined }), {
        label: "Attribute (optional, empty uses the state)",
        fallback: () => html`<label>Attribute (optional) <input type="text" .value=${b.attribute ?? ""} placeholder="state"
        @change=${(e: Event) => set({ attribute: (e.target as HTMLInputElement).value.trim() || undefined })} /></label>`,
      })}
      ${current !== undefined ? html`<div class="muted">Now: ${current}</div>` : nothing}
      <label>How
        <select .value=${mode} @change=${(e: Event) => {
          const m = (e.target as HTMLSelectElement).value;
          const d = this._defaultBinding(key);
          if (m === "range") set({ map: undefined, min: d.min ?? 0, max: d.max ?? 100, from: d.from ?? 0, to: d.to ?? 100 });
          else if (m === "map") set({ min: undefined, max: undefined, from: undefined, to: undefined, map: d.map ?? { on: 100, off: 0 } });
          else set({ min: undefined, max: undefined, from: undefined, to: undefined, map: undefined });
        }}>
          <option value="range" ?selected=${mode === "range"}>Map a number range</option>
          <option value="map" ?selected=${mode === "map"}>Match states</option>
          <option value="raw" ?selected=${mode === "raw"}>Use the value as is</option>
        </select>
      </label>
      ${mode === "range"
        ? html`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(b.min ?? "")} @change=${(e: Event) => set({ min: num((e.target as HTMLInputElement).value) })} /></label>
            <label>to <input type="number" step="any" .value=${String(b.max ?? "")} @change=${(e: Event) => set({ max: num((e.target as HTMLInputElement).value) })} /></label>
            <label>${label} from <input type="number" step="any" .value=${String(b.from ?? "")} @change=${(e: Event) => set({ from: num((e.target as HTMLInputElement).value) })} /></label>
            <label>to <input type="number" step="any" .value=${String(b.to ?? "")} @change=${(e: Event) => set({ to: num((e.target as HTMLInputElement).value) })} /></label>
          </div>`
        : nothing}
      ${mode === "map"
        ? html`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(b.map ?? {}).map(([k, v]) => `${k}: ${v}`).join("\n")}
              @change=${(e: Event) => {
                const map: Record<string, string | number> = {};
                for (const line of (e.target as HTMLTextAreaElement).value.split("\n")) {
                  const at = line.indexOf(":");
                  if (at < 1) continue;
                  const k = line.slice(0, at).trim();
                  const v = line.slice(at + 1).trim();
                  map[k] = v !== "" && isFinite(Number(v)) && !lengthKey ? Number(v) : v;
                }
                set({ map });
              }}></textarea></label>`
        : nothing}
      ${lengthKey && mode !== "map"
        ? html`<label>Unit <select @change=${(e: Event) => set({ unit: (e.target as HTMLSelectElement).value === "px" ? "px" : undefined })}>
            <option value="%" ?selected=${b.unit !== "px"}>%</option><option value="px" ?selected=${b.unit === "px"}>px</option>
          </select></label>`
        : nothing}
      <label>While unavailable <input type="text" .value=${String(b.default ?? "")} placeholder="leave the setting off"
        @change=${(e: Event) => {
          const v = (e.target as HTMLInputElement).value.trim();
          set({ default: v === "" ? undefined : isFinite(Number(v)) ? Number(v) : v });
        }} /></label>
    </div>`;
  }

  private _entityValue(b: Binding): string | undefined {
    const st = this._hass?.states?.[b.entity];
    if (!st) return undefined;
    const v = b.attribute ? st.attributes?.[b.attribute] : st.state;
    return v === undefined ? undefined : String(v);
  }

  // ---------- effects stack ----------

  /** Writes the layer's effects list and drops the older single settings it replaces. */
  private _setEffects(i: number, effects: Effect[]): void {
    // A tint that follows an entity isn't in the list (it has no colour yet), so it stays.
    const l = this._layers[i];
    this._patchLayer(i, { effects, shadow: undefined, blur: undefined, backdrop_blur: undefined, tint: l && isBinding(l.tint) ? l.tint : undefined });
  }

  private _renderEffects(i: number, l: LayerConfig): TemplateResult {
    const fx = layerEffects(l);
    const set = (list: Effect[]) => this._setEffects(i, list);
    // Older shadows (x / y) and bevels become today's kind when they are changed; they look the same.
    const update = (j: number, patch: Partial<Effect>) =>
      set(fx.map((e, k) => {
        if (k !== j) return e;
        let base = upgradeEffect(e);
        if (base.type === "bevel_emboss" && !base.style && patch.style) {
          const fresh = newEffect("bevel_emboss");
          base = { ...fresh, size: base.size ?? fresh.size, highlight: base.highlight ?? fresh.highlight, highlight_opacity: base.opacity ?? fresh.highlight_opacity, global_light: false,
            angle: (360 - Number(base.angle ?? 225)) % 360, altitude: base.altitude ?? fresh.altitude, enabled: base.enabled };
        }
        const out = { ...base, ...patch } as Effect;
        for (const key of Object.keys(out)) if (out[key] === undefined) delete out[key];
        return out;
      }));
    const light = { ...DEFAULT_LIGHT, ...(this._config?.light ?? {}) };
    const types = Object.keys(EFFECTS) as EffectType[];
    return html`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${() => (this._fxMenu = !this._fxMenu)}>+ Add effect</button>
      </div>
      ${this._fxMenu
        ? html`<div class="fx-menu">
            ${types.map(
              (t) => html`<button @click=${() => {
                this._fxMenu = false;
                this._fxOpen = `${i}:${fx.length}`;
                set([...fx, { ...newEffect(t), ...((prefs().fx_defaults?.[t] as Partial<Effect> | undefined) ?? {}), type: t }]);
              }}>${EFFECTS[t].label}</button>`,
            )}
          </div>`
        : nothing}
      ${fx.length === 0 ? html`<div class="muted">No effects yet.</div>` : nothing}
      ${fx.map((e, j) => {
        const def = EFFECTS[e.type];
        const open = this._fxOpen === `${i}:${j}`;
        return html`<div
          class="fx ${e.enabled === false ? "off" : ""}"
          @dragover=${(ev: DragEvent) => ev.preventDefault()}
          @drop=${(ev: DragEvent) => {
            ev.preventDefault();
            ev.stopPropagation();
            if (this._dragFx !== undefined && this._dragFx !== j) set(moveItem(fx, this._dragFx, j));
            this._dragFx = undefined;
          }}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder" draggable="true"
              @dragstart=${(ev: DragEvent) => {
                ev.stopPropagation();
                this._dragFx = j;
                ev.dataTransfer?.setData("text/x-layer-card", "effect");
              }}>⋮⋮</span>
            <button class="icon" title=${e.enabled === false ? "Show effect" : "Hide effect"}
              @click=${() => update(j, { enabled: e.enabled === false ? undefined : false })}>${e.enabled === false ? "◌" : "◉"}</button>
            <span class="name fx-name" @click=${() => (this._fxOpen = open ? undefined : `${i}:${j}`)}>${open ? "▾" : "▸"} ${def?.label ?? e.type}</span>
            <button class="icon" title="Move up" ?disabled=${j === 0} @click=${() => set(moveItem(fx, j, j - 1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${j === fx.length - 1} @click=${() => set(moveItem(fx, j, j + 1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${() => set(fx.filter((_, k) => k !== j))}>✕</button>
          </div>
          ${open && def
            ? html`<div class="fx-params">${e.type === "gradient_overlay" ? this._gradientEditor(overlayGradient(e), (g) => update(j, { gradient: g })) : nothing}
                ${e.type === "dominant_color"
                  ? html`<div class="muted">Fills the layer with the strongest colour of the picture it shows (album art, a picture, a camera still), like a music player tinted by the album cover. It follows the picture as it changes.</div>`
                  : nothing}
                ${(() => {
                  const shown = upgradeEffect(e);
                  const glob = !!e.global_light && LIT.has(e.type);
                  return def.params
                    .filter((p) => !p.show || p.show(shown))
                    .map((p) => {
                      if (p.light && glob) {
                        // Follows the card's global light: changing it here changes it for every effect that uses it.
                        const v = p.key === "altitude" ? light.altitude : light.angle;
                        return this._range(`${p.label} (global)`, v, p.min ?? 0, p.max ?? 360, 1, "°", (n) => this._patchCard({ light: { ...light, [p.key === "altitude" ? "altitude" : "angle"]: n } }));
                      }
                      return this._fxParam(shown, p, (v) => update(j, { [p.key]: v }));
                    });
                })()}
                ${LIT.has(e.type)
                  ? html`<label class="check" title="One light for the whole card: every effect with this ticked turns together"><input type="checkbox" .checked=${!!e.global_light}
                      @change=${(ev: Event) => {
                        const on = (ev.target as HTMLInputElement).checked;
                        update(j, on ? { global_light: true } : { global_light: undefined, angle: light.angle, ...(e.type === "bevel_emboss" ? { altitude: light.altitude } : {}) });
                      }} /> Use global light</label>`
                  : nothing}
                ${BLENDABLE.has(e.type) || (OUTER_FX.has(e.type) && !!(l.shape || l.text || l.picture || l.control))
                  ? html`<label>Blend mode <select @change=${(ev: Event) => {
                      const v = (ev.target as HTMLSelectElement).value;
                      update(j, { blend: v === "normal" ? undefined : v });
                    }}>${BLEND_MODES.map((b) => html`<option value=${b} ?selected=${(e.blend ?? (e.type === "satin" ? "multiply" : "normal")) === b}>${b.replace("-", " ")}</option>`)}</select></label>`
                  : nothing}
                <div class="fx-defaults">
                  <button title="New ${def.label.toLowerCase()} effects start like this one" @click=${() => {
                    const { type: _t, enabled: _e, ...rest } = upgradeEffect(e);
                    savePrefs(this._hass, { fx_defaults: { ...(prefs().fx_defaults ?? {}), [e.type]: rest } });
                    this._note = `New ${def.label.toLowerCase()} effects will start like this one`;
                  }}>Make default</button>
                  <button title="Back to your default (or the built-in one)" @click=${() => set(fx.map((x, k) => (k === j ? ({ ...newEffect(e.type), ...((prefs().fx_defaults?.[e.type] as Partial<Effect> | undefined) ?? {}), type: e.type, enabled: e.enabled } as Effect) : x)))}>Reset to default</button>
                </div></div>`
            : nothing}
        </div>`;
      })}
    </div>`;
  }

  private _fxParam(e: Effect, p: ParamDef, set: (v: unknown) => void): TemplateResult {
    const v = param(e, p.key);
    if (p.kind === "color") return this._colorField(p.label, String(v), (c) => set(c ?? p.default));
    if (p.kind === "select" || p.kind === "blend") {
      const opts = p.kind === "blend" ? BLEND_MODES.map((b) => [b, b.replace("-", " ")] as [string, string]) : p.options ?? [];
      // An older bevel has no style yet: it shows as Inner bevel (its look) until one is picked.
      return html`<label>${p.label} <select @change=${(ev: Event) => set((ev.target as HTMLSelectElement).value)}>
        ${opts.map(([k, n]) => html`<option value=${k} ?selected=${String(v) === k}>${n}</option>`)}</select></label>`;
    }
    if (p.kind === "bool")
      return html`<label class="check"><input type="checkbox" .checked=${flag(e, p.key)} @change=${(ev: Event) => set((ev.target as HTMLInputElement).checked)} /> ${p.label}</label>`;
    if (p.kind === "contour") {
      const cur = String(v);
      const pts = (CONTOURS[cur] ?? CONTOURS.linear)[1];
      const path = pts.map((y, k) => `${k ? "L" : "M"}${(k / (pts.length - 1)) * 28 + 1},${29 - y * 28}`).join("");
      return html`<label>${p.label} <span class="pair contour-pick">
        <svg viewBox="0 0 30 30" class="contour-ic"><rect x="0.5" y="0.5" width="29" height="29" fill="none" stroke="currentColor" stroke-opacity="0.3" /><path d=${path} fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
        <select @change=${(ev: Event) => set((ev.target as HTMLSelectElement).value)}>
          ${Object.entries(CONTOURS).map(([k, [n]]) => html`<option value=${k} ?selected=${cur === k}>${n}</option>`)}</select></span></label>`;
    }
    if (p.kind === "url") return this._pictureField(p.label, String(e[p.key] ?? ""), "Drop or upload a picture", (u) => set(u || undefined));
    if (p.kind === "gradient") {
      const g = (e.gradient as GradientConfig | undefined) ?? { type: "linear", angle: 90, colors: ["#fffbbe", "#ffb000"] };
      return this._gradientEditor(g, (ng) => set(ng), false);
    }
    const unit = p.kind === "px" ? "px" : p.kind === "percent" ? "%" : p.kind === "angle" ? "°" : "";
    return this._range(p.label, Number(v), p.min ?? 0, p.max ?? 100, p.step ?? 1, unit, (n) => set(n));
  }

  /** Colour picker with an eyedropper (where the browser has one), a text box and a clear button. */
  private _colorField(label: string, value0: unknown, set: (v: string | undefined) => void): TemplateResult {
    if (isBinding(value0))
      return html`<label>${label}
        <span class="pair"><span class="muted">Follows ${value0.entity}${value0.thresholds ? " (steps)" : value0.min !== undefined ? " (scale)" : ""}. Change it in YAML.</span>
          <button @click=${(e: Event) => { e.preventDefault(); set(undefined); }}>Clear</button></span>
      </label>`;
    const value = typeof value0 === "string" ? value0 : undefined;
    const hex = value && /^#[0-9a-f]{6}$/i.test(value) ? value : "#000000";
    const Dropper = (window as unknown as { EyeDropper?: new () => { open(): Promise<{ sRGBHex: string }> } }).EyeDropper;
    return html`<label>${label}
      <span class="pair">
        <input type="color" .value=${hex} @input=${(e: Event) => set((e.target as HTMLInputElement).value)} />
        ${Dropper
          ? html`<button title="Pick a colour from the screen" @click=${async (e: Event) => {
              e.preventDefault();
              try {
                const r = await new Dropper().open();
                set(r.sRGBHex);
              } catch {
                /* cancelled */
              }
            }}>Dropper</button>`
          : nothing}
        <input type="text" placeholder="none" .value=${value ?? ""}
          @change=${(e: Event) => set((e.target as HTMLInputElement).value || undefined)} />
        <button ?disabled=${!value} @click=${(e: Event) => { e.preventDefault(); set(undefined); }}>Clear</button>
      </span>
    </label>`;
  }

  private _range(label: string, value: number, min: number, max: number, step: number, unit: string, set: (n: number) => void): TemplateResult {
    return html`<label class="range">${label}
      <span class="pair">
        <input type="range" min=${min} max=${max} step=${step} .value=${String(value)}
          @input=${(e: Event) => set(Number((e.target as HTMLInputElement).value))} />
        <input type="number" class="small" min=${min} max=${max} step=${step} .value=${String(value)}
          @change=${(e: Event) => set(Number((e.target as HTMLInputElement).value))} />
        <span class="muted">${unit}</span>
      </span>
    </label>`;
  }

  private _renderSettings(i: number, l: LayerConfig, part: "all" | "layer" | "effects" | "actions" | "when" = "all"): TemplateResult {
    const on = (p: string) => part === "all" || part === p;
    if (part === "effects") return html`${this._sec("effects", i, l)}${this._renderStyles(i, l)}`;
    if (part === "actions") return l.adjust ? html`` : this._renderActions(i, l, true);
    if (part === "when") return html`${this._sec("visibility", i, l)}${this._sec("overrides", i, l)}`;
    const bg = typeof l.background === "string" ? l.background : "default";
    const bgKind = l.background_video ? "video" : l.background_image ? "picture" : l.background_gradient ? "gradient" : bg === "default" || bg === "transparent" ? bg : "custom";
    const bgMode = bg === "default" || bg === "transparent" ? bg : "custom";
    return html`
      <div class="section">
        <label>Name <input type="text" .value=${l.name ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { name: (e.target as HTMLInputElement).value || undefined })} /></label>
        ${this._parentSelect(i, l)}
        ${this._clipField(i, l)}
        ${l.group
          ? html`<label>Group <input type="text" .value=${l.group} @change=${(e: Event) => {
              const v = (e.target as HTMLInputElement).value.trim();
              const old = l.group;
              this._setLayers(this._layers.map((x) => (x.group === old ? clean({ ...x, group: v || undefined }) : x)));
            }} /></label>`
          : nothing}
      </div>
      ${bus().scene
        ? html`<div class="layout-note">Editing the <b>${this._config?.scenes?.find((x) => x.id === bus().scene)?.name ?? bus().scene}</b> scene: position, size, rotation, opacity, colour and hiding apply to it only.
            <button class="link" @click=${() => this._setScene("")}>Back to base</button></div>`
        : nothing}
      ${this._ruleOf(i) !== undefined
        ? html`<div class="layout-note state-note">Editing the <b>${this._layers[i]?.overrides?.[this._ruleOf(i)!]?.name || `State ${this._ruleOf(i)! + 1}`}</b> state:
            move, resize, turn, recolour or fade the layer and it goes into this state; the layer animates between them on the dashboard.
            <button class="link" @click=${() => this._setRuleEdit(i, undefined)}>Done</button></div>`
        : nothing}
      ${bus().layout
        ? html`<div class="layout-note">Editing the <b>${this._config?.layouts?.find((x) => x.id === bus().layout)?.name ?? bus().layout}</b> layout: position, size, rotation and hiding apply to it only.</div>`
        : nothing}
      ${this._sec("position", i, l)}
      <div class="section" data-setting="appearance">
        ${isBinding(l.rotation)
          ? this._bindingEditor(i, "rotation", "Rotation", l.rotation)
          : html`<div class="with-link">${this._range("Rotation", Number(l.rotation ?? 0), -180, 180, 1, "°", (n) => this._patchLayer(i, { rotation: n || undefined }))}${this._linkBtn(i, "rotation")}</div>`}
        ${this._originField(i, l)}
        ${isBinding(l.opacity)
          ? this._bindingEditor(i, "opacity", "Opacity", l.opacity)
          : html`<div class="with-link">${this._range("Opacity", Number(l.opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchLayer(i, { opacity: n === 1 ? undefined : n }))}${this._linkBtn(i, "opacity")}</div>`}
      </div>
      <div class="section" data-setting="background">
        ${isBinding(l.background) ? this._bindingEditor(i, "background", "Background", l.background) : html`
        <div class="with-link"><div><label>Background
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            const off = { background_gradient: undefined, background_image: undefined, background_video: undefined };
            if (v === "video") this._patchLayer(i, { ...off, background: undefined, background_video: { source: "url", url: "", fit: "cover" } });
            else if (v === "gradient")
              this._patchLayer(i, { ...off, background: undefined, background_gradient: { type: "linear", angle: 180, colors: ["#3b6ee8", "#141e30"] } });
            else if (v === "picture") this._patchLayer(i, { ...off, background: undefined, background_image: { url: "", fit: "cover" } });
            else this._patchLayer(i, { ...off, background: v === "custom" ? "rgba(0,0,0,0.3)" : v === "default" ? undefined : v });
          }}>
            ${[["default", "Card default"], ["transparent", "Transparent"], ["custom", "Colour"], ["gradient", "Gradient"], ["picture", "Picture"], ["video", "Video"]].map(
              ([v, t]) => html`<option value=${v} ?selected=${bgKind === v}>${t}</option>`,
            )}
          </select>
        </label>
        ${bgKind === "video" && l.background_video ? this._videoFields(l.background_video, (v) => this._patchLayer(i, { background_video: v }), `bg${i}`) : nothing}
        ${bgKind === "gradient" && l.background_gradient
          ? this._gradientEditor(l.background_gradient, (g) => this._patchLayer(i, { background_gradient: g }))
          : nothing}
        ${bgKind === "picture" && l.background_image
          ? html`${this._pictureField("Picture", l.background_image.url, "/local/photo.jpg or https://…", (url) => this._patchLayer(i, { background_image: { ...l.background_image!, url } }))}
              <div class="grid2">
                <label>Fit <select @change=${(e: Event) => this._patchLayer(i, { background_image: { ...l.background_image!, fit: (e.target as HTMLSelectElement).value as "cover" } })}>
                  ${[["cover", "Fill (crop)"], ["contain", "Fit inside"], ["stretch", "Stretch"], ["tile", "Tile"]].map(
                    ([v, t]) => html`<option value=${v} ?selected=${(l.background_image!.fit ?? "cover") === v}>${t}</option>`,
                  )}
                </select></label>
                <label>Position <select @change=${(e: Event) => this._patchLayer(i, { background_image: { ...l.background_image!, position: (e.target as HTMLSelectElement).value } })}>
                  ${["center", "top", "bottom", "left", "right", "top left", "top right", "bottom left", "bottom right"].map(
                    (v) => html`<option value=${v} ?selected=${(l.background_image!.position ?? "center") === v}>${v}</option>`,
                  )}
                </select></label>
              </div>
              ${this._refreshField(l.background_image, (img) => this._patchLayer(i, { background_image: img }))}`
          : nothing}
        ${bgKind !== "transparent"
          ? this._range("Background opacity", Number(l.background_opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchLayer(i, { background_opacity: n >= 1 ? undefined : n }))
          : nothing}
        ${bgKind === "custom"
          ? html`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(bg) ? bg : "#000000"}
                @input=${(e: Event) => this._patchLayer(i, { background: (e.target as HTMLInputElement).value })} />
              <input type="text" .value=${bg} @change=${(e: Event) => this._patchLayer(i, { background: (e.target as HTMLInputElement).value })} />
            </span></label>`
          : nothing}</div>
        ${this._linkBtn(i, "background")}</div>`}
      </div>
      ${l.shape || l.picture || l.video || l.control || l.adjust ? nothing : html`<div class="section">
        ${isBinding(l.color)
          ? this._bindingEditor(i, "color", "Text and icon colour", l.color)
          : html`<div class="with-link">${this._colorField("Text and icon colour", l.color, (v) => this._patchLayer(i, { color: v }))}${this._linkBtn(i, "color")}</div>`}
        <div class="grid2">
          <label>Automatic text colour
            <select @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value;
              this._patchLayer(i, { auto_color: v === "auto" ? true : v === "difference" ? "difference" : undefined });
            }}>
              <option value="off" ?selected=${!l.auto_color}>Off</option>
              <option value="auto" ?selected=${l.auto_color === true}>Light or dark from what's behind</option>
              <option value="difference" ?selected=${l.auto_color === "difference"}>Invert against what's behind</option>
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${!!l.text_shadow}
            @change=${(e: Event) => this._patchLayer(i, { text_shadow: (e.target as HTMLInputElement).checked || undefined })} /> Readability shadow</label>
        </div>
        ${l.auto_color === true ? html`<div class="muted">Uses the colours, gradients and pictures of the layers under this one (pictures only when their server allows it).</div>` : nothing}
        ${l.auto_color === "difference" ? html`<div class="muted">Makes the whole layer invert against the layers under it. Best for text layers.</div>` : nothing}
      </div>`}
      ${l.card || l.control
        ? html`<div class="section grid2">
            ${this._fontField("Font", l.font, (f) => this._patchLayer(i, { font: f }))}
            ${l.card
              ? html`<label>Text size <select @change=${(e: Event) => { const n = Number((e.target as HTMLSelectElement).value); this._patchLayer(i, { font_scale: n === 1 ? undefined : n }); }}>
                  ${[0.75, 0.85, 1, 1.15, 1.3, 1.5, 2].map((n) => html`<option value=${n} ?selected=${(l.font_scale ?? 1) === n}>${Math.round(n * 100)}%</option>`)}</select></label>`
              : nothing}
          </div>`
        : nothing}
      ${this._entityList()}
      ${this._renderShape(i, l)}
      ${this._sec("transform", i, l)}
      ${this._sec("motion", i, l)}
      ${on("effects") && part === "all" ? html`${this._sec("effects", i, l)}${this._renderStyles(i, l)}` : nothing}
      <div class="section">
        ${!l.folder && !l.adjust ? html`<label>Tap handling
          <select .value=${String(l.interactive ?? "auto")} @change=${(e: Event) => {
            const value = (e.target as HTMLSelectElement).value;
            this._patchLayer(i, { interactive: value === "auto" ? undefined : value === "true" });
          }}>
            <option value="auto">Automatic</option>
            <option value="true">Capture taps</option>
            <option value="false">Pass taps through</option>
          </select>
        </label>` : nothing}
        ${!l.folder
          ? html`<label class="check" title="On a scrolling page (＋ Add page under the canvas), this layer stays put on screen while the rest scrolls"><input type="checkbox" .checked=${!!l.pinned}
              @change=${(e: Event) => this._patchLayer(i, { pinned: (e.target as HTMLInputElement).checked || undefined })} />
              📌 Pin to screen (stays put while the page scrolls)</label>`
          : nothing}
        ${l.card
          ? html`<label>When the card is bigger than the layer
              <select @change=${(e: Event) => {
                const v = (e.target as HTMLSelectElement).value;
                this._patchLayer(i, { overflow: v === "visible" ? undefined : (v as "scroll") });
              }}>
                ${[["visible", "Let it spill out"], ["scroll", "Scroll inside the layer"], ["clip", "Cut it off"]].map(([v, t]) => html`<option value=${v} ?selected=${(l.overflow ?? "visible") === v}>${t}</option>`)}
              </select></label>`
          : nothing}
      </div>
      ${l.adjust || part !== "all" ? nothing : this._renderActions(i, l)}
      ${part === "all" ? html`${this._sec("visibility", i, l)}${this._sec("overrides", i, l)}` : nothing}
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${l.css ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { css: (e.target as HTMLInputElement).value || undefined })} /></label>
      </details>
    `;
  }

  /** The layer a layer would clip to: the nearest unclipped layer below it in the same folder. */
  private _clipBase(i: number): number {
    const l = this._layers[i];
    if (!l || l.folder || l.share || l.adjust) return -1;
    for (let k = i - 1; k >= 0; k--) {
      const x = this._layers[k];
      if (x?.parent !== l.parent) continue;
      if (!x.clip_to_below) return x.folder || x.share || x.adjust ? -1 : k;
    }
    return -1;
  }

  /** Turns clipping on or off for a layer (Alt+click in the layers list, as in Photoshop). */
  private _toggleClip(i: number): void {
    const l = this._layers[i];
    if (!l) return;
    if (l.clip_to_below) this._patchLayer(i, { clip_to_below: undefined });
    else if (this._clipBase(i) >= 0) this._patchLayer(i, { clip_to_below: true });
  }

  /** Clipping mask: show this layer only inside the layer below it. */
  private _clipField(i: number, l: LayerConfig): TemplateResult {
    const b = this._clipBase(i);
    const base = this._layers[b];
    if (!base && !l.clip_to_below) return html``;
    const ok = !!(base && (base.shape || base.text || base.picture));
    return html`<label class="check" title="Like Photoshop's clipping mask: a picture, video or gradient only inside a shape, text or picture">
        <input type="checkbox" .checked=${!!l.clip_to_below} @change=${(e: Event) => this._patchLayer(i, { clip_to_below: (e.target as HTMLInputElement).checked || undefined })} />
        Clip to the layer below${base ? html` (<b>${base.name ?? "layer"}</b>)` : nothing}</label>
      ${l.clip_to_below && !ok ? html`<div class="muted">Clipping works when the layer below is a shape, text or picture.</div>` : nothing}`;
  }

  private _parentSelect(i: number, l: LayerConfig): TemplateResult {
    const ls = this._layers;
    const inner = new Set(descendants(ls, i));
    const opts = ls
      .map((x, j) => ({ x, j }))
      .filter(({ x, j }) => j !== i && x.id && (x.folder || (x.share && !l.share)) && !inner.has(j));
    if (!opts.length && !l.parent) return html``;
    return html`<label>In folder or shared space
      <select @change=${(e: Event) => this._setParent(i, (e.target as HTMLSelectElement).value)}>
        <option value="" ?selected=${!l.parent}>None (top level)</option>
        ${opts.map(({ x }) => html`<option value=${x.id} ?selected=${l.parent === x.id}>${x.folder ? "📁" : "▦"} ${x.name ?? x.id}</option>`)}
      </select>
    </label>`;
  }

  private _refreshField(img: NonNullable<LayerConfig["background_image"]>, set: (img: NonNullable<LayerConfig["background_image"]>) => void): TemplateResult {
    return html`<label>Load a new picture every
      <span class="pair"><input type="number" min="0" step="1" class="small" placeholder="off" .value=${img.refresh ? String(img.refresh) : ""}
        @change=${(e: Event) => {
          const n = Number((e.target as HTMLInputElement).value);
          set({ ...img, refresh: n > 0 ? n : undefined });
        }} /><span class="muted">minutes (for a fixed address whose picture changes)</span></span>
    </label>`;
  }

  /** Crop to content: hides the see-through edges of a picture layer's picture. */
  private async _cropToContent(i: number): Promise<void> {
    const l = this._layers[i];
    const r = bus().rects[i];
    const src = l?.picture?.url ? renderTemplate(l.picture.url, this._hass) : "";
    if (!l || !src) {
      this._note = "Crop to content works on picture layers";
      return;
    }
    if (!r?.width || !r.height) return;
    try {
      const box = await contentBox(src);
      if (!box) {
        this._note = "The picture is see-through all over: nothing to crop to";
        return;
      }
      const v = this._view(l, i);
      // Measured on the whole picture, even when an earlier crop already shrank the box.
      const whole = wholeRect(v, r);
      const crop = cropToContent(box, whole.width, whole.height, l.picture!.fit, l.picture!.position);
      const c = Object.keys(crop).length ? crop : undefined;
      const cw = bus().canvas;
      if (bus().mode === "crop" || !canFinishCrop(v) || bus().scene || bus().layout) this._patchLayer(i, { crop: c });
      else {
        // Not in Crop: finish it straight away, so the layer's box hugs the picture.
        const open = v.bleed ? openCrop(v, r, cw.width, cw.height) ?? {} : {};
        const next = { ...v, ...open, crop: c, bleed: undefined } as LayerConfig;
        this._patchLayer(i, finishCrop(next, whole, cw.width, cw.height) ?? { ...open, crop: undefined, bleed: undefined });
      }
      this._note = Object.keys(crop).length ? "Cropped to the picture's visible part" : "No see-through edges to crop";
    } catch (e) {
      this._note = (e as Error).message;
    }
  }

  /** Free Transform and crop, also editable on the canvas (T and C). */
  private _renderTransform(i: number, l: LayerConfig, folder = false): TemplateResult {
    const c = l.crop ?? {};
    const warped = !!l.warp?.some((n) => Number(n));
    const setCrop = (k: "top" | "right" | "bottom" | "left", v: number) => {
      const next = { ...c, [k]: v || undefined } as Record<string, number | undefined>;
      for (const key of Object.keys(next)) if (!next[key]) delete next[key];
      this._patchLayer(i, { crop: Object.keys(next).length ? next : undefined });
    };
    const mode = (m: "transform" | "crop") => {
      const b = bus();
      b.mode = b.mode === m ? "move" : m;
      emit("state");
      this.requestUpdate();
    };
    if (folder)
      return html`<details class="section" ?open=${!!(l.rotation || l.skew_x || l.skew_y || warped || l.flip_x || l.flip_y)}>
        <summary>Transform</summary>
        <div class="muted">Turns, slants and adds perspective to everything in the folder as one, around the area its layers fill.</div>
        <div class="row">
          <button class=${bus().mode === "transform" ? "active-btn" : ""} @click=${() => mode("transform")}>⬚ Free Transform on canvas (T)</button>
        </div>
        <div class="row">
          <button class=${l.flip_x ? "active-btn" : ""} title="Mirror left to right" @click=${() => this._patchLayer(i, { flip_x: l.flip_x ? undefined : true })}>⇋ Flip horizontal</button>
          <button class=${l.flip_y ? "active-btn" : ""} title="Mirror top to bottom" @click=${() => this._patchLayer(i, { flip_y: l.flip_y ? undefined : true })}>⇵ Flip vertical</button>
        </div>
        ${this._range("Rotation", Number(l.rotation ?? 0), -180, 180, 1, "°", (n) => this._patchLayer(i, { rotation: n || undefined }))}
        ${this._range("Slant across", Number(l.skew_x ?? 0), -70, 70, 0.5, "°", (n) => this._patchLayer(i, { skew_x: n || undefined }))}
        ${this._range("Slant down", Number(l.skew_y ?? 0), -70, 70, 0.5, "°", (n) => this._patchLayer(i, { skew_y: n || undefined }))}
        <div class="row">
          <span class="muted">Perspective: ${warped ? "set (drag the corners in Free Transform)" : "drag the corners in Free Transform"}</span>
          ${warped ? html`<button @click=${() => this._patchLayer(i, { warp: undefined })}>Reset perspective</button>` : nothing}
        </div>
      </details>`;
    return html`<details class="section" ?open=${!!(l.skew_x || l.skew_y || warped || l.crop || l.flip_x || l.flip_y)}>
      <summary>Transform and crop</summary>
      <div class="row">
        <button class=${bus().mode === "transform" ? "active-btn" : ""} @click=${() => mode("transform")}>⬚ Free Transform on canvas (T)</button>
        <button class=${bus().mode === "crop" ? "active-btn" : ""} @click=${() => mode("crop")}>⛶ Crop on canvas (C)</button>
        ${l.picture?.url
          ? html`<button title="Crops away the see-through edges of the picture" @click=${() => this._cropToContent(i)}>✂ Crop to content</button>`
          : nothing}
      </div>
      <div class="row">
          <button class=${l.flip_x ? "active-btn" : ""} title="Mirror left to right" @click=${() => this._patchLayer(i, { flip_x: l.flip_x ? undefined : true })}>⇋ Flip horizontal</button>
          <button class=${l.flip_y ? "active-btn" : ""} title="Mirror top to bottom" @click=${() => this._patchLayer(i, { flip_y: l.flip_y ? undefined : true })}>⇵ Flip vertical</button>
        </div>
      ${this._range("Slant across", Number(l.skew_x ?? 0), -70, 70, 0.5, "°", (n) => this._patchLayer(i, { skew_x: n || undefined }))}
      ${this._range("Slant down", Number(l.skew_y ?? 0), -70, 70, 0.5, "°", (n) => this._patchLayer(i, { skew_y: n || undefined }))}
      <div class="row">
        <span class="muted">Perspective: ${warped ? "set (drag the corners in Free Transform)" : "drag the corners in Free Transform"}</span>
        ${warped ? html`<button @click=${() => this._patchLayer(i, { warp: undefined })}>Reset perspective</button>` : nothing}
      </div>
      <div class="muted">Crop (% hidden from each edge)</div>
      <div class="grid2 crop-grid">
        ${(["top", "right", "bottom", "left"] as const).map(
          (k) => html`<label>${k[0].toUpperCase() + k.slice(1)} <span class="pair"><input type="number" min="0" max="99" step="0.5" .value=${String(c[k] ?? 0)}
            @change=${(e: Event) => setCrop(k, Number((e.target as HTMLInputElement).value))} /><span class="muted">%</span></span></label>`,
        )}
      </div>
    </details>`;
  }

  /** Every action Home Assistant offers, scripts and scenes first, for the action pickers. */
  private _actionOptions(): { id: string; name: string }[] {
    const sv = (this._hass?.services ?? {}) as Record<string, Record<string, { name?: string; description?: string }>>;
    const out: { id: string; name: string }[] = [];
    const st = this._hass?.states ?? {};
    for (const id of Object.keys(st).filter((e) => e.startsWith("script.")).sort())
      out.push({ id, name: `Script: ${String(st[id].attributes?.friendly_name ?? id)}` });
    for (const [d, list] of Object.entries(sv).sort(([a], [b]) => a.localeCompare(b)))
      for (const [n, info] of Object.entries(list).sort(([a], [b]) => a.localeCompare(b))) {
        const id = `${d}.${n}`;
        if (d === "script" && st[id]) continue;
        out.push({ id, name: info?.name || n.replace(/_/g, " ") });
      }
    return out;
  }

  /** Picks an action from a list (with search), its target entity, and shows the data it takes. */
  private _actionPicker(a: ActionConfig, set: (patch: Partial<ActionConfig>) => void, entity?: string): TemplateResult {
    const id = String(a.perform_action ?? a.service ?? "");
    const opts = this._actionOptions();
    const sv = (this._hass?.services ?? {}) as Record<string, Record<string, { fields?: Record<string, { name?: string; required?: boolean; example?: unknown }> }>>;
    const [d, n] = id.split(".");
    const fields = Object.entries((d && n && sv[d]?.[n]?.fields) || {}).filter(([k]) => !k.startsWith("advanced"));
    const target = (a.target as { entity_id?: string | string[] } | undefined)?.entity_id;
    const tgt = Array.isArray(target) ? target.join(", ") : target ?? "";
    const info = d && n ? (sv[d]?.[n] as object | undefined) : undefined;
    const needsTarget = !!d && (info ? "target" in info : d !== "script" && d !== "scene");
    const ed = entity?.includes(".") ? entity.split(".")[0] : "";
    const own = ed ? Object.entries(sv[ed] ?? {}).sort(([x], [y]) => x.localeCompare(y)) : [];
    const ename = entity ? String(this._hass?.states?.[entity]?.attributes?.friendly_name ?? entity) : "";
    const onEntity = tgt === entity || (!tgt && id.startsWith(`${ed}.`));
    return html`${own.length
        ? html`<label>Actions for ${ename}
            <select @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value;
              if (v) set({ action: "perform-action", perform_action: v, service: undefined, target: v === entity ? undefined : { entity_id: entity } });
            }}>
              <option value="" ?selected=${!onEntity || !id.startsWith(`${ed}.`)}>Pick one…</option>
              ${own.map(([k, f]) => html`<option value=${`${ed}.${k}`} ?selected=${onEntity && id === `${ed}.${k}`}>${(f as { name?: string })?.name || k.replace(/_/g, " ")}</option>`)}
            </select>
          </label>
          <div class="muted">Or pick any action below.</div>`
        : nothing}
      <label>Action
        <select @change=${(e: Event) => {
          const v = (e.target as HTMLSelectElement).value;
          set({ action: "perform-action", perform_action: v || undefined, service: undefined, ...(v.startsWith("script.") || v.startsWith("scene.") ? { target: undefined } : {}) });
        }}>
          <option value="" ?selected=${!id}>Pick an action…</option>
          ${id && !opts.some((o) => o.id === id) ? html`<option value=${id} selected>${id}</option>` : nothing}
          ${opts.map((o) => html`<option value=${o.id} ?selected=${o.id === id}>${o.name} (${o.id})</option>`)}
        </select>
      </label>
      <label>Or type it <input type="text" list="lc-actions" placeholder="script.goodnight or light.turn_on" .value=${id}
        @change=${(e: Event) => set({ action: "perform-action", perform_action: (e.target as HTMLInputElement).value.trim() || undefined, service: undefined })} /></label>
      <datalist id="lc-actions">${opts.map((o) => html`<option value=${o.id}>${o.name}</option>`)}</datalist>
      ${needsTarget
        ? html`<label>On <input type="text" list="lc-entities" placeholder=${`e.g. ${d}.kitchen (comma for several)`} .value=${tgt}
            @change=${(e: Event) => {
              const v = (e.target as HTMLInputElement).value.split(",").map((x) => x.trim()).filter(Boolean);
              set({ target: v.length ? { entity_id: v.length === 1 ? v[0] : v } : undefined });
            }} /></label>`
        : nothing}
      ${fields.length
        ? html`<div class="muted">It takes: ${fields.map(([k, f], j) => html`${j ? ", " : ""}<b>${k}</b>${f?.required ? " (needed)" : ""}`)}</div>`
        : nothing}
      <div class="muted">Data (YAML), optional</div>
      ${this._yaml(a.data ?? {}, (v) => set({ data: v && typeof v === "object" && Object.keys(v as object).length ? (v as Record<string, unknown>) : undefined }))}`;
  }

  private _actionHasTarget(a: ActionConfig): boolean {
    const t = a.target as Record<string, unknown> | undefined;
    const d = a.data as Record<string, unknown> | undefined;
    return !!((t && Object.values(t).some((v) => (Array.isArray(v) ? v.length : v))) || d?.entity_id);
  }

  /** Tap, hold and double tap actions for any layer, so shapes, text and pictures can act as buttons. */
  private _renderActions(i: number, l: LayerConfig, open = false): TemplateResult {
    const kinds = [["tap_action", "Tap"], ["hold_action", "Hold"], ["double_tap_action", "Double tap"]] as const;
    const types: [ActionConfig["action"], string][] = [
      ["none", "Nothing (the card's own)"], ["toggle", "Toggle"], ["more-info", "Show more info"], ["navigate", "Go to a view"],
      ["url", "Open a web address"], ["perform-action", "Run an action or script"], ["assist", "Open Assist"],
    ];
    const any = kinds.some(([k]) => l[k] && l[k]!.action !== "none");
    const ent = l.entity ?? (l.card as { entity?: string } | undefined)?.entity ?? "";
    return html`<details class="section" ?open=${any || open}>
      <summary>Tap actions ${any ? html`<span class="badge">on</span>` : nothing}</summary>
      <div class="muted">Make this layer a button. When set, these take over from the card's own taps.</div>
      ${this._entityField("Controls", ent, (id) => this._patchLayer(i, { entity: id || undefined }), undefined, "e.g. light.kitchen")}
      ${kinds.map(([k, label]) => {
        const a = l[k];
        const setWhole = (v: ActionConfig | undefined) => this._patchLayer(i, { [k]: v });
        const where = this._actionWhere(label, a, setWhole);
        if (a?.action === "layer-card") return html`<div class="action-row">${where}${this._localActionEditor(a, setWhole)}</div>`;
        const aimNote = ent && (a?.action === "perform-action" || a?.action === "call-service") && !this._actionHasTarget(a)
          ? html`<div class="muted aim-note">Works on <b>${String(this._hass?.states?.[ent]?.attributes?.friendly_name ?? ent)}</b> (the entity above). Add a target only to control something else.</div>`
          : nothing;
        if (haSelectorReady() && this._hass)
          return html`<div class="action-row">${where}${this._haAction(label, a, setWhole)}${aimNote}</div>`;
        const set = (patch: Partial<ActionConfig> | undefined) => {
          if (!patch) return this._patchLayer(i, { [k]: undefined });
          const next: Record<string, unknown> = { ...(a ?? { action: "none" }), ...patch };
          for (const key of Object.keys(next)) if (next[key] === undefined || next[key] === "") delete next[key];
          this._patchLayer(i, { [k]: next as unknown as ActionConfig });
        };
        return html`<div class="action-row">${where}
          <label>${label}
            <select @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value as ActionConfig["action"];
              if (v === "none") set(undefined);
              else set({ action: v });
            }}>${types.map(([v, t]) => html`<option value=${v} ?selected=${(a?.action ?? "none") === v}>${t}</option>`)}</select>
          </label>
          ${a?.action === "navigate"
            ? html`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${a.navigation_path ?? ""}
                @change=${(e: Event) => set({ navigation_path: (e.target as HTMLInputElement).value.trim() })} /></label>`
            : nothing}
          ${a?.action === "url"
            ? html`<label>Web address <input type="text" placeholder="https://…" .value=${a.url_path ?? ""}
                @change=${(e: Event) => set({ url_path: (e.target as HTMLInputElement).value.trim() })} /></label>`
            : nothing}
          ${a?.action === "perform-action" || a?.action === "call-service" ? this._actionPicker(a, set, ent || undefined) : nothing}
          ${aimNote}
        </div>`;
      })}
    </details>`;
  }

  // ---------- scenes (Magic Move) ----------

  private _setScene(id: string): void {
    bus().scene = id;
    emit("state");
    this.requestUpdate();
  }

  private _renderScenes(): TemplateResult {
    const c = this._config!;
    const sc = c.scenes ?? [];
    const cur = bus().scene;
    const mm = c.magic_move ?? {};
    const setList = (list: NonNullable<LayerCardConfig["scenes"]>) => this._patchCard({ scenes: list.length ? list : undefined });
    const def = sc.find((x) => x.id === cur);
    const add = (name: string) => {
      let n = sc.length + 1;
      let id = `scene${n}`;
      while (sc.some((x) => x.id === id)) id = `scene${++n}`;
      setList([...sc, { id, name }]);
      this._setScene(id);
    };
    const eases: [string, string][] = [
      ["", "Smooth (default)"], ["ease-in-out", "Ease in and out"], ["linear", "Steady"],
      ["cubic-bezier(.34,1.56,.64,1)", "Spring"], ["cubic-bezier(.7,0,.3,1)", "Snappy"],
    ];
    return html`<div class="vsec scenes">
      <div class="muted">A scene is another arrangement of the same layers: day and night, movie mode, someone arriving. Pick a scene and move, resize,
        recolour, fade or hide layers; when the scene changes on the dashboard, every layer glides to its new place.</div>
      <div class="scene-list">
        <button class="choice ${!cur ? "on" : ""}" @click=${() => this._setScene("")}>Base</button>
        ${sc.map((x) => html`<button class="choice ${cur === x.id ? "on" : ""}" @click=${() => this._setScene(x.id)}>${x.name ?? x.id}</button>`)}
        <button @click=${() => add(sc.length ? `Scene ${sc.length + 1}` : "Night")}>＋ Add scene</button>
      </div>
      ${sc.length ? html`<div class="muted">Click between scenes to watch the move on the canvas.</div>` : nothing}
      ${def
        ? html`<label>Name <input type="text" .value=${def.name ?? ""} @change=${(e: Event) => setList(sc.map((x) => (x.id === def.id ? { ...x, name: (e.target as HTMLInputElement).value || undefined } : x)))} /></label>
            <div class="vsub">Shows by itself when</div>
            <div class="muted">Leave empty to show it only from a tap: give a layer the action “Show or hide layers › Switch scene”.</div>
            ${this._conditionsEditor(def.when ?? [], (v) => setList(sc.map((x) => (x.id === def.id ? clean({ ...x, when: v.length ? v : undefined }) : x))))}
            <div class="actions">
              <button @click=${() => {
                // Start the scene from where the layers are now in the base.
                this._setLayers(this._layers.map((l) => {
                  if (!l.scenes?.[def.id]) return l;
                  const next = { ...l.scenes };
                  delete next[def.id];
                  return clean({ ...l, scenes: Object.keys(next).length ? next : undefined });
                }));
              }}>Reset to base</button>
              <button class="danger" @click=${() => {
                setList(sc.filter((x) => x.id !== def.id));
                this._setLayers(this._layers.map((l) => {
                  if (!l.scenes?.[def.id]) return l;
                  const next = { ...l.scenes };
                  delete next[def.id];
                  return clean({ ...l, scenes: Object.keys(next).length ? next : undefined });
                }));
                this._setScene("");
              }}>Remove scene</button>
            </div>`
        : nothing}
      ${sc.length
        ? html`<div class="vsub">The move</div>
            <div class="scene-move">
              <label>Time <input type="number" min="0" max="5000" step="50" .value=${String(mm.duration ?? 700)}
                @change=${(e: Event) => this._patchCard({ magic_move: clean({ ...mm, duration: Number((e.target as HTMLInputElement).value) }) })} /> ms</label>
              <label>Feel <select @change=${(e: Event) => this._patchCard({ magic_move: clean({ ...mm, easing: (e.target as HTMLSelectElement).value || undefined }) })}>
                ${eases.map(([v, t]) => html`<option value=${v} ?selected=${(mm.easing ?? "") === v}>${t}</option>`)}</select></label>
              <label>One after another <input type="number" min="0" max="500" step="10" .value=${String(mm.stagger ?? 0)}
                @change=${(e: Event) => this._patchCard({ magic_move: clean({ ...mm, stagger: Number((e.target as HTMLInputElement).value) || undefined }) })} /> ms apart</label>
            </div>`
        : nothing}
    </div>`;
  }

  // ---------- device layouts ----------

  private _renderLayouts(): TemplateResult {
    const c = this._config!;
    const ls = c.layouts ?? [];
    const cur = bus().layout;
    const setLayout = (id: string) => {
      bus().layout = id;
      emit("state");
      this.requestUpdate();
    };
    const setList = (list: NonNullable<LayerCardConfig["layouts"]>) => this._patchCard({ layouts: list.length ? list : undefined });
    const presets: [string, string, string][] = [
      ["phone", "Phone", "(max-width: 600px)"],
      ["tablet", "Tablet", "(min-width: 601px) and (max-width: 1100px)"],
      ["portrait", "Portrait screens", "(orientation: portrait)"],
      ["wide", "Wide screens", "(min-width: 1101px)"],
    ];
    const def = ls.find((x) => x.id === cur);
    return html`<div class="row layouts-row">
        <label class="inline">Device layout
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            if (v.startsWith("+")) {
              const p = presets.find((x) => x[0] === v.slice(1))!;
              let id = p[0];
              let n = 2;
              while (ls.some((x) => x.id === id)) id = `${p[0]}${n++}`;
              setList([...ls, { id, name: p[1], media: p[2] }]);
              setLayout(id);
            } else setLayout(v);
          }}>
            <option value="" ?selected=${!cur}>Default</option>
            ${ls.map((x) => html`<option value=${x.id} ?selected=${cur === x.id}>${x.name ?? x.id}</option>`)}
            <optgroup label="Add a layout">
              ${presets.map(([id, n]) => html`<option value=${`+${id}`}>+ ${n}</option>`)}
            </optgroup>
          </select>
        </label>
        ${def
          ? html`<label class="inline">Used when <input type="text" .value=${def.media ?? ""} title="A CSS media query"
                @change=${(e: Event) => setList(ls.map((x) => (x.id === def.id ? { ...x, media: (e.target as HTMLInputElement).value.trim() || undefined } : x)))} /></label>
              ${c.design
                ? html`<label class="inline">Canvas <input type="number" class="small" min="100" .value=${String(def.design?.width ?? c.design.width)}
                      @change=${(e: Event) => this._resizeLayout(def.id, { width: Number((e.target as HTMLInputElement).value) || c.design!.width })} />
                    × <input type="number" class="small" min="100" .value=${String(def.design?.height ?? c.design.height)}
                      @change=${(e: Event) => this._resizeLayout(def.id, { height: Number((e.target as HTMLInputElement).value) || c.design!.height })} /> px</label>`
                : nothing}
              <button class="danger" @click=${() => {
                setList(ls.filter((x) => x.id !== def.id));
                this._setLayers(this._layers.map((l) => {
                  if (!l.layouts?.[def.id]) return l;
                  const next = { ...l.layouts };
                  delete next[def.id];
                  return clean({ ...l, layouts: Object.keys(next).length ? next : undefined });
                }));
                setLayout("");
              }}>Remove layout</button>`
          : html`<span class="muted">${ls.length ? "Pick a layout to move and resize layers for it." : "Add phone or tablet layouts: one card, laid out per device."}</span>`}
      </div>`;
  }

  // ---------- a picture dropped on a layer ----------

  /** Whether a dragged picture can go into layer `i` (picture, picture card or control part), and what to call it. */
  dropInfo(i: number, part?: string): { label: string; part?: string } | undefined {
    const l = this._layers[i];
    if (!l || l.locked || l.hidden || l.folder || l.share) return undefined;
    const name = l.name ?? l.card?.type ?? "Layer";
    if (l.picture) return { label: `Replace picture: ${name}` };
    if (l.card && (typeof (l.card as { image?: unknown }).image === "string" || /^picture/.test(String(l.card.type)))) return { label: `Card picture: ${name}` };
    if (l.control) {
      const parts = LayerCardEditor.controlParts(l.control);
      if (!parts.length) return undefined;
      const p = parts.find(([k]) => k === part) ?? parts[0];
      return { label: `${name}: ${p[1]}`, part: p[0] };
    }
    return undefined;
  }

  /** A picture was let go over layer `i`: ask what to do (replace it, or add it as a new layer). */
  dropOnLayer(items: Dropped[], index: number, part: string | undefined, x: number, y: number, at?: { x: number; y: number }): void {
    if (!items.length) return;
    this._dropMenu = { items, index, part: this.dropInfo(index, part)?.part, x, y, at };
  }

  private async _replaceWith(d: Dropped, i: number, part?: string): Promise<void> {
    const l = this._layers[i];
    if (!l) return;
    this._note = "Adding the picture…";
    this.requestUpdate();
    try {
      const { url, linked } = await this._resolvePicture(d);
      const cur = this._layers[i];
      if (cur.picture) this._patchLayer(i, { picture: { ...cur.picture, url } });
      else if (cur.card) this._patchLayer(i, { card: { ...cur.card, image: url } });
      else if (cur.control && part) this._patchLayer(i, { control: { ...cur.control, images: { ...(cur.control.images ?? {}), [part]: url } } });
      this._select(i);
      this._note = `Picture replaced${linked ? "; it's linked to the web address, because that site doesn't allow copying" : ""}`;
    } catch (e) {
      this._note = `Couldn't use that picture (${(e as Error).message})`;
    }
    this.requestUpdate();
  }

  private _renderDropMenu(): TemplateResult {
    const m = this._dropMenu!;
    const l = this._layers[m.index];
    const close = () => (this._dropMenu = undefined);
    if (!l) return html``;
    const go = (fn: () => unknown) => () => {
      close();
      void fn();
    };
    const x = Math.min(m.x, window.innerWidth - 240);
    const pos = m.y > window.innerHeight / 2 ? `bottom:${Math.max(4, window.innerHeight - m.y)}px` : `top:${Math.max(4, m.y)}px`;
    const name = l.name ?? l.card?.type ?? "Layer";
    const parts = l.control ? LayerCardEditor.controlParts(l.control) : [];
    const first = m.items[0];
    return html`<div class="menu-back" @pointerdown=${close} @contextmenu=${(e: Event) => { e.preventDefault(); close(); }}></div>
      <div class="ctx-menu drop-menu" style="left:${x}px;${pos}" @keydown=${(e: KeyboardEvent) => e.key === "Escape" && close()}>
        <div class="ctx-title">${name}</div>
        ${l.control
          ? html`${parts.map(([k, label]) => html`<button class=${k === m.part ? "on" : ""} @click=${go(() => this._replaceWith(first, m.index, k))}>
              ${k === m.part ? "● " : ""}Use for ${label.toLowerCase()}</button>`)}`
          : html`<button class="on" @click=${go(() => this._replaceWith(first, m.index))}>Replace picture</button>`}
        <hr />
        <button @click=${go(() => this.importDropped(m.items, m.at))}>Add as a new layer</button>
        <button @click=${close}>Cancel</button>
      </div>`;
  }

  // ---------- right-click menu ----------

  private _renderMenu(): TemplateResult {
    const m = this._menu!;
    const i = m.index;
    const l = this._layers[i];
    const sel = this._selection();
    const close = () => (this._menu = undefined);
    const item = (label: string, fn: () => void, disabled = false) =>
      html`<button ?disabled=${disabled} @click=${() => { close(); fn(); }}>${label}</button>`;
    const mode = (md: "transform" | "crop") => {
      bus().mode = md;
      emit("state");
    };
    const n = this._layers.length;
    const x = Math.max(4, Math.min(m.x, window.innerWidth - (this.hasAttribute("touch") ? 270 : 230)));
    // Open towards the side with more room, and scroll inside when even that is too short.
    const H = window.innerHeight;
    const up = m.y > H / 2;
    const room = this.hasAttribute("sheet") ? "" : `;max-height:${Math.max(160, (up ? m.y : H - m.y) - 8)}px`;
    const pos = (up ? `bottom:${Math.max(4, H - m.y)}px` : `top:${Math.max(4, m.y)}px`) + room;
    return html`<div class="menu-back" @pointerdown=${close} @contextmenu=${(e: Event) => { e.preventDefault(); close(); }}></div>
      <div class="ctx-menu" style="left:${x}px;${pos}">
        ${(m.under?.length ?? 0) > 1
          ? html`<div class="ctx-title">Layers here</div>
              ${m.under!.map((k) => html`<button class=${k === this._selected ? "on" : ""} @click=${() => { close(); this._setMulti([]); this._select(k); }}>
                ${k === this._selected ? "● " : ""}${this._layers[k]?.name ?? this._layers[k]?.card?.type ?? "Layer"}</button>`)}
              <hr />`
          : nothing}
        ${!l
          ? html`${item("Paste layers", () => this._pasteLayers())}
              ${item("Add a card…", () => this._openModal({ kind: "add", index: -1 }))}
              ${item("Add text", () => this._addSpecial("text"))}
              ${item("New folder", () => this._addSpecial("folder"))}`
          : html`<div class="ctx-title">${l.name ?? l.card?.type ?? "Layer"}${sel.length > 1 ? ` + ${sel.length - 1}` : ""}</div>
              ${l.card ? item("Edit card…", () => this._openModal({ kind: "card", index: i })) : nothing}
              ${l.card ? item("Change card…", () => this._openModal({ kind: "change", index: i })) : nothing}
              ${l.share ? item("Shared space options…", () => this._openModal({ kind: "share", index: i })) : nothing}
              ${item("Rename", () => this._startRename(i))}
              ${item("Duplicate", () => this._duplicate(i))}
              ${!l.folder && !l.share && !l.adjust ? item("Duplicate as linked copy", () => this._linkedCopy(i)) : nothing}
              ${item("Delete", () => this._delete(i))}
              ${l.clip_to_below
                ? item("Release clipping mask", () => this._toggleClip(i))
                : !l.folder && !l.share && !l.adjust ? item("Create clipping mask", () => this._toggleClip(i), this._clipBase(i) < 0) : nothing}
              <hr />
              ${item("Bring to front", () => this._move(i, n - 1), i >= n - 1)}
              ${item("Bring forward", () => this._move(i, i + 1), i >= n - 1)}
              ${item("Send backward", () => this._move(i, i - 1), i <= 0)}
              ${item("Send to back", () => this._move(i, 0), i <= 0)}
              <hr />
              ${sel.length > 1 ? item("Share space", () => this._wrap("share")) : nothing}
              ${item(sel.length > 1 ? "Put in a new folder" : "Put in a folder", () => this._wrap("folder"))}
              ${l.parent || l.folder || l.share ? item(l.folder || l.share ? "Remove folder, keep layers" : "Take out of folder", () => this._unwrap()) : nothing}
              ${!l.folder && !l.share && !l.adjust ? item(l.lock_scale ? "Turn lock scale off" : "Lock scale", () => this._toggleLockScale(i)) : nothing}
              ${item(l.locked ? "Unlock" : "Lock", () => this._patchLayer(i, { locked: l.locked ? undefined : true }))}
              ${item(l.hidden ? "Show" : "Hide", () => this._patchLayer(i, { hidden: l.hidden ? undefined : true }))}
              ${item("Free Transform (T)", () => mode("transform"))}
              ${item("Flip horizontal", () => this._patchLayer(i, { flip_x: l.flip_x ? undefined : true }))}
              ${item("Flip vertical", () => this._patchLayer(i, { flip_y: l.flip_y ? undefined : true }))}
              ${!l.folder ? item("Crop (C)", () => mode("crop")) : nothing}
              <hr />
              ${item("Copy layers", () => this._copyLayers())}
              ${item("Paste layers", () => this._pasteLayers())}
              ${item("Copy layer style", () => this._copyStyle())}
              ${item("Paste layer style", () => this._pasteStyle())}`}
      </div>`;
  }

  // ---------- pop-ups ----------

  private _renderModal(): TemplateResult {
    const m = this._modal!;
    const close = () => this._openModal(undefined);
    const l = this._layers[m.index];
    let title = "";
    let body: TemplateResult | typeof nothing = nothing;
    if (m.kind === "studio") {
      title = "Design studio";
      body = this._studio.render({
        config: this._config!, index: this._selected, user: this._hass?.user?.id ?? "",
        commit: config => this._commit(config),
        select: index => { this._setMulti([]); this._select(index); },
        redraw: () => this.requestUpdate(),
        menu: command => this._onMenu(new CustomEvent("menu", { detail: command })),
      });
    } else if (m.kind === "card" && l?.card) {
      title = `Edit card: ${l.name ?? l.card.type}`;
      const r = bus().rects[m.index];
      const w = Math.round(r?.width || 400);
      const h = l.height === undefined || l.height === "auto" || !r?.height ? 0 : Math.round(r.height);
      body = html`<div class="card-edit">
        <div class="card-edit-form">${this._renderCardEditor(m.index, l)}</div>
        <div class="card-edit-preview">
          <div class="muted">Preview at the layer's size (${w}${h ? ` × ${h}` : ""} px)</div>
          <div class="cp-stage"><div class="cp-box" style="width:${w}px;${h ? `height:${h}px;` : ""}">${this._cardPreview(l.card as Record<string, unknown>)}</div></div>
        </div>
      </div>`;
    } else if (m.kind === "add" || m.kind === "change") {
      title = m.kind === "add" ? "Add a card" : `Change card: ${l?.name ?? ""}`;
      body = this._renderAddDialog(m.kind === "change" ? m.index : -1);
    } else if (m.kind === "share" && l?.share) {
      title = `Shared space: ${l.name ?? ""}`;
      body = this._renderShareDialog(m.index, l);
    } else if (m.kind === "import-layers" && this._imp) {
      title = `Import layers: ${this._imp.file.name}`;
      body = this._renderImportLayers();
    } else if (m.kind === "new") {
      title = "New card";
      body = this._renderNew();
    } else if (m.kind === "ai") {
      title = "✨ AI Studio";
      body = this._renderAi();
    } else if (m.kind === "designs") {
      title = "Starter designs";
      body = this._renderGallery();
    } else if (m.kind === "design" && this._design) {
      title = this._design.file.name;
      body = this._renderDesignForm();
    } else if (m.kind === "export") {
      title = "Design file";
      body = this._renderExport();
    } else if (m.kind === "view") {
      title = "View and Config";
      body = this._renderViewWindow();
    } else if (m.kind === "perf") {
      title = "Performance";
      body = this._renderPerf();
    } else if (m.kind === "tips") {
      title = "Canvas tips";
      body = this._renderTips();
    } else if (m.kind === "yaml") {
      title = "Paste YAML: a card or a whole view";
      body = this._renderYamlImport();
    } else if (m.kind === "repeat") {
      title = "Repeat for each entity";
      body = this._renderRepeat();
    } else if (m.kind === "history") {
      title = "History";
      body = this._renderHistory();
    } else if (m.kind === "swap") {
      title = "Swap entities";
      body = this._renderSwap();
    } else if (m.kind === "bg-remove" && this._bgr && l?.picture) {
      title = `Remove background: ${l.name ?? "Picture"}`;
      body = this._renderBgRemove();
    } else if (m.kind === "save-design") {
      title = "Save as my design";
      body = this._renderSaveDesign();
    } else {
      queueMicrotask(close);
    }
    return html`<div class="modal-back" @pointerdown=${(e: Event) => e.target === e.currentTarget && close()}>
      <div class="modal ${m.kind === "export" ? "share" : m.kind}">
        <div class="modal-head"><b>${title}</b><span class="spacer"></span><button class="primary-btn" @click=${close}>Done</button></div>
        <div class="modal-body">${body}</div>
      </div>
    </div>`;
  }

  // ---------- design files and starter designs ----------

  private _library = new Library();
  private _galleryQuery = "";

  private _openGallery(): void {
    this._library.open(this._hass?.user?.id ?? "");
    this._galleryQuery = "";
    this._openModal({ kind: "designs", index: -1 });
    void this._loadMyDesigns();
    remoteTemplates().then((r) => {
      this._library.loaded(r);
      this._templates = mergeTemplates(r);
      this.requestUpdate();
    });
  }

  private _openDesign(file: DesignFile): void {
    this._design = { file, map: suggestEntities(file.slots, this._hass), pics: {} };
    this._openModal({ kind: "design", index: -1 });
  }

  private _pickDesignFile(): void {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.onchange = async () => {
      const f = input.files?.[0];
      if (!f) return;
      try {
        this._openDesign(parseDesign(await f.text(), this._hass));
      } catch (e) {
        this._note = (e as Error).message;
        this.requestUpdate();
      }
    };
    input.click();
  }

  /** A small live copy of a design, at the card's real layout. */
  private _designThumb(key: string, cfg: LayerCardConfig, readOnly = false): HTMLElement {
    let el = this._thumbs.get(key);
    if (!el) {
      el = document.createElement("layer-card") as NonNullable<typeof el>;
      (el as unknown as { preview: boolean }).preview = true;
      this._thumbs.set(key, el);
    }
    const json = JSON.stringify(cfg);
    if (el._lcJson !== json) {
      el._lcJson = json;
      try {
        el.setConfig?.(JSON.parse(json));
      } catch {
        /* a broken design shows nothing */
      }
    }
    el.hass = readOnly && this._hass ? simulatedHass(this._hass, new Map()) : this._hass;
    return el;
  }

  private _previewConfig(file: DesignFile, map: Record<string, string>, pics: Record<string, File> = {}): LayerCardConfig {
    const urls: Record<string, string> = {};
    for (const [k, f] of Object.entries(pics)) {
      if (!this._picUrls.has(f)) this._picUrls.set(f, URL.createObjectURL(f));
      urls[k] = this._picUrls.get(f)!;
    }
    return designConfig(file, map, urls);
  }

  private _renderGallery(): TemplateResult {
    const mine = this._library.filter(this._myDesigns, true, this._galleryQuery);
    const starters = this._library.filter(this._templates, false, this._galleryQuery);
    const count = mine.length + starters.length;
    const tile = (t: DesignFile, key: string, mine: boolean) => html`<div class="design-tile-wrap">
        <button class="design-tile" @click=${() => this._openDesign(t)}>
          <div class="design-thumb">${this._designThumb(key, this._previewConfig(t, suggestEntities(t.slots, this._hass)))}</div>
          <b>${t.name}</b>
          <span class="muted">${t.slots.length ? [...new Set(t.slots.map(s => s.domain))].join(" · ") : "No entities needed"}</span>
          ${t.description ? html`<span class="muted">${t.description}</span>` : nothing}
        </button>
        ${this._library.actions(t, () => this.requestUpdate())}
        ${mine ? html`<button class="tile-del" title="Remove from my designs" @click=${() => this._storeMyDesigns(this._myDesigns.filter((x) => x !== t))}>✕</button>` : nothing}
      </div>`;
    return html`<div class="gallery">
      <button class="ai-start" @click=${() => this._openModal({ kind: "ai", index: -1 })}>✨ <b>AI Studio</b> <span class="muted">Create, edit, enhance or diagnose</span></button>
      <div class="muted">Pick a design, match your entities, then check the preview. You can add it as a folder or replace the current card.</div>
      ${this._library.header([...this._templates, ...this._myDesigns], () => this.requestUpdate())}
      <label>Search designs
        <input type="search" placeholder="Try room, camera or media_player" .value=${this._galleryQuery}
          @input=${(e: Event) => {
            this._galleryQuery = (e.target as HTMLInputElement).value;
            this.requestUpdate();
          }} />
      </label>
      <div role="status" class="muted">${count ? `${count} design${count === 1 ? "" : "s"}` : "No matching designs. Try a different name or entity."}</div>
      ${mine.length ? html`<div class="section-title">My designs</div>
        <div class="gallery-grid">${mine.map(t => tile(t, `m:${t.id ?? t.name}`, true))}</div>` : nothing}
      ${templatePacks(starters).map(([pack, list]) => html`
        <div class="section-title">${pack || "Starter designs"}</div>
        <div class="gallery-grid">${list.map(t => tile(t, `g:${t.id ?? t.name}`, false))}</div>`)}
      <div class="actions">
        <button @click=${() => this._pickDesignFile()}>⤒ Open a design file…</button>
        <span class="muted">${this._note || "Made something nice? File › Export shares it as a file, File › Save as my design keeps it here."}</span>
      </div>
    </div>`;
  }

  private _renderDesignForm(): TemplateResult {
    const d = this._design!;
    const f = d.file;
    const set = (p: Partial<NonNullable<LayerCardEditor["_design"]>>) => {
      this._design = { ...d, ...p };
    };
    const asks = Object.entries(f.assets ?? {}).filter(([, a]) => a.prompt);
    const packed = Object.values(f.assets ?? {}).filter((a) => a.data).length;
    const empty = this._layers.length === 0;
    return html`<div class="design-form">
      <div class="design-fields">
        ${f.description ? html`<div class="muted">${f.description}</div>` : nothing}
        ${f.slots.length && Object.keys((this._hass as unknown as { areas?: object })?.areas ?? {}).length
          ? html`<label>For the room <select @change=${(e: Event) => {
              const area = (e.target as HTMLSelectElement).value;
              set({ map: suggestEntities(f.slots, this._hass, area || undefined) });
            }}><option value="">Any room</option>
              ${Object.values((this._hass as unknown as { areas: Record<string, { area_id: string; name: string }> }).areas).map((a) => html`<option value=${a.area_id}>${a.name}</option>`)}</select></label>`
          : nothing}
        ${f.slots.length
          ? html`<div class="section-title">Your entities</div>
              ${f.slots.map((s) => {
                return this._entityField(`${s.label ?? s.id}${s.optional ? " (optional, leave empty to leave it out)" : ""}`, d.map[s.id],
                  (id) => set({ map: { ...d.map, [s.id]: id } }), [s.domain], s.id);
              })}`
          : nothing}
        ${asks.length
          ? html`<div class="section-title">Your pictures</div>
              ${asks.map(([k, a]) => html`<label>${a.prompt}
                <span class="row"><label class="upload-btn">${d.pics[k] ? `✓ ${d.pics[k].name}` : "⤒ Choose…"}<input type="file" accept="image/*,video/*" hidden
                  @change=${(e: Event) => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) set({ pics: { ...d.pics, [k]: file } });
                  }} /></label></span></label>`)}
              <div class="muted">You can also add or change pictures later in each layer.</div>`
          : nothing}
        ${packed ? html`<div class="muted">${packed} picture${packed === 1 ? "" : "s"} or video${packed === 1 ? "" : "s"} inside the file will be uploaded to Home Assistant.</div>` : nothing}
        ${d.error ? html`<div class="upload-error">${d.error}</div>` : nothing}
        <div class="actions">
          ${empty
            ? html`<button class="primary-btn" ?disabled=${!!d.busy} @click=${() => this._applyDesign("replace")}>${d.busy ?? "Use this design"}</button>`
            : html`<button class="primary-btn" ?disabled=${!!d.busy} title="Adds the design's layers in a new folder" @click=${() => this._applyDesign("add")}>${d.busy ?? "Add on top"}</button>
                <button ?disabled=${!!d.busy} title="Replaces this card's layers and settings" @click=${() => this._applyDesign("replace")}>Replace this card</button>`}
          <button ?disabled=${!!d.busy} @click=${() => this._openGallery()}>Back</button>
        </div>
      </div>
      <div class="design-preview">${this._designThumb("design", this._previewConfig(f, d.map, d.pics))}</div>
    </div>`;
  }

  /** Uploads the design's pictures, points it at the chosen entities and puts it on the card. */
  private _renderNew(): TemplateResult {
    const n = this._new;
    const set = (p: Partial<typeof n>) => (this._new = { ...n, ...p });
    const cat = NEW_CATS.find((c) => c.id === n.cat) ?? NEW_CATS[0];
    const pickSize = (p: NewPreset) => {
      const o = p.w >= p.h ? "landscape" : "portrait";
      const turn = p.rotate && n.orientation !== o;
      set({ preset: p.id, width: turn ? p.h : p.w, height: turn ? p.w : p.h, orientation: turn ? n.orientation : o });
    };
    const turn = (o: "portrait" | "landscape") => {
      const a = Math.min(n.width, n.height);
      const b = Math.max(n.width, n.height);
      set({ orientation: o, width: o === "portrait" ? a : b, height: o === "portrait" ? b : a });
    };
    const create = (then?: string) => {
      const known = PRESETS.find((x) => x.id === n.preset);
      const pages = Math.max(1, Math.round(n.pages) || 1);
      const design = clean({
        preset: known ? known.id : undefined,
        orientation: known ? n.orientation : undefined,
        width: Math.max(100, Math.round(n.width) || 800),
        height: Math.max(100, Math.round(n.height) || 600),
        pages: n.movement === "vertical" || n.movement === "map" ? (pages > 1 ? pages : undefined) : undefined,
        pages_across: n.movement === "horizontal" || n.movement === "map" ? (n.across > 1 ? n.across : undefined) : undefined,
      }) as LayerCardConfig["design"];
      const bg = n.background === "custom" ? n.color : n.background;
      const grad = NEW_GRADIENTS.find((g) => g[0] === bg);
      const cfg = clean({
        type: this._config?.type ?? "custom:scene-smith",
        design,
        fit: n.fit === "screen" ? "screen" : undefined,
        movement: n.movement === "static" ? undefined : n.movement,
        pages_snap: n.snap && n.movement !== "static" && n.movement !== "map" ? true : undefined,
        page_dots: n.dots && n.movement !== "static" && n.movement !== "map" ? (n.movement === "horizontal" ? "bottom" : "right") : undefined,
        background: grad ? undefined : bg || undefined,
        background_gradient: grad ? { angle: 160, colors: grad[2] } : undefined,
        layers: [],
      }) as LayerCardConfig;
      this._commit(cfg);
      bus().layout = "";
      bus().scene = "";
      if (n.grid !== bus().grid) this._setView({ grid: n.grid });
      this._setMulti([]);
      this._select(-1);
      this._note = this._layers.length ? "" : "New card. Undo (Ctrl+Z) brings the old one back.";
      this._openModal(undefined);
      emit("state");
      const go = then ?? n.start;
      if (go === "gallery") this._openGallery();
      else if (go === "ai") this._openModal({ kind: "ai", index: -1 });
      else if (go === "yaml") {
        this._yamlText = "";
        this._openModal({ kind: "yaml", index: -1 });
      } else if (go === "psd") this._pickLayeredFile();
      else if (go === "picture") this._importPicture();
    };
    const box = (w: number, h: number) => {
      const k = 34 / Math.max(w, h);
      return html`<span class="np-box" style="width:${Math.round(w * k)}px;height:${Math.round(h * k)}px"></span>`;
    };
    const moves: [typeof n.movement, string, string][] = [
      ["static", "Static", "One screen, fits"],
      ["vertical", "Scroll down", "Pages one under another"],
      ["horizontal", "Swipe across", "Pages side by side"],
      ["map", "Map", "Pinch, zoom and drag"],
    ];
    const starts: [string, string][] = [
      ["blank", "Blank"], ["gallery", "Starter design"], ["ai", "✨ AI Studio"],
      ["psd", "Photoshop or Figma file"], ["picture", "A picture"], ["yaml", "Paste YAML"],
    ];
    return html`<div class="new-doc">
      <div class="nd-cats">
        ${NEW_CATS.map((c) => html`<button class="vnav ${c.id === cat.id ? "on" : ""}" @click=${() => set({ cat: c.id })}>${c.icon} ${c.label}</button>`)}
      </div>
      <div class="nd-presets">
        <div class="vsub">${cat.label}</div>
        <div class="np-grid">
          ${cat.presets.map((p) => html`<button class="np ${n.preset === p.id ? "on" : ""}" @click=${() => pickSize(p)}>
            <span class="np-art">${box(p.w, p.h)}</span><b>${p.label}</b><span class="muted">${p.w} × ${p.h} px</span></button>`)}
        </div>
      </div>
      <div class="nd-side">
        <div class="vsub">Size</div>
        <div class="nd-row">
          <label>Width <input type="number" min="100" .value=${String(n.width)} @change=${(e: Event) => set({ preset: "", width: Number((e.target as HTMLInputElement).value) })} /></label>
          <label>Height <input type="number" min="100" .value=${String(n.height)} @change=${(e: Event) => set({ preset: "", height: Number((e.target as HTMLInputElement).value) })} /></label>
        </div>
        <div class="nd-row seg">
          <button class="choice ${n.width < n.height ? "on" : ""}" title="Portrait" @click=${() => turn("portrait")}>▯ Portrait</button>
          <button class="choice ${n.width >= n.height ? "on" : ""}" title="Landscape" @click=${() => turn("landscape")}>▭ Landscape</button>
        </div>
        <label>On the dashboard <select @change=${(e: Event) => set({ fit: (e.target as HTMLSelectElement).value as "width" })}>
          <option value="width" ?selected=${n.fit === "width"}>Fill the card's width</option>
          <option value="screen" ?selected=${n.fit === "screen"}>Fit the whole screen (no scrolling)</option></select></label>

        <div class="vsub">Movement</div>
        <div class="nd-moves">
          ${moves.map(([v, t, d]) => html`<button class="choice ${n.movement === v ? "on" : ""}" title=${d} @click=${() => set({ movement: v })}><b>${t}</b><span class="muted">${d}</span></button>`)}
        </div>
        ${n.movement !== "static"
          ? html`<div class="nd-row">
              ${n.movement === "vertical" || n.movement === "map"
                ? html`<label>Pages down <input type="number" min="1" max="20" .value=${String(n.pages)} @change=${(e: Event) => set({ pages: Number((e.target as HTMLInputElement).value) })} /></label>`
                : nothing}
              ${n.movement === "horizontal" || n.movement === "map"
                ? html`<label>Pages across <input type="number" min="1" max="20" .value=${String(n.across)} @change=${(e: Event) => set({ across: Number((e.target as HTMLInputElement).value) })} /></label>`
                : nothing}
            </div>
            ${n.movement !== "map"
              ? html`<label class="check"><input type="checkbox" .checked=${n.snap} @change=${(e: Event) => set({ snap: (e.target as HTMLInputElement).checked })} /> Snap to each page</label>
                  <label class="check"><input type="checkbox" .checked=${n.dots} @change=${(e: Event) => set({ dots: (e.target as HTMLInputElement).checked })} /> Page dots</label>`
              : nothing}`
          : nothing}

        <div class="vsub">Background</div>
        <div class="nd-bgs">
          ${NEW_BGS.map(([v, t, sw]) => html`<button class="nd-bg ${n.background === v ? "on" : ""}" title=${t} @click=${() => set({ background: v })}>
            <span class="sw" style="background:${sw}"></span>${t}</button>`)}
          ${NEW_GRADIENTS.map(([v, t, cs]) => html`<button class="nd-bg ${n.background === v ? "on" : ""}" title=${t} @click=${() => set({ background: v })}>
            <span class="sw" style="background:linear-gradient(160deg, ${cs.join(", ")})"></span>${t}</button>`)}
          <label class="nd-bg ${n.background === "custom" ? "on" : ""}"><input type="color" .value=${n.color} @input=${(e: Event) => set({ background: "custom", color: (e.target as HTMLInputElement).value })} /> Colour…</label>
        </div>

        <div class="vsub">Editing</div>
        <label>Grid <select @change=${(e: Event) => set({ grid: Number((e.target as HTMLSelectElement).value) })}>
          ${[0, 5, 10, 20, 25, 50].map((g) => html`<option value=${g} ?selected=${n.grid === g}>${g ? `${g} px` : "Off"}</option>`)}</select></label>

        <div class="vsub">Start with</div>
        <div class="nd-starts">
          ${starts.map(([v, t]) => html`<button class="choice ${n.start === v ? "on" : ""}" @click=${() => set({ start: v })}>${t}</button>`)}
        </div>
        ${this._layers.length ? html`<div class="muted">This card's ${this._layers.length} layers go. Undo brings them back.</div>` : nothing}
        <div class="actions"><button class="primary-btn" @click=${() => create()}>Create</button></div>
      </div>
    </div>`;
  }

  // ---------- remove background ----------

  private _bgr?: {
    index: number;
    method: BgMethod;
    tolerance: number;
    edgesOnly: boolean;
    src?: Blob;
    srcUrl?: string;
    out?: Blob;
    outUrl?: string;
    busy?: string;
    percent?: number;
    error?: string;
  };

  private _openBgRemove(i: number): void {
    const url = this._layers[i]?.picture?.url;
    if (!url) return;
    let prev: BgMethod = "best";
    try {
      prev = (localStorage.getItem("layer-card-bg-method") as BgMethod) || "best";
    } catch {
      /* private mode */
    }
    this._bgr = { index: i, method: prev in BG_MODELS || prev === "colour" ? prev : "best", tolerance: 12, edgesOnly: true, busy: "Opening the picture…" };
    this._openModal({ kind: "bg-remove", index: i });
    fetchLocal(url, this._hass as never)
      .then((src) => {
        if (this._bgr?.index !== i) return;
        this._setBgr({ src, srcUrl: URL.createObjectURL(src), busy: undefined });
        // Solid colour is instant, so show it straight away.
        if (this._bgr?.method === "colour") void this._runBgRemove();
      })
      .catch(() => {
        if (this._bgr?.index !== i) return;
        this._setBgr({
          busy: undefined,
          error: "Couldn't open this picture: its site doesn't let other pages edit it. Upload a copy (drag it in, or ⤒ Upload) and try again.",
        });
      });
  }

  private _setBgr(patch: Partial<NonNullable<LayerCardEditor["_bgr"]>>): void {
    if (!this._bgr) return;
    this._bgr = { ...this._bgr, ...patch };
    this.requestUpdate();
  }

  private async _runBgRemove(): Promise<void> {
    const b = this._bgr;
    if (!b?.src) return;
    try {
      localStorage.setItem("layer-card-bg-method", b.method);
    } catch {
      /* private mode */
    }
    this._setBgr({ busy: b.method === "colour" ? "Working…" : "Starting…", percent: undefined, error: undefined });
    try {
      const out =
        b.method === "colour"
          ? await cutColour(b.src, { tolerance: b.tolerance, edgesOnly: b.edgesOnly })
          : await cutAuto(b.src, b.method, (p) => this._bgr?.index === b.index && this._setBgr({ busy: p.text, percent: p.percent }));
      if (this._bgr?.index !== b.index) return;
      if (this._bgr.outUrl) URL.revokeObjectURL(this._bgr.outUrl);
      this._setBgr({ out, outUrl: URL.createObjectURL(out), busy: undefined, percent: undefined });
    } catch (e) {
      this._setBgr({ busy: undefined, percent: undefined, error: (e as Error).message });
    }
  }

  private async _applyBgRemove(): Promise<void> {
    const b = this._bgr;
    const l = b && this._layers[b.index];
    if (!b?.out || !l?.picture) return;
    this._setBgr({ busy: "Saving…" });
    try {
      const png = await fitPng(b.out);
      const base = (l.name ?? "picture").replace(/[^\w -]+/g, "").trim() || "picture";
      const url = await this._keepPicture(new File([png], `${base} cut out.png`, { type: "image/png" }));
      this._patchLayer(b.index, { picture: { ...l.picture, url } });
      const idx = b.index;
      this._closeBgRemove();
      this._note = "Background removed. Undo (Ctrl+Z) brings it back.";
      // The empty edges left by the cut-out are cropped off, so the box hugs what's left.
      if (prefs().trim_import !== false) setTimeout(() => void this._cropToContent(idx), 300);
    } catch (e) {
      this._setBgr({ busy: undefined, error: (e as Error).message });
    }
  }

  private _closeBgRemove(): void {
    if (this._bgr?.srcUrl) URL.revokeObjectURL(this._bgr.srcUrl);
    if (this._bgr?.outUrl) URL.revokeObjectURL(this._bgr.outUrl);
    this._bgr = undefined;
    this._openModal(undefined);
  }

  private _renderBgRemove(): TemplateResult {
    const b = this._bgr!;
    const methods: [BgMethod, string, string][] = [
      ["best", BG_MODELS.best.label, BG_MODELS.best.note],
      ["people", BG_MODELS.people.label, BG_MODELS.people.note],
      ["colour", "Solid colour", "Takes out the colour around the edge, for plain backgrounds. Instant, works offline."],
    ];
    const pick = (method: BgMethod) => {
      this._setBgr({ method, out: undefined, error: undefined });
      if (method === "colour") void this._runBgRemove();
    };
    const colourSet = (patch: { tolerance?: number; edgesOnly?: boolean }) => {
      this._setBgr(patch);
      void this._runBgRemove();
    };
    return html`<div class="bgr">
      <div class="bgr-methods">
        ${methods.map(([v, t, note]) => html`<button class="choice ${b.method === v ? "on" : ""}" ?disabled=${!!b.busy && !!b.src} @click=${() => pick(v)}>
          <b>${t}</b><span class="muted">${note}</span></button>`)}
      </div>
      ${b.method === "colour"
        ? html`<div class="bgr-opts">
            <label>Tolerance <input type="range" min="0" max="60" .value=${String(b.tolerance)}
              @change=${(e: Event) => colourSet({ tolerance: Number((e.target as HTMLInputElement).value) })} /> ${b.tolerance}</label>
            <label class="check"><input type="checkbox" .checked=${b.edgesOnly} @change=${(e: Event) => colourSet({ edgesOnly: (e.target as HTMLInputElement).checked })} />
              Only background touching the edges (keeps the same colour inside the subject)</label>
          </div>`
        : nothing}
      <div class="bgr-view">
        <figure><figcaption>Before</figcaption><div class="bgr-img">${b.srcUrl ? html`<img src=${b.srcUrl} alt="" />` : nothing}</div></figure>
        <figure><figcaption>After</figcaption><div class="bgr-img checker">
          ${b.outUrl && b.out ? html`<img src=${b.outUrl} alt="" />` : nothing}
          ${b.busy
            ? html`<div class="bgr-busy">${b.busy}${b.percent !== undefined ? html`<progress max="100" .value=${b.percent}></progress>` : nothing}</div>`
            : nothing}
        </div></figure>
      </div>
      ${b.error ? html`<div class="upload-error">${b.error}</div>` : nothing}
      ${b.method !== "colour" ? html`<div class="muted">Runs on this device: the picture never leaves your browser. The tool comes from cdn.jsdelivr.net and the model from huggingface.co; your browser keeps them after the first time.</div>` : nothing}
      <div class="actions">
        ${b.method !== "colour"
          ? html`<button class="primary-btn" ?disabled=${!b.src || !!b.busy} @click=${() => this._runBgRemove()}>${b.out ? "Run again" : "✂ Cut out"}</button>`
          : nothing}
        <button class="primary-btn" ?disabled=${!b.out || !!b.busy} @click=${() => this._applyBgRemove()}>Use this</button>
        <button @click=${() => this._closeBgRemove()}>Cancel</button>
      </div>
    </div>`;
  }

  /** File > Import Photoshop or Figma: picks a PSD or SVG and reads its layers. */
  private _pickLayeredFile(): void {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".psd,.svg,image/svg+xml,image/vnd.adobe.photoshop";
    input.onchange = () => {
      const f = input.files?.[0];
      if (f) this._openLayered(f);
    };
    input.click();
  }

  private _openLayered(f: File): void {
    const empty = !this._layers.length;
    this._imp = { file: f, busy: "Reading the file…", canvas: empty || !this._config?.design, folder: !empty, text: true };
    this._openModal({ kind: "import-layers", index: -1 });
    void this._readLayered();
  }

  private async _readLayered(): Promise<void> {
    const imp = this._imp;
    if (!imp) return;
    try {
      const isSvg = /\.svg$/i.test(imp.file.name) || imp.file.type === "image/svg+xml";
      const result = isSvg ? await readSvgFile(await imp.file.text()) : await readPsdFile(await imp.file.arrayBuffer(), undefined, imp.text);
      if (!result.items.length) throw new Error("No layers found in this file.");
      this._imp = { ...imp, result, busy: undefined, error: undefined };
    } catch (e) {
      this._imp = { ...imp, busy: undefined, error: (e as Error).message };
    }
  }

  private _renderImportLayers(): TemplateResult {
    const imp = this._imp!;
    const set = (p: Partial<NonNullable<typeof this._imp>>) => (this._imp = { ...imp, ...p });
    const r = imp.result;
    const count = (k: string) => r?.items.filter((x) => x.kind === k).length ?? 0;
    const isPsd = !/\.svg$/i.test(imp.file.name);
    return html`<div class="design-fields ai-form">
      <div class="muted">Each layer of the file becomes a layer here, in the same place. Pictures are uploaded to Home Assistant.
        ${isPsd ? "" : "From Figma: select the frame, Export › SVG. Untick “Outline text” to keep text editable."}</div>
      ${imp.busy ? html`<div>${imp.busy}</div>` : nothing}
      ${imp.error ? html`<div class="warn">${imp.error}</div>` : nothing}
      ${r
        ? html`<div><b>${r.width} × ${r.height} px</b> · ${count("picture")} pictures, ${count("text")} text, ${count("folder")} groups</div>
            <label class="check"><input type="checkbox" .checked=${imp.canvas} @change=${(e: Event) => set({ canvas: (e.target as HTMLInputElement).checked })} />
              Make the canvas ${r.width} × ${r.height} px, the file's size</label>
            <label class="check"><input type="checkbox" .checked=${imp.folder} @change=${(e: Event) => set({ folder: (e.target as HTMLInputElement).checked })} />
              Put everything in a folder</label>
            ${isPsd
              ? html`<label class="check"><input type="checkbox" .checked=${imp.text} @change=${(e: Event) => {
                  this._imp = { ...imp, text: (e.target as HTMLInputElement).checked, result: undefined, busy: "Reading the file…" };
                  void this._readLayered();
                }} /> Keep text as text (editable, can show live values)</label>`
              : nothing}
            <div class="actions"><button class="primary-btn" ?disabled=${!!imp.busy} @click=${() => this._importLayered()}>${imp.busy ? "Working…" : "Import layers"}</button></div>`
        : nothing}
    </div>`;
  }

  private async _importLayered(): Promise<void> {
    const imp = this._imp;
    const r = imp?.result;
    if (!imp || !r || !this._config) return;
    const pics = r.items.filter((x) => x.kind === "picture");
    try {
      // Where the file goes on the canvas: the whole canvas when it takes the file's size, else fitted in the middle.
      const d = designFor(this._config, bus().layout || undefined);
      const cw = imp.canvas ? r.width : d?.width ?? (bus().canvas.width || r.width);
      const ch = imp.canvas ? r.height : d?.height ?? (bus().canvas.height || r.height);
      const k = Math.min(cw / r.width, ch / r.height);
      const ox = (cw - r.width * k) / 2;
      const oy = (ch - r.height * k) / 2;
      const pos = (q: { left: number; top: number; width: number; height: number }) => ({
        x: r2(((ox + q.left * k) * 100) / cw),
        y: r2(((oy + q.top * k) * 100) / ch),
        width: r2((q.width * k * 100) / cw),
        height: r2((q.height * k * 100) / ch),
      });
      const taken = new Set(this._layers.map((l) => l.id).filter((x): x is string => !!x));
      const ids = new Map<string, string>();
      const idFor = (src?: string) => (src ? ids.get(src) : undefined);
      const out: LayerConfig[] = [];
      let top: string | undefined;
      if (imp.folder) {
        top = newId("folder");
        out.push({ name: imp.file.name.replace(/\.[^.]+$/, ""), id: top, folder: {} });
      }
      let done = 0;
      for (const it of r.items) {
        const parent = idFor(it.parent) ?? top;
        const common = { name: it.name, ...(parent ? { parent } : {}), ...(it.hidden ? { hidden: true } : {}), ...(it.opacity !== undefined ? { opacity: it.opacity } : {}) };
        if (it.kind === "folder") {
          let id = newId("folder");
          while (taken.has(id)) id = newId("folder");
          ids.set(it.id, id);
          out.push({ ...common, id, folder: {} });
        } else if (it.kind === "picture") {
          this._imp = { ...imp, busy: `Uploading ${++done} of ${pics.length}…` };
          const url = await this._upload(new File([it.blob], `${it.name.replace(/[^\w-]+/g, "_").slice(0, 40) || "layer"}.${it.ext}`, { type: it.blob.type || "image/png" }));
          out.push({ ...common, ...pos(it.rect), picture: { url, fit: "stretch" }, ...(it.blend ? { blend_mode: it.blend } : {}) });
        } else {
          out.push({
            ...common,
            ...pos(it.rect),
            text: clean({
              content: it.text,
              size: it.size ? Math.max(6, Math.round(it.size * k)) : undefined,
              color: it.color,
              font: it.font,
              weight: it.weight,
              align: it.align,
              valign: "top",
            }) as LayerConfig["text"],
          });
        }
      }
      // Folders come before their contents in the file; SceneSmith lists bottom first, as the file does.
      let cfg: LayerCardConfig = { ...this._config, layers: [...this._layers, ...out] };
      if (imp.canvas) cfg = { ...cfg, design: { ...(this._config.design ?? {}), width: r.width, height: r.height, preset: undefined, orientation: undefined } as LayerCardConfig["design"] };
      this._commit(clean(cfg));
      this._imp = undefined;
      this._openModal(undefined);
      this._note = `Imported ${out.length} layers. Undo (Ctrl+Z) takes them out again.`;
    } catch (e) {
      this._imp = { ...imp, busy: undefined, error: (e as Error).message };
    }
  }

  private _renderAi(): TemplateResult {
    const a = this._ai;
    const config = this._config!;
    const draft = a.draft;
    const set = (patch: Partial<typeof a>) => (this._ai = { ...this._ai, ...patch });
    const tasks = aiTaskEntities(this._hass);
    const areas = Object.values((this._hass as unknown as { areas?: Record<string, { area_id: string; name: string }> })?.areas ?? {});
    const examples = {
      Edit: "Make the selected layer 20% smaller and move it right",
      Create: "Build a music panel with track title, artwork tile and a volume slider",
      Enhance: "Improve spacing and contrast while keeping my colour palette",
      Diagnose: "Why might my controls be hard to tap?",
    };
    const selected = this._selection().map(i => this._layers[i]?.name || "Layer " + (i + 1));
    const stale = !!a.base && a.base !== JSON.stringify(config);
    const findings = a.mode === "Diagnose" ? inspectLayers(draft?.config ?? config, this._hass) : [];
    const preview = (key: string, label: string, cfg: LayerCardConfig) => html`
      <section><b>${label}</b><div inert class="design-preview">
        ${this._designThumb(key, { ...cfg, fit:"width" }, true)}
      </div></section>`;
    return html`<div class="ai-studio">
      <div class="design-fields ai-form">
        <div class="ai-mode">${modes.map(mode => html`<button ?disabled=${a.busy}
          aria-pressed=${mode === a.mode} @click=${() => set({mode, error:undefined, advice:undefined})}>${mode}</button>`)}</div>
        <small>${selected.length ? "Selected · " + selected.join(", ") : this._layers.length + " layers"} · Base design</small>
        ${a.mode === "Create" ? html`<small>New layers go into a folder above the current design.</small>` : nothing}
        ${a.mode === "Diagnose" ? html`<b>Local checks</b>
          ${findings.length ? findings.map(note => html`<small>${note}</small>`) : html`<small>No common configuration issues found.</small>`}` : nothing}
        ${a.history.length ? html`<details><summary>Recent requests</summary>
          ${a.history.map(t => html`<p>${t}</p>`)}</details>` : nothing}
        <label>${draft ? "Refine the proposal" : "Your request"}
          <textarea rows="4" ?disabled=${a.busy} .value=${a.text} placeholder=${examples[a.mode]}
            @input=${(e: Event) => set({text:(e.target as HTMLTextAreaElement).value})}></textarea>
        </label>
        <button class="link" ?disabled=${a.busy} @click=${() => set({text:examples[a.mode]})}>Use example</button>
        ${areas.length ? html`<label>Entity suggestions
          <select ?disabled=${a.busy} @change=${(e: Event) => set({area:(e.target as HTMLSelectElement).value})}>
            <option value="">Whole home</option>${areas.map(x => html`<option value=${x.area_id} ?selected=${a.area === x.area_id}>${x.name}</option>`)}
          </select></label>` : nothing}
        ${tasks.length ? html`<label>Home Assistant AI Task
          <select ?disabled=${a.busy} @change=${(e: Event) => set({entity:(e.target as HTMLSelectElement).value})}>
            <option value="">Default</option>${tasks.map(t => html`<option ?selected=${a.entity === t}>${t}</option>`)}
          </select></label>` : html`<div class="warn">Set up an AI Task in Home Assistant to send requests. Local checks work in Diagnose.</div>`}
        <details><summary>Reference image (optional)</summary>
          <p>Requires an image-capable AI Task. Sending a request saves the chosen image in Home Assistant Media and shares it with the provider.</p>
          <input aria-label="Reference image" type="file" accept="image/png,image/jpeg,image/webp" ?disabled=${a.busy}
            @change=${(e: Event) => { const el = e.target as HTMLInputElement; set({reference:el.files?.[0]}); el.value = ""; }}>
        </details>
        ${a.reference ? html`<small>Attached · ${a.reference.name} <button ?disabled=${a.busy} @click=${() => set({reference:undefined})}>Remove</button></small>` : nothing}
        <small>Shares recent requests, layer names, text, layout details and suggested entity states with your AI Task. Canvas images are excluded.</small>
        ${a.busy ? html`<button @click=${() => { this._aiRequest++; set({busy:false}); }}>Stop waiting</button>` :
          html`<button class="primary-btn" ?disabled=${stale || !a.text.trim() || !tasks.length} @click=${() => this._runAi()}>
            ${a.mode === "Diagnose" ? "Ask for diagnosis" : draft ? "Update preview" : "Preview changes"}</button>`}
        <div role="status">${a.busy ? "Waiting for Home Assistant…" : a.advice}</div>
        ${a.error ? html`<div role="alert" class="warn">${a.error}</div>` : nothing}
      </div>
      <div class="design-fields">
        <div class="ai-compare">${preview("ai-before","Current",config)}
          ${draft ? preview("ai-after","Proposed",draft.config) : nothing}</div>
        ${draft ? html`<strong>${draft.summary || "Review changes"}</strong>
          ${draft.changes.map(change => html`<div>${change}</div>`)}
          ${draft.notes.map(note => html`<div class="warn">${note}</div>`)}
          ${stale ? html`<div class="warn">The card changed. Discard this proposal before continuing.</div>` : nothing}
          <div class="actions">
            <button ?disabled=${a.busy} @click=${() => set({draft:undefined,base:undefined,history:[],error:undefined,advice:undefined})}>Discard</button>
            <button class="primary-btn" ?disabled=${a.busy || stale} @click=${() => {
              if (a.base !== JSON.stringify(this._config)) return;
              this._commit(draft.config);
              set({draft:undefined,base:undefined,history:[],advice:undefined,error:undefined});
              this._openModal(undefined);
              this._note = "AI Studio changes applied. Undo restores the previous design.";
            }}>Apply changes</button>
          </div>` : html`<small>Review a proposal here before applying it. You can refine it with another request.</small>`}
      </div>
    </div>`;
  }

  private async _runAi(): Promise<void> {
    const a = this._ai;
    if (!this._config || !this._hass || a.busy) return;
    const id = ++this._aiRequest;
    const base = JSON.stringify(this._config);
    const cfg = a.draft?.config ?? this._config;
    this._ai = { ...a, busy:true, error:undefined, advice:undefined };
    try {
      const d = designFor(cfg, undefined);
      const size = { width: d?.width ?? Math.round(bus().canvas.width || 800), height: d?.height ?? Math.round(bus().canvas.height || 600) };
      const request = studioRequest(cfg, this._hass, a.area, a.text.trim(), size, a.mode, this._selection(), a.history);
      let reference: string | undefined;
      if (a.reference) {
        const file = a.reference;
        const filename = "layer-card-reference-" + newId("image") + "." + file.name.split(".").pop();
        reference = await this._uploadMedia(new File([file], filename, { type:file.type }));
        if (id !== this._aiRequest) return;
        request.instructions += "\nUse the attached reference for visual layout and styling.";
      }
      const answer = await runAiTask(this._hass, request.instructions, a.entity || undefined, reference);
      if (id !== this._aiRequest) return;
      if (base !== JSON.stringify(this._config)) throw Error("The card changed during generation. Please try again.");
      const result = propose(cfg, answer, a.mode, request.allowed, this._hass);
      const history = [...a.history,a.text.trim()].slice(-3);
      if (a.mode === "Diagnose") {
        this._ai = { ...a, reference:undefined, history, busy:false, error:undefined, text:"", advice:result.summary };
        return;
      }
      const draft = { ...result, changes:[...(a.draft?.changes ?? []), ...result.changes], notes:[...(a.draft?.notes ?? []), ...result.notes] };
      this._ai = { ...a, reference:undefined, mode:"Edit", history, base, draft, text:"", busy:false, error:undefined, advice:undefined };
    } catch (e) {
      if (id === this._aiRequest) this._ai = { ...a, busy:false, error:(e as Error).message || String(e) };
    }
  }

  private async _applyDesign(mode: "replace" | "add"): Promise<void> {
    const d = this._design;
    if (!d || !this._config) return;
    this._design = { ...d, busy: "Uploading…", error: undefined };
    try {
      const urls: Record<string, string> = {};
      for (const [k, a] of Object.entries(d.file.assets ?? {})) {
        const f = d.pics[k] ?? (a.data ? assetFile(a, k) : undefined);
        if (f) urls[k] = f.type.startsWith("video/") ? await this._uploadMedia(f) : await this._upload(f);
      }
      const cfg = designConfig(d.file, d.map, urls);
      if (mode === "replace") {
        this._commit(clean({ ...cfg, type: this._config.type, draft_id: this._config.draft_id }));
        this._select(-1);
      } else {
        const taken = new Set(this._layers.map((l) => l.id).filter((x): x is string => !!x));
        const folder: LayerConfig = { name: d.file.name, id: newId("folder"), folder: {} };
        const imported = mergeVariables(this._config, cfg);
        const added = renameIds(imported.layers, taken).map((l) => (l.parent ? l : { ...l, parent: folder.id }));
        this._commit({ ...this._config, variables: imported.variables, layers: [...this._layers, folder, ...added] });
        this._select(this._layers.length - added.length - 1);
      }
      this._design = undefined;
      this._openModal(undefined);
    } catch (e) {
      this._design = { ...d, busy: undefined, error: (e as Error).message };
    }
  }

  private _renderExport(): TemplateResult {
    const x = (this._export ??= { name: "My design" });
    const go = async () => {
      this._export = { ...x, busy: true, note: undefined };
      try {
        const { file, skipped } = await exportDesign(this._config!, this._hass, x.name);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([JSON.stringify(file, null, 1)], { type: "application/json" }));
        a.download = designFileName(x.name);
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        const n = Object.keys(file.assets).length;
        this._export = {
          name: x.name,
          note: `Saved ${a.download} with ${n} file${n === 1 ? "" : "s"} inside and ${file.slots.length} entit${file.slots.length === 1 ? "y" : "ies"} to choose on import.` +
            (skipped.length ? ` Couldn't pack: ${skipped.join(", ")} (kept as links).` : ""),
        };
      } catch (e) {
        this._export = { name: x.name, note: (e as Error).message };
      }
    };
    return html`<div class="design-fields">
      <div class="muted">Saves the whole card in one file: layers, settings, and the pictures and videos uploaded to Home Assistant. Opening it on another home asks which entities to use.</div>
      <label>Name <input type="text" .value=${x.name} @input=${(e: Event) => (this._export = { ...x, name: (e.target as HTMLInputElement).value })} /></label>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!x.busy} @click=${go}>${x.busy ? "Packing…" : "⤓ Download design file"}</button>
        <button @click=${() => this._pickDesignFile()}>⤒ Open a design file…</button>
      </div>
      ${x.note ? html`<div class="muted">${x.note}</div>` : nothing}
    </div>`;
  }

  private _renderShareDialog(i: number, l: LayerConfig): TemplateResult {
    const sh = l.share!;
    const set = (patch: Partial<NonNullable<LayerConfig["share"]>>) => this._patchLayer(i, { share: { ...sh, ...patch } });
    const kids = layerTree(this._layers).kids.get(i) ?? [];
    const others = this._layers.map((x, j) => ({ x, j })).filter(({ x, j }) => j !== i && !kids.includes(j) && !x.folder && !x.share && !x.adjust && !descendants(this._layers, i).includes(j));
    const arr = sh.arrange ?? "row";
    const showWhen = (k: number) => {
      const v = this._layers[k].visibility;
      if (!v?.length) return { mode: "always", entity: "", state: "on" };
      const c = v[0];
      if (v.length === 1 && c.condition === "state" && (c.entity || c.entity_id)) return { mode: "entity", entity: String(c.entity ?? c.entity_id), state: String(c.state ?? "on") };
      return { mode: "custom", entity: "", state: "" };
    };
    const setShow = (k: number, entity: string, state: string) =>
      this._patchLayer(k, { visibility: entity ? [{ condition: "state", entity, state: state || "on" }] : undefined });
    return html`<div class="share-dialog">
      <div class="share-arrange">
        ${[["row", "▥ Side by side"], ["column", "☰ Stacked"], ["grid", "▦ Grid"], ["turns", "⟳ Take turns"]].map(
          ([v, t]) => html`<button class="choice ${arr === v ? "on" : ""}" @click=${() => set({ arrange: v as "row" })}>${t}</button>`,
        )}
      </div>
      <div class="grid2">
        ${arr === "turns"
          ? this._range("Each shows for", Number(sh.interval ?? 5), 1, 60, 1, "s", (n) => set({ interval: n }))
          : this._range("Gap", Number(sh.gap ?? 8), 0, 64, 1, "px", (n) => set({ gap: n }))}
        ${arr === "row" || arr === "column"
          ? html`<label>Line up <select @change=${(e: Event) => set({ align: (e.target as HTMLSelectElement).value as "stretch" })}>
              ${[["stretch", "Fill"], ["start", "Start"], ["center", "Centre"], ["end", "End"]].map(([v, t]) => html`<option value=${v} ?selected=${(sh.align ?? "stretch") === v}>${t}</option>`)}
            </select></label>`
          : nothing}
      </div>
      <div class="muted">Members that are hidden give their space to the others. ${arr === "turns" ? "Members that are showing take turns." : ""}</div>
      <div class="member-list">
        <div class="member head"><span>Member</span><span>Show</span><span>Order</span><span></span></div>
        ${kids.map((k, n) => {
          const x = this._layers[k];
          const w = showWhen(k);
          return html`<div class="member">
            <span class="name">${this._kindIcon(x)} ${x.name ?? x.card?.type ?? "Layer"}</span>
            <span class="show">
              ${w.mode === "custom"
                ? html`<span class="muted">custom conditions</span> <button @click=${() => setShow(k, "", "")}>Always</button>`
                : html`<select @change=${(e: Event) => {
                    const v = (e.target as HTMLSelectElement).value;
                    if (v === "always") setShow(k, "", "");
                    else {
                      const ent = Object.keys(this._hass?.states ?? {}).find((id) => /^(switch|binary_sensor|light|input_boolean|fan)\./.test(id)) ?? "";
                      setShow(k, w.entity || ent || "binary_sensor.example", "on");
                    }
                  }}>
                    <option value="always" ?selected=${w.mode === "always"}>Always</option>
                    <option value="entity" ?selected=${w.mode === "entity"}>When an entity is…</option>
                  </select>
                  ${w.mode === "entity"
                    ? html`${this._entityField("", w.entity, (id) => setShow(k, id, w.state))}
                        <input type="text" class="small" .value=${w.state} title="State, e.g. on" @change=${(e: Event) => setShow(k, w.entity, (e.target as HTMLInputElement).value.trim())} />
                        <span class="muted">${this._hass?.states?.[w.entity] ? `now ${this._hass.states[w.entity].state}` : ""}</span>`
                    : nothing}`}
            </span>
            <span>
              <button class="icon" ?disabled=${n === 0} title="Earlier" @click=${() => this._swap(k, kids[n - 1])}>↑</button>
              <button class="icon" ?disabled=${n === kids.length - 1} title="Later" @click=${() => this._swap(k, kids[n + 1])}>↓</button>
            </span>
            <button class="icon" title="Take out of the shared space" @click=${() => this._setParent(k, "")}>✕</button>
          </div>`;
        })}
        ${kids.length === 0 ? html`<div class="muted">No members yet.</div>` : nothing}
      </div>
      ${others.length
        ? html`<label>Add a member <select @change=${(e: Event) => {
            const j = Number((e.target as HTMLSelectElement).value);
            if (j >= 0) this._setParent(j, l.id!);
          }}>
            <option value="-1">Pick a layer…</option>
            ${others.map(({ x, j }) => html`<option value=${j}>${x.name ?? x.card?.type ?? `Layer ${j + 1}`}</option>`)}
          </select></label>`
        : nothing}
      ${this._entityList()}
    </div>`;
  }

  /** Adds card layers (or, with a layer to change, swaps that layer's card) and opens the card editor. */
  private _useCards(cards: Record<string, unknown>[], change: number): void {
    if (!cards.length) return;
    if (change >= 0) {
      this._patchLayer(change, { card: cards[0] as LayerConfig["card"] });
      this._openModal({ kind: "card", index: change });
      return;
    }
    if (this._multi.length) this._setMulti([]);
    const ls = this._layers;
    const sel = ls[this._selected];
    const folder = sel?.folder ? sel.id : undefined;
    const added = cards.map((card, k) => {
      const ent = (card as { entity?: string }).entity;
      const name = ent ? String(this._hass?.states?.[ent]?.attributes?.friendly_name ?? ent) : String(card.type);
      const l: LayerConfig = { name, card: card as LayerConfig["card"], x: 10 + k * 4, y: 10 + k * 6, width: 40, height: "auto" };
      if (folder) l.parent = folder;
      return l;
    });
    const layers = [...ls, ...added];
    this._setLayers(layers);
    if (added.length > 1) this._setMulti(added.map((_, k) => ls.length + k));
    this._select(layers.length - 1);
    this._panel = "settings";
    if (added.length === 1) this._openModal({ kind: "card", index: layers.length - 1 });
    else this._openModal(undefined);
  }

  private _cp?: { el: HTMLElement & { hass?: Hass; setConfig?: (c: unknown) => void; preview?: boolean }; type: string; json: string };

  /** One live preview for the card editor pop-up, updated in place as the card's settings change. */
  private _cardPreview(config: Record<string, unknown>): HTMLElement {
    const json = JSON.stringify(config);
    const cp = this._cp;
    if (cp && cp.type === config.type) {
      if (cp.json !== json) {
        cp.json = json;
        try {
          cp.el.setConfig?.(JSON.parse(json));
        } catch {
          /* keep showing the last good config */
        }
      }
      cp.el.hass = this._hass;
      return cp.el;
    }
    const wait = document.createElement("div") as HTMLElement & { hass?: Hass };
    wait.className = "preview-wait";
    wait.textContent = "Loading preview…";
    this._cp = { el: wait, type: String(config.type), json };
    (async () => {
      try {
        const helpers = await window.loadCardHelpers!();
        const el = helpers.createCardElement(JSON.parse(json)) as unknown as NonNullable<LayerCardEditor["_cp"]>["el"];
        el.hass = this._hass;
        el.preview = true;
        el.addEventListener("ll-rebuild", (e) => {
          e.stopPropagation();
          this._cp = undefined;
          this.requestUpdate();
        });
        if (this._cp?.el === wait) this._cp = { el, type: String(config.type), json };
      } catch {
        wait.textContent = "No preview for this card";
      }
      this.requestUpdate();
    })();
    return wait;
  }

  private _preview(config: Record<string, unknown>): HTMLElement {
    const key = JSON.stringify(config);
    let el = this._previews.get(key);
    if (el) {
      (el as HTMLElement & { hass?: Hass }).hass = this._hass;
      return el;
    }
    el = document.createElement("div");
    el.className = "preview-wait";
    el.textContent = "Loading preview…";
    this._previews.set(key, el);
    (async () => {
      try {
        const helpers = await window.loadCardHelpers!();
        const card = helpers.createCardElement(config) as unknown as HTMLElement & { hass?: Hass; preview?: boolean };
        card.hass = this._hass;
        card.preview = true;
        this._previews.set(key, card);
      } catch {
        el!.textContent = "No preview";
      }
      this.requestUpdate();
    })();
    return el;
  }

  /** Suggested cards for the ticked entities, like Home Assistant's own "Add by entity". */
  private _suggestions(ids: string[]): { label: string; cards: Record<string, unknown>[] }[] {
    if (!ids.length) return [];
    const st = this._hass?.states ?? {};
    const dom = (id: string) => id.split(".")[0];
    const numeric = (id: string) => st[id] && isFinite(parseFloat(st[id].state)) && !!st[id].attributes?.unit_of_measurement;
    const out: { label: string; cards: Record<string, unknown>[] }[] = [];
    if (ids.length === 1) {
      const e = ids[0];
      const d = dom(e);
      out.push({ label: "Tile", cards: [{ type: "tile", entity: e }] });
      const special: Record<string, Record<string, unknown>> = {
        light: { type: "light", entity: e },
        climate: { type: "thermostat", entity: e },
        water_heater: { type: "thermostat", entity: e },
        humidifier: { type: "humidifier", entity: e },
        media_player: { type: "media-control", entity: e },
        camera: { type: "picture-entity", entity: e },
        weather: { type: "weather-forecast", entity: e, forecast_type: "daily" },
        alarm_control_panel: { type: "alarm-panel", entity: e },
        plant: { type: "plant-status", entity: e },
        todo: { type: "todo-list", entity: e },
        calendar: { type: "calendar", entities: [e] },
        person: { type: "entity", entity: e },
        image: { type: "picture-entity", entity: e },
      };
      if (special[d]) out.push({ label: String(special[d].type).replace(/-/g, " "), cards: [special[d]] });
      if (numeric(e)) {
        out.push({ label: "Gauge", cards: [{ type: "gauge", entity: e }] });
        out.push({ label: "Sensor", cards: [{ type: "sensor", entity: e, graph: "line" }] });
        out.push({ label: "History graph", cards: [{ type: "history-graph", entities: [e] }] });
      }
      if (["light", "switch", "input_boolean", "fan", "script", "scene", "lock", "cover", "button", "input_button"].includes(d))
        out.push({ label: "Button", cards: [{ type: "button", entity: e }] });
      out.push({ label: "Entity", cards: [{ type: "entity", entity: e }] });
      return out;
    }
    out.push({ label: "Entities list", cards: [{ type: "entities", entities: ids }] });
    out.push({ label: "Glance", cards: [{ type: "glance", entities: ids }] });
    out.push({ label: `A tile for each (${ids.length} layers)`, cards: ids.map((e) => ({ type: "tile", entity: e })) });
    const nums = ids.filter(numeric);
    if (nums.length) out.push({ label: "History graph", cards: [{ type: "history-graph", entities: nums }] });
    out.push({ label: "Tiles in a grid", cards: [{ type: "grid", columns: Math.min(4, ids.length), square: false, cards: ids.map((e) => ({ type: "tile", entity: e })) }] });
    return out;
  }

  private _treeCache?: { key: string; tree: ReturnType<LayerCardEditor["_buildTree"]> };
  private _entityTree(): ReturnType<LayerCardEditor["_buildTree"]> {
    const h = this._hass as unknown as { areas?: unknown; devices?: unknown; entities?: unknown } | undefined;
    const key = `${this._entityIds().length}|${this._areaQuery}`;
    if (this._treeCache?.key === key && (this._treeCache as unknown as { regs: unknown }).regs === h?.entities) return this._treeCache.tree;
    const tree = this._buildTree();
    this._treeCache = { key, tree, regs: h?.entities } as typeof this._treeCache;
    return tree;
  }

  private _buildTree(): { id: string; name: string; devices: { id: string; name: string; ents: string[] }[] }[] {
    type Reg = { device_id?: string; area_id?: string; hidden?: boolean; hidden_by?: string; entity_category?: string };
    const h = (this._hass ?? {}) as unknown as {
      states: Record<string, { attributes: Record<string, unknown> }>;
      areas?: Record<string, { name: string }>;
      devices?: Record<string, { name?: string; name_by_user?: string; area_id?: string; entry_type?: string }>;
      entities?: Record<string, Reg>;
    };
    const q = this._areaQuery.trim().toLowerCase();
    const areas = h.areas ?? {};
    const devices = h.devices ?? {};
    const regs = h.entities ?? {};
    const helpers = /^(input_\w+|counter|timer|schedule|template|group|utility_meter|threshold|derivative|min_max)$/;
    const groups = new Map<string, { id: string; name: string; devices: Map<string, { id: string; name: string; ents: string[] }> }>();
    const add = (gid: string, gname: string, did: string, dname: string, e: string) => {
      let g = groups.get(gid);
      if (!g) groups.set(gid, (g = { id: gid, name: gname, devices: new Map() }));
      let d = g.devices.get(did);
      if (!d) g.devices.set(did, (d = { id: did, name: dname, ents: [] }));
      d.ents.push(e);
    };
    for (const e of Object.keys(h.states ?? {}).sort()) {
      const r = regs[e];
      if (r && (r.hidden || r.hidden_by || r.entity_category)) continue;
      const dev = r?.device_id ? devices[r.device_id] : undefined;
      const areaId = r?.area_id ?? dev?.area_id;
      const area = areaId ? areas[areaId] : undefined;
      const fname = String(h.states[e].attributes?.friendly_name ?? e);
      const dname = dev ? dev.name_by_user || dev.name || "Device" : "";
      if (q && ![e, fname, dname, area?.name ?? ""].some((x) => x.toLowerCase().includes(q))) continue;
      if (area) add(`area:${areaId}`, area.name, dev ? `dev:${r!.device_id}` : "dev:-", dname || "Other", e);
      else if (dev) add(dev.entry_type === "service" ? "un:services" : "un:devices", dev.entry_type === "service" ? "Unassigned: services" : "Unassigned: devices", `dev:${r!.device_id}`, dname, e);
      else if (helpers.test(e.split(".")[0])) add("un:helpers", "Unassigned: helpers", "dev:-", "", e);
      else add("un:entities", "Unassigned: entities", "dev:-", "", e);
    }
    const list = [...groups.values()].map((g) => ({ id: g.id, name: g.name, devices: [...g.devices.values()].sort((a, b) => a.name.localeCompare(b.name)) }));
    return list.sort((a, b) => (a.id.startsWith("un:") ? 1 : 0) - (b.id.startsWith("un:") ? 1 : 0) || a.name.localeCompare(b.name));
  }

  private _renderAddDialog(change: number): TemplateResult {
    const tab = this._addTab;
    return html`<div class="tabs add-tabs">
        <button class=${tab === "entity" ? "active" : ""} @click=${() => (this._addTab = "entity")}>By entity</button>
        <button class=${tab === "card" ? "active" : ""} @click=${() => (this._addTab = "card")}>By card</button>
      </div>
      ${tab === "entity" ? this._renderByEntity(change) : this._renderByCard(change)}`;
  }

  private _renderByCard(change: number): TemplateResult {
    const quick: [string, string][] = [
      ["tile", "Tile"], ["entity", "Entity"], ["entities", "Entities"], ["button", "Button"], ["glance", "Glance"], ["gauge", "Gauge"],
      ["sensor", "Sensor"], ["history-graph", "History graph"], ["picture", "Picture"], ["picture-entity", "Picture entity"],
      ["markdown", "Markdown"], ["clock", "Clock"], ["weather-forecast", "Weather"], ["thermostat", "Thermostat"], ["light", "Light"],
      ["media-control", "Media"], ["map", "Map"], ["iframe", "Web page"], ["vertical-stack", "Vertical stack"], ["horizontal-stack", "Horizontal stack"],
      ["grid", "Grid"], ["custom:scene-smith", "SceneSmith"],
    ];
    const pick = (type: string) => {
      const t = type.trim();
      if (!t) return;
      const ents = Object.keys(this._hass?.states ?? {});
      const base: Record<string, unknown> = { type: t };
      if (t === "custom:scene-smith" || t === "custom:layer-card") base.layers = [];
      else if (t === "markdown") base.content = "New layer";
      else if (["vertical-stack", "horizontal-stack", "grid"].includes(t)) base.cards = [];
      else if (["tile", "entity", "button", "gauge", "sensor", "light", "thermostat", "media-control", "picture-entity", "weather-forecast"].includes(t) && ents.length) {
        const want: Record<string, string> = { light: "light.", thermostat: "climate.", "media-control": "media_player.", "weather-forecast": "weather.", gauge: "sensor.", sensor: "sensor.", "picture-entity": "camera." };
        base.entity = ents.find((e) => e.startsWith(want[t] ?? "")) ?? ents[0];
      } else if (["entities", "glance", "history-graph"].includes(t) && ents.length) base.entities = ents.slice(0, 3);
      this._useCards([base], change);
    };
    return html`<div class="by-card">
      <div class="quick-grid">${quick.map(([t, n]) => html`<button @click=${() => pick(t)}>${n}</button>`)}</div>
      <div class="pair">
        <input type="text" list="lc-custom-types" placeholder="Any card type, e.g. custom:mushroom-template-card" class="type-input"
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && pick((e.target as HTMLInputElement).value)} />
        <datalist id="lc-custom-types">
          ${(window.customCards ?? []).map((c) => html`<option value=${`custom:${String(c.type)}`}>${String(c.name ?? c.type)}</option>`)}
        </datalist>
        <button @click=${(e: Event) => pick(((e.target as HTMLElement).parentElement?.querySelector(".type-input") as HTMLInputElement)?.value ?? "")}>Use</button>
      </div>
      ${this._pickerReady && this.lovelace
        ? html`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${(e: CustomEvent) => {
              e.stopPropagation();
              if (e.detail?.config) this._useCards([e.detail.config], change);
            }}
          ></hui-card-picker>`
        : html`<div class="muted">Home Assistant's card gallery isn't available here; pick a type above.</div>`}
    </div>`;
  }

  private _renderByEntity(change: number): TemplateResult {
    // Home Assistant's own By entity picker, when this version of Home Assistant has loaded it.
    if (customElements.get("hui-suggestion-picker"))
      return html`<hui-suggestion-picker
        class="ha-suggest"
        .hass=${this._hass}
        @suggestion-picked=${(e: CustomEvent<{ config: Record<string, unknown> }>) => {
          e.stopPropagation();
          if (e.detail?.config) this._useCards([e.detail.config], change);
        }}
        @browse-cards=${(e: Event) => {
          e.stopPropagation();
          this._addTab = "card";
        }}
      ></hui-suggestion-picker>`;
    return this._renderOwnByEntity(change);
  }

  /** The same layout as Home Assistant's: a searchable area and device tree on the left, suggested cards for the picked entity on the right. */
  private _renderOwnByEntity(change: number): TemplateResult {
    const tree = this._entityTree();
    const st = this._hass?.states ?? {};
    const picked = this._picked[0];
    const openToggle = (k: string) => {
      const n = new Set(this._open);
      n.has(k) ? n.delete(k) : n.add(k);
      this._open = n;
    };
    const searching = !!this._areaQuery.trim();
    const sugg = picked ? this._suggestions([picked]) : [];
    const badge = (e: string) =>
      customElements.get("state-badge")
        ? html`<state-badge .hass=${this._hass} .stateObj=${st[e]}></state-badge>`
        : html`<span class="dot"></span>`;
    const name = (e: string) => String(st[e]?.attributes?.friendly_name ?? e);
    return html`<div class="by-entity">
      <div class="ent-side">
        <input type="search" class="ent-search" placeholder="Search entities" .value=${this._areaQuery}
          @input=${(e: Event) => (this._areaQuery = (e.target as HTMLInputElement).value)} />
        <div class="ent-tree">
          ${tree.length === 0 ? html`<div class="muted pad">No entities found.</div>` : nothing}
          ${tree.map((a) => {
            const open = searching || this._open.has(a.id);
            const count = a.devices.reduce((n, d) => n + d.ents.length, 0);
            return html`<div class="area">
              <button class="tree-row area-head" @click=${() => openToggle(a.id)}>
                <span class="chev ${open ? "open" : ""}">›</span><span class="tname">${a.name}</span><span class="count">${count}</span>
              </button>
              ${open
                ? a.devices.map((d) => {
                    const flat = d.id === "dev:-";
                    const dopen = searching || flat || this._open.has(`${a.id}|${d.id}`);
                    return html`${flat
                        ? nothing
                        : html`<button class="tree-row dev-head" @click=${() => openToggle(`${a.id}|${d.id}`)}>
                            <span class="chev ${dopen ? "open" : ""}">›</span><span class="tname">${d.name}</span><span class="count">${d.ents.length}</span>
                          </button>`}
                      ${dopen
                        ? d.ents.map(
                            (e) => html`<button class="tree-row ent ${flat ? "flat" : ""} ${picked === e ? "sel" : ""}" @click=${() => (this._picked = [e])}>
                              ${badge(e)}<span class="ent-text"><span class="tname">${name(e)}</span><span class="ent-id">${e}</span></span>
                            </button>`,
                          )
                        : nothing}`;
                  })
                : nothing}
            </div>`;
          })}
        </div>
      </div>
      <div class="suggest">
        ${picked
          ? html`<div class="picked">${badge(picked)}<div class="ent-text"><b>${name(picked)}</b><span class="ent-id">${picked}</span></div>
                <button class="link" @click=${() => (this._picked = [])}>✕</button></div>
              <div class="sec-title">Suggested cards</div>
              <div class="sugg-grid">
                ${sugg.map(
                  (sg) => html`<button class="sugg" @click=${() => this._useCards(sg.cards, change)}>
                    <div class="sugg-preview">${this._preview(sg.cards[0])}</div>
                    <div class="sugg-label">${sg.label}</div>
                  </button>`,
                )}
              </div>
              <div class="browse">Didn't find the card you want? <button class="link" @click=${() => (this._addTab = "card")}>Browse all cards</button></div>`
          : html`<div class="empty-sugg">
              <h3>Pick an entity</h3>
              <div class="muted">Choose an entity on the left to see cards that suit it.</div>
              <button class="link" @click=${() => (this._addTab = "card")}>Browse all cards</button>
            </div>`}
      </div>
    </div>`;
  }

  /** Swaps two layers' places in the list (keeps everything else). */
  private _swap(a: number, b: number): void {
    const layers = [...this._layers];
    [layers[a], layers[b]] = [layers[b], layers[a]];
    this._setLayers(layers);
  }

  private _renderOverride(i: number, l: LayerConfig, o: Override, oi: number): TemplateResult {
    const setRule = (patch: Partial<Override> | null) => {
      const list = [...(l.overrides ?? [])];
      if (patch === null) list.splice(oi, 1);
      else list[oi] = { ...o, ...patch };
      // Straight to the layer's list, not into the state being edited.
      const layers = [...this._layers];
      layers[i] = clean({ ...layers[i], overrides: list.length ? list : undefined });
      this._setLayers(layers);
    };
    const setSet = (patch: Partial<LayerSettings>) => {
      const set = { ...(o.set ?? {}), ...patch } as Record<string, unknown>;
      for (const k of Object.keys(set)) if (set[k] === undefined) delete set[k];
      setRule({ set: set as LayerSettings });
    };
    const editing = this._ruleOf(i) === oi;
    const an = o.set?.animation;
    return html`<div class="override ${editing ? "editing" : ""}">
      <div class="override-head">
        <input class="state-name" type="text" .value=${o.name ?? ""} placeholder=${`State ${oi + 1}`}
          @change=${(e: Event) => setRule({ name: (e.target as HTMLInputElement).value.trim() || undefined })} />
        <button class=${editing ? "active-btn" : ""} title="Show this state on the canvas: moving, resizing, turning, colours and fading then go into it"
          @click=${() => this._setRuleEdit(i, editing ? undefined : oi)}>${editing ? "✓ Done" : "✎ Edit on canvas"}</button>
        <button class="danger" @click=${() => {
          if (this._ruleOf(i) !== undefined) this._setRuleEdit(i, undefined);
          setRule(null);
        }}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(o.conditions ?? [], (v) => setRule({ conditions: v }))}
      <div class="muted">Animate into this state${l.transition === undefined ? " (and back out of it)" : ""}</div>
      ${this._transitionFields(o.set?.transition, (t) => setSet({ transition: t }), "Instant")}
      <div class="grid2">
        <label>Animation in this state
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            setSet({ animation: v === "none" ? undefined : ({ ...(an ?? {}), type: v, repeat: an ? an.repeat : 1 } as LayerSettings["animation"]) });
          }}>
            <option value="none" ?selected=${!an}>None</option>
            ${Object.entries(ANIMATIONS).map(([k, d]) => html`<option value=${k} ?selected=${an?.type === k}>${d.label}</option>`)}
          </select>
        </label>
        ${an
          ? html`<label>Plays
              <select @change=${(e: Event) => {
                const v = Number((e.target as HTMLSelectElement).value);
                setSet({ animation: { ...an, repeat: v > 0 ? v : undefined } });
              }}>
                ${([[1, "Once, as it starts"], [2, "Twice"], [3, "3 times"], [0, "On a loop"]] as [number, string][]).map(
                  ([v, t]) => html`<option value=${v} ?selected=${(Number(an.repeat) || 0) === v}>${t}</option>`,
                )}
              </select>
            </label>`
          : nothing}
      </div>
      <details class="sub">
        <summary>All this state's settings (YAML)</summary>
        <div class="muted">e.g. opacity, blur, rotation, x, background, origin</div>
        ${this._yaml(o.set ?? {}, (v) => setRule({ set: (v ?? {}) as LayerSettings }))}
      </details>
    </div>`;
  }

  /** Duration, feel and delay of a transition (a plain number of milliseconds is kept when only that is set). */
  private _transitionFields(t: LayerSettings["transition"], set: (t: LayerSettings["transition"]) => void, off = "Off"): TemplateResult {
    const o: TransitionConfig = typeof t === "object" && t ? t : t ? { duration: Number(t) } : {};
    const put = (patch: Partial<TransitionConfig>) => {
      const n = { ...o, ...patch } as Record<string, unknown>;
      for (const k of Object.keys(n)) if (n[k] === undefined || n[k] === "" || n[k] === 0) delete n[k];
      if (!Number(n.duration)) return set(undefined);
      set(Object.keys(n).length === 1 ? Number(n.duration) : (n as TransitionConfig));
    };
    const num = (e: Event) => {
      const v = Number((e.target as HTMLInputElement).value);
      return v > 0 ? v : undefined;
    };
    return html`<div class="grid3 tr-fields">
      <label>Time <span class="pair"><input type="number" min="0" step="50" .value=${o.duration ? String(o.duration) : ""} placeholder=${off}
        @change=${(e: Event) => put({ duration: num(e) })} /><span class="muted">ms</span></span></label>
      <label>Feel <select ?disabled=${!o.duration} @change=${(e: Event) => {
        const v = (e.target as HTMLSelectElement).value;
        put({ easing: v === "ease" ? undefined : v });
      }}>
        ${Object.entries(TRANSITION_EASINGS).map(([k, v]) => html`<option value=${k} ?selected=${(o.easing ?? "ease") === k}>${v}</option>`)}
        ${o.easing && !TRANSITION_EASINGS[o.easing] ? html`<option value=${o.easing} selected>${o.easing}</option>` : nothing}
      </select></label>
      <label>Delay <span class="pair"><input type="number" min="0" step="50" .value=${o.delay ? String(o.delay) : ""} placeholder="0" ?disabled=${!o.duration}
        @change=${(e: Event) => put({ delay: num(e) })} /><span class="muted">ms</span></span></label>
    </div>`;
  }

  /** The anchor point the layer turns, slants and animates around: nine presets, or any point by number. */
  private _originField(i: number, l: LayerConfig): TemplateResult {
    const og = originOf(l.origin);
    const set = (x: number, y: number) => this._setOrigin(i, l, x, y);
    const adjusting = bus().mode === "anchor";
    const names: Record<string, string> = {
      "0,0": "Top left", "50,0": "Top", "100,0": "Top right", "0,50": "Left", "50,50": "Middle", "100,50": "Right",
      "0,100": "Bottom left", "50,100": "Bottom", "100,100": "Bottom right",
    };
    return html`<div class="origin-row">
      <span class="origin-label">Anchor point</span>
      <button class=${adjusting ? "active-btn" : ""} title=${adjusting ? "Confirm the anchor point (Enter)" : "Move the anchor point on the canvas, then press ✓"}
        @click=${() => {
          bus().mode = adjusting ? "move" : "anchor";
          emit("state");
          this.requestUpdate();
        }}>${adjusting ? "✓ Done" : "⊕ Adjust"}</button>
      <div class="origin-grid" role="group" aria-label="Anchor point">
        ${[0, 50, 100].flatMap((y) => [0, 50, 100].map((x) => html`<button class=${og.x === x && og.y === y ? "on" : ""} title=${names[`${x},${y}`]}
          aria-label=${names[`${x},${y}`]} aria-pressed=${og.x === x && og.y === y ? "true" : "false"} @click=${() => set(x, y)}></button>`))}
      </div>
      <label>X <span class="pair"><input type="number" step="1" .value=${String(og.x)} @change=${(e: Event) => set(Number((e.target as HTMLInputElement).value), og.y)} /><span class="muted">%</span></span></label>
      <label>Y <span class="pair"><input type="number" step="1" .value=${String(og.y)} @change=${(e: Event) => set(og.x, Number((e.target as HTMLInputElement).value))} /><span class="muted">%</span></span></label>
    </div>
    <div class="muted">Rotation, slant and animations (spin, pulse, wobble) turn and scale around this point. ⊕ Adjust shows it on the canvas: drag it or click where it should go, then ✓.</div>`;
  }

  /** Moves a layer's anchor point; a turned layer moves too so it stays where it is on screen. */
  private _setOrigin(i: number, l: LayerConfig, x: number, y: number): void {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    const og = originOf(l.origin);
    const patch: Partial<LayerConfig> = { origin: originValue(x, y) };
    const r = bus().rects[i];
    const c = bus().canvas;
    if (!l.folder && r?.width && !isBinding(l.rotation) && !isBinding(l.x) && !isBinding(l.y)) {
      const { dx, dy } = originShift(r, Number(l.rotation) || 0, og, { x, y });
      if (dx || dy) {
        patch.x = fromPx(r.left + dx, c.width, l.x as Length);
        patch.y = fromPx(r.top + dy, c.height, l.y as Length);
      }
    }
    this._patchLayer(i, patch);
  }

  private _conditionsEditor(value: Condition[], set: (v: Condition[]) => void): TemplateResult {
    if (customElements.get("ha-card-conditions-editor")) {
      return html`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${value}
        @value-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          set(e.detail.value as Condition[]);
        }}
      ></ha-card-conditions-editor>`;
    }
    return this._yaml(value, (v) => set(Array.isArray(v) ? (v as Condition[]) : []));
  }

  private _yaml(value: unknown, set: (v: unknown) => void): TemplateResult {
    if (customElements.get("ha-yaml-editor")) {
      return html`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${value}
        @value-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          if (e.detail.isValid !== false) set(e.detail.value);
        }}
      ></ha-yaml-editor>`;
    }
    return html`<textarea
      .value=${JSON.stringify(value, null, 2)}
      @change=${(e: Event) => {
        try {
          set(JSON.parse((e.target as HTMLTextAreaElement).value));
        } catch {
          /* ignore until valid */
        }
      }}
    ></textarea>`;
  }

  private _renderCardEditor(i: number, l: LayerConfig): TemplateResult {
    if (this._haReady) {
      return html`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${l.card}
        @config-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          if (e.detail?.config) this._patchLayer(i, { card: e.detail.config });
        }}
        @GUImode-changed=${stop}
      ></hui-card-element-editor>`;
    }
    return html`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(l.card, (v) => v && typeof v === "object" && (v as { type?: string }).type && this._patchLayer(i, { card: v as LayerConfig["card"] }))}`;
  }

  private _renderPicker(i: number): TemplateResult {
    const setType = (type: string) => {
      const t = type.trim();
      if (!t) return;
      const card = t === "custom:scene-smith" || t === "custom:layer-card" ? { type: t, layers: [] } : { type: t };
      this._patchLayer(i, { card: card as LayerConfig["card"] });
      this._panel = "card";
    };
    const quick = ["tile", "entity", "button", "picture", "picture-entity", "markdown", "clock", "weather-forecast", "gauge", "sensor"];
    return html`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${quick.map((t) => html`<button @click=${() => setType(t)}>${t}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${(e: KeyboardEvent) => e.key === "Enter" && setType((e.target as HTMLInputElement).value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards ?? []).map((c) => html`<option value=${`custom:${String(c.type)}`}>${String(c.name ?? c.type)}</option>`)}
          </datalist>
          <button @click=${(e: Event) => setType(((e.target as HTMLElement).previousElementSibling?.previousElementSibling as HTMLInputElement)?.value ?? "")}>Use</button>
        </div>
      </div>
      ${this._pickerReady && this.lovelace
        ? html`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${(e: CustomEvent) => {
              e.stopPropagation();
              if (!e.detail?.config) return;
              this._patchLayer(i, { card: e.detail.config });
              this._panel = "card";
            }}
          ></hui-card-picker>`
        : nothing}
    `;
  }

  static styles = css`
    .popable {
      position: relative;
    }
    .popable > .pop-btn {
      position: absolute;
      top: -9px;
      right: 2px;
      z-index: 2;
      padding: 0 5px;
      font-size: 12px;
      opacity: 0.55;
    }
    .popable:hover > .pop-btn {
      opacity: 1;
    }
    .clip-base {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .clip-btn:not(.on) {
      opacity: 0.35;
    }
    .clip-btn.on {
      color: var(--primary-color, #03a9f4);
    }
    .clip-mark {
      margin-right: 4px;
      color: var(--primary-color, #03a9f4);
      font-weight: 700;
    }
    .sec-out {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border: 1px dashed var(--divider-color, #ccc);
      border-radius: 6px;
      font-size: 12px;
      color: var(--secondary-text-color, #777);
    }
    .sec-out button {
      margin-left: auto;
    }
    .canvas-unit {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .canvas-unit > .pop-btn {
      position: absolute;
      right: 0;
      top: 0;
      z-index: 1;
    }
    .tabs .tab-gap {
      flex: 1;
    }
    .pop-btn {
      margin-left: auto;
      padding: 2px 8px;
      cursor: pointer;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 5px;
      background: var(--secondary-background-color, #f3f3f3);
      color: inherit;
      font-size: 14px;
      line-height: 1.2;
    }
    .panel-title {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .float {
      box-sizing: border-box;
      position: fixed;
      z-index: 50;
      display: flex;
      flex-direction: column;
      min-width: 260px;
      min-height: 120px;
      max-width: 96vw;
      max-height: 94vh;
      resize: both;
      overflow: hidden;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      border: 1px solid #444;
    }
    .float-bar {
      flex: none;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px 6px 12px;
      background: #323232;
      color: #fff;
      cursor: move;
      user-select: none;
      touch-action: none;
    }
    .float-title {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 500;
    }
    .float-bar button {
      cursor: pointer;
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid #222;
      background: #4a4a4a;
      color: #fff;
      font: inherit;
      font-size: 12px;
    }
    .float-body {
      flex: 1;
      overflow: auto;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .float-body > .panel {
      border: none;
      padding: 0;
    }
    .pic-field {
      display: flex;
      gap: 6px;
      align-items: flex-end;
    }
    .pic-field > label:first-child {
      flex: 1;
      min-width: 0;
    }
    .pic-field {
      flex-wrap: wrap;
    }
    .pic-entity {
      display: grid;
      gap: 6px;
      padding: 8px;
      margin-top: 4px;
      border-radius: 6px;
      background: var(--secondary-background-color, #f3f3f3);
    }
    .upload-error {
      color: var(--error-color, #db4437);
      font-size: 12px;
    }
    .upload-btn {
      flex: none;
      cursor: pointer;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--secondary-background-color, #f3f3f3);
      white-space: nowrap;
      font-size: 13px;
    }
    :host {
      display: block;
      --lc-accent: var(--primary-color, #03a9f4);
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .stage {
      position: relative;
      user-select: none;
      overflow: hidden;
    }
    .scaler {
      position: absolute;
      left: 0;
      top: 0;
      transform-origin: 0 0;
    }
    .scaler > layer-card {
      display: block;
      width: 100%;
    }
    .handle,
    .rotate,
    .tag {
      scale: var(--inv, 1);
    }
    .width-row {
      align-items: center;
      margin-top: 0;
    }
    label.inline {
      flex-direction: row;
      align-items: center;
      gap: 6px;
    }
    .scaler > layer-card {
      pointer-events: none;
    }
    .overlay {
      position: absolute;
      outline: none;
      touch-action: none;
    }
    .box {
      position: absolute;
      box-sizing: border-box;
      border: calc(1px * var(--inv, 1)) dashed rgba(127, 127, 127, 0.6);
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: var(--lc-accent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
    }
    .box.selected {
      border: calc(2px * var(--inv, 1)) solid var(--lc-accent);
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
    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; }
    .handle.n { left: calc(50% - 5px); top: -6px; cursor: ns-resize; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; }
    .handle.e { right: -6px; top: calc(50% - 5px); cursor: ew-resize; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; }
    .handle.s { left: calc(50% - 5px); bottom: -6px; cursor: ns-resize; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; }
    .handle.w { left: -6px; top: calc(50% - 5px); cursor: ew-resize; }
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
    }
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: 1px; }
    .guide.h { left: 0; right: 0; height: 1px; }
    .hint,
    .muted {
      color: var(--secondary-text-color, #777);
      font-size: 12px;
    }
    :host([workspace]) .panels {
      flex-direction: column;
      align-items: stretch;
    }
    :host([workspace]) .panel {
      flex: none;
      width: 100%;
    }
    .panel,
    .grid2 > *,
    .pair > input,
    .pair > select {
      min-width: 0;
    }
    .panels {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: flex-start;
    }
    .panel {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 8px;
      padding: 8px;
      box-sizing: border-box;
    }
    .panel.layers {
      flex: 1 1 200px;
    }
    .panel.settings {
      flex: 2 1 300px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .panel-title {
      font-weight: 600;
      margin-bottom: 6px;
    }
    .layer-row {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 6px;
      border-radius: 6px;
      cursor: pointer;
    }
    .layer-row:hover {
      background: rgba(127, 127, 127, 0.1);
    }
    .layer-row.selected {
      background: rgba(3, 169, 244, 0.15);
      outline: 1px solid var(--lc-accent);
    }
    .grip {
      cursor: grab;
      color: var(--secondary-text-color, #999);
      letter-spacing: -2px;
    }
    .name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dim {
      opacity: 0.5;
    }
    .icon {
      border: none;
      background: none;
      padding: 2px 4px;
      cursor: pointer;
      color: inherit;
      font-size: 13px;
    }
    .icon.off {
      opacity: 0.5;
    }
    .actions,
    .tabs,
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .tabs {
      margin-top: 0;
    }
    button {
      font: inherit;
      font-size: 13px;
      padding: 4px 10px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    button.active {
      border-color: var(--lc-accent);
      color: var(--lc-accent);
      font-weight: 600;
    }
    button.danger {
      color: var(--error-color, #db4437);
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
    label.check {
      flex-direction: row;
      align-items: center;
      gap: 6px;
      color: var(--primary-text-color, #222);
      font-size: 13px;
    }
    .card-settings label {
      flex: 1 1 120px;
    }
    .top-actions {
      display: flex;
      gap: 8px;
      margin: 8px 0;
    }
    .top-actions .icon-btn {
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: transparent;
      color: var(--primary-text-color);
      font: 500 13px var(--ha-font-family-body, sans-serif);
      cursor: pointer;
    }
    .top-actions .icon-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .big-view {
      display: block;
      flex: 1;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #03a9f4);
      background: transparent;
      color: var(--primary-color, #03a9f4);
      font: 500 14px var(--ha-font-family-body, sans-serif);
      cursor: pointer;
    }
    .link-btn {
      border: none;
      background: transparent;
      cursor: pointer;
      font-size: 13px;
      padding: 0 4px;
      opacity: 0.55;
    }
    label.len {
      position: relative;
    }
    label.len .link-btn {
      position: absolute;
      right: 0;
      top: 0;
    }
    .layer-row .icon.on {
      color: var(--primary-color, #03a9f4);
    }
    .link-btn:hover {
      opacity: 1;
    }
    .with-link {
      display: flex;
      align-items: flex-start;
      gap: 4px;
    }
    .with-link > :first-child {
      flex: 1;
    }
    .binding {
      grid-column: 1 / -1;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 8px;
      padding: 8px 10px;
      margin: 6px 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .binding-head {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
    }
    .binding-head .unlink {
      margin-left: auto;
      font-size: 12px;
      cursor: pointer;
    }
    .binding textarea {
      width: 100%;
      box-sizing: border-box;
      font-family: monospace;
    }
    .layer-row.multi {
      background: rgba(3, 169, 244, 0.12);
    }
    .aim-note {
      margin-top: 4px;
    }
    .an-note {
      padding: 6px 8px;
      border-radius: 6px;
      background: rgba(127, 127, 127, 0.12);
      margin: 4px 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .an-note.warn {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
    }
    .row.wrap {
      flex-wrap: wrap;
    }
    .an-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 6px;
    }
    .an-part {
      border: 1px solid rgba(127, 127, 127, 0.25);
      border-radius: 6px;
      padding: 4px 6px;
    }
    .an-part:hover {
      border-color: #ff4081;
    }
    .an-part.hidden .an-label {
      opacity: 0.5;
      text-decoration: line-through;
    }
    .an-head {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .an-label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .an-kind {
      width: 18px;
      text-align: center;
      opacity: 0.7;
    }
    .an-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 8px;
      margin-top: 4px;
    }
    .an-hl {
      position: fixed;
      pointer-events: none;
      outline: 2px solid #ff4081;
      background: rgba(255, 64, 129, 0.15);
      z-index: 10;
      border-radius: 3px;
    }
    .draft-offer {
      margin: 6px;
      padding: 8px 10px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
      border: 1px solid var(--warning-color, #ffa600);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .hist-list {
      display: flex;
      flex-direction: column;
      max-height: 60vh;
      overflow: auto;
      margin-top: 8px;
    }
    .hist-row {
      text-align: left;
      background: none;
      border: 0;
      border-left: 3px solid transparent;
      padding: 5px 8px;
      cursor: pointer;
      color: inherit;
      font: inherit;
    }
    .hist-row:hover {
      background: rgba(127, 127, 127, 0.15);
    }
    .hist-row.now {
      border-left-color: var(--primary-color, #03a9f4);
      font-weight: 600;
    }
    .hist-row.ahead {
      opacity: 0.45;
    }
    .icon.warn {
      color: var(--warning-color, #ffa600);
    }
    .ent-id.missing,
    .warn-text {
      color: var(--warning-color, #ffa600);
    }
    .layer-find {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 4px 6px;
    }
    .layer-find input {
      width: 100%;
      box-sizing: border-box;
    }
    .group-tag {
      font-size: 10px;
      padding: 1px 6px;
      border-radius: 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .arrange {
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .arrange-row {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .arrange-row button {
      min-width: 32px;
      padding: 4px 8px;
      cursor: pointer;
    }
    .small-hint {
      font-size: 11px;
      margin-top: 6px;
    }
    .view-aids {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      margin: 4px 0 8px;
      font-size: 13px;
    }
    .saved-styles {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }
    .chip {
      display: inline-flex;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      border-radius: 14px;
      overflow: hidden;
    }
    .chip button {
      border: none;
      background: transparent;
      padding: 3px 8px;
      cursor: pointer;
      color: var(--primary-text-color);
    }
    .chip .chip-x {
      opacity: 0.5;
      padding: 3px 6px;
    }
    .style-name {
      flex: 1;
    }
    .note {
      align-self: center;
      font-size: 12px;
    }
    .thumb {
      position: relative;
      display: inline-block;
      flex: none;
      width: 40px;
      height: 24px;
      border-radius: 3px;
      overflow: hidden;
      background: repeating-conic-gradient(rgba(127, 127, 127, 0.25) 0 25%, transparent 0 50%) 0 0 / 8px 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
    }
    .thumb-layer {
      position: absolute;
      box-sizing: border-box;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 1px;
    }
    .layer-row .twisty {
      border: none;
      background: none;
      padding: 0 2px;
      cursor: pointer;
      color: inherit;
      font-size: 12px;
    }
    .layer-row .kind {
      display: inline-flex;
      width: 40px;
      justify-content: center;
      font-weight: 700;
      opacity: 0.8;
    }
    .layer-row.container .name {
      font-weight: 500;
    }
    .scene-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0;
    }
    .scene-move {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
    }
    .scene-move input[type="number"] {
      width: 70px;
    }
    .layout-note {
      padding: 6px 10px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--lc-accent) 15%, transparent);
      font-size: 13px;
    }
    .layouts-row {
      align-items: center;
    }
    .card-bg-extra {
      border-left: 3px solid color-mix(in srgb, var(--lc-accent) 40%, transparent);
      padding-left: 10px;
    }
    .active-btn {
      background: var(--lc-accent) !important;
      color: #fff !important;
    }
    .primary-btn {
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      border: none;
      border-radius: 6px;
      padding: 6px 14px;
      cursor: pointer;
      font: inherit;
    }
    .stop-pos {
      flex: 0 0 auto;
      align-self: end;
    }
    .action-row {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      padding-top: 6px;
      margin-top: 6px;
    }
    .menu-back {
      position: fixed;
      inset: 0;
      z-index: 1000;
    }
    .ctx-menu {
      position: fixed;
      z-index: 1001;
      min-width: 210px;
      max-height: calc(100vh - 16px);
      overflow: auto;
      display: flex;
      flex-direction: column;
      padding: 4px;
      border-radius: 8px;
      background: #2b2b2b;
      color: #eee;
      border: 1px solid #444;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
      font-size: 13px;
    }
    .ctx-menu button {
      text-align: left;
      background: none;
      border: none;
      color: inherit;
      padding: 6px 12px;
      border-radius: 4px;
      cursor: pointer;
      font: inherit;
    }
    .ctx-menu button:hover:not(:disabled) {
      background: var(--lc-accent);
      color: #fff;
    }
    .ctx-menu button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .ctx-menu hr {
      border: none;
      border-top: 1px solid #444;
      margin: 4px 0;
      width: 100%;
    }
    .ctx-title {
      padding: 4px 12px 6px;
      color: #aaa;
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .modal-back {
      position: fixed;
      inset: 0;
      z-index: 2000;
      background: rgba(0, 0, 0, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .modal {
      width: min(1100px, 94vw);
      height: min(86vh, 900px);
      display: flex;
      flex-direction: column;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
      overflow: hidden;
    }
    .snapshot { border:1px solid var(--divider-color,#8886); padding:14px; border-radius:10px; margin-bottom:12px; }
    .snapshot button { margin:6px 6px 0 0; }
    .timeline { display:grid; gap:14px; min-width:0; }
    .timeline .track-demo { display:grid; place-items:center; height:130px; overflow:hidden; border-radius:10px;
      background:radial-gradient(#ffffff25 1px,transparent 1px) 0 0 / 14px 14px,#162636; }
    .timeline .sample { background:#166b86; color:white; padding:12px 20px; border-radius:8px; }
    .timeline .track { position:relative; margin:15px; height:4px; background:var(--divider-color,#aaa); }
    .timeline .track button { position:absolute; top:50%; translate:-50% -50%; min-width:28px; padding:5px; }
    .studio:not(.modal) { display:grid; grid-template-columns:170px minmax(0,1fr); gap:22px; }
    .studio nav { display:flex; flex-direction:column; gap:6px; }
    .studio nav button { text-align:left; min-height:40px; }
    .studio button[aria-pressed=true] { color:white; background:#12667b; }
    .studio section { display:grid; align-content:start; gap:14px; min-width:0; }
    .studio p, .studio h3 { margin:0; line-height:1.5; }
    .studio label { display:grid; gap:5px; min-width:0; }
    .studio-row, .studio-tags { display:flex; flex-wrap:wrap; align-items:end; gap:10px; }
    .studio-row > :is(input,label) { flex:1; min-width:96px; }
    .studio-tags label { display:flex; align-items:center; padding:6px; }
    @media(max-width:700px) {
      .studio:not(.modal) { grid-template-columns:minmax(0,1fr); gap:12px; }
      .studio nav { flex-direction:row; overflow:auto; }
      .studio button { min-height:42px; }
    }
    .gallery {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 14px;
    }
    .design-tile {
      display: flex;
      flex-direction: column;
      gap: 6px;
      text-align: left;
      padding: 10px;
      border-radius: 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color, #f5f5f5);
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
    .design-tile:hover {
      border-color: var(--primary-color, #03a9f4);
    }
    .design-thumb {
      pointer-events: none;
      border-radius: 8px;
      overflow: hidden;
      background: #0002;
    }
    .design-form {
      display: grid;
      grid-template-columns: minmax(260px, 1fr) minmax(300px, 1.4fr);
      gap: 18px;
      align-items: start;
    }
    .design-fields {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .design-fields label {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .design-preview {
      pointer-events: none;
      border-radius: 10px;
      overflow: hidden;
    }
    .design-file {
      width: 100%;
    }
    button.link {
      background: none;
      border: none;
      color: var(--primary-color, #03a9f4);
      cursor: pointer;
      padding: 0;
      font: inherit;
    }
    .modal.share {
      width: min(760px, 94vw);
      height: auto;
      max-height: 86vh;
    }
    .modal-head {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      font-size: 16px;
    }
    .modal-head .spacer {
      flex: 1;
    }
    .modal-body {
      flex: 1;
      overflow: auto;
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 0;
    }
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 6px;
    }
    .quick-grid button {
      padding: 10px 6px;
    }
    .by-entity {
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 0;
      flex: 1;
      min-height: 0;
      margin: -12px -16px;
    }
    .seg-row {
      display: flex;
      gap: 0;
      margin: 6px 0;
    }
    .seg-row button {
      flex: 1;
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: transparent;
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
    .seg-row button:first-child {
      border-radius: 4px 0 0 4px;
    }
    .seg-row button:last-child {
      border-radius: 0 4px 4px 0;
    }
    .seg-row button.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: transparent;
    }
    .local-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 12px;
      margin: 6px 0;
    }
    hui-suggestion-picker.ha-suggest {
      flex: 1;
      min-height: 0;
      margin: -12px -16px;
    }
    .ent-side {
      display: flex;
      flex-direction: column;
      min-height: 0;
      border-right: 1px solid var(--divider-color, #e0e0e0);
    }
    .ent-search {
      margin: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f5f5f5);
      color: inherit;
      font: inherit;
    }
    .ent-tree,
    .suggest {
      overflow: auto;
      min-height: 0;
    }
    .ent-tree {
      padding: 0 8px 12px;
    }
    .suggest {
      padding: 16px;
    }
    .tree-row {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      padding: 6px 8px;
      border-radius: 8px;
      cursor: pointer;
    }
    .tree-row:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .tree-row .tname {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tree-row .count {
      font-size: 12px;
      opacity: 0.6;
    }
    .chev {
      display: inline-block;
      width: 12px;
      transition: transform 0.15s;
      opacity: 0.7;
    }
    .chev.open {
      transform: rotate(90deg);
    }
    .area-head {
      font-weight: 500;
    }
    .dev-head {
      padding-left: 24px;
    }
    .ent {
      padding-left: 40px;
    }
    .ent.flat {
      padding-left: 24px;
    }
    .ent.sel {
      background: color-mix(in srgb, var(--lc-accent) 18%, transparent);
    }
    .ent-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }
    .ent-id {
      font-size: 11px;
      opacity: 0.6;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dot {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--lc-accent) 25%, transparent);
      flex: 0 0 auto;
    }
    .picked {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 10px;
      background: var(--secondary-background-color, #f5f5f5);
    }
    .sec-title {
      margin: 16px 0 8px;
      font-size: 14px;
      font-weight: 500;
      opacity: 0.8;
    }
    .sugg-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 12px;
    }
    .sugg {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      padding: 10px;
      cursor: pointer;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
    }
    .sugg:hover {
      border-color: var(--lc-accent);
      box-shadow: 0 0 0 1px var(--lc-accent);
    }
    .sugg-label {
      font-size: 13px;
      font-weight: 500;
      text-transform: capitalize;
    }
    .sugg-preview {
      pointer-events: none;
      max-height: 240px;
      overflow: hidden;
    }
    .browse {
      margin-top: 16px;
      opacity: 0.8;
    }
    .preview-wait {
      padding: 20px;
      text-align: center;
      opacity: 0.6;
    }
    .empty-sugg {
      padding: 60px 10px;
      text-align: center;
    }
    .pad {
      padding: 8px;
    }
    button.link {
      background: none;
      border: none;
      color: var(--lc-accent);
      cursor: pointer;
      padding: 0 4px;
      font: inherit;
    }
    .share-arrange {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }
    .choice {
      padding: 12px 6px;
      border-radius: 8px;
      cursor: pointer;
    }
    .choice.on {
      background: var(--lc-accent);
      color: #fff;
    }
    .member-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .member {
      display: grid;
      grid-template-columns: 1.2fr 2.4fr auto auto;
      gap: 8px;
      align-items: center;
      padding: 4px 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    .member.head {
      font-size: 12px;
      opacity: 0.7;
    }
    .member .show {
      display: flex;
      gap: 4px;
      align-items: center;
      flex-wrap: wrap;
    }
    .member .show input {
      min-width: 0;
      flex: 1;
    }
    .member .show input.small {
      flex: 0 0 60px;
    }
    .card-edit {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 16px;
      flex: 1;
      min-height: 0;
    }
    .card-edit-form {
      overflow: auto;
      min-height: 0;
    }
    .card-edit-preview {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-height: 0;
    }
    .cp-stage {
      flex: 1;
      overflow: auto;
      padding: 16px;
      border-radius: 10px;
      background: var(--primary-background-color, #f0f0f0);
      background-image: linear-gradient(45deg, rgba(127, 127, 127, 0.12) 25%, transparent 25%, transparent 75%, rgba(127, 127, 127, 0.12) 75%),
        linear-gradient(45deg, rgba(127, 127, 127, 0.12) 25%, transparent 25%, transparent 75%, rgba(127, 127, 127, 0.12) 75%);
      background-size: 20px 20px;
      background-position: 0 0, 10px 10px;
    }
    .cp-box {
      max-width: 100%;
      margin: 0 auto;
    }
    .cp-box > * {
      display: block;
      height: 100%;
    }
    @media (max-width: 800px) {
      .card-edit {
        grid-template-columns: 1fr;
      }
    }
    .card-type {
      margin-bottom: 6px;
    }
    .launcher {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 24px 8px;
    }
    .edit-btn {
      width: 100%;
      padding: 14px;
      font: 500 16px var(--ha-font-family-body, sans-serif);
      border: none;
      border-radius: 10px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      cursor: pointer;
    }
    .design-size {
      flex: 1 1 100%;
    }
    .pair {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    /* A drop-down's list uses the field's colours, so it stays readable on a dark panel. */
    select option,
    select optgroup {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
    }
    input[type="text"],
    input[type="number"],
    select,
    textarea {
      font: inherit;
      font-size: 13px;
      color-scheme: inherit;
      padding: 4px 6px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      min-width: 0;
    }
    .pair input[type="number"] {
      flex: 1;
      width: 70px;
    }
    .pair input.small {
      flex: 0 0 64px;
    }
    .pair input[type="range"] {
      flex: 1;
    }
    textarea {
      width: 100%;
      min-height: 80px;
      font-family: monospace;
    }
    .section {
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-top: 1px solid var(--divider-color, #eee);
      padding-top: 8px;
    }
    .grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    summary {
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
    }
    .badge {
      display: inline-block;
      min-width: 16px;
      padding: 0 5px;
      border-radius: 8px;
      background: var(--lc-accent);
      color: #fff;
      font-size: 11px;
      text-align: center;
    }
    .override {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .override-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
    }
    .override.editing {
      border-color: var(--lc-accent);
      box-shadow: 0 0 0 1px var(--lc-accent);
    }
    .override-head .state-name {
      flex: 1;
      min-width: 0;
      font-weight: 600;
    }
    .grid3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }
    .tr-fields input[type="number"] {
      width: 100%;
      min-width: 0;
    }
    .origin-row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 6px;
    }
    .origin-row input[type="number"] {
      width: 60px;
    }
    .origin-grid {
      display: grid;
      grid-template-columns: repeat(3, 14px);
      gap: 3px;
      padding: 3px;
      border: 1px solid var(--divider-color, #888);
      border-radius: 4px;
    }
    .origin-grid button {
      width: 14px;
      height: 14px;
      min-width: 0;
      padding: 0;
      border-radius: 50%;
      border: 1px solid var(--divider-color, #888);
      background: transparent;
      cursor: pointer;
    }
    .origin-grid button.on {
      background: var(--lc-accent);
      border-color: var(--lc-accent);
    }
    .empty {
      padding: 8px;
    }
    .fx-head {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .fx-head .add-fx {
      margin-left: auto;
    }
    .fx-menu {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 6px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
    }
    .fx {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 2px 6px;
    }
    .fx.off .fx-name {
      opacity: 0.5;
    }
    .fx-row {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .fx-name {
      cursor: pointer;
      font-size: 13px;
    }
    .fx-defaults {
      display: flex;
      gap: 6px;
      margin-top: 6px;
    }
    .fx-defaults button {
      font-size: 12px;
    }
    .contour-pick {
      align-items: center;
    }
    .contour-ic {
      width: 26px;
      height: 26px;
      flex: none;
    }
    .fx-params {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 6px 0 4px 20px;
    }
    .icon.danger {
      color: var(--error-color, #db4437);
    }
    .quick {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 8px;
    }
    .quick .pair input {
      flex: 1;
    }

    .warn {
      background: rgba(255, 152, 0, 0.14);
      border: 1px solid rgba(255, 152, 0, 0.45);
      border-radius: 6px;
      padding: 8px 10px;
      font-size: 13px;
    }
    .modal.ai { width:min(1190px,96vw); }
    .ai-studio { display:grid; grid-template-columns:minmax(270px,1fr) minmax(0,2fr); gap:22px; }
    .ai-studio .ai-mode { gap:5px; }
    .ai-mode button[aria-pressed=true] { background:#12667b; color:white; }
    .ai-studio small { line-height:1.5; }
    .ai-studio .design-fields { min-width:0; overflow-wrap:anywhere; }
    .ai-compare { display:grid; gap:12px; grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr)); }
    .ai-compare .design-preview { margin-top:8px; border:1px solid var(--divider-color,#8885); }
    @media(max-width:740px) { .ai-studio { grid-template-columns:minmax(0,1fr); } }
    .ai-form textarea {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      padding: 8px;
      border-radius: 6px;
      resize: vertical;
    }
    .modal.new {
      width: min(1100px, 96vw);
    }
    .modal.new .modal-body {
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .nd-presets {
      overflow: auto;
      min-height: 0;
    }
    .nd-side .actions {
      position: sticky;
      bottom: 0;
      padding: 10px 0 2px;
      background: var(--card-background-color, #2b2b2b);
    }
    :host([sheet]) .modal.new .modal-body {
      overflow: auto;
      display: block;
    }
    .new-doc {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: 170px 1fr 320px;
      gap: 18px;
      min-height: 0;
    }
    .nd-cats {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .np-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px;
    }
    .np {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 12px 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #444);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
      text-align: center;
    }
    .np.on {
      border-color: var(--primary-color, #03a9f4);
      box-shadow: 0 0 0 1px var(--primary-color, #03a9f4) inset;
    }
    .np-art {
      height: 40px;
      display: flex;
      align-items: center;
    }
    .np-box {
      display: inline-block;
      border: 2px solid currentColor;
      border-radius: 3px;
      opacity: 0.7;
    }
    .nd-side {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border-left: 1px solid var(--divider-color, #444);
      padding-left: 18px;
      overflow: auto;
    }
    .nd-row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .nd-row input[type="number"] {
      width: 80px;
    }
    .nd-moves {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
    .nd-moves .choice {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: left;
      gap: 2px;
    }
    .nd-bgs,
    .nd-starts {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .nd-bg {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #444);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .nd-bg.on {
      border-color: var(--primary-color, #03a9f4);
    }
    .nd-bg .sw {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      border: 1px solid rgba(127, 127, 127, 0.5);
    }
    .nd-bg input[type="color"] {
      width: 20px;
      height: 18px;
      padding: 0;
      border: none;
      background: none;
    }
    :host([sheet]) .new-doc {
      grid-template-columns: 1fr;
    }
    :host([sheet]) .nd-cats {
      flex-direction: row;
      flex-wrap: wrap;
    }
    :host([sheet]) .nd-side {
      border-left: none;
      padding-left: 0;
    }
    .new-presets {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .new-size {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
      align-items: flex-end;
    }
    .new-size input[type="number"] {
      width: 80px;
    }
    .ai-mode {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 18px;
    }
    .ai-mode label {
      display: inline-flex !important;
      flex-direction: row !important;
      align-items: center;
      gap: 6px;
    }
    .ai-start {
      align-self: flex-start;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #03a9f4);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .ai-ideas {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .ai-ideas .chip {
      cursor: pointer;
    }

    /* ---------- phone: the side panel is a bottom sheet with one part showing (v1.0) ---------- */
    :host([sheet="add"]) .panel.settings,
    :host([sheet="add"]) .panel.layers > :not(.add-menu):not(.am-back),
    :host([sheet="layers"]) .panel.settings,
    :host([sheet="layers"]) .card-settings,
    :host([sheet="settings"]) .panel.layers,
    :host([sheet]) .split {
      display: none !important;
    }
    :host([sheet="layers"]) .panel.layers {
      flex: 1 !important;
      height: auto !important;
    }
    :host([sheet]) .add-menu {
      left: 0 !important;
      right: 0 !important;
      width: auto !important;
      top: calc(96px + var(--lc-st, 0px)) !important;
      bottom: 0 !important;
      max-height: none;
      border-radius: 0;
      padding: 10px 14px 30px;
      box-sizing: border-box;
      overflow: auto;
      min-width: 0;
    }
    :host([sheet]) .ctx-menu {
      left: 8px !important;
      right: 8px !important;
      top: auto !important;
      bottom: 66px !important;
      max-height: 60vh;
      overflow: auto;
      border-radius: 14px;
    }
    :host([sheet]) .ctx-menu button {
      padding: 10px 14px;
      font-size: 15px;
    }
    :host([sheet]) .layer-row {
      min-height: 50px;
      font-size: 15px;
    }
    :host([sheet]) .layer-row .grip {
      display: none;
    }
    :host([sheet]) .am-back {
      display: none;
    }
    :host([sheet]) .am-row button {
      min-height: 54px;
      font-size: 14px;
    }
    :host([sheet]) .am-row {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
    :host([sheet]) .am-row button {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    :host([sheet]) button,
    :host([sheet]) select,
    :host([sheet]) input:not([type="checkbox"]):not([type="radio"]):not([type="range"]) {
      min-height: 34px;
    }
    :host([sheet]) .modal {
      width: 100vw !important;
      max-width: 100vw !important;
      max-height: 92vh !important;
      border-radius: 14px 14px 0 0 !important;
      align-self: flex-end;
    }

    /* ---------- touch screens (tablets): finger-sized targets (v1.7) ---------- */
    :host([touch]) .layer-row {
      min-height: 44px;
    }
    :host([touch]) .layer-row .icon {
      min-width: 34px;
      min-height: 34px;
      font-size: 16px;
    }
    :host([touch]) .layer-row .grip {
      padding: 10px 6px;
      font-size: 16px;
    }
    :host([touch]) .icon-btn,
    :host([touch]) .add-btn,
    :host([touch]) .pop-btn {
      min-height: 36px;
      min-width: 40px;
    }
    :host([touch]) .link-btn {
      min-width: 30px;
      min-height: 30px;
      font-size: 15px;
    }
    :host([touch]) .ctx-menu {
      min-width: 250px;
    }
    :host([touch]) .ctx-menu button {
      padding: 11px 14px;
      font-size: 15px;
    }
    :host([touch]) .origin-grid {
      grid-template-columns: repeat(3, 26px);
      gap: 6px;
    }
    :host([touch]) .origin-grid button {
      width: 26px;
      height: 26px;
      min-height: 0;
    }
    :host([touch]) button,
    :host([touch]) select {
      min-height: 34px;
    }
    /* 16px and up: Safari zooms the whole page into a smaller field when it gets focus. */
    :host([touch]) input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),
    :host([touch]) select,
    :host([touch]) textarea {
      min-height: 36px;
      font-size: 16px;
      box-sizing: border-box;
    }
    :host([touch]) input[type="checkbox"],
    :host([touch]) input[type="radio"] {
      width: 20px;
      height: 20px;
    }
    :host([touch]) .tabs button,
    :host([touch]) .tab {
      min-height: 40px;
    }

    /* ---------- workspace side panel (v0.50) ---------- */
    :host([workspace]) {
      display: flex;
      flex-direction: column;
      min-height: 0;
      height: 100%;
      font-size: 13px;
    }
    :host([workspace]) .editor {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    :host([workspace]) .panels {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    :host([workspace]) .panel {
      border: none;
      border-radius: 0;
      margin: 0;
      background: transparent;
    }
    :host([workspace]) .panel.layers {
      flex: none;
      display: flex;
      flex-direction: column;
      min-height: 0;
      padding: 8px 12px 6px;
      box-sizing: border-box;
    }
    :host([workspace]) .panel.layers .list {
      flex: 1;
      min-height: 0;
      overflow: auto;
    }
    :host([workspace]) .panel.layers .panel-title {
      justify-content: space-between;
      font-weight: 600;
      font-size: 13px;
      margin-bottom: 6px;
    }
    .head-actions {
      display: flex;
      gap: 4px;
      align-items: center;
    }
    .head-actions button {
      cursor: pointer;
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f3f3f3);
      color: inherit;
      font: inherit;
      font-size: 12px;
    }
    .head-actions button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .head-actions .danger {
      color: #e57373;
    }
    .split {
      flex: none;
      height: 6px;
      background: #1a1a1a;
      cursor: row-resize;
      touch-action: none;
    }
    .split:hover {
      background: var(--primary-color, #03a9f4);
    }
    :host([workspace]) .panel.settings {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 0;
    }
    :host([workspace]) .panel.settings > .tabs {
      flex: none;
      padding: 6px 12px 0;
      gap: 2px;
      border-bottom: 1px solid var(--divider-color, #ccc);
      margin: 0;
    }
    :host([workspace]) .panel.settings > .tabs > button:not(.pop-btn) {
      border: none;
      border-bottom: 2px solid transparent;
      border-radius: 0;
      background: transparent;
      padding: 8px 10px;
      color: var(--secondary-text-color, #777);
    }
    :host([workspace]) .panel.settings > .tabs > button.active {
      color: var(--primary-text-color, #212121);
      border-bottom-color: var(--primary-color, #03a9f4);
    }
    .tab-badge {
      font-size: 10px;
      padding: 0 5px;
      border-radius: 8px;
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .add-menu {
      max-height: 60vh;
      overflow: auto;
      min-width: 280px;
    }
    .inline-back {
      position: fixed;
      inset: 0;
      z-index: 70;
    }
    .inline-text {
      position: fixed;
      z-index: 71;
    }
    .inline-text > layer-card-rte {
      position: absolute;
      inset: 0;
    }
    .am-back {
      position: fixed;
      inset: 0;
      z-index: 59;
    }
    :host([workspace]) .add-menu {
      position: fixed;
      z-index: 60;
      width: 340px;
      max-height: 70vh;
      background: #2b2b2b;
      border-color: #444;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      display: block;
    }
    .add-menu .am-find {
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 4px;
    }
    .am-group {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      opacity: 0.6;
      padding: 6px 6px 2px;
    }
    .am-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
    .am-row button {
      justify-content: flex-start;
      text-align: left;
    }
    .am-ic {
      display: inline-block;
      width: 20px;
      text-align: center;
      margin-right: 4px;
    }
    .gap-row input {
      width: 56px;
    }
    .rep-list {
      max-height: 200px;
      overflow: auto;
    }
    .style-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 8px;
    }
    .chip {
      border-radius: 99px;
      padding: 3px 12px;
    }
    .chip.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: transparent;
    }
    .chip.add {
      opacity: 0.8;
      border-style: dashed;
    }
    .typo-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 6px 10px;
      margin: 8px 0;
    }
    .typo-grid > :first-child {
      grid-column: span 3;
    }
    .align-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin: 8px 0;
    }
    .seg {
      display: inline-flex;
    }
    .seg button {
      border-radius: 0;
      min-width: 32px;
    }
    .seg button:first-child {
      border-radius: 6px 0 0 6px;
    }
    .seg button:last-child {
      border-radius: 0 6px 6px 0;
    }
    .seg button.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .library-nav, .library-actions { display:flex; align-items:center; flex-wrap:wrap; gap:6px; }
    .library-actions small { flex:1; color:var(--secondary-text-color); overflow-wrap:anywhere; }
    .library-nav select { width:auto; }
    .library-nav a { margin-left:auto; color:var(--lc-accent); }
    .library-nav button[aria-pressed=true], .library-actions button[aria-pressed=true] { background:#12667b; color:#fff; }
    .library-actions { padding:8px; }
    .design-tile-wrap {
      flex-direction:column;
      border:1px solid var(--divider-color,#8885);
      border-radius:14px;
      position: relative;
      display: flex;
    }
    .design-tile-wrap > .design-tile {
      flex: 1;
    }
    .tile-del {
      position: absolute;
      top: 6px;
      right: 6px;
      padding: 2px 7px;
      border-radius: 50%;
    }
    .multi-note {
      margin: 8px 12px 0;
      padding: 6px 10px;
      border-radius: 6px;
      font-size: 12px;
      background: rgba(3, 169, 244, 0.15);
      color: var(--primary-text-color);
    }
    :host([workspace]) .tab-body {
      flex: 1;
      min-height: 0;
      overflow: auto;
      padding: 10px 14px 24px;
    }
    :host([workspace]) .tab-body .section {
      padding: 12px 0;
      border-bottom: 1px solid var(--divider-color, #ddd);
    }
    :host([workspace]) .tab-body .section:last-child {
      border-bottom: none;
    }
    .layer-row .grip {
      opacity: 0.7;
      cursor: grab;
      padding: 0 2px;
      font-size: 13px;
      letter-spacing: -3px;
    }
    .layer-row:hover .grip {
      opacity: 1;
    }
    .layer-row input.rename {
      flex: 1;
      min-width: 0;
      font: inherit;
      padding: 2px 6px;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 3px;
      background: var(--primary-background-color, #fff);
      color: inherit;
    }
    .layer-row .name.gone {
      display: none;
    }
    .card-summary {
      padding: 14px !important;
    }
    .card-summary .sum-title {
      font-weight: 600;
      font-size: 14px;
      margin-bottom: 10px;
    }
    .sum-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 6px 14px;
      margin-bottom: 14px;
    }
    .vwin {
      display: grid;
      grid-template-columns: 190px 1fr;
      min-height: 60vh;
      gap: 0;
    }
    .vside {
      display: flex;
      flex-direction: column;
      gap: 2px;
      border-right: 1px solid var(--divider-color, #ddd);
      padding-right: 10px;
    }
    .vgroup {
      font-weight: 600;
      margin: 10px 0 4px;
    }
    .vgroup:first-child {
      margin-top: 0;
    }
    .vnav {
      text-align: left;
      padding: 7px 10px;
      border: none;
      border-radius: 5px;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .vnav.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .vmain {
      padding: 0 4px 0 22px;
      min-width: 0;
    }
    .vmain h3 {
      margin: 0 0 12px;
      font-weight: 600;
    }
    .vsec {
      padding: 0 0 16px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--divider-color, #ddd);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .vsec.grid2 {
      display: grid;
    }
    .vsub {
      font-weight: 600;
    }
    .move-opts {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    .move-opt {
      display: flex;
      flex-direction: column;
      gap: 4px;
      align-items: flex-start;
      text-align: left;
      padding: 12px;
      border-radius: 8px;
      border: 1.5px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f6f6f6);
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .move-opt.on {
      border-color: var(--primary-color, #03a9f4);
      background: rgba(3, 169, 244, 0.14);
    }
    .move-opt .mi {
      font-size: 20px;
    }
    .page-grid {
      display: grid;
      gap: 6px;
    }
    .page-grid span {
      height: 30px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--secondary-background-color, #eee);
      font-size: 12px;
    }
    .page-grid span.first {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .perf-bar {
      height: 10px;
      border-radius: 5px;
      background: var(--secondary-background-color, #eee);
      overflow: hidden;
    }
    .perf-bar span {
      display: block;
      height: 100%;
    }
    .perf-bar .light {
      background: #66bb6a;
    }
    .perf-bar .medium {
      background: #ffb300;
    }
    .perf-bar .heavy {
      background: #e53935;
    }
    .perf-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .perf-item {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 10px;
      align-items: baseline;
    }
    .opt-panel {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 10px;
      margin: 8px 0;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 8px;
    }
    .opt-head {
      display: flex;
      justify-content: space-between;
      gap: 8px;
    }
    .opt-fix {
      align-items: flex-start;
    }
    .opt-fix > span {
      display: flex;
      flex-direction: column;
    }
    .opt-detail {
      font-size: 12px;
    }
    .perf-tip {
      flex-basis: 100%;
      font-size: 12px;
      color: var(--secondary-text-color, #777);
    }
    .ts-table {
      display: grid;
      grid-template-columns: 90px 80px 90px 1fr;
      gap: 6px 10px;
      align-items: center;
    }
    .swap-row {
      display: grid;
      grid-template-columns: 1fr auto 1.4fr;
      gap: 8px;
      align-items: center;
    }
    .swap-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 10px 0;
    }
    .yaml-import textarea {
      width: 100%;
      box-sizing: border-box;
      font-family: ui-monospace, monospace;
    }
    .tips p {
      margin: 0 0 10px;
    }
    .modal.view {
      width: min(980px, 94vw);
    }
    .modal.bg-remove {
      width: min(980px, 94vw);
      height: auto;
      max-height: 90vh;
    }
    .bgr {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .bgr-methods {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    .bgr-methods .choice {
      display: flex;
      flex-direction: column;
      gap: 4px;
      text-align: left;
      border: 1px solid var(--divider-color, #444);
    }
    .bgr-methods .choice.on .muted {
      color: inherit;
      opacity: 0.85;
    }
    .bgr-opts {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
    }
    .bgr-view {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .bgr-view figure {
      margin: 0;
    }
    .bgr-img {
      position: relative;
      height: min(46vh, 420px);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      background: #2a2a2a;
      overflow: hidden;
    }
    .bgr-img.checker {
      background: repeating-conic-gradient(#bbb 0 25%, #eee 0 50%) 0 0 / 20px 20px;
    }
    .bgr-img img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
    .bgr-busy {
      position: absolute;
      inset: auto 12px 12px;
      padding: 10px;
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.75);
      color: #fff;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .bgr-busy progress {
      width: 100%;
    }
    @media (max-width: 700px) {
      .bgr-methods,
      .bgr-view {
        grid-template-columns: 1fr;
      }
    }
    .modal.repeat,
    .modal.swap,
    .modal.save-design,
    .modal.yaml {
      width: min(720px, 94vw);
      height: auto;
      max-height: 86vh;
    }
  `;
}

if (!customElements.get("layer-card-editor")) customElements.define("layer-card-editor", LayerCardEditor);
