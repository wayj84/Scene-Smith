/**
 * Optimise: the fixes the Performance page can make for you. Each fix is a plain change to the config (pictures
 * that need making smaller also need an upload, which the editor does before applying).
 */
import type { LayerCardConfig, LayerConfig } from "./types";

export type FixKind = "timeline" | "shrink" | "svg" | "low_power" | "no_hidden_streams" | "blur" | "still";

export interface Fix {
  /** Unique within one plan. */
  id: string;
  kind: FixKind;
  /** The layer it changes, or -1 for the whole card. */
  index: number;
  label: string;
  detail: string;
  /** Ticked at first: fixes that keep the look are; ones that change it aren't. */
  on: boolean;
  /** For "shrink": which picture, and the longest side (px) it needs. */
  picture?: { field: "picture" | "background_image" | "card_background"; url: string; side: number };
}

/** A picture's natural size and loaded bytes, as the editor measured them. */
export interface PicInfo {
  width: number;
  height: number;
  bytes: number;
}

/** A layer length in px, given what 100% is. */
export function lengthPx(v: unknown, of: number): number | undefined {
  if (v === undefined || v === null || v === "") return undefined;
  if (typeof v === "number") return (v / 100) * of;
  if (typeof v !== "string") return undefined;
  const s = String(v).trim();
  const n = parseFloat(s);
  if (!Number.isFinite(n)) return undefined;
  if (s.endsWith("px")) return n;
  if (s.endsWith("%") || /^-?[\d.]+$/.test(s)) return (n / 100) * of;
  return undefined;
}

const LIVE = /camera|webrtc|youtube/;
const looping = (l: LayerConfig): boolean => {
  const a = l.animation as { type?: string; repeat?: unknown } | undefined;
  return !!a?.type && a.type !== "none" && (a.repeat === "infinite" || /pulse|spin|float|glow|breathe|shimmer/.test(a.type));
};
/** Pictures served by Home Assistant (or this page) can be fetched, made smaller and uploaded again. */
const fetchable = (u: string): boolean => !!u && !u.includes("{{") && !u.startsWith("data:") && (u.startsWith("/") ? !u.startsWith("//") : u.startsWith(location.origin));
/** Screens show pictures at up to twice their CSS size (high-density screens). */
const DENSITY = 2;

/**
 * The fixes worth making to a card. `pics` gives the size of pictures already loaded (others are skipped:
 * there is no way to know they are big).
 */
export function planOptimise(config: LayerCardConfig, pics: (url: string) => PicInfo | undefined): Fix[] {
  const fixes: Fix[] = [];
  const W = Number(config.design?.width) || 1280;
  const H = Number(config.design?.height) || 800;
  const layers = config.layers ?? [];
  const shrink = (index: number, field: NonNullable<Fix["picture"]>["field"], url: string, wPx: number, hPx: number, name: string) => {
    if (!fetchable(url)) return;
    const p = pics(url);
    if (!p || !p.width) return;
    // The longest side the picture is ever drawn at (it may be cropped to fill the box, so take the bigger ratio).
    const k = Math.max(wPx / p.width, hPx / p.height);
    const side = Math.ceil(Math.max(p.width, p.height) * Math.min(1, k * DENSITY));
    const bigger = Math.max(p.width, p.height) > side * 1.25;
    if (!bigger && p.bytes < 1.5 * 1048576) return;
    fixes.push({
      id: `shrink-${field}-${index}`,
      kind: "shrink",
      index,
      label: `Make ${name}'s picture smaller`,
      detail: `${p.width} × ${p.height}${p.bytes ? `, ${(p.bytes / 1048576).toFixed(1)} MB` : ""} → about ${side} px on its longest side. Looks the same on screen.`,
      on: true,
      picture: { field, url, side },
    });
  };
  layers.forEach((l, i) => {
    const name = l.name ?? `Layer ${i + 1}`;
    if (l.timeline?.loop && !l.instance) fixes.push({
      id: "timeline-" + i, kind: "timeline", index:i, on:false,
      label: "Play " + name + " once", detail:"Keep the keyframes and trigger, stop continuous playback.",
    });
    const w = lengthPx(l.width, W) ?? W;
    const h = lengthPx(l.height, H) ?? H;
    if (l.picture?.url) shrink(i, "picture", l.picture.url, w, h, name);
    // A drawing pasted into the settings as text: Home Assistant's media keeps it as a file, still a vector.
    if (l.picture?.url?.startsWith("data:image/svg+xml") && l.picture.url.length > 2048)
      fixes.push({
        id: `svg-picture-${i}`,
        kind: "svg",
        index: i,
        label: `Keep ${name}'s drawing in Home Assistant media`,
        detail: `${Math.round(l.picture.url.length / 1024)} KB of SVG text sits inside the card's settings. As a media file it stays sharp, and the settings shrink to its address.`,
        on: true,
        picture: { field: "picture", url: l.picture.url, side: 0 },
      });
    if (l.background_image?.url) shrink(i, "background_image", l.background_image.url, w, h, name);
    const fx = Array.isArray(l.effects) ? l.effects : [];
    if (fx.some((e) => e?.type === "backdrop_blur" && e.enabled !== false) || Number(l.backdrop_blur))
      fixes.push({
        id: `blur-${i}`,
        kind: "blur",
        index: i,
        label: `Swap ${name}'s background blur for a see-through colour`,
        detail: "Much lighter. Things behind it show sharp instead of blurred, so the look changes.",
        on: false,
      });
    if (l.video && LIVE.test(String(l.video.source ?? "")) && !l.video.still_until_tap)
      fixes.push({
        id: `still-${i}`,
        kind: "still",
        index: i,
        label: `Show ${name} as a still picture until tapped`,
        detail: "The stream only connects when someone taps it. Cameras show their latest snapshot meanwhile.",
        on: false,
      });
    if (l.video?.keep_streaming)
      fixes.push({
        id: `hidden-${i}`,
        kind: "no_hidden_streams",
        index: i,
        label: `Stop ${name} streaming while it's hidden`,
        detail: "It reconnects when it shows again, which takes a moment.",
        on: true,
      });
  });
  if (config.background_image?.url) shrink(-1, "card_background", config.background_image.url, W, H, "the card background");
  const busy = layers.some((l) => looping(l) || !!l.video || !!l.background_video) || !!config.background_video;
  if (busy && !(Number(config.low_power?.idle) > 0))
    fixes.push({
      id: "low_power",
      kind: "low_power",
      index: -1,
      label: "Rest when nobody's touched the screen for 5 minutes",
      detail: "Low-power mode pauses animations, videos and blurs while idle. A touch wakes it at once.",
      on: true,
    });
  return fixes;
}

