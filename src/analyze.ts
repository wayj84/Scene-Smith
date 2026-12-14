/**
 * Analyze card: finds the parts inside a Home Assistant card (icon, name, state, toggle, slider…) by looking
 * through its shadow DOM, and tweaks them with small style rules put inside the card (like card-mod). It fails
 * safe: a part that can't be found any more (Home Assistant changed the card) is simply left alone, so the card
 * always shows; only the editor says so.
 */

export type PartKind = "background" | "icon" | "text" | "toggle" | "slider" | "button" | "picture";

/** Where a part is: one CSS selector per shadow root, from the card element down. */
export type PartPath = string[];

export interface PartTweak {
  path: PartPath;
  kind: PartKind;
  label: string;
  hide?: boolean;
  color?: string;
  /** Size, % (100 = as it is). */
  scale?: number;
  /** Font size, px (text). */
  size?: number;
  font?: string;
  opacity?: number;
  /** Nudge, px. */
  dx?: number;
  dy?: number;
}

export interface AnalyzeConfig {
  parts?: PartTweak[];
  /** Tweaks switched off: the card shows as normal. */
  off?: boolean;
}

export interface FoundPart {
  path: PartPath;
  kind: PartKind;
  label: string;
  el: HTMLElement;
}

const ICON = new Set(["ha-state-icon", "ha-icon", "ha-svg-icon", "state-badge", "ha-tile-icon"]);
const TOGGLE = new Set(["ha-switch", "ha-entity-toggle", "mwc-switch", "ha-control-switch", "ha-formfield"]);
const SLIDER = new Set(["ha-slider", "ha-control-slider", "ha-control-circular-slider", "mwc-slider", "round-slider", "ha-state-control-light-brightness"]);
const BUTTON = new Set(["ha-icon-button", "mwc-icon-button", "ha-button", "mwc-button", "ha-control-button", "button"]);
/** Things that are drawn inside and shouldn't be split further. */
const WHOLE = new Set([...ICON, ...TOGGLE, ...SLIDER, "ha-icon-button", "mwc-icon-button", "img", "svg", "ha-svg-icon", "ha-markdown"]);
const SKIP = new Set(["style", "script", "template", "slot", "link", "meta", "ha-ripple", "mwc-ripple", "md-ripple", "md-focus-ring", "paper-ripple"]);

function cssEsc(s: string): string {
  return typeof CSS !== "undefined" && CSS.escape ? CSS.escape(s) : s.replace(/[^\w-]/g, "\\$&");
}

/** A selector for an element within its own (shadow) root: tag, a couple of steady classes, nth-of-type. */
export function selectorIn(el: Element, root: Node): string {
  const parts: string[] = [];
  let cur: Element | null = el;
  while (cur && cur !== root && cur.parentNode) {
    const tag = cur.tagName.toLowerCase();
    const cls = [...cur.classList].filter((c) => /^[a-z][\w-]*$/i.test(c) && !/^(focused|active|on|off|pressed|hover|selected|checked|disabled|has-|lc-)/.test(c)).slice(0, 2);
    let s = tag + cls.map((c) => `.${cssEsc(c)}`).join("");
    const parent: Node = cur.parentNode;
    const same = [...(parent as ParentNode).children].filter((x) => x.tagName === cur!.tagName);
    if (same.length > 1) s += `:nth-of-type(${same.indexOf(cur) + 1})`;
    parts.unshift(s);
    if (parent === root) break;
    cur = parent as Element;
  }
  return parts.join(" > ") || ":host";
}

function ownText(el: Element): string {
  let t = "";
  for (const n of el.childNodes) if (n.nodeType === 3) t += n.textContent ?? "";
  return t.replace(/\s+/g, " ").trim();
}

function visible(el: HTMLElement): boolean {
  const r = el.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return false;
  const cs = getComputedStyle(el);
  return cs.display !== "none" && cs.visibility !== "hidden";
}

/** Every part worth tweaking inside a card, in reading order (at most `max`). */
export function findParts(card: HTMLElement, max = 40): FoundPart[] {
  const out: FoundPart[] = [];
  const seenText = new Set<string>();
  let bg = false;
  const walk = (root: ParentNode & Node, path: string[], depth: number) => {
    if (depth > 12 || out.length >= max) return;
    const kids = [...(root as ParentNode).children];
    for (const el of kids as HTMLElement[]) {
      if (out.length >= max) return;
      const tag = el.tagName.toLowerCase();
      if (SKIP.has(tag)) continue;
      const add = (kind: PartKind, label: string) => {
        if (!visible(el)) return;
        out.push({ path: [...path, selectorIn(el, rootOf(el))], kind, label, el });
      };
      if (tag === "ha-card" && !bg) {
        bg = true;
        add("background", "Card background");
      } else if (ICON.has(tag)) {
        add("icon", `Icon${el.getAttribute("icon") ? ` (${el.getAttribute("icon")})` : ""}`);
        continue;
      } else if (TOGGLE.has(tag)) {
        add("toggle", "Toggle");
        continue;
      } else if (SLIDER.has(tag)) {
        add("slider", "Slider");
        continue;
      } else if (tag === "img") {
        add("picture", "Picture");
        continue;
      } else if (BUTTON.has(tag) && tag !== "button") {
        add("button", el.getAttribute("label") || el.getAttribute("title") || "Button");
        continue;
      } else {
        const t = ownText(el);
        if (t && t.length < 80 && !seenText.has(path.join("|") + t)) {
          seenText.add(path.join("|") + t);
          add("text", t.length > 28 ? `${t.slice(0, 27)}…` : t);
        }
      }
      if (WHOLE.has(tag)) continue;
      if (el.shadowRoot) walk(el.shadowRoot, [...path, selectorIn(el, rootOf(el))], depth + 1);
      walk(el, path, depth + 1);
    }
  };
  const start = card.shadowRoot ?? card;
  walk(start, [], 0);
  return out;
}

