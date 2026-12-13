// Cold War control panel pack: the artwork, drawn as self-contained SVG.
// Every piece is plain vector art (gradients, paths, SVG filters); text is converted to outlines so the
// pictures look the same everywhere, with no fonts to load.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
let opentype;
try {
  opentype = require("opentype.js");
} catch {
  throw new Error("Needs opentype.js: run npm i --no-save opentype.js");
}

// ---------- fonts (OFL, from Google Fonts; downloaded once into tools/coldwar/fonts) ----------
export const FONT_URLS = {
  oswald500: "https://fonts.gstatic.com/s/oswald/v57/TK3_WkUHHAIjg75cFRf3bXL8LICs18NvgUE.ttf",
  oswald600: "https://fonts.gstatic.com/s/oswald/v57/TK3_WkUHHAIjg75cFRf3bXL8LICs1y9ogUE.ttf",
  oswald200: "https://fonts.gstatic.com/s/oswald/v57/TK3_WkUHHAIjg75cFRf3bXL8LICs13FvgUE.ttf",
};
const fonts = {};
export function loadFonts() {
  for (const k of Object.keys(FONT_URLS)) {
    const p = path.join(here, "fonts", `${k}.ttf`);
    if (!fs.existsSync(p)) throw new Error(`Missing ${p}: run node tools/coldwar/fetch-fonts.mjs first`);
    const b = fs.readFileSync(p);
    fonts[k] = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  }
}

const f2 = (n) => (Math.round(n * 100) / 100).toString();

/** Text as an outline path. anchor: start | middle | end; y is the baseline (or the middle with mid: true). */
export function T(str, { font = "oswald500", size = 16, x = 0, y = 0, anchor = "start", ls = 0, fill = "#000", opacity, mid = false, extra = "" } = {}) {
  const f = fonts[font];
  const scale = size / f.unitsPerEm;
  const glyphs = f.stringToGlyphs(String(str));
  let w = 0;
  glyphs.forEach((g, i) => (w += g.advanceWidth * scale + (i < glyphs.length - 1 ? ls : 0)));
  let cx = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  const by = mid ? y + (f.tables.os2.sCapHeight ?? 700) * scale / 2 : y;
  let d = "";
  for (const g of glyphs) {
    d += g.getPath(cx, by, size).toPathData(2);
    cx += g.advanceWidth * scale + ls;
  }
  return `<path d="${d}" fill="${fill}"${opacity !== undefined ? ` opacity="${opacity}"` : ""}${extra}/>`;
}

export function dataUrl(svg) {
  const min = svg.replace(/\n\s*/g, " ").replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim();
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(min).replace(/%20/g, " ").replace(/%3D/g, "=").replace(/%3A/g, ":").replace(/%2F/g, "/").replace(/%2C/g, ",").replace(/%3B/g, ";");
}