/** The background a blurred layer gets instead: the card's colour, mostly see-through. */
export const BLUR_SWAP = "color-mix(in srgb, var(--card-background-color, #fff) 55%, transparent)";

/**
 * Applies fixes to a config. `urls` maps a shrink fix's id to its new (uploaded) address; shrink fixes
 * without one are left out.
 */
export function applyFixes(config: LayerCardConfig, fixes: Fix[], urls: Record<string, string> = {}): LayerCardConfig {
  const layers = (config.layers ?? []).map((l) => ({ ...l }));
  let out: LayerCardConfig = { ...config, layers };
  for (const f of fixes) {
    const l = f.index >= 0 ? layers[f.index] : undefined;
    switch (f.kind) {
      case "timeline":
        if (l?.timeline) l.timeline = { ...l.timeline, loop:false };
        break;
      case "svg":
      case "shrink": {
        const url = urls[f.id];
        if (!url || !f.picture) break;
        if (f.picture.field === "card_background") out = { ...out, background_image: { ...out.background_image!, url } };
        else if (l && f.picture.field === "picture" && l.picture) l.picture = { ...l.picture, url };
        else if (l && f.picture.field === "background_image" && l.background_image) l.background_image = { ...l.background_image, url };
        break;
      }
      case "blur":
        if (!l) break;
        l.effects = (l.effects ?? []).filter((e) => e?.type !== "backdrop_blur");
        if (!l.effects.length) delete l.effects;
        delete l.backdrop_blur;
        if (typeof l.css === "string") l.css = l.css.replace(/(-webkit-)?backdrop-filter\s*:[^;]*;?/g, "").trim() || undefined;
        if (!l.background && !l.background_gradient && !l.background_image) l.background = BLUR_SWAP;
        break;
      case "still":
        if (l?.video) l.video = { ...l.video, still_until_tap: true };
        break;
      case "no_hidden_streams":
        if (l?.video) {
          l.video = { ...l.video };
          delete l.video.keep_streaming;
        }
        break;
      case "low_power":
        out = { ...out, low_power: { ...out.low_power, idle: 5 } };
        break;
    }
  }
  return out;
}

/** Draws a picture at most `side` px on its longest side, as PNG when it has see-through parts, otherwise JPEG. */
export async function shrinkPicture(blob: Blob, side: number, name = "picture"): Promise<File | undefined> {
  const url = URL.createObjectURL(blob);
  try {
    const im = new Image();
    await new Promise<void>((ok, bad) => {
      im.onload = () => ok();
      im.onerror = () => bad(new Error("load"));
      im.src = url;
    });
    const w0 = im.naturalWidth;
    const h0 = im.naturalHeight;
    if (!w0 || !h0) return undefined;
    const k = Math.min(1, side / Math.max(w0, h0));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w0 * k));
    c.height = Math.max(1, Math.round(h0 * k));
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(im, 0, 0, c.width, c.height);
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let clear = false;
    for (let i = 3; i < d.length; i += 4)
      if (d[i] < 250) {
        clear = true;
        break;
      }
    const type = clear ? "image/png" : "image/jpeg";
    const out = await new Promise<Blob | null>((ok) => c.toBlob(ok, type, type === "image/jpeg" ? 0.88 : undefined));
    if (!out || out.size >= blob.size) return undefined;
    const base = name.replace(/[^\w -]+/g, "").trim() || "picture";
    return new File([out], `${base}.${type === "image/png" ? "png" : "jpg"}`, { type });
  } finally {
    URL.revokeObjectURL(url);
  }
}
