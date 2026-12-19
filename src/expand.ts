import { WORKSPACE_THEME, workspaceTheme } from "./workspace-theme";
import { openPalette, openSimulation, type Command } from "./workspace-tools";
import { bus, emit } from "./bus";
import { mayHoldPicture, readTransfer, type Dropped } from "./dropimport";
import type { Hass, LayerCardConfig } from "./types";
import { designFor, pageHeight, pageWidth } from "./layout";
import { analysePerformance } from "./perf";
import { PHONE_CSS, PHONE_HEAD, PHONE_HTML, PHONE_TITLE, PHONE_TOP, setupPhone } from "./phone";

/**
 * The workspace: a full-window, Photoshop-style editor. A tools bar on the left (Move, Hand, Zoom),
 * an options bar on top (zoom, fit, 100 %), the canvas on a dark pasteboard in the middle, and the
 * layers and properties on the right. It edits through the same bus as Home Assistant's preview.
 */

type WorkCard = HTMLElement & {
  hass?: Hass;
  setConfig(c: unknown): void;
  expanded?: boolean;
  preview?: boolean;
  zoom: number;
  fitZoom: number;
  zoomTo(s: number, x?: number, y?: number): void;
  zoomBy(f: number, x?: number, y?: number): void;
  panBy(dx: number, dy: number): void;
  viewInfo: { scale: number; offsetX: number; offsetY: number; viewW: number; viewH: number; canvasW: number; canvasH: number };
};
type WorkEditor = HTMLElement & { settingCommands(): Command[]; hass?: Hass; setConfig(c: unknown): void; workspace?: boolean; lovelace?: unknown };
type Tool = "move" | "hand" | "zoom";

let dialog: HTMLDialogElement | undefined;
let card: WorkCard | undefined;
let editor: WorkEditor | undefined;
let simulation: ReturnType<typeof openSimulation> | undefined;
let cleanup: (() => void) | undefined;