function rootOf(el: Element): Node {
  return el.getRootNode();
}

/** Finds a part again from its path, or undefined when the card has changed. Never throws. */
export function locate(card: HTMLElement, path: PartPath): HTMLElement | undefined {
  try {
    let root: ParentNode = card.shadowRoot ?? card;
    for (let k = 0; k < path.length; k++) {
      const el = root.querySelector(path[k]) as HTMLElement | null;
      if (!el) return undefined;
      if (k === path.length - 1) return el;
      if (!el.shadowRoot) return undefined;
      root = el.shadowRoot;
    }
  } catch {
    /* a selector the browser doesn't like */
  }
  return undefined;
}

/** The style rule for one part's tweaks. */
export function tweakCss(t: PartTweak): string {
  const d: string[] = [];
  if (t.hide) d.push("display: none !important");
  if (t.color) {
    if (t.kind === "background") d.push(`background: ${t.color} !important`);
    else
      d.push(
        `color: ${t.color} !important`,
        `--state-icon-color: ${t.color}`,
        `--tile-color: ${t.color}`,
        `--icon-primary-color: ${t.color}`,
        `--primary-text-color: ${t.color}`,
        `--secondary-text-color: ${t.color}`,
        `--switch-checked-color: ${t.color}`,
        `--control-slider-color: ${t.color}`,
      );
  }
  if (typeof t.opacity === "number" && t.opacity !== 1) d.push(`opacity: ${t.opacity} !important`);
  if (t.font) d.push(`font-family: ${t.font} !important`);
  if (t.size) d.push(`font-size: ${t.size}px !important`, `--mdc-icon-size: ${t.size}px`);
  const tr: string[] = [];
  if (t.dx || t.dy) tr.push(`translate(${t.dx ?? 0}px, ${t.dy ?? 0}px)`);
  if (t.scale && t.scale !== 100) tr.push(`scale(${t.scale / 100})`);
  if (tr.length) d.push(`transform: ${tr.join(" ")} !important`, "transform-origin: center");
  return d.length ? d.join("; ") : "";
}

/**
 * Puts the tweaks into the card: one style element per shadow root that has tweaked parts. Returns which tweaks
 * didn't find their part. Parts that are gone are skipped; nothing here can stop the card from showing.
 */
export function applyTweaks(card: HTMLElement, cfg: AnalyzeConfig | undefined): { missing: number[] } {
  const missing: number[] = [];
  const byRoot = new Map<ParentNode, string[]>();
  try {
    const parts = cfg?.off ? [] : cfg?.parts ?? [];
    parts.forEach((t, k) => {
      const css = tweakCss(t);
      const el = locate(card, t.path);
      if (!el) {
        if (css) missing.push(k);
        return;
      }
      if (!css) return;
      const root = el.getRootNode() as ParentNode;
      const sel = t.path[t.path.length - 1];
      const list = byRoot.get(root) ?? [];
      list.push(`${sel} { ${css} }`);
      byRoot.set(root, list);
    });
    // Update in place (no flicker on every refresh); rules for parts no longer tweaked go away.
    const old = new Set(tweakStyles(card));
    for (const [root, rules] of byRoot) {
      const text = rules.join("\n");
      let st = [...old].find((x) => x.parentNode === root);
      if (st) old.delete(st);
      else {
        st = document.createElement("style");
        st.setAttribute("data-lc-tweaks", "");
        (root as Node).appendChild(st);
      }
      if (st.textContent !== text) st.textContent = text;
    }
    old.forEach((x) => x.remove());
  } catch {
    /* fail safe: the card shows as it is */
  }
  return { missing };
}

/** Every tweak style inside the card. */
function tweakStyles(card: HTMLElement): HTMLStyleElement[] {
  const out: HTMLStyleElement[] = [];
  const walk = (root: ParentNode, depth: number) => {
    if (depth > 14) return;
    root.querySelectorAll("style[data-lc-tweaks]").forEach((s) => out.push(s as HTMLStyleElement));
    root.querySelectorAll("*").forEach((el) => {
      if ((el as HTMLElement).shadowRoot) walk((el as HTMLElement).shadowRoot!, depth + 1);
    });
  };
  try {
    walk(card.shadowRoot ?? card, 0);
  } catch {
    /* ignore */
  }
  return out;
}

/** Removes every tweak style from inside the card. */
export function clearTweaks(card: HTMLElement): void {
  tweakStyles(card).forEach((s) => s.remove());
}