const svgDoc = (w, h, body, extra = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${extra}>${body}</svg>`;

// polar helpers: angle in degrees, 0 = up, clockwise
const P = (cx, cy, a, r) => {
  const t = ((a - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
};
const arcD = (cx, cy, a0, a1, r) => {
  const [x0, y0] = P(cx, cy, a0, r), [x1, y1] = P(cx, cy, a1, r);
  return `M${f2(x0)} ${f2(y0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f2(x1)} ${f2(y1)}`;
};

// ---------- shared bits ----------
const grainFilter = (id, a = 0.22, freq = 0.9, rgb = [0.35, 0.28, 0.15]) =>
  `<filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 ${rgb[0]}  0 0 0 0 ${rgb[1]}  0 0 0 0 ${rgb[2]}  0 0 0 ${a} 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;

const screwDefs = `
  <radialGradient id="sH" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ebe8de"/><stop offset=".45" stop-color="#9c998f"/><stop offset="1" stop-color="#47453f"/></radialGradient>
  <radialGradient id="sS" cx="30%" cy="25%" r="40%"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="sD"><stop offset=".6" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;
export const screw = (x, y, rot, r = 10) => `
  <g transform="translate(${f2(x)} ${f2(y)})">
    <circle cx="1.5" cy="2.5" r="${r * 1.35}" fill="url(#sD)"/>
    <circle r="${r}" fill="url(#sH)" stroke="#262624" stroke-width=".8"/>
    <g transform="rotate(${rot})"><rect x="${-r * 0.85}" y="${-r * 0.14}" width="${r * 1.7}" height="${r * 0.28}" rx="${r * 0.08}" fill="#2a2a28"/><rect x="${-r * 0.85}" y="${r * 0.02}" width="${r * 1.7}" height="${r * 0.08}" fill="#ffffff2a"/></g>
    <circle r="${r}" fill="url(#sS)"/>
  </g>`;

// ---------- panel: hammertone paint, silkscreen frames, corner screws ----------
export const PAINTS = {
  mint: "#6a8a7c", // Soviet control-room green
  grey: "#7d8285", // US Navy panel grey
  olive: "#6b6b4a",
};

/**
 * frames: [{x,y,w,h,title}] silkscreen boxes with a title gap; ticks: [{cx,cy,r,angles:[...]}] selector marks;
 * marks: extra SVG (already positioned); plate: maker's plate text.
 */
export function panel(w, h, { paint = PAINTS.mint, frames = [], ticks = [], marks = "", plate, seed = 4, screws = true } = {}) {
  const ink = "#eeecdf";
  let fr = "";
  for (const b of frames) {
    const t = b.title ? b.title.toUpperCase() : "";
    const tw = t ? fonts.oswald500.getAdvanceWidth(t, 15) + (t.length - 1) * 4 + 20 : 0;
    const gx0 = b.x + 22, gx1 = gx0 + tw;
    fr += `<path d="M${gx1} ${b.y} H${b.x + b.w - 6} Q${b.x + b.w} ${b.y} ${b.x + b.w} ${b.y + 6} V${b.y + b.h - 6} Q${b.x + b.w} ${b.y + b.h} ${b.x + b.w - 6} ${b.y + b.h} H${b.x + 6} Q${b.x} ${b.y + b.h} ${b.x} ${b.y + b.h - 6} V${b.y + 6} Q${b.x} ${b.y} ${b.x + 6} ${b.y} H${t ? gx0 : gx1}" fill="none" stroke="${ink}" stroke-width="2" stroke-opacity=".85"/>`;
    if (t) fr += T(t, { size: 15, x: gx0 + 10, y: b.y, mid: true, ls: 4, fill: ink, opacity: 0.9 });
  }
  let tk = "";
  for (const k of ticks) {
    for (const a of k.angles) {
      const [x0, y0] = P(k.cx, k.cy, a, k.r), [x1, y1] = P(k.cx, k.cy, a, k.r + (k.len ?? 12));
      tk += `<line x1="${f2(x0)}" y1="${f2(y0)}" x2="${f2(x1)}" y2="${f2(y1)}" stroke="${ink}" stroke-width="3" stroke-opacity=".9" stroke-linecap="round"/>`;
    }
    if (k.ring) tk += `<path d="${arcD(k.cx, k.cy, k.angles[0], k.angles[k.angles.length - 1], k.r - 6)}" stroke="${ink}" stroke-width="1.5" stroke-opacity=".6" fill="none"/>`;
  }
  const sc = screws
    ? [[22, 22, 28], [w - 22, 22, -51], [22, h - 22, 77], [w - 22, h - 22, 4]].map(([x, y, r]) => screw(x, y, r, 9)).join("")
    : "";
  const pl = plate
    ? `<g transform="translate(${plate.x} ${plate.y})"><rect width="${plate.w}" height="26" rx="3" fill="url(#brass)"/><rect width="${plate.w}" height="26" rx="3" fill="none" stroke="#3b2c10" stroke-opacity=".7"/>
        <circle cx="9" cy="13" r="3" fill="#5a4718"/><circle cx="${plate.w - 9}" cy="13" r="3" fill="#5a4718"/>
        ${T(plate.text, { size: 11, x: plate.w / 2, y: 13, mid: true, anchor: "middle", ls: 2.2, fill: "#3a2b0c" })}</g>`
    : "";
  return svgDoc(w, h, `
  <defs>
   <filter id="hm" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="4" seed="${seed}" result="n"/>
    <feDiffuseLighting in="n" surfaceScale="2.4" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting>
    <feFlood flood-color="${paint}"/><feBlend in2="l" mode="multiply"/></filter>
   <filter id="scr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .5" numOctaves="2" seed="${seed + 5}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 5 -3.95"/></filter>
   <filter id="grime" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="3" seed="${seed + 2}"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .1  0 0 0 0 .05  0 0 0 1.4 -.55"/></filter>
   <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
   <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
   <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2c77a"/><stop offset=".5" stop-color="#b8973f"/><stop offset="1" stop-color="#8c6e26"/></linearGradient>
   ${screwDefs}
  </defs>
  <rect width="${w}" height="${h}" filter="url(#hm)"/>
  <rect width="${w}" height="${h}" filter="url(#grime)" opacity=".7"/>
  <rect width="${w}" height="${h}" filter="url(#scr)" opacity=".3"/>
  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  ${fr}${tk}${marks}${pl}
  <rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" fill="none" stroke="url(#edge)" stroke-width="3"/>
  ${sc}`);
}

// ---------- round analog gauge: body, needle, glass (all square, pivot in the middle) ----------
/**
 * opts: min, max, major, mid, minor (steps), unit, label, zones [{from,to,color}], numbers (step for numerals),
 * maker, sweep (deg, default 250).
 * The needle points up at 0 deg; bind rotation from -sweep/2 at min to +sweep/2 at max.
 */
export function gauge(o) {
  const S = 520, C = 260, R = 150;
  const sweep = o.sweep ?? 250, start = -sweep / 2;
  const ang = (v) => start + ((v - o.min) / (o.max - o.min)) * sweep;
  const ink = "#1d1a14";
  let ticks = "";
  const eps = 1e-6;
  for (let v = o.min; v <= o.max + eps; v += o.minor) {
    const isMajor = Math.abs(((v - o.min) / o.major) - Math.round((v - o.min) / o.major)) < eps;
    const isMid = !isMajor && o.mid && Math.abs(((v - o.min) / o.mid) - Math.round((v - o.min) / o.mid)) < eps;
    const a = ang(v);
    const r0 = isMajor ? 112 : isMid ? 119 : 124;
    const [x0, y0] = P(C, C, a, r0), [x1, y1] = P(C, C, a, 131);
    ticks += `<line x1="${f2(x0)}" y1="${f2(y0)}" x2="${f2(x1)}" y2="${f2(y1)}" stroke="${ink}" stroke-width="${isMajor ? 3.2 : isMid ? 1.7 : 0.9}"/>`;
  }
  let nums = "";
  for (let v = o.min; v <= o.max + eps; v += o.numbers ?? o.major) {
    const [x, y] = P(C, C, ang(v), 93);
    const txt = o.fmt ? o.fmt(v) : String(Math.round(v * 100) / 100);
    nums += T(txt, { size: txt.length > 2 ? 18 : 21, x, y, anchor: "middle", mid: true, fill: ink, ls: 0.5 });
  }
  const zones = (o.zones ?? []).map((z) => `<path d="${arcD(C, C, ang(z.from), ang(z.to), 125.5)}" stroke="${z.color}" stroke-width="11" fill="none" opacity="${z.opacity ?? 0.8}"/>`).join("");
  const unit = T(o.unit, { font: "oswald600", size: o.unit.length > 3 ? 20 : 26, x: C, y: C - 42, anchor: "middle", fill: ink });
  const label = T(o.label.toUpperCase(), { size: 13, x: C, y: C + 52, anchor: "middle", ls: 3.5, fill: "#2a2418" });
  const maker = T(o.maker ?? "ТИП М-362 · 1962", { size: 8.5, x: C, y: C + 68, anchor: "middle", ls: 1.5, fill: "#4a4232" });
  const flange = o.flange ?? "#2b2d2a";
  const body = svgDoc(S, S, `
 <defs>
  ${grainFilter("grain")}
  <filter id="stain"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="${o.seed ?? 11}"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .33  0 0 0 0 .12  0 0 0 1.6 -.75"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="plateShadow" x="-10%" y="-10%" width="130%" height="130%"><feGaussianBlur stdDeviation="7"/><feOffset dx="4" dy="9"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer></filter>
  <radialGradient id="face" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#f4ecd2"/><stop offset=".7" stop-color="#e6d9b2"/><stop offset="1" stop-color="#c2b083"/></radialGradient>
  <linearGradient id="bezel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a5a58"/><stop offset=".25" stop-color="#2b2b2a"/><stop offset=".6" stop-color="#151515"/><stop offset="1" stop-color="#3a3a38"/></linearGradient>
  <linearGradient id="bezelLip" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c0c0c"/><stop offset=".5" stop-color="#2d2d2c"/><stop offset="1" stop-color="#8b8b86"/></linearGradient>
  <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f6f2"/><stop offset=".3" stop-color="#9a9a96"/><stop offset=".5" stop-color="#e2e2de"/><stop offset=".72" stop-color="#6c6c68"/><stop offset="1" stop-color="#d0d0cb"/></linearGradient>
  <linearGradient id="flange" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${flange}" stop-opacity=".85"/><stop offset=".5" stop-color="${flange}"/><stop offset="1" stop-color="#121312"/></linearGradient>
  ${screwDefs}
  <clipPath id="dial"><circle cx="${C}" cy="${C}" r="${R}"/></clipPath>
 </defs>
 <rect x="48" y="48" width="424" height="424" rx="26" fill="#000" filter="url(#plateShadow)"/>
 <rect x="48" y="48" width="424" height="424" rx="26" fill="url(#flange)"/>
 <rect x="48" y="48" width="424" height="424" rx="26" fill="#000" opacity=".35" filter="url(#grain)"/>
 <rect x="48" y="48" width="424" height="424" rx="26" fill="none" stroke="#b9b6aa" stroke-width="3" stroke-dasharray="1 9 3 22 2 41 1 13" opacity=".35"/>
 <rect x="49.5" y="49.5" width="421" height="421" rx="25" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/>
 ${screw(86, 86, 28)}${screw(434, 86, -51)}${screw(86, 434, 77)}${screw(434, 434, 4)}
 <circle cx="${C}" cy="${C}" r="${R + 34}" fill="#000" opacity=".6" filter="url(#soft)"/>
 <circle cx="${C}" cy="${C}" r="${R + 30}" fill="url(#bezel)"/>
 <circle cx="${C}" cy="${C}" r="${R + 30}" fill="#000" opacity=".25" filter="url(#grain)"/>
 <circle cx="${C}" cy="${C}" r="${R + 29}" fill="none" stroke="url(#chrome)" stroke-width="3"/>
 <circle cx="${C}" cy="${C}" r="${R + 22}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1"/>
 <circle cx="${C}" cy="${C}" r="${R + 21}" fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="1"/>
 <circle cx="${C}" cy="${C}" r="${R + 10}" fill="url(#bezelLip)"/>
 <circle cx="${C}" cy="${C}" r="${R + 3.5}" fill="url(#chrome)"/>
 <g clip-path="url(#dial)">
  <circle cx="${C}" cy="${C}" r="${R}" fill="url(#face)"/>
  <circle cx="${C}" cy="${C}" r="${R}" fill="#000" filter="url(#stain)" opacity=".5"/>
  <circle cx="${C}" cy="${C}" r="${R}" fill="#000" filter="url(#grain)"/>
  ${zones}
  <path d="${arcD(C, C, ang(o.min), ang(o.max), 131)}" stroke="${ink}" stroke-width="1.1" fill="none"/>
  ${ticks}${nums}${unit}${label}${maker}
  <g transform="translate(${C + 56} ${C + 110})"><rect x="-13" y="-8" width="26" height="12" fill="none" stroke="#3a3326" stroke-width=".9"/>${T("1.5", { size: 8, x: 0, y: -2, mid: true, anchor: "middle", fill: "#3a3326" })}</g>
  <g transform="translate(${C - 56} ${C + 108})" stroke="#3a3326" stroke-width="1" fill="none"><path d="M-9 0 H9 M0 -9 V9"/><circle r="4"/></g>
 </g>`);
  const needle = svgDoc(S, S, `
 <defs>
  <filter id="ns" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/><feOffset dx="3" dy="6"/><feComponentTransfer><feFuncA type="linear" slope=".45"/></feComponentTransfer></filter>
  <linearGradient id="nd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d0d0d"/><stop offset=".5" stop-color="#3a3a3a"/><stop offset=".52" stop-color="#050505"/><stop offset="1" stop-color="#1a1a1a"/></linearGradient>
 </defs>
 <g filter="url(#ns)"><path d="M${C - 1.2} ${C - 128} L${C + 1.2} ${C - 128} L${C + 3.6} ${C + 6} L${C + 7} ${C + 34} L${C - 7} ${C + 34} L${C - 3.6} ${C + 6} Z" fill="#000"/></g>
 <path d="M${C - 1.1} ${C - 129} L${C + 1.1} ${C - 129} L${C + 3.4} ${C + 6} L${C + 6.5} ${C + 34} Q${C} ${C + 38} ${C - 6.5} ${C + 34} L${C - 3.4} ${C + 6} Z" fill="url(#nd)"/>
 <path d="M${C - 1.1} ${C - 129} L${C + 1.1} ${C - 129} L${C + 1.7} ${C - 96} L${C - 1.7} ${C - 96} Z" fill="${o.tip ?? "#c62a1f"}"/>`);
  const glass = svgDoc(S, S, `
 <defs>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
  <radialGradient id="cap" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#6b6b6b"/><stop offset=".4" stop-color="#262626"/><stop offset="1" stop-color="#050505"/></radialGradient>
  <radialGradient id="shade" cx="50%" cy="50%" r="50%"><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset=".93" stop-color="#2a1f0c" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
  <linearGradient id="gl" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="gl2" x1="1" y1="1" x2=".4" y2=".3"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="dial"><circle cx="${C}" cy="${C}" r="${R}"/></clipPath>
 </defs>
 <g clip-path="url(#dial)">
  <circle cx="${C + 2}" cy="${C + 4}" r="15" fill="#000" opacity=".4" filter="url(#soft)"/>
  <circle cx="${C}" cy="${C}" r="13" fill="url(#cap)"/>
  <circle cx="${C}" cy="${C}" r="13" fill="none" stroke="#000"/>
  <ellipse cx="${C - 4}" cy="${C - 5}" rx="5" ry="3.2" fill="#fff" opacity=".35"/>
  <circle cx="${C}" cy="${C}" r="${R}" fill="url(#shade)"/>
  <path d="M${C - R} ${C} A${R} ${R} 0 0 1 ${C + R * 0.62} ${C - R * 0.79} Q${C - 10} ${C - 70} ${C - R * 0.98} ${C + 30} Z" fill="url(#gl)" opacity=".85"/>
  <path d="M${C - R + 14} ${C - 20} A${R - 14} ${R - 14} 0 0 1 ${C - 20} ${C - R + 14}" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <ellipse cx="${C - 70}" cy="${C - 82}" rx="22" ry="9" transform="rotate(-42 ${C - 70} ${C - 82})" fill="#fff" opacity=".35" filter="url(#soft)"/>
  <path d="${arcD(C, C, 105, 165, R - 8)}" stroke="url(#gl2)" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>
 </g>
 <circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2"/>`);
  return { body, needle, glass, from: start, to: -start };
}

// ---------- edgewise panel meter (rectangular, needle pivots below the window) ----------
/** Returns body, needle (square 2L centred on the pivot), glass; pivot at (W/2, PY) of the body. */
export function panelMeter(o) {
  const W = 460, H = 330, PX = 230, PY = 300, R = 215;
  const sweep = o.sweep ?? 90, start = -sweep / 2;
  const ang = (v) => start + ((v - o.min) / (o.max - o.min)) * sweep;
  const ink = "#1b1a17";
  const lit = o.backlight ?? "#f3e7c4";
  let ticks = "";
  const eps = 1e-6;
  for (let v = o.min; v <= o.max + eps; v += o.minor) {
    const major = Math.abs(((v - o.min) / o.major) - Math.round((v - o.min) / o.major)) < eps;
    const mid = !major && o.mid && Math.abs(((v - o.min) / o.mid) - Math.round((v - o.min) / o.mid)) < eps;
    const a = ang(v);
    const [x0, y0] = P(PX, PY, a, R - (major ? 24 : mid ? 16 : 10)), [x1, y1] = P(PX, PY, a, R);
    ticks += `<line x1="${f2(x0)}" y1="${f2(y0)}" x2="${f2(x1)}" y2="${f2(y1)}" stroke="${ink}" stroke-width="${major ? 3 : mid ? 1.6 : 0.9}"/>`;
  }
  let nums = "";
  for (let v = o.min; v <= o.max + eps; v += o.numbers ?? o.major) {
    const [x, y] = P(PX, PY, ang(v), R + 18);
    nums += T(o.fmt ? o.fmt(v) : String(v), { size: 19, x, y, anchor: "middle", mid: true, fill: ink });
  }
  const zones = (o.zones ?? []).map((z) => `<path d="${arcD(PX, PY, ang(z.from), ang(z.to), R - 5)}" stroke="${z.color}" stroke-width="10" fill="none" opacity="${z.opacity ?? 0.85}"/>`).join("");
  const win = { x: 34, y: 30, w: W - 68, h: 238 };
  const body = svgDoc(W, H, `
 <defs>
  ${grainFilter("grain", 0.25)}
  <filter id="sh" x="-10%" y="-10%" width="130%" height="140%"><feGaussianBlur stdDeviation="7"/><feOffset dx="3" dy="9"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer></filter>
  <linearGradient id="case" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3b39"/><stop offset=".08" stop-color="#1f201f"/><stop offset="1" stop-color="#0e0f0e"/></linearGradient>
  <radialGradient id="face" cx="50%" cy="95%" r="95%"><stop offset="0" stop-color="${lit}"/><stop offset=".75" stop-color="#e3d3a6"/><stop offset="1" stop-color="#a8966a"/></radialGradient>
  <linearGradient id="inset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".15" stop-color="#000" stop-opacity="0"/></linearGradient>
  ${screwDefs}
  <clipPath id="win"><rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="10"/></clipPath>
 </defs>
 <rect x="10" y="8" width="${W - 20}" height="${H - 16}" rx="18" filter="url(#sh)"/>
 <rect x="10" y="8" width="${W - 20}" height="${H - 16}" rx="18" fill="url(#case)"/>
 <rect x="10" y="8" width="${W - 20}" height="${H - 16}" rx="18" fill="#000" filter="url(#grain)"/>
 <rect x="11" y="9" width="${W - 22}" height="${H - 18}" rx="17" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.5"/>
 <g clip-path="url(#win)">
  <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" fill="url(#face)"/>
  <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" fill="#000" filter="url(#grain)"/>
  ${zones}
  <path d="${arcD(PX, PY, ang(o.min), ang(o.max), R)}" stroke="${ink}" stroke-width="1.2" fill="none"/>
  ${ticks}${nums}
  ${T(o.unit, { font: "oswald600", size: 30, x: PX, y: 150, anchor: "middle", fill: ink })}
  ${T((o.label ?? "").toUpperCase(), { size: 12, x: PX, y: 176, anchor: "middle", ls: 3, fill: "#2c271b" })}
  ${T(o.maker ?? "Э-378 · КЛАСС 2.5", { size: 8, x: PX, y: 192, anchor: "middle", ls: 1.4, fill: "#4a4232" })}
  <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" fill="url(#inset)"/>
 </g>
 <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="10" fill="none" stroke="#000" stroke-width="3"/>
 ${screw(28, 26, 40, 7)}${screw(W - 28, 26, -20, 7)}${screw(28, H - 26, 70, 7)}${screw(W - 28, H - 26, 10, 7)}`);
  const L = 240;
  const needle = svgDoc(2 * L, 2 * L, `
 <defs><filter id="ns" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.8"/><feOffset dx="2" dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".4"/></feComponentTransfer></filter></defs>
 <g filter="url(#ns)"><path d="M${L - 1} ${L - R + 2} L${L + 1} ${L - R + 2} L${L + 3} ${L} L${L - 3} ${L} Z" fill="#000"/></g>
 <path d="M${L - 0.9} ${L - R + 2} L${L + 0.9} ${L - R + 2} L${L + 2.8} ${L} L${L - 2.8} ${L} Z" fill="#111"/>
 <path d="M${L - 0.9} ${L - R + 2} L${L + 0.9} ${L - R + 2} L${L + 1.4} ${L - R + 40} L${L - 1.4} ${L - R + 40} Z" fill="${o.tip ?? "#c62a1f"}"/>`);
  const glass = svgDoc(W, H, `
 <defs>
  <linearGradient id="lip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2d2b"/><stop offset=".1" stop-color="#151615"/><stop offset="1" stop-color="#0b0b0b"/></linearGradient>
  <linearGradient id="gl" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  ${grainFilter("grain", 0.25)}
  ${screwDefs}
 </defs>
 <path d="M${win.x} ${win.y} H${win.x + win.w * 0.55} L${win.x + win.w * 0.3} ${win.y + win.h * 0.7} H${win.x} Z" fill="url(#gl)" opacity=".6"/>
 <path d="M${win.x - 1} ${win.y + 196} H${win.x + win.w + 1} V${win.y + win.h} H${W - 10} V${H - 26} Q${W - 10} ${H - 8} ${W - 28} ${H - 8} H28 Q10 ${H - 8} 10 ${H - 26} V${win.y + win.h} H${win.x - 1} Z" fill="url(#lip)"/>
 <path d="M${win.x - 1} ${win.y + 196} H${win.x + win.w + 1} V${win.y + win.h} H${W - 10} V${H - 26} Q${W - 10} ${H - 8} ${W - 28} ${H - 8} H28 Q10 ${H - 8} 10 ${H - 26} V${win.y + win.h} H${win.x - 1} Z" fill="#000" filter="url(#grain)"/>
 ${screw(28, H - 26, 70, 7)}${screw(W - 28, H - 26, 10, 7)}
 <line x1="${win.x}" y1="${win.y + 196.5}" x2="${win.x + win.w}" y2="${win.y + 196.5}" stroke="#fff" stroke-opacity=".18"/>
 ${screw(PX, win.y + 218, 15, 8)}
 ${T("0-ADJ", { size: 8, x: PX + 16, y: win.y + 218, mid: true, ls: 1.5, fill: "#bdb8a8", opacity: 0.6 })}`);
  return { body, needle, glass, pivot: [PX, PY], L, from: start, to: -start };
}

// ---------- bat-handle toggle switch (ON up / OFF down), optionally guarded ----------
export function toggleSwitch({ on, guarded = false, top = "ON", bottom = "OFF" }) {
  const W = 160, H = 260, cx = 80, cy = guarded ? 150 : 130;
  const ink = "#eeecdf";
  const lever = on
    ? `<g filter="url(#ls)"><path d="M${cx - 9} ${cy} L${cx - 6.5} ${cy - 64} L${cx + 6.5} ${cy - 64} L${cx + 9} ${cy} Z" fill="#000"/><circle cx="${cx}" cy="${cy - 66}" r="11" fill="#000"/></g>
       <path d="M${cx - 9} ${cy - 2} L${cx - 6} ${cy - 62} L${cx + 6} ${cy - 62} L${cx + 9} ${cy - 2} Z" fill="url(#lev)"/>
       <circle cx="${cx}" cy="${cy - 66}" r="10.5" fill="url(#ball)"/><ellipse cx="${cx - 3.5}" cy="${cy - 70}" rx="3.6" ry="2.4" fill="#fff" opacity=".8"/>`
    : `<g filter="url(#ls)"><path d="M${cx - 9} ${cy} L${cx - 6.5} ${cy + 64} L${cx + 6.5} ${cy + 64} L${cx + 9} ${cy} Z" fill="#000"/><circle cx="${cx}" cy="${cy + 66}" r="11" fill="#000"/></g>
       <path d="M${cx - 9} ${cy + 2} L${cx - 6} ${cy + 62} L${cx + 6} ${cy + 62} L${cx + 9} ${cy + 2} Z" fill="url(#lev)"/>
       <circle cx="${cx}" cy="${cy + 66}" r="10.5" fill="url(#ball)"/><ellipse cx="${cx - 3.5}" cy="${cy + 62}" rx="3.6" ry="2.4" fill="#fff" opacity=".8"/>`;
  const hex = (r) => Array.from({ length: 6 }, (_, i) => P(cx, cy, 30 + i * 60, r).map(f2).join(",")).join(" ");
  const hinge = guarded
    ? `<rect x="${cx - 52}" y="40" width="104" height="16" rx="3" fill="url(#lev)"/><rect x="${cx - 52}" y="40" width="104" height="16" rx="3" fill="none" stroke="#000" stroke-opacity=".6"/>
       <rect x="${cx - 46}" y="44" width="92" height="8" rx="4" fill="#1b1b1b" opacity=".55"/>
       <rect x="${cx - 54}" y="56" width="10" height="150" rx="3" fill="#2b2c2a"/><rect x="${cx + 44}" y="56" width="10" height="150" rx="3" fill="#2b2c2a"/>`
    : "";
  return svgDoc(W, H, `
 <defs>
  <filter id="ls" x="-50%" y="-30%" width="200%" height="160%"><feGaussianBlur stdDeviation="3"/><feOffset dx="6" dy="${on ? 10 : 6}"/><feComponentTransfer><feFuncA type="linear" slope=".5"/></feComponentTransfer></filter>
  <filter id="ps" x="-10%" y="-10%" width="130%" height="130%"><feGaussianBlur stdDeviation="4"/><feOffset dx="2" dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer></filter>
  ${grainFilter("grain", 0.3)}
  <linearGradient id="plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c3e3b"/><stop offset=".55" stop-color="#232523"/><stop offset="1" stop-color="#161716"/></linearGradient>
  <linearGradient id="lev" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d5d59"/><stop offset=".3" stop-color="#f2f2ee"/><stop offset=".45" stop-color="#bdbdb8"/><stop offset=".75" stop-color="#6d6d69"/><stop offset="1" stop-color="#3b3b38"/></linearGradient>
  <radialGradient id="ball" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#c9c9c4"/><stop offset=".8" stop-color="#5b5b57"/><stop offset="1" stop-color="#2d2d2b"/></radialGradient>
  <linearGradient id="nut" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0f0ea"/><stop offset=".45" stop-color="#8d8d88"/><stop offset=".55" stop-color="#b9b9b3"/><stop offset="1" stop-color="#4c4c48"/></linearGradient>
  <radialGradient id="bush" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="#9c9c96"/><stop offset="1" stop-color="#2e2e2b"/></radialGradient>
  ${screwDefs}
 </defs>
 <rect x="14" y="${guarded ? 30 : 14}" width="${W - 28}" height="${H - (guarded ? 44 : 28)}" rx="8" filter="url(#ps)"/>
 <rect x="14" y="${guarded ? 30 : 14}" width="${W - 28}" height="${H - (guarded ? 44 : 28)}" rx="8" fill="url(#plate)"/>
 <rect x="14" y="${guarded ? 30 : 14}" width="${W - 28}" height="${H - (guarded ? 44 : 28)}" rx="8" fill="#000" filter="url(#grain)"/>
 <rect x="15" y="${guarded ? 31 : 15}" width="${W - 30}" height="${H - (guarded ? 46 : 30)}" rx="7" fill="none" stroke="#fff" stroke-opacity=".15"/>
 ${hinge}
 ${guarded ? "" : T(top, { font: "oswald600", size: 17, x: cx, y: 40, anchor: "middle", ls: 2, fill: ink })}
 ${T(bottom, { font: "oswald600", size: 17, x: cx, y: H - 22, anchor: "middle", ls: 2, fill: ink })}
 ${guarded ? "" : `<path d="M${cx - 30} 52 L${cx} 44 L${cx + 30} 52" stroke="${ink}" stroke-width="1.6" fill="none" opacity=".5"/>`}
 <circle cx="${cx}" cy="${cy}" r="30" fill="#000" opacity=".45" filter="url(#ps)"/>
 <polygon points="${hex(27)}" fill="url(#nut)" stroke="#2a2a28" stroke-width="1"/>
 <polygon points="${hex(21)}" fill="none" stroke="#fff" stroke-opacity=".25"/>
 <circle cx="${cx}" cy="${cy}" r="15" fill="url(#bush)" stroke="#1d1d1b"/>
 <circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="#000" stroke-opacity=".35" stroke-dasharray="1.2 1.6"/>
 <circle cx="${cx}" cy="${cy}" r="8" fill="#111"/>
 ${lever}
 ${guarded ? "" : screw(cx, 22, 20, 0.001)}`);
}

/** Red flip cover for a guarded switch: closed over the lever, or flipped up showing its inside. */
export function switchGuard({ open, color = "#b3201b", text = "ARM" }) {
  const W = 160, H = 260;
  if (!open)
    return svgDoc(W, H, `
 <defs>
  <filter id="cs" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="5"/><feOffset dx="5" dy="10"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer></filter>
  <linearGradient id="red" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5e0f0c"/><stop offset=".12" stop-color="${color}"/><stop offset=".35" stop-color="#e0473c"/><stop offset=".55" stop-color="${color}"/><stop offset=".9" stop-color="#7c1511"/><stop offset="1" stop-color="#4a0b09"/></linearGradient>
  <linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
  ${grainFilter("grain", 0.2)}
 </defs>
 <path d="M28 48 H132 V182 Q132 206 108 206 H52 Q28 206 28 182 Z" filter="url(#cs)"/>
 <path d="M28 48 H132 V182 Q132 206 108 206 H52 Q28 206 28 182 Z" fill="url(#red)"/>
 <path d="M28 48 H132 V182 Q132 206 108 206 H52 Q28 206 28 182 Z" fill="url(#top)"/>
 <path d="M28 48 H132 V182 Q132 206 108 206 H52 Q28 206 28 182 Z" fill="#000" filter="url(#grain)"/>
 <path d="M38 58 H122 V178 Q122 196 104 196 H56 Q38 196 38 178 Z" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
 <path d="M39 59 H121" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
 <rect x="22" y="40" width="116" height="16" rx="3" fill="#2c2d2b"/><rect x="22" y="40" width="116" height="7" rx="3" fill="#fff" opacity=".12"/>
 ${T(text, { font: "oswald600", size: 24, x: 80, y: 128, anchor: "middle", mid: true, ls: 3, fill: "#f6e9d8", opacity: 0.92 })}
 <path d="M50 158 H110" stroke="#f6e9d8" stroke-opacity=".7" stroke-width="2"/>
 <ellipse cx="60" cy="78" rx="22" ry="6" fill="#fff" opacity=".18"/>`);
  return svgDoc(W, H, `
 <defs>
  <filter id="cs" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="4"/><feOffset dx="4" dy="7"/><feComponentTransfer><feFuncA type="linear" slope=".5"/></feComponentTransfer></filter>
  <linearGradient id="in" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6f1310"/><stop offset=".6" stop-color="#3d0a08"/><stop offset="1" stop-color="#2a0605"/></linearGradient>
  <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e120f"/><stop offset=".35" stop-color="#e0473c"/><stop offset=".6" stop-color="${color}"/><stop offset="1" stop-color="#5a0e0b"/></linearGradient>
 </defs>
 <path d="M24 48 L32 2 H128 L136 48 Z" filter="url(#cs)"/>
 <path d="M24 48 L32 2 H128 L136 48 Z" fill="url(#rim)"/>
 <path d="M34 46 L40 10 H120 L126 46 Z" fill="url(#in)"/>
 <path d="M40 10 H120" stroke="#000" stroke-opacity=".4" stroke-width="2"/>
 <rect x="22" y="40" width="116" height="16" rx="3" fill="#2c2d2b"/><rect x="22" y="40" width="116" height="7" rx="3" fill="#fff" opacity=".12"/>`);
}

// ---------- jewelled indicator lamp ----------
export const LAMP_COLORS = {
  red: { lit: "#ff3b2a", hot: "#fff1d6", deep: "#4a0806", dark: "#2a0504", glow: "#ff2a10" },
  amber: { lit: "#ffb21f", hot: "#fffbe6", deep: "#5a3204", dark: "#2c1903", glow: "#ff9a00" },
  green: { lit: "#4cff6a", hot: "#efffea", deep: "#0b3a12", dark: "#05200a", glow: "#22ff55" },
  blue: { lit: "#56b4ff", hot: "#eef8ff", deep: "#0a2a4a", dark: "#05162a", glow: "#2a90ff" },
  white: { lit: "#fff8e8", hot: "#ffffff", deep: "#5d5a52", dark: "#2b2a27", glow: "#fff2c8" },
};
export function lamp({ color = "red", on }) {
  const c = LAMP_COLORS[color];
  const S = 160, C = 80, r = 34;
  let facets = "";
  for (let i = 0; i < 12; i++) {
    const [x0, y0] = P(C, C, i * 30, r * 0.35), [x1, y1] = P(C, C, i * 30, r);
    const [x2, y2] = P(C, C, i * 30 + 15, r * 0.95);
    facets += `<path d="M${f2(x0)} ${f2(y0)} L${f2(x1)} ${f2(y1)} L${f2(x2)} ${f2(y2)} Z" fill="#fff" opacity="${(i % 3) * 0.05 + (on ? 0.06 : 0.04)}"/>`;
    facets += `<line x1="${f2(x0)}" y1="${f2(y0)}" x2="${f2(x1)}" y2="${f2(y1)}" stroke="#000" stroke-opacity="${on ? 0.12 : 0.35}" stroke-width=".8"/>`;
  }
  const inner = Array.from({ length: 12 }, (_, i) => P(C, C, i * 30 + 15, r * 0.35).map(f2).join(",")).join(" ");
  return svgDoc(S, S, `
 <defs>
  <radialGradient id="lens" cx="50%" cy="50%" r="50%">${on
    ? `<stop offset="0" stop-color="${c.hot}"/><stop offset=".35" stop-color="${c.lit}"/><stop offset=".85" stop-color="${c.lit}"/><stop offset="1" stop-color="${c.deep}"/>`
    : `<stop offset="0" stop-color="${c.deep}"/><stop offset=".7" stop-color="${c.dark}"/><stop offset="1" stop-color="#000"/>`}</radialGradient>
  <radialGradient id="halo"><stop offset=".4" stop-color="${c.glow}" stop-opacity=".55"/><stop offset=".7" stop-color="${c.glow}" stop-opacity=".18"/><stop offset="1" stop-color="${c.glow}" stop-opacity="0"/></radialGradient>
  <linearGradient id="bz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4ef"/><stop offset=".35" stop-color="#8e8e89"/><stop offset=".55" stop-color="#d9d9d3"/><stop offset="1" stop-color="#3d3d3a"/></linearGradient>
  <filter id="sh" x="-20%" y="-20%" width="150%" height="150%"><feGaussianBlur stdDeviation="3"/><feOffset dx="2" dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer></filter>
  <filter id="bl"><feGaussianBlur stdDeviation="2"/></filter>
 </defs>
 ${on ? `<circle cx="${C}" cy="${C}" r="78" fill="url(#halo)"/>` : ""}
 <circle cx="${C}" cy="${C}" r="${r + 15}" filter="url(#sh)"/>
 <circle cx="${C}" cy="${C}" r="${r + 15}" fill="url(#bz)"/>
 <circle cx="${C}" cy="${C}" r="${r + 15}" fill="none" stroke="#1c1c1a" stroke-width="2.5" stroke-dasharray="2 2.2" opacity=".55"/>
 <circle cx="${C}" cy="${C}" r="${r + 5}" fill="#1a1a19"/>
 <circle cx="${C}" cy="${C}" r="${r + 3}" fill="url(#bz)" transform="rotate(180 ${C} ${C})"/>
 <circle cx="${C}" cy="${C}" r="${r}" fill="url(#lens)"/>
 ${facets}
 <polygon points="${inner}" fill="#fff" opacity="${on ? 0.25 : 0.06}"/>
 ${on ? `<circle cx="${C}" cy="${C}" r="${r * 0.45}" fill="${c.hot}" opacity=".7" filter="url(#bl)"/>` : ""}
 <ellipse cx="${C - 11}" cy="${C - 14}" rx="11" ry="6" transform="rotate(-35 ${C - 11} ${C - 14})" fill="#fff" opacity="${on ? 0.75 : 0.45}"/>
 <circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="1.5"/>`);
}

// ---------- annunciator tile (backlit window) ----------
export function annunciator({ on, color = "red", W = 220, H = 120 }) {
  const tones = { red: ["#ff5a43", "#ffd8c8", "#8a140c"], amber: ["#ffb52e", "#fff2c9", "#8a5205"], green: ["#5bff79", "#e3ffe6", "#14652a"], white: ["#fff4da", "#ffffff", "#a89c80"] }[color];
  const win = { x: 16, y: 14, w: W - 32, h: H - 28 };
  return svgDoc(W, H, `
 <defs>
  <linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4b48"/><stop offset=".12" stop-color="#262725"/><stop offset="1" stop-color="#111"/></linearGradient>
  <radialGradient id="lit" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="${tones[1]}"/><stop offset=".45" stop-color="${tones[0]}"/><stop offset="1" stop-color="${tones[2]}"/></radialGradient>
  <linearGradient id="off" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3a36"/><stop offset="1" stop-color="#1d1c1a"/></linearGradient>
  <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <filter id="dif" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="2"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .12 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  <filter id="sh" x="-10%" y="-10%" width="125%" height="140%"><feGaussianBlur stdDeviation="3"/><feOffset dx="2" dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".5"/></feComponentTransfer></filter>
  <filter id="bloom" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
 </defs>
 <rect x="4" y="3" width="${W - 8}" height="${H - 8}" rx="6" filter="url(#sh)"/>
 <rect x="4" y="3" width="${W - 8}" height="${H - 8}" rx="6" fill="url(#fr)"/>
 <rect x="5" y="4" width="${W - 10}" height="${H - 10}" rx="5" fill="none" stroke="#fff" stroke-opacity=".14"/>
 ${on ? `<rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="3" fill="${tones[0]}" opacity=".55" filter="url(#bloom)"/>` : ""}
 <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="3" fill="url(#${on ? "lit" : "off"})"/>
 <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="3" fill="#000" filter="url(#dif)"/>
 <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="3" fill="url(#gl)"/>
 <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="3" fill="none" stroke="#000" stroke-opacity=".7" stroke-width="2.5"/>
 <path d="M${win.x + 2} ${win.y + win.h - 1.5} H${win.x + win.w - 2}" stroke="#fff" stroke-opacity=".08"/>`);
}

// ---------- nixie tube bank ----------
/** n tubes side by side in a bakelite housing; each tube's digit area is reported in `cells` (px of the image). */
export function nixieBank(n, { dots = [] } = {}) {
  const tw = 74, gap = 10, padX = 22, padY = 18, th = 150;
  const W = padX * 2 + n * tw + (n - 1) * gap, H = th + padY * 2;
  const cells = [];
  let tubes = "";
  for (let i = 0; i < n; i++) {
    const x = padX + i * (tw + gap), y = padY;
    cells.push({ x: x + 8, y: y + 26, w: tw - 16, h: th - 46 });
    // stacked ghost cathodes
    let ghosts = "";
    for (const d of "0123456789") ghosts += T(d, { font: "oswald200", size: 92, x: x + tw / 2, y: y + 26 + (th - 46) / 2, mid: true, anchor: "middle", fill: "none", extra: ` stroke="#7a4a2a" stroke-opacity=".22" stroke-width="1.1"` });
    tubes += `
   <g>
    <rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="${tw / 2}" ry="30" fill="url(#tube)"/>
    <g clip-path="url(#c${i})">${ghosts}
     <rect x="${x}" y="${y}" width="${tw}" height="${th}" fill="url(#mesh)" opacity=".55"/>
    </g>
    <rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="${tw / 2}" ry="30" fill="url(#glass)"/>
    <path d="M${x + 12} ${y + 30} Q${x + 10} ${y + th / 2} ${x + 13} ${y + th - 20}" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M${x + tw - 10} ${y + 40} V${y + th - 30}" stroke="#fff" stroke-opacity=".12" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="${x + tw / 2}" cy="${y + 8}" rx="6" ry="3.5" fill="#c9d4d0" opacity=".45"/>
    <rect x="${x + 6}" y="${y + th - 16}" width="${tw - 12}" height="12" rx="3" fill="#1a1612"/>
    <rect x="${x + 6}" y="${y + th - 16}" width="${tw - 12}" height="3" fill="#6a5a44" opacity=".5"/>
   </g>`;
  }
  const clips = cells.map((c, i) => `<clipPath id="c${i}"><rect x="${padX + i * (tw + gap) + 3}" y="${padY + 4}" width="${tw - 6}" height="${th - 22}" rx="${tw / 2 - 3}" ry="28"/></clipPath>`).join("");
  const svg = svgDoc(W, H, `
 <defs>
  ${clips}
  <linearGradient id="hous" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a1e"/><stop offset=".1" stop-color="#20160f"/><stop offset="1" stop-color="#0d0907"/></linearGradient>
  <radialGradient id="tube" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#2a1f18"/><stop offset="1" stop-color="#0d0a08"/></radialGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".18" stop-color="#fff" stop-opacity=".02"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>
  <pattern id="mesh" width="7" height="12" patternUnits="userSpaceOnUse"><path d="M0 3 L3.5 0 L7 3 M0 3 V9 L3.5 12 L7 9 V3" stroke="#8a6a50" stroke-width=".55" fill="none" opacity=".55"/></pattern>
  ${grainFilter("grain", 0.35, 0.8, [0.3, 0.2, 0.12])}
  <filter id="sh" x="-5%" y="-10%" width="115%" height="135%"><feGaussianBlur stdDeviation="5"/><feOffset dx="3" dy="8"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer></filter>
 </defs>
 <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="14" filter="url(#sh)"/>
 <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="14" fill="url(#hous)"/>
 <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="14" fill="#000" filter="url(#grain)"/>
 <rect x="5" y="5" width="${W - 10}" height="${H - 10}" rx="13" fill="none" stroke="#fff" stroke-opacity=".13"/>
 <rect x="14" y="12" width="${W - 28}" height="${H - 24}" rx="10" fill="#050403"/>
 ${tubes}
 ${dots.map((i) => { const x = padX + i * (tw + gap) + tw + gap / 2; return `<circle cx="${x}" cy="${padY + th - 32}" r="3.2" fill="#2a1a10" stroke="#5a3a22" stroke-width=".6"/>`; }).join("")}`);
  return { svg, W, H, cells, dotAt: (i) => [padX + i * (tw + gap) + tw + gap / 2, padY + th - 32] };
}

// ---------- radar scope (PPI) ----------
export function radar() {
  const S = 460, C = 230, R = 168;
  let bear = "";
  for (let a = 0; a < 360; a += 5) {
    const major = a % 30 === 0;
    const [x0, y0] = P(C, C, a, R + 6), [x1, y1] = P(C, C, a, R + (major ? 20 : a % 10 === 0 ? 14 : 10));
    bear += `<line x1="${f2(x0)}" y1="${f2(y0)}" x2="${f2(x1)}" y2="${f2(y1)}" stroke="#d9d6c8" stroke-opacity=".8" stroke-width="${major ? 2.2 : 1}"/>`;
    if (major) {
      const [tx, ty] = P(C, C, a, R + 32);
      bear += T(String(a).padStart(3, "0"), { size: 12, x: tx, y: ty, anchor: "middle", mid: true, fill: "#d9d6c8", opacity: 0.85, ls: 0.5 });
    }
  }
  let rings = "";
  for (const r of [R / 3, (2 * R) / 3]) rings += `<circle cx="${C}" cy="${C}" r="${f2(r)}" fill="none" stroke="#7dff8c" stroke-opacity=".28" stroke-width="1.2"/>`;
  for (let a = 0; a < 180; a += 30) {
    const [x0, y0] = P(C, C, a, R), [x1, y1] = P(C, C, a + 180, R);
    rings += `<line x1="${f2(x0)}" y1="${f2(y0)}" x2="${f2(x1)}" y2="${f2(y1)}" stroke="#7dff8c" stroke-opacity="${a % 90 === 0 ? 0.3 : 0.14}" stroke-width="1"/>`;
  }
  const body = svgDoc(S, S, `
 <defs>
  <radialGradient id="scr" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#0f2a14"/><stop offset=".8" stop-color="#071508"/><stop offset="1" stop-color="#020602"/></radialGradient>
  <linearGradient id="bz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c3e3b"/><stop offset=".5" stop-color="#1f201f"/><stop offset="1" stop-color="#0e0f0e"/></linearGradient>
  <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f6f2"/><stop offset=".3" stop-color="#9a9a96"/><stop offset=".5" stop-color="#e2e2de"/><stop offset=".72" stop-color="#6c6c68"/><stop offset="1" stop-color="#d0d0cb"/></linearGradient>
  ${grainFilter("grain", 0.3)}
  <filter id="phos" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="5"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 1  0 0 0 0 .45  0 0 0 .1 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  <filter id="sh" x="-10%" y="-10%" width="130%" height="130%"><feGaussianBlur stdDeviation="7"/><feOffset dx="4" dy="9"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer></filter>
  <filter id="g1"><feGaussianBlur stdDeviation="1.2"/></filter>
  ${screwDefs}
 </defs>
 <rect x="10" y="10" width="${S - 20}" height="${S - 20}" rx="30" filter="url(#sh)"/>
 <rect x="10" y="10" width="${S - 20}" height="${S - 20}" rx="30" fill="url(#bz)"/>
 <rect x="10" y="10" width="${S - 20}" height="${S - 20}" rx="30" fill="#000" filter="url(#grain)"/>
 <rect x="11.5" y="11.5" width="${S - 23}" height="${S - 23}" rx="29" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/>
 ${screw(40, 40, 20)}${screw(S - 40, 40, -64)}${screw(40, S - 40, 52)}${screw(S - 40, S - 40, -8)}
 ${bear}
 <circle cx="${C}" cy="${C}" r="${R + 5}" fill="url(#chrome)"/>
 <circle cx="${C}" cy="${C}" r="${R + 1}" fill="#000"/>
 <circle cx="${C}" cy="${C}" r="${R}" fill="url(#scr)"/>
 <circle cx="${C}" cy="${C}" r="${R}" fill="#000" filter="url(#phos)"/>
 <g filter="url(#g1)">${rings}</g>${rings}
 <circle cx="${C}" cy="${C}" r="3" fill="#9dffaa" opacity=".8"/>`);
  // sweep: a trail of thin wedges fading behind the bright line (pointing up), spun by an animation
  let trail = "";
  const N = 70, span = 75;
  for (let i = 0; i < N; i++) {
    const a1 = -(i * span) / N, a0 = -((i + 1) * span) / N;
    const [x0, y0] = P(C, C, a0, R), [x1, y1] = P(C, C, a1, R);
    const op = 0.5 * Math.pow(1 - i / N, 2.2);
    trail += `<path d="M${C} ${C} L${f2(x0)} ${f2(y0)} A${R} ${R} 0 0 1 ${f2(x1)} ${f2(y1)} Z" fill="#5dff74" opacity="${op.toFixed(3)}"/>`;
  }
  const sweep = svgDoc(S, S, `
 <defs><filter id="g"><feGaussianBlur stdDeviation="2.5"/></filter><clipPath id="c"><circle cx="${C}" cy="${C}" r="${R}"/></clipPath></defs>
 <g clip-path="url(#c)">${trail}
  <line x1="${C}" y1="${C}" x2="${C}" y2="${C - R}" stroke="#b6ffc0" stroke-width="5" filter="url(#g)"/>
  <line x1="${C}" y1="${C}" x2="${C}" y2="${C - R}" stroke="#eaffee" stroke-width="1.6"/>
 </g>`);
  const glass = svgDoc(S, S, `
 <defs>
  <radialGradient id="v" cx="50%" cy="50%" r="50%"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  <linearGradient id="gl" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="c"><circle cx="${C}" cy="${C}" r="${R}"/></clipPath>
 </defs>
 <g clip-path="url(#c)">
  <circle cx="${C}" cy="${C}" r="${R}" fill="url(#v)"/>
  <path d="M${C - R} ${C - 10} A${R} ${R} 0 0 1 ${C + R * 0.5} ${C - R * 0.87} Q${C - 20} ${C - 80} ${C - R} ${C - 10} Z" fill="url(#gl)"/>
  <path d="M${C - R + 16} ${C - 24} A${R - 16} ${R - 16} 0 0 1 ${C - 24} ${C - R + 16}" stroke="#fff" stroke-opacity=".4" stroke-width="2" fill="none" stroke-linecap="round"/>
 </g>`);
  return { body, sweep, glass, C, R, S };
}

// ---------- big red mushroom pushbutton with hazard collar ----------
export function mushroom({ color = "#c4231b" } = {}) {
  const S = 260, C = 130;
  return svgDoc(S, S, `
 <defs>
  <pattern id="haz" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="26" height="26" fill="#f2c214"/><rect width="13" height="26" fill="#151515"/></pattern>
  <radialGradient id="dome" cx="40%" cy="32%" r="75%"><stop offset="0" stop-color="#ff8a74"/><stop offset=".25" stop-color="#ec3b2c"/><stop offset=".7" stop-color="${color}"/><stop offset="1" stop-color="#4c0805"/></radialGradient>
  <radialGradient id="ring" cx="50%" cy="50%" r="50%"><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
  <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f6f2"/><stop offset=".3" stop-color="#9a9a96"/><stop offset=".5" stop-color="#e2e2de"/><stop offset=".72" stop-color="#6c6c68"/><stop offset="1" stop-color="#d0d0cb"/></linearGradient>
  <filter id="sh" x="-20%" y="-20%" width="150%" height="150%"><feGaussianBlur stdDeviation="7"/><feOffset dx="5" dy="11"/><feComponentTransfer><feFuncA type="linear" slope=".6"/></feComponentTransfer></filter>
  <filter id="bl"><feGaussianBlur stdDeviation="4"/></filter>
  ${grainFilter("grain", 0.25)}
 </defs>
 <circle cx="${C}" cy="${C}" r="118" filter="url(#sh)"/>
 <circle cx="${C}" cy="${C}" r="118" fill="url(#haz)"/>
 <circle cx="${C}" cy="${C}" r="118" fill="#000" filter="url(#grain)"/>
 <circle cx="${C}" cy="${C}" r="118" fill="url(#ring)"/>
 <circle cx="${C}" cy="${C}" r="117" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="2"/>
 <circle cx="${C}" cy="${C}" r="84" fill="url(#chrome)"/>
 <circle cx="${C}" cy="${C}" r="78" fill="#111"/>
 <circle cx="${C + 4}" cy="${C + 9}" r="74" fill="#000" opacity=".7" filter="url(#bl)"/>
 <circle cx="${C}" cy="${C}" r="72" fill="url(#dome)"/>
 <circle cx="${C}" cy="${C}" r="72" fill="#000" filter="url(#grain)" opacity=".6"/>
 <ellipse cx="${C - 22}" cy="${C - 30}" rx="34" ry="20" transform="rotate(-30 ${C - 22} ${C - 30})" fill="#fff" opacity=".42" filter="url(#bl)"/>
 <ellipse cx="${C - 26}" cy="${C - 34}" rx="14" ry="7" transform="rotate(-30 ${C - 26} ${C - 34})" fill="#fff" opacity=".7"/>
 <path d="M${C + 40} ${C + 50} A64 64 0 0 0 ${C + 60} ${C + 18}" stroke="#ffb3a6" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>`);
}

// ---------- chicken-head selector knob (points up at 0 deg) ----------
export function chickenHead() {
  const S = 220, C = 110;
  return svgDoc(S, S, `
 <defs>
  <radialGradient id="sk" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#4a4a47"/><stop offset=".6" stop-color="#1b1b1a"/><stop offset="1" stop-color="#0a0a0a"/></radialGradient>
  <linearGradient id="hd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b0b0b"/><stop offset=".35" stop-color="#4b4b48"/><stop offset=".5" stop-color="#2a2a28"/><stop offset="1" stop-color="#080808"/></linearGradient>
  <filter id="sh" x="-30%" y="-30%" width="170%" height="170%"><feGaussianBlur stdDeviation="5"/><feOffset dx="5" dy="10"/><feComponentTransfer><feFuncA type="linear" slope=".6"/></feComponentTransfer></filter>
  <filter id="bl"><feGaussianBlur stdDeviation="1.5"/></filter>
 </defs>
 <circle cx="${C}" cy="${C}" r="56" filter="url(#sh)"/>
 <circle cx="${C}" cy="${C}" r="56" fill="url(#sk)"/>
 <circle cx="${C}" cy="${C}" r="56" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="2.4 2.4" opacity=".7"/>
 <circle cx="${C}" cy="${C}" r="54" fill="none" stroke="#fff" stroke-opacity=".12"/>
 <path d="M${C} ${C - 98} C${C + 14} ${C - 98} ${C + 26} ${C - 40} ${C + 30} ${C + 4} C${C + 34} ${C + 48} ${C + 22} ${C + 70} ${C} ${C + 70} C${C - 22} ${C + 70} ${C - 34} ${C + 48} ${C - 30} ${C + 4} C${C - 26} ${C - 40} ${C - 14} ${C - 98} ${C} ${C - 98} Z" filter="url(#sh)"/>
 <path d="M${C} ${C - 98} C${C + 14} ${C - 98} ${C + 26} ${C - 40} ${C + 30} ${C + 4} C${C + 34} ${C + 48} ${C + 22} ${C + 70} ${C} ${C + 70} C${C - 22} ${C + 70} ${C - 34} ${C + 48} ${C - 30} ${C + 4} C${C - 26} ${C - 40} ${C - 14} ${C - 98} ${C} ${C - 98} Z" fill="url(#hd)"/>
 <path d="M${C - 12} ${C - 70} C${C - 18} ${C - 30} ${C - 22} ${C + 20} ${C - 14} ${C + 52}" stroke="#fff" stroke-opacity=".22" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#bl)"/>
 <path d="M${C} ${C - 92} V${C - 30}" stroke="#f1efe2" stroke-width="4" stroke-linecap="round"/>
 <circle cx="${C}" cy="${C + 30}" r="9" fill="#151515" stroke="#3a3a38"/>
 <circle cx="${C - 2}" cy="${C + 28}" r="3" fill="#777" opacity=".6"/>`);
}

// ---------- Dymo embossed tape (stretches to any width) ----------
export function dymo(color = "#121212") {
  return svgDoc(300, 50, `
 <defs>
  <linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".12" stop-color="#fff" stop-opacity=".04"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
 </defs>
 <rect width="300" height="50" rx="2" fill="${color}"/>
 <rect width="300" height="50" rx="2" fill="url(#t)"/>
 <path d="M0 4.5 H300 M0 45.5 H300" stroke="#fff" stroke-opacity=".08" stroke-width="1"/>`, ` preserveAspectRatio="none"`);
}

/** A soft glowing dot for the radar (a person, a car…). */
export function blip(color = "#c8ffcf") {
  return svgDoc(60, 60, `
 <defs><radialGradient id="b"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${color}"/><stop offset=".55" stop-color="#3dff5c" stop-opacity=".45"/><stop offset="1" stop-color="#3dff5c" stop-opacity="0"/></radialGradient></defs>
 <circle cx="30" cy="30" r="30" fill="url(#b)"/>`);
}