const STYLE = `
.lc-ws {
  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;
  padding: 0; border: none; border-radius: 0; background: #1e1e1e; color: #ddd;
  font: 13px var(--ha-font-family-body, Roboto, sans-serif);
}
.lc-ws::backdrop { background: rgba(0,0,0,.6); }
.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr var(--lc-side, 400px); grid-template-rows: 40px 1fr 30px; }
.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;
  background: #323232; border-bottom: 1px solid #1a1a1a; }
.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }
.lc-ws .opts .spacer { flex: 1; }
.lc-ws .pv { position: absolute; inset: 0; z-index: 50; background: rgba(20,20,20,.92); display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 14px; }
.lc-ws .pv-bar { display: flex; align-items: center; gap: 14px; color: #ddd; }
.lc-ws .pv-phone { position: relative; border: 10px solid #0b0b0b; border-radius: 34px; overflow: hidden; background: #000;
  box-shadow: 0 0 0 2px #444, 0 20px 60px rgba(0,0,0,.6); box-sizing: content-box; }
.lc-ws .pv-scroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }
.lc-ws .pv-scroll::-webkit-scrollbar { display: none; }
.lc-ws .pv-scroll > layer-card { display: block; width: 100%; }
.lc-ws button { font: inherit; color: #ddd; background: #3c3c3c; border: 1px solid #222; border-radius: 4px;
  padding: 4px 10px; cursor: pointer; }
.lc-ws button:hover { background: #4a4a4a; }
.lc-ws button.primary { background: var(--primary-color, #03a9f4); color: #fff; border-color: transparent; }
.lc-ws .zoom-val { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }
.lc-ws .tools { background: #323232; border-right: 1px solid #1a1a1a; display: flex; flex-direction: column;
  align-items: center; padding-top: 8px; gap: 4px; }
.lc-ws .tools button { width: 32px; height: 32px; padding: 0; font-size: 16px; background: transparent; border-color: transparent; }
.lc-ws .tools button.on { background: #555; border-color: #666; }
/* Keep raised layers and handles below workspace menus. */
.lc-ws .view { position: relative; isolation: isolate; overflow: hidden; background: #262626; }
.lc-ws .view > layer-card { position: absolute; inset: 0; color: var(--primary-text-color, #212121); font-size: 14px; }
.lc-ws .drop-hint { position: absolute; inset: 8px; z-index: 50; display: none; align-items: center; justify-content: center; pointer-events: none;
  border: 2px dashed #4aa3ff; border-radius: 10px; background: rgba(40,110,200,.18); }
.lc-ws .drop-hint span { background: rgba(20,20,20,.85); color: #fff; padding: 10px 16px; border-radius: 8px; font-size: 15px; }
.lc-ws .view.dropping .drop-hint { display: flex; }
.lc-ws .drop-target { position: absolute; z-index: 51; display: none; pointer-events: none; box-sizing: border-box; border: 3px solid #2f9bff;
  background: rgba(47,155,255,.18); border-radius: 4px; box-shadow: 0 0 0 1px rgba(0,0,0,.5); }
.lc-ws .drop-target span { position: absolute; left: -3px; bottom: 100%; margin-bottom: 4px; white-space: nowrap; background: #2f9bff; color: #fff;
  font-size: 12px; padding: 3px 8px; border-radius: 4px; }
.lc-ws .view.dropping.on-layer .drop-target { display: block; }
.lc-ws .view.dropping.on-layer .drop-hint { display: none; }
.lc-ws .view.hand, .lc-ws .view.hand * { cursor: grab !important; }
.lc-ws .view.panning, .lc-ws .view.panning * { cursor: grabbing !important; }
.lc-ws .view.zoom, .lc-ws .view.zoom * { cursor: zoom-in !important; }
.lc-ws .view.zoom.out, .lc-ws .view.zoom.out * { cursor: zoom-out !important; }
.lc-ws .side { grid-row: 2; grid-column: 3; overflow: hidden; display: flex; flex-direction: column; min-height: 0;
  background: var(--surface); color: var(--ink); border-left: 1px solid var(--line);
  --card-background-color: var(--surface); --primary-text-color: var(--ink); --secondary-text-color: var(--muted); --divider-color: var(--line);
  --primary-background-color: var(--desk); --secondary-background-color: var(--button); --input-fill-color: var(--desk);
  --mdc-text-field-fill-color: var(--desk); --mdc-select-fill-color: var(--desk); --mdc-text-field-ink-color: var(--ink);
  --mdc-text-field-label-ink-color: var(--muted); --mdc-select-ink-color: var(--ink); --mdc-select-label-ink-color: var(--muted);
  --code-editor-background-color: var(--desk); --sidebar-background-color: var(--button); --ha-card-background: var(--surface);
  color-scheme: dark;
  /* Home Assistant's own pickers and menus: dark surfaces to go with the light text, whatever the HA theme. */
  --mdc-theme-surface: var(--surface); --mdc-theme-on-surface: var(--ink); --mdc-theme-text-primary-on-background: var(--ink);
  --mdc-theme-text-secondary-on-background: var(--muted); --mdc-theme-text-hint-on-background: var(--muted); --mdc-theme-text-icon-on-background: var(--muted);
  --mdc-theme-background: var(--desk); --mdc-ripple-color: var(--ink); --paper-item-icon-color: var(--muted); --state-icon-color: var(--muted);
  --ha-color-surface-default: var(--surface); --ha-color-surface-low: var(--button); --ha-color-surface-lower: var(--desk);
  --ha-color-text-primary: var(--ink); --ha-color-text-secondary: var(--muted); --ha-color-text-disabled: var(--hover);
  --ha-color-on-neutral-quiet: var(--ink); --ha-color-on-neutral-normal: var(--ink); --ha-color-on-neutral-loud: var(--ink);
  --ha-color-fill-neutral-quiet-resting: var(--button); --ha-color-fill-neutral-quiet-hover: var(--hover); --ha-color-fill-neutral-quiet-active: var(--hover);
  --ha-color-fill-neutral-normal-resting: var(--line); --ha-color-fill-neutral-normal-hover: var(--hover); --ha-color-fill-neutral-normal-active: var(--hover);
  --ha-color-fill-neutral-loud-resting: var(--line); --ha-color-fill-neutral-loud-hover: var(--hover); --ha-color-fill-neutral-loud-active: var(--hover);
  --ha-color-border-neutral-quiet: var(--line); --ha-color-border-neutral-normal: var(--line); --ha-color-border-neutral-loud: var(--line);
  --wa-color-surface-default: var(--surface); --wa-color-surface-raised: var(--button); --wa-color-surface-lowered: var(--desk); --wa-color-surface-border: var(--line);
  --wa-color-text-normal: var(--ink); --wa-color-text-quiet: var(--muted);
  --wa-color-neutral-fill-quiet: var(--button); --wa-color-neutral-fill-normal: var(--line); --wa-color-neutral-on-quiet: var(--ink); --wa-color-neutral-on-normal: var(--ink);
  --wa-color-neutral-border-quiet: var(--line); --wa-color-neutral-border-normal: var(--line);
  /* Form fields: HA's picker fields (entity, icon, device…) and inputs read these for their filled background. */
  --ha-color-form-background: var(--desk); --ha-color-form-background-hover: var(--button); --ha-color-form-background-disabled: var(--desk);
  --ha-dialog-surface-background: var(--surface); --input-ink-color: var(--ink); --input-label-ink-color: var(--muted);
  --input-idle-line-color: var(--line); --input-hover-line-color: var(--muted); --input-disabled-fill-color: var(--desk);
  --wa-form-control-background-color: var(--desk); --wa-form-control-value-color: var(--ink); --wa-form-control-label-color: var(--muted);
  --wa-form-control-placeholder-color: var(--muted); --wa-form-control-border-color: var(--line); }
.lc-ws select option, .lc-ws select optgroup { background: #2b2b2b; color: #e0e0e0; }
.lc-ws .side-ed { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.lc-ws .side-ed > layer-card-editor { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.lc-ws .nav { border-bottom: 6px solid #1a1a1a; padding: 8px 12px 10px; flex: none; }
.lc-ws .nav-head { display: flex; align-items: center; justify-content: space-between; font-weight: 600; color: #fff; font-size: 13px; }
.lc-ws .nav-head button { background: transparent; border: none; padding: 2px 6px; color: #aaa; }
.lc-ws .nav-box { position: relative; height: 120px; margin-top: 8px; background: #1f1f1f; border-radius: 6px; overflow: hidden; cursor: pointer; touch-action: none; }
.lc-ws .nav-box canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.lc-ws .nav-zoom { display: flex; align-items: center; gap: 8px; margin-top: 8px; color: #aaa; font-size: 12px; }
.lc-ws .nav-zoom input { flex: 1; accent-color: #ddd; }
.lc-ws .nav.folded .nav-box, .lc-ws .nav.folded .nav-zoom { display: none; }
.lc-ws .menubar { display: flex; align-items: center; gap: 2px; }
.lc-ws .menubar > .m { position: relative; }
.lc-ws .menubar > .m > button { background: transparent; border-color: transparent; padding: 5px 10px; }
.lc-ws .menubar > .m.open > button, .lc-ws .menubar > .m > button:hover { background: #4a4a4a; color: #fff; }
.lc-ws .menu { position: absolute; left: 0; top: calc(100% + 4px); z-index: 60; min-width: 240px; display: none; flex-direction: column;
  background: #383838; border: 1px solid #1a1a1a; border-radius: 6px; padding: 5px 0; box-shadow: 0 10px 30px rgba(0,0,0,.6); }
.lc-ws .m.open .menu { display: flex; }
.lc-ws .menu button { display: flex; justify-content: space-between; gap: 24px; background: transparent; border: none; border-radius: 0;
  padding: 7px 16px; text-align: left; color: #ddd; }
.lc-ws .menu button:hover { background: var(--primary-color, #03a9f4); color: #fff; }
.lc-ws .menu button .k { color: #999; }
.lc-ws .menu button:hover .k { color: #fff; }
.lc-ws .menu button.on::before { content: "✓ "; }
.lc-ws .menu hr { border: none; border-top: 1px solid #4a4a4a; margin: 5px 0; width: 100%; }
.lc-ws .opts .vsep { width: 1px; height: 22px; background: #555; margin: 0 6px; }
.lc-ws .opts .ver { color: #888; margin-right: 6px; font-size: 12px; }
.lc-ws .grip { grid-row: 2; grid-column: 3; justify-self: start; width: 8px; margin-left: -4px; z-index: 6;
  cursor: col-resize; touch-action: none; }
.lc-ws .grip:hover, .lc-ws .grip.on { background: var(--primary-color, #03a9f4); opacity: .6; }
.lc-ws .tools .sep { width: 24px; border-top: 1px solid #555; margin: 4px 0; }
.lc-ws .keys { position: absolute; inset: 0; z-index: 20; display: none; align-items: center; justify-content: center;
  background: rgba(0,0,0,.55); }
.lc-ws .keys.on { display: flex; }
.lc-ws .keys .sheet { background: #2b2b2b; color: #ddd; border: 1px solid #444; border-radius: 8px; padding: 16px 20px;
  max-width: 760px; max-height: 80vh; overflow: auto; box-shadow: 0 10px 40px rgba(0,0,0,.5); }
.lc-ws .keys h3 { margin: 0 0 10px; color: #fff; font-weight: 500; }
.lc-ws .keys .cols { columns: 2; column-gap: 28px; }
.lc-ws .keys .k { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; break-inside: avoid; }
.lc-ws .keys kbd { background: #444; border: 1px solid #555; border-bottom-width: 2px; border-radius: 4px; padding: 0 6px;
  font: 12px ui-monospace, monospace; color: #fff; white-space: nowrap; }
.lc-ws .mode-bar { position: absolute; left: 50%; top: 10px; translate: -50% 0; z-index: 5; display: none;
  background: #323232; border: 1px solid #555; border-radius: 6px; padding: 4px 6px 4px 12px; gap: 8px; align-items: center; }
.lc-ws .mode-bar.on { display: flex; }
.lc-ws .cond-toggle { position: absolute; right: 12px; top: 10px; z-index: 5; display: flex; align-items: center; gap: 8px;
  background: #323232; border: 1px solid #555; border-radius: 16px; padding: 4px 6px 4px 12px; cursor: pointer; user-select: none; }
.lc-ws .cond-toggle .sw { width: 30px; height: 16px; border-radius: 8px; background: #666; position: relative; transition: background .15s; }
.lc-ws .cond-toggle .sw::after { content: ""; position: absolute; left: 2px; top: 2px; width: 12px; height: 12px; border-radius: 50%;
  background: #fff; transition: left .15s; }
.lc-ws .cond-toggle.on .sw { background: var(--primary-color, #03a9f4); }
.lc-ws .cond-toggle.on .sw::after { left: 16px; }
.lc-ws .status { grid-column: 1 / -1; background: #323232; border-top: 1px solid #1a1a1a; display: flex;
  align-items: center; gap: 16px; padding: 0 10px; font-size: 12px; color: #aaa; }
.lc-ws .status button { padding: 2px 10px; font-size: 12px; }
.lc-ws .status .perf { border-radius: 4px; }
.lc-ws .status .perf.light { background: #24391f; color: #9ccc65; border-color: #2f4a28; }
.lc-ws .status .perf.medium { background: #3d3418; color: #ffca28; border-color: #5a4a1a; }
.lc-ws .status .perf.heavy { background: #3d1f1f; color: #ef9a9a; border-color: #5a2828; }
.lc-ws .status .st-hint { color: #888; }
.lc-ws .status .spacer { flex: 1; }

${PHONE_CSS}
${WORKSPACE_THEME}
`;

/** The card on the workspace canvas, while the workspace is open. */
export function workspaceCard(): (HTMLElement & { childCard?: (i: number) => HTMLElement | undefined; tweaksMissing?: (i: number) => number[] }) | undefined {
  return dialog?.open ? (card as unknown as HTMLElement) : undefined;
}

export function isExpandedOpen(): boolean {
  return !!dialog?.open;
}

export function setExpandedHass(hass: Hass | undefined): void {
  if (!hass) return;
  if (card) card.hass = hass;
  if (editor) editor.hass = hass;
  simulation?.refresh(hass);
}

export function closeExpanded(): void {
  dialog?.close();
}

/**
 * Opens the workspace. `host` is where it is placed in the page: inside Home Assistant's card editor, so
 * Home Assistant's own card editor and card picker in it can reach the dashboard and entity data they
 * look up through their ancestors. `lovelace` is the dashboard object the card picker needs.
 */
export function openExpanded(hass: Hass | undefined, host?: Node, lovelace?: unknown): void {
  const b = bus();
  if (!b.configJson || dialog?.open) return;
  dialog = document.createElement("dialog");
  dialog.className = "lc-ws";
  dialog.innerHTML = `<style>${STYLE}</style><div class="ws">
    <div class="opts">
      ${PHONE_TOP}
      <span class="title">SceneSmith</span>
      <div class="menubar">
        <div class="m" data-menu="file"><button>File</button><div class="menu">
          <button data-a="new">New…</button>
          <hr><button data-a="ai">✨ AI Studio…</button>
          <button data-a="gallery">Starter designs…</button>
          <button data-a="import-design">Import design file…</button>
          <button data-a="import-yaml">Paste YAML (card or view)…</button>
          <button data-a="import-picture">Picture…</button>
          <button data-a="import-layers">Photoshop or Figma (PSD, SVG)…</button>
          <hr><button data-a="export">Export design…</button>
          <button data-a="save-design">Save selection as my design…</button>
          <hr><button data-a="copy-yaml">Copy card YAML</button>
        </div></div>
        <div class="m" data-menu="edit"><button>Edit</button><div class="menu">
          <button data-a="undo">Undo <span class="k">Ctrl Z</span></button>
          <button data-a="redo">Redo <span class="k">Ctrl Shift Z</span></button>
          <hr><button data-a="copy">Copy <span class="k">Ctrl C</span></button>
          <button data-a="paste">Paste <span class="k">Ctrl V</span></button>
          <button data-a="duplicate">Duplicate <span class="k">Ctrl D</span></button>
          <button data-a="delete">Delete <span class="k">Del</span></button>
          <hr><button data-a="select-all">Select all <span class="k">Ctrl A</span></button>
          <button data-a="deselect">Deselect <span class="k">Esc</span></button>
          <hr><button data-a="repeat">Repeat for each entity…</button>
          <button data-a="swap">Swap entities (another room)…</button>
          <button data-a="missing">Fix missing entities…</button>
          <hr><button data-a="group">Put in a folder <span class="k">Ctrl G</span></button>
          <button data-a="ungroup">Take out of folder <span class="k">Ctrl Shift G</span></button>
          <button data-a="forward">Bring forward <span class="k">Ctrl ]</span></button>
          <button data-a="backward">Send backward <span class="k">Ctrl [</span></button>
          <hr><button data-a="copy-style">Copy layer style</button>
          <button data-a="paste-style">Paste layer style</button>
          <hr><button data-a="history">History…</button>
        </div></div>
        <div class="m" data-menu="view"><button>View</button><div class="menu">
          <button data-a="theme">Light workspace</button>
          <button data-a="studio">Design studio…</button>
          <button data-a="commands">Find commands and settings <span class="k">Ctrl K</span></button>
          <button data-a="simulate">Simulate entities…</button>
          <hr><button data-a="view-page">This card's view settings…</button>
          <button data-a="scenes">Scenes (Magic Move)…</button>
          <hr><button data-a="grid" class="tg">Grid</button>
          <button data-a="rulers" class="tg">Rulers</button>
          <button data-a="navigator" class="tg">Navigator</button>
          <button data-a="conditions" class="tg">Show layers by their conditions</button>
          <hr><button data-a="fit">Fit on screen <span class="k">Ctrl 0</span></button>
          <button data-a="100">Actual pixels <span class="k">Ctrl 1</span></button>
          <button data-a="preview">Preview <span class="k">P</span></button>
        </div></div>
        <div class="m" data-menu="config"><button>Config</button><div class="menu">
          <button data-a="config">Preferences…</button>
          <button data-a="config-look">Default look for new layers…</button>
          <button data-a="config-styles">Saved styles and fonts…</button>
        </div></div>
        <div class="m" data-menu="help"><button>Help</button><div class="menu">
          <button data-a="keys">Keyboard shortcuts <span class="k">?</span></button>
          <button data-a="guide">Guide (opens GitHub)</button>
          <button data-a="tips">Canvas tips</button>
        </div></div>
      </div>
      <span class="vsep"></span>
      <button data-a="undo" title="Undo (Ctrl+Z)">↶</button>
      <button data-a="redo" title="Redo (Ctrl+Shift+Z)">↷</button>
      <span style="width:8px"></span>
      <button data-a="out" title="Zoom out (Ctrl -)">−</button>
      <span class="zoom-val">100%</span>
      <button data-a="in" title="Zoom in (Ctrl +)">+</button>
      <button data-a="fit" title="Fit on screen (Ctrl 0)">Fit</button>
      <button data-a="100" title="Actual pixels (Ctrl 1)">100%</button>
      <span class="spacer"></span>
      <button class="studio-link" data-a="studio">Studio</button>
      <button class="find-link" data-a="commands" title="Commands and settings (Ctrl+K)">Find</button>
      <button class="theme-link" data-a="theme" aria-label="Light workspace">◐</button>
      ${PHONE_TITLE}
      <span class="ver"></span>
      <button data-a="done" class="primary">Done</button>
    </div>
    <div class="tools">
      <button data-t="move" class="on" title="Move (V)">✥</button>
      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>
      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>
      <span class="sep"></span>
      <button data-m="transform" title="Free Transform: slant and perspective (T or Ctrl+T)">⬚</button>
      <button data-m="crop" title="Crop (C)">⛶</button>
    </div>
    <div class="view"><div class="cond-toggle" title="On: layers show or hide by their conditions, as on the dashboard. Off: every layer shows, so you can edit them all."><span class="cond-text"></span><span class="sw"></span></div><div class="mode-bar"><span class="mode-text"></span><button data-a="crop-trim" class="crop-only" title="Crop away a picture's see-through edges">✂ Crop to content</button><button data-a="flip-x" class="tf-only" title="Mirror left to right">⇋ Flip horizontal</button><button data-a="flip-y" class="tf-only" title="Mirror top to bottom">⇵ Flip vertical</button><button data-a="mode-reset">Reset</button><button data-a="mode-cancel" class="anchor-only" title="Put the anchor back where it was (Esc)">✕ Cancel</button><button data-a="mode-done" class="primary">✓ Done (Enter)</button></div>
      <div class="keys"><div class="sheet"><h3>Keyboard shortcuts</h3><div class="cols">${[
        ["Find commands and settings", "Ctrl K"], ["Move tool", "V"], ["Hand tool", "H, or hold Space"], ["Zoom tool", "Z (Alt zooms out)"], ["Free Transform", "T or Ctrl+T"],
        ["Crop", "C"], ["Finish transform or crop", "Enter or Esc"], ["Zoom in / out", "Ctrl + / Ctrl −"], ["Fit on screen", "Ctrl 0"],
        ["Actual pixels", "Ctrl 1"], ["Zoom at the pointer", "Ctrl + wheel"], ["Scroll", "Wheel, Shift + wheel"],
        ["Undo / redo", "Ctrl Z / Ctrl Shift Z"], ["Copy / paste layers", "Ctrl C / Ctrl V"], ["Duplicate layer", "Ctrl D"],
        ["Delete layer", "Delete"], ["Nudge 1 px (10 with Shift)", "Arrow keys"], ["Select several", "Shift or Ctrl click"],
        ["Pick one layer of a group", "Alt click"], ["Keep proportions", "Shift + drag a corner"], ["Resize from the centre", "Alt + drag"],
        ["Snap rotation to 15°", "Shift + rotate"], ["Turn snapping off", "Hold Ctrl"], ["Layer menu", "Right-click"],
        ["Gradient: add a colour", "Click the gradient line"], ["Gradient: remove a colour", "Drag it off the line"], ["This list", "?"],
      ].map(([a, k]) => `<div class="k"><span>${a}</span><kbd>${k}</kbd></div>`).join("")}</div></div></div>
    </div>
    <div class="side">${PHONE_HEAD}
      <div class="nav"><div class="nav-head"><span>Navigator</span><button data-a="navigator" title="Fold or open the navigator">▾</button></div>
        <div class="nav-box" title="Drag the red box to move around; click to jump there"><canvas></canvas></div>
        <div class="nav-zoom"><span class="nav-pct">100%</span><span>▴</span><input type="range" min="-3" max="3" step="0.01" title="Zoom" /><span style="font-size:15px">▲</span></div>
      </div>
      <div class="side-ed"></div>
    </div>
    <div class="grip" title="Drag to make the side panel wider or narrower"></div>
    ${PHONE_HTML}
    <div class="status"><button class="perf light" data-a="perf" title="How hard a wall tablet works to show this card. Click for the heaviest layers">● Performance: Light</button>
      <span class="st-size"></span><span class="st-layers"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span>
      <span class="spacer"></span><span class="st-zoom"></span><button data-a="simulate" title="Try entity states without controlling devices">Simulate</button><button data-a="preview" title="Try it like on the device: scroll, tap, pinned layers">▶ Preview</button></div>
  </div>`;
  const view = dialog.querySelector(".view") as HTMLElement;
  const keys = dialog.querySelector(".keys") as HTMLElement;
  const cond = dialog.querySelector(".cond-toggle") as HTMLElement;
  const paintCond = () => {
    cond.classList.toggle("on", !b.showAll);
    (cond.querySelector(".cond-text") as HTMLElement).textContent = b.showAll ? "Conditions off: showing every layer" : "Conditions on";
  };
  paintCond();
  cond.addEventListener("pointerdown", (e) => e.stopPropagation(), true);
  cond.addEventListener("click", () => {
    b.showAll = !b.showAll;
    try {
      const v = JSON.parse(localStorage.getItem("layer-card-view") ?? "{}");
      localStorage.setItem("layer-card-view", JSON.stringify({ ...v, showAll: b.showAll }));
    } catch {
      /* private mode */
    }
    paintCond();
    emit("state");
  });
  const modeBar = dialog.querySelector(".mode-bar") as HTMLElement;
  keys.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    keys.classList.remove("on");
  }, true);
  const modeText = (m: string) =>
    m === "transform" ? "Free Transform: drag corners for perspective, edge dots to slant"
      : m === "crop" ? "Crop: drag the edges in; Done shrinks the layer to what shows"
      : m === "anchor" ? "Anchor point: drag the target or click in the layer; ✓ to confirm"
      : "";
  const showFor = (m: string) => {
    const trim = dialog?.querySelector(".mode-bar .crop-only") as HTMLElement | null;
    if (trim) trim.style.display = m === "crop" ? "" : "none";
    dialog?.querySelectorAll<HTMLElement>(".mode-bar .tf-only").forEach((el) => (el.style.display = m === "transform" ? "" : "none"));
    const cancel = dialog?.querySelector(".mode-bar .anchor-only") as HTMLElement | null;
    if (cancel) cancel.style.display = m === "anchor" ? "" : "none";
  };
  const syncMode = () => {
    const m = b.mode;
    dialog?.querySelectorAll<HTMLElement>(".tools button[data-m]").forEach((el) => el.classList.toggle("on", el.dataset.m === m));
    modeBar.classList.toggle("on", m !== "move");
    showFor(m);
    const t = dialog?.querySelector(".mode-text") as HTMLElement | null;
    if (t) t.textContent = modeText(m);
  };
  b.addEventListener("state", syncMode);
  const setMode = (m: "move" | "transform" | "crop" | "anchor") => {
    if (m !== "move" && bus().selected < 0) m = "move";
    b.mode = m;
    dialog!.querySelectorAll<HTMLElement>(".tools button[data-m]").forEach((el) => el.classList.toggle("on", el.dataset.m === m));
    modeBar.classList.toggle("on", m !== "move");
    showFor(m);
    (dialog!.querySelector(".mode-text") as HTMLElement).textContent = modeText(m);
    emit("state");
  };
  dialog.querySelectorAll<HTMLElement>(".tools button[data-m]").forEach((el) =>
    el.addEventListener("click", () => setMode(b.mode === el.dataset.m ? "move" : (el.dataset.m as "transform"))),
  );
  const onSelect = () => {
    if (b.mode !== "move" && b.selected < 0) setMode("move");
  };
  b.addEventListener("select", onSelect);
  const zoomVal = dialog.querySelector(".zoom-val") as HTMLElement;
  const stZoom = dialog.querySelector(".st-zoom") as HTMLElement;

  card = document.createElement("layer-card") as WorkCard;
  card.expanded = true;
  card.preview = true;
  card.setConfig(JSON.parse(b.configJson));
  if (hass) card.hass = hass;
  view.appendChild(card);
  card.addEventListener("lc-zoom", (e) => {
    const pct = `${Math.round((e as CustomEvent<{ scale: number }>).detail.scale * 100)}%`;
    zoomVal.textContent = pct;
    stZoom.textContent = pct;
  });

  editor = document.createElement("layer-card-editor") as WorkEditor;
  editor.workspace = true;
  if (lovelace) editor.lovelace = lovelace;
  if (hass) editor.hass = hass;
  editor.setConfig(JSON.parse(b.configJson));
  dialog.querySelector(".side-ed")!.appendChild(editor);
  // The side panel's width: drag its left edge; remembered.
  const ws = dialog.querySelector(".ws") as HTMLElement;
  const grip = dialog.querySelector(".grip") as HTMLElement;
  const setSide = (w: number) => ws.style.setProperty("--lc-side", `${Math.round(Math.min(Math.max(w, 300), window.innerWidth - 360))}px`);
  const savedSide = Number(localStorage.getItem("layer-card-side"));
  if (savedSide) setSide(savedSide);
  // A portrait tablet: a narrower panel by default, so the canvas gets more of the screen.
  else if (window.matchMedia("(pointer: coarse)").matches && window.innerWidth > 700 && window.innerWidth < 900) setSide(340);
  grip.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    grip.setPointerCapture(e.pointerId);
    grip.classList.add("on");
    const move = (m: PointerEvent) => setSide(window.innerWidth - m.clientX);
    const up = () => {
      grip.classList.remove("on");
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", up);
      try {
        localStorage.setItem("layer-card-side", String(parseFloat(ws.style.getPropertyValue("--lc-side"))));
      } catch {
        /* private mode */
      }
      window.dispatchEvent(new Event("resize"));
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", up);
  });

  // ---------- tools ----------
  let tool: Tool = "move";
  let space = false;
  let alt = false;
  const setTool = (t: Tool) => {
    tool = t;
    dialog!.querySelectorAll<HTMLElement>(".tools button").forEach((el) => el.classList.toggle("on", el.dataset.t === t));
    paintCursor();
  };
  const paintCursor = () => {
    const t = space ? "hand" : tool;
    view.classList.toggle("hand", t === "hand");
    view.classList.toggle("zoom", t === "zoom");
    view.classList.toggle("out", t === "zoom" && alt);
  };
  dialog.querySelectorAll<HTMLElement>(".tools button").forEach((el) =>
    el.addEventListener("click", () => setTool(el.dataset.t as Tool)),
  );
  const local = (e: { clientX: number; clientY: number }) => {
    const r = view.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  // ---------- pictures dragged in from anywhere ----------
  const hint = document.createElement("div");
  hint.className = "drop-hint";
  hint.innerHTML = "<span>Drop to add as a picture layer</span>";
  view.appendChild(hint);
  const target = document.createElement("div");
  target.className = "drop-target";
  target.innerHTML = "<span></span>";
  view.appendChild(target);
  let dragDepth = 0;
  const outside = (e: DragEvent) => mayHoldPicture(e.dataTransfer) && !(e.dataTransfer?.types ?? []).includes("text/x-layer-card");
  type DropEd = WorkEditor & {
    importDropped?: (i: Dropped[], at?: { x: number; y: number }) => Promise<void>;
    dropInfo?: (i: number, part?: string) => { label: string; part?: string } | undefined;
    dropOnLayer?: (items: Dropped[], i: number, part: string | undefined, x: number, y: number, at?: { x: number; y: number }) => void;
  };
  const inRect = (r: DOMRect, x: number, y: number) => r.width > 0 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  /** The topmost layer under the pointer that can take a picture, and the control part there. */
  const hitLayer = (x: number, y: number) => {
    const ed = editor as DropEd | undefined;
    const els = [...(card?.shadowRoot?.querySelectorAll<HTMLElement>(".layer[data-layer]:not(.ghost)") ?? [])].reverse();
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (!inRect(r, x, y)) continue;
      const i = Number(el.dataset.layer);
      let part: string | undefined;
      let box = r;
      const ctl = el.querySelector("layer-card-control");
      if (ctl?.shadowRoot) {
        // The smallest part under the pointer: a handle wins over the track it sits on.
        let best: { el: Element; r: DOMRect } | undefined;
        for (const p of ctl.shadowRoot.querySelectorAll("[data-part]")) {
          const pr = p.getBoundingClientRect();
          if (inRect(pr, x, y) && (!best || pr.width * pr.height < best.r.width * best.r.height)) best = { el: p, r: pr };
        }
        if (best) {
          part = best.el.getAttribute("data-part") ?? undefined;
          box = best.r;
        }
      }
      const info = ed?.dropInfo?.(i, part);
      if (info) return { i, part: info.part, label: info.label, box };
    }
    return undefined;
  };
  let hovered: ReturnType<typeof hitLayer>;
  const showTarget = (h: ReturnType<typeof hitLayer>) => {
    hovered = h;
    view.classList.toggle("on-layer", !!h);
    if (!h) return;
    const v = view.getBoundingClientRect();
    Object.assign(target.style, { left: `${h.box.left - v.left}px`, top: `${h.box.top - v.top}px`, width: `${h.box.width}px`, height: `${h.box.height}px` });
    target.querySelector("span")!.textContent = h.label;
  };
  const endDrag = () => {
    dragDepth = 0;
    view.classList.remove("dropping");
    showTarget(undefined);
  };
  dialog.addEventListener("dragenter", (e) => {
    if (!outside(e)) return;
    dragDepth++;
    view.classList.add("dropping");
  });
  dialog.addEventListener("dragleave", () => {
    if (--dragDepth <= 0) endDrag();
  });
  dialog.addEventListener("dragover", (e) => {
    if (!outside(e)) return;
    // Text boxes take dropped text as usual.
    const t = e.composedPath()[0] as HTMLElement | undefined;
    if (t && /^(INPUT|TEXTAREA)$/.test(t.tagName) && t.getAttribute("type") !== "file") return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
    showTarget(view.contains(e.composedPath()[0] as Node) || (e.composedPath() as EventTarget[]).includes(view) ? hitLayer(e.clientX, e.clientY) : undefined);
  });
  dialog.addEventListener("drop", (e) => {
    endDrag();
    if (e.defaultPrevented || !outside(e)) return;
    const hit = (e.composedPath() as EventTarget[]).includes(view) ? hitLayer(e.clientX, e.clientY) : undefined;
    void hovered;
    const items = readTransfer(e.dataTransfer);
    e.preventDefault();
    const ed = editor as DropEd | undefined;
    if (!items.length || !ed?.importDropped) return;
    // Centred where it was dropped, when that is on the canvas.
    const cv = card?.shadowRoot?.querySelector(".canvas") as HTMLElement | null;
    const r = cv?.getBoundingClientRect();
    const at = r && r.width && r.height && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
      ? { x: ((e.clientX - r.left) * 100) / r.width, y: ((e.clientY - r.top) * 100) / r.height }
      : undefined;
    // Over a picture, a picture card or a control: ask whether to replace it or add a new layer.
    if (hit && ed.dropOnLayer) return ed.dropOnLayer(items, hit.i, hit.part, e.clientX, e.clientY, at);
    void ed.importDropped(items, at);
  });
  window.addEventListener("dragend", endDrag);

  // Hand and zoom take the pointer before the layer handles see it.
  let pan: { x: number; y: number; id: number } | undefined;
  view.addEventListener(
    "pointerdown",
    (e) => {
      const t = space ? "hand" : tool;
      if (t === "move" && e.button !== 1) return;
      e.stopPropagation();
      e.preventDefault();
      if (t === "zoom" && e.button === 0) {
        const [x, y] = local(e);
        card!.zoomBy(e.altKey ? 1 / 1.5 : 1.5, x, y);
        return;
      }
      pan = { x: e.clientX, y: e.clientY, id: e.pointerId };
      view.setPointerCapture(e.pointerId);
      view.classList.add("panning");
    },
    true,
  );
  view.addEventListener("pointermove", (e) => {
    if (!pan || e.pointerId !== pan.id) return;
    card!.panBy(e.clientX - pan.x, e.clientY - pan.y);
    pan.x = e.clientX;
    pan.y = e.clientY;
  });
  const endPan = (e: PointerEvent) => {
    if (!pan || e.pointerId !== pan.id) return;
    pan = undefined;
    view.classList.remove("panning");
  };
  view.addEventListener("pointerup", endPan);
  view.addEventListener("pointercancel", endPan);
  view.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const [x, y] = local(e);
        card!.zoomBy(Math.exp(-e.deltaY * 0.0025), x, y);
      } else if (e.shiftKey) card!.panBy(-e.deltaY, 0);
      else card!.panBy(-e.deltaX, -e.deltaY);
    },
    { passive: false },
  );

  // ---------- options bar ----------
  const act = (a: string) => {
    if (a === "in") card!.zoomBy(1.25);
    else if (a === "out") card!.zoomBy(0.8);
    else if (a === "fit") card!.zoomTo(0);
    else if (a === "100") card!.zoomTo(1);
    else if (a === "undo") b.dispatchEvent(new CustomEvent("undo"));
    else if (a === "redo") b.dispatchEvent(new CustomEvent("redo"));
    else if (a === "done") dialog?.close();
    else if (a === "keys") keys.classList.toggle("on");
    else if (a === "theme" && dialog) workspaceTheme(dialog, true);
    else if (a === "commands" && dialog && editor) {
      closeMenus();
      const commands = editor.settingCommands();
      for (const button of dialog.querySelectorAll<HTMLButtonElement>(".menubar .menu button[data-a]")) {
        const action = button.dataset.a!;
        if (action === "commands" || button.disabled) continue;
        const label = button.firstChild?.textContent?.trim() ?? action;
        const section = button.closest(".m")?.querySelector("button")?.textContent ?? "Menu";
        commands.push({ label, section, run: () => act(action) });
      }
      openPalette(dialog, commands);
    }
    else if (a === "simulate" && dialog && card && b.configJson) {
      const session = openSimulation(dialog, JSON.parse(b.configJson), card.hass ?? { states: {} }, b.layout || "");
      simulation = session;
      session.el.addEventListener("close", () => {
        if (simulation === session) simulation = undefined;
      }, { once: true });
    }
    else if (a === "preview") openPreview();
    else if (a === "mode-done") setMode("move");
    else if (a === "mode-reset") b.dispatchEvent(new CustomEvent("mode-reset", { detail: b.mode }));
    else if (a === "mode-cancel") {
      b.dispatchEvent(new CustomEvent("mode-cancel", { detail: b.mode }));
      setMode("move");
    }
    else if (a === "navigator") {
      navOn = !navOn;
      nav.classList.toggle("folded", !navOn);
      try {
        localStorage.setItem("layer-card-nav", navOn ? "1" : "0");
      } catch {
        /* private mode */
      }
      paintMenus();
      drawNav();
    } else if (a === "conditions") cond.click();
    else if (a === "guide") window.open("https://github.com/wayj84/Scene-Smith#readme", "_blank", "noopener");
    // Everything else (File, Edit, View settings, Config, grid, rulers, performance) is the editor's.
    else b.dispatchEvent(new CustomEvent("menu", { detail: a }));
    paintMenus();
  };
  dialog.querySelectorAll<HTMLElement>(".opts button[data-a], .mode-bar button, .status button, .nav-head button").forEach((el) =>
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMenus();
      act(el.dataset.a!);
    }),
  );

  // ---------- menu bar ----------
  const menus = [...dialog.querySelectorAll<HTMLElement>(".menubar > .m")];
  const closeMenus = () => menus.forEach((m) => m.classList.remove("open"));
  const paintMenus = () => {
    const on: Record<string, boolean> = { grid: b.grid > 0, rulers: b.rulers, navigator: navOn, conditions: !b.showAll };
    dialog?.querySelectorAll<HTMLElement>(".menu button.tg").forEach((el) => el.classList.toggle("on", !!on[el.dataset.a!]));
  };
  menus.forEach((m) => {
    const top = m.querySelector(":scope > button") as HTMLElement;
    top.addEventListener("click", (e) => {
      e.stopPropagation();
      const was = m.classList.contains("open");
      closeMenus();
      if (!was) {
        paintMenus();
        m.classList.add("open");
      }
    });
    top.addEventListener("pointerenter", () => {
      if (menus.some((x) => x.classList.contains("open")) && !m.classList.contains("open")) {
        closeMenus();
        paintMenus();
        m.classList.add("open");
      }
    });
  });
  dialog.addEventListener("pointerdown", (e) => {
    if (!(e.composedPath() as HTMLElement[]).some((el) => el?.classList?.contains?.("m"))) closeMenus();
  }, true);
  (dialog.querySelector(".ver") as HTMLElement).textContent = `v${(window as unknown as { __layerCardVersion?: string }).__layerCardVersion ?? ""}`;

  // ---------- navigator ----------
  const nav = dialog.querySelector(".nav") as HTMLElement;
  const navBox = nav.querySelector(".nav-box") as HTMLElement;
  const navCanvas = nav.querySelector("canvas") as HTMLCanvasElement;
  const navRange = nav.querySelector(".nav-zoom input") as HTMLInputElement;
  const navPct = nav.querySelector(".nav-pct") as HTMLElement;
  let navOn = localStorage.getItem("layer-card-nav") !== "0";
  nav.classList.toggle("folded", !navOn);
  const pics = new Map<string, HTMLImageElement>();
  const picOf = (url: string) => {
    let im = pics.get(url);
    if (!im) {
      im = new Image();
      im.onload = () => drawNav();
      im.src = url;
      pics.set(url, im);
    }
    return im.complete && im.naturalWidth ? im : undefined;
  };
  /** Where the whole canvas sits in the navigator box. */
  const navMap = () => {
    const v = card?.viewInfo;
    const W = navBox.clientWidth;
    const H = navBox.clientHeight;
    if (!v || !v.canvasW || !v.canvasH || !W || !H) return undefined;
    const k = Math.min((W - 12) / v.canvasW, (H - 12) / v.canvasH);
    return { v, k, x0: (W - v.canvasW * k) / 2, y0: (H - v.canvasH * k) / 2, W, H };
  };
  const drawNav = () => {
    if (!navOn || !dialog) return;
    const m = navMap();
    const dpr = window.devicePixelRatio || 1;
    navCanvas.width = Math.round(navBox.clientWidth * dpr);
    navCanvas.height = Math.round(navBox.clientHeight * dpr);
    const g = navCanvas.getContext("2d");
    if (!g || !m) return;
    g.scale(dpr, dpr);
    const { v, k, x0, y0 } = m;
    let cfg: LayerCardConfig | undefined;
    try {
      cfg = JSON.parse(b.configJson ?? "null");
    } catch {
      cfg = undefined;
    }
    const plain = (c: unknown) => (typeof c === "string" && !/^(default|transparent|none)$/.test(c) ? c : undefined);
    g.fillStyle = plain(cfg?.background) ?? (cfg?.background_gradient?.colors?.[0] as string | undefined) ?? "#3a3a3a";
    g.fillRect(x0, y0, v.canvasW * k, v.canvasH * k);
    const bgPic = cfg?.background_image?.url ? picOf(cfg.background_image.url) : undefined;
    if (bgPic) g.drawImage(bgPic, x0, y0, v.canvasW * k, v.canvasH * k);
    (cfg?.layers ?? []).forEach((l, i) => {
      const r = b.rects[i];
      if (!r || !r.width || !r.height || l.hidden || l.folder || l.adjust) return;
      const x = x0 + r.left * k, y = y0 + r.top * k, w = r.width * k, h = r.height * k;
      const url = l.picture?.url && !/\{\{/.test(l.picture.url) ? picOf(l.picture.url) : undefined;
      if (url) {
        g.drawImage(url, x, y, w, h);
        return;
      }
      const fill = plain(l.shape?.fill) ?? (l.shape?.gradient?.colors?.[0] as string | undefined) ?? plain(l.background);
      if (l.text) {
        g.fillStyle = plain(l.text.color) ?? plain(l.color) ?? "rgba(255,255,255,.8)";
        g.fillRect(x, y + h * 0.3, w * 0.8, Math.max(1.5, h * 0.4));
      } else {
        g.fillStyle = fill ?? "rgba(255,255,255,.16)";
        g.fillRect(x, y, w, h);
      }
    });
    // The part of the canvas on screen.
    // Clamped to the canvas, like Photoshop: zoomed out, the box is the whole canvas.
    const vx = Math.max(0, -v.offsetX / v.scale), vy = Math.max(0, -v.offsetY / v.scale);
    const vw = Math.min(v.canvasW, -v.offsetX / v.scale + v.viewW / v.scale) - vx;
    const vh = Math.min(v.canvasH, -v.offsetY / v.scale + v.viewH / v.scale) - vy;
    g.strokeStyle = "#e53935";
    g.lineWidth = 2;
    if (vw > 0 && vh > 0) g.strokeRect(x0 + vx * k + 1, y0 + vy * k + 1, Math.max(2, vw * k - 2), Math.max(2, vh * k - 2));
    navRange.value = String(Math.log2(v.scale));
    navPct.textContent = `${Math.round(v.scale * 100)}%`;
  };
  const navTo = (e: PointerEvent) => {
    const m = navMap();
    if (!m || !card) return;
    const r = navBox.getBoundingClientRect();
    const cx = (e.clientX - r.left - m.x0) / m.k;
    const cy = (e.clientY - r.top - m.y0) / m.k;
    const { v } = m;
    card.panBy(v.viewW / 2 - cx * v.scale - v.offsetX, v.viewH / 2 - cy * v.scale - v.offsetY);
  };
  navBox.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    navBox.setPointerCapture(e.pointerId);
    navTo(e);
    const move = (m: PointerEvent) => navTo(m);
    const up = () => {
      navBox.removeEventListener("pointermove", move);
      navBox.removeEventListener("pointerup", up);
    };
    navBox.addEventListener("pointermove", move);
    navBox.addEventListener("pointerup", up);
  });
  navRange.addEventListener("input", () => card?.zoomTo(2 ** Number(navRange.value)));

  // ---------- status bar ----------
  const stSize = dialog.querySelector(".st-size") as HTMLElement;
  const stLayers = dialog.querySelector(".st-layers") as HTMLElement;
  const perfBtn = dialog.querySelector(".perf") as HTMLElement;
  const paintStatus = () => {
    if (!dialog) return;
    let cfg: LayerCardConfig | undefined;
    try {
      cfg = JSON.parse(b.configJson ?? "null");
    } catch {
      cfg = undefined;
    }
    const d = cfg ? designFor(cfg, b.layout || undefined) : undefined;
    const lay = b.layout ? (cfg?.layouts ?? []).find((x) => x.id === b.layout)?.name ?? b.layout : "";
    const screens = d ? (d.pages ?? 1) * (d.pages_across ?? 1) : 1;
    const mv = cfg?.movement === "map" ? "map" : (d?.pages_across ?? 1) > 1 ? "across" : "down";
    stSize.textContent = d
      ? `${pageWidth(d)} × ${pageHeight(d)} px${screens > 1 ? ` · ${mv === "map" ? `${d.pages_across ?? 1}×${d.pages ?? 1} screens` : `${screens} pages ${mv}`}` : ""}${lay ? ` · ${lay}` : ""}`
      : `Fluid · ${Math.round(b.canvas.width)} × ${Math.round(b.canvas.height)} px`;
    const n = cfg?.layers?.length ?? 0;
    const sel = b.multi.length || (b.selected >= 0 ? 1 : 0);
    stLayers.textContent = `${n} layer${n === 1 ? "" : "s"}${sel ? ` · ${sel} selected` : ""}`;
    const p = cfg ? analysePerformance(cfg) : undefined;
    if (p) {
      perfBtn.className = `perf ${p.level}`;
      perfBtn.textContent = `● Performance: ${p.level === "light" ? "Light" : p.level === "medium" ? "Medium" : "Heavy"}`;
    }
    drawNav();
  };
  const onBusChange = () => paintStatus();
  ["select", "multi", "measured", "state", "config-json"].forEach((t) => b.addEventListener(t, onBusChange));
  card.addEventListener("lc-view", () => drawNav());
  const navResize = new ResizeObserver(() => drawNav());
  navResize.observe(navBox);
  requestAnimationFrame(() => paintStatus());

  // ---------- preview ----------
  let preview: HTMLElement | undefined;
  const closePreview = () => {
    preview?.remove();
    preview = undefined;
  };
  const openPreview = () => {
    closePreview();
    const cfg = JSON.parse(b.configJson ?? "{}") as LayerCardConfig;
    const lay = b.layout || "";
    const d = designFor(cfg, lay || undefined);
    // One screen of the layout, as big as fits.
    const pw = d?.width || 390;
    const ph = d ? pageHeight(d) : 700;
    const box = view.getBoundingClientRect();
    const k = Math.min((box.width - 80) / pw, (box.height - 110) / ph, 1.2);
    preview = document.createElement("div");
    preview.className = "pv";
    preview.innerHTML = `<div class="pv-bar"><span>Preview${lay ? `: ${(cfg.layouts ?? []).find((x) => x.id === lay)?.name ?? lay}` : ""} · scroll and tap like on the device</span><button class="primary">Done (Esc)</button></div>
      <div class="pv-phone" style="width:${Math.round(pw * k)}px;height:${Math.round(ph * k)}px"><div class="pv-scroll"></div></div>`;
    const pc = document.createElement("layer-card") as WorkCard & { forceLayout?: string };
    pc.forceLayout = lay;
    pc.setConfig({ ...cfg, fit: "width" });
    const h = (card as unknown as { _hass?: Hass } | undefined)?._hass;
    if (h) pc.hass = h;
    preview.querySelector(".pv-scroll")!.appendChild(pc);
    preview.querySelector("button")!.addEventListener("click", closePreview);
    preview.addEventListener("pointerdown", (e) => e.stopPropagation());
    preview.addEventListener("wheel", (e) => e.stopPropagation());
    view.appendChild(preview);
  };


  // ---------- phone ----------
  const phoneOff = setupPhone({
    dialog,
    view,
    card: () => card as never,
    editor: () => editor,
    hass: () => card?.hass,
    act: (a) => act(a),
    flags: () => ({ grid: b.grid > 0, rulers: b.rulers, navigator: navOn, conditions: !b.showAll }),
    tool: () => tool,
  });

  workspaceTheme(dialog);

  // ---------- keyboard ----------
  const typing = (e: KeyboardEvent) => {
    const t = e.composedPath()[0] as HTMLElement | undefined;
    return !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || !!t.closest?.(".cm-editor"));
  };
  const down = (e: KeyboardEvent) => {
    if (dialog?.querySelector(".lc-tool[open]")) return;
    alt = e.altKey;
    if (preview) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closePreview();
      }
      return;
    }
    if (e.key === "Escape" && menus.some((m) => m.classList.contains("open"))) {
      e.preventDefault();
      e.stopPropagation();
      closeMenus();
      return;
    }
    if (typing(e)) return;
    const k = e.key.toLowerCase();
    if (k === "k" && (e.ctrlKey || e.metaKey) && !(b as { modal?: boolean }).modal) {
      e.preventDefault();
      act("commands");
      return;
    }
    if (e.key === "?") {
      keys.classList.toggle("on");
      e.preventDefault();
      return;
    }
    if ((e.key === "Enter" || e.key === "Escape") && (b.mode !== "move" || keys.classList.contains("on"))) {
      e.preventDefault();
      e.stopPropagation();
      keys.classList.remove("on");
      // Esc while adjusting the anchor point puts it back; Enter confirms.
      if (e.key === "Escape" && b.mode === "anchor") b.dispatchEvent(new CustomEvent("mode-cancel", { detail: b.mode }));
      setMode("move");
      return;
    }
    if ((e.ctrlKey || e.metaKey) && k === "t") {
      e.preventDefault();
      setMode(b.mode === "transform" ? "move" : "transform");
      return;
    }
    if (e.ctrlKey || e.metaKey) {
      const map: Record<string, string> = { "=": "in", "+": "in", "-": "out", "0": "fit", "1": "100" };
      if (map[k]) {
        e.preventDefault();
        e.stopPropagation();
        act(map[k]);
      }
      paintCursor();
      return;
    }
    if (e.key === " ") {
      if (!space) {
        space = true;
        paintCursor();
      }
      e.preventDefault();
      return;
    }
    if (k === "v") setTool("move");
    else if (k === "h") setTool("hand");
    else if (k === "z") setTool("zoom");
    else if (k === "t" && !e.altKey) setMode(b.mode === "transform" ? "move" : "transform");
    else if (k === "c" && !e.altKey) setMode(b.mode === "crop" ? "move" : "crop");
    paintCursor();
  };
  const up = (e: KeyboardEvent) => {
    alt = e.altKey;
    if (e.key === " ") space = false;
    paintCursor();
  };
  window.addEventListener("keydown", down, true);
  window.addEventListener("keyup", up, true);
  cleanup = () => {
    simulation = undefined;
    window.removeEventListener("dragend", endDrag);
    window.removeEventListener("keydown", down, true);
    window.removeEventListener("keyup", up, true);
    b.removeEventListener("select", onSelect);
    b.removeEventListener("state", syncMode);
    ["select", "multi", "measured", "state", "config-json"].forEach((t) => b.removeEventListener(t, onBusChange));
    navResize.disconnect();
    phoneOff();
    b.mode = "move";
  };

  dialog.addEventListener("cancel", (e) => {
    // Esc closes only when nothing else (such as a menu) wants it.
    if (preview) {
      e.preventDefault();
      return;
    }
    if (pan || b.mode !== "move" || keys.classList.contains("on") || (b as unknown as { modal?: boolean }).modal || menus.some((m) => m.classList.contains("open"))) e.preventDefault();
  });
  dialog.addEventListener("close", () => {
    const d = dialog;
    cleanup?.();
    cleanup = undefined;
    dialog = undefined;
    card = undefined;
    editor = undefined;
    d?.remove();
    b.dispatchEvent(new CustomEvent("state"));
  });
  // Changes from Home Assistant's editors inside are handled by the workspace; never let them reach
  // Home Assistant's own dialog, which would read them as the whole card's config.
  dialog.addEventListener("config-changed", (e) => e.stopPropagation());
  // Keys pressed in the workspace (Esc above all) must not reach Home Assistant's editor dialog behind it.
  dialog.addEventListener("keydown", (e) => e.stopPropagation());
  dialog.addEventListener("keyup", (e) => e.stopPropagation());
  (host ?? document.body).appendChild(dialog);
  dialog.showModal();
}
