import { alphaBounds } from "./trim";
/**
 * Pictures dragged in from anywhere (files from the desktop or another app, pictures and links from a web
 * page, the clipboard) turned into something the editor can add as a picture layer.
 */

/** One thing that was dropped or pasted: a file, or the address of a picture. */
export type Dropped = { kind: "file"; file: File } | { kind: "url"; url: string; name?: string };

const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|bmp|svg|ico|heic|heif|tiff?)$/i;
const LAYERED_EXT = /\.psd$/i;

/** True for a file the editor can do something with: a picture, a Photoshop file or a design file. */
export function usableFile(f: File): boolean {
  return f.type.startsWith("image/") || IMAGE_EXT.test(f.name) || LAYERED_EXT.test(f.name) || /\.json$/i.test(f.name) || f.type === "application/json";
}

/** True when a drag could hold a picture from outside the page (so the drop target lights up). */
export function mayHoldPicture(dt: DataTransfer | null): boolean {
  if (!dt) return false;
  const t = Array.from(dt.types ?? []);
  return t.includes("Files") || t.includes("text/uri-list") || t.includes("text/html") || t.includes("DownloadURL");
}

/** The address looks like a picture, or at least a web address worth trying. */
function okUrl(u: string): boolean {
  return /^(https?:|data:image\/|blob:)/i.test(u) || u.startsWith("/");
}

/** The picture addresses in a bit of HTML (an <img> dragged or copied from a web page). */
export function imgsInHtml(source: string, base?: string): string[] {
  try {
    const doc = new DOMParser().parseFromString(source, "text/html");
    const out: string[] = [];
    doc.querySelectorAll("img").forEach((im) => {
      // srcset's biggest entry is the sharpest copy.
      const set = (im.getAttribute("srcset") ?? "")
        .split(",")
        .map((s) => s.trim().split(/\s+/))
        .filter((p) => p[0])
        .map((p) => ({ u: p[0], w: parseFloat(p[1] ?? "") || 0 }))
        .sort((a, b) => b.w - a.w)[0]?.u;
      const src = im.getAttribute("src") || set;
      const pick = set && /\dw$/.test(im.getAttribute("srcset") ?? "") ? set : src;
      if (!pick) return;
      try {
        out.push(base ? new URL(pick, base).href : pick);
      } catch {
        out.push(pick);
      }
    });
    if (!out.length) {
      // An <svg> copied straight out of a page.
      const svg = doc.querySelector("svg");
      if (svg) {
        if (!svg.getAttribute("xmlns")) svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        out.push(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.outerHTML)}`);
      }
    }
    return out;
  } catch {
    return [];
  }
}

/** A short name for a layer from a file name or an address. */
export function nameFrom(s: string): string {
  if (s.startsWith("data:")) return "Picture";
  try {
    const p = decodeURIComponent(new URL(s, "http://x/").pathname.split("/").filter(Boolean).pop() ?? "");
    const n = p.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
    return n && n.length <= 40 && !/^[\da-f]{16,}$/i.test(n.replace(/\s/g, "")) ? n : "Picture";
  } catch {
    return "Picture";
  }
}

/**
 * Reads what was dropped or pasted. Must run inside the drop or paste event: browsers empty the
 * DataTransfer once the event is over. Files win; otherwise the picture in dragged HTML, then links.
 */
export function readTransfer(dt: DataTransfer | null): Dropped[] {
  if (!dt) return [];
  const files: File[] = [];
  if (dt.files?.length) files.push(...Array.from(dt.files));
  else
    for (const it of Array.from(dt.items ?? []))
      if (it.kind === "file") {
        const f = it.getAsFile();
        if (f) files.push(f);
      }
  const usable = files.filter(usableFile);
  if (usable.length) return usable.map((file) => ({ kind: "file" as const, file }));

  const get = (t: string) => {
    try {
      return dt.getData(t) ?? "";
    } catch {
      return "";
    }
  };
  // Chrome: "image/png:name.png:https://…" for a picture dragged out of a page.
  const dl = /^[\w.+-]+\/[\w.+-]+:([^:]*):(.+)$/.exec(get("DownloadURL"));
  const htmlUrls = imgsInHtml(get("text/html"), location.href).filter(okUrl);
  const uris = get("text/uri-list")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith("#") && okUrl(s));
  const plain = get("text/plain").trim();
  const plainUrl = /^\S+$/.test(plain) && okUrl(plain) ? [plain] : [];
  // A picture inside a link: the <img> is the picture, the link usually goes to a page.
  const urls = htmlUrls.length ? htmlUrls : dl ? [dl[2]] : uris.length ? uris : plainUrl;
  const seen = new Set<string>();
  return urls
    .filter((u) => !seen.has(u) && !!seen.add(u))
    .slice(0, 20)
    .map((url) => ({ kind: "url" as const, url, name: dl && url === dl[2] && dl[1] ? nameFrom(dl[1]) : nameFrom(url) }));
}

/** Home Assistant's picture upload takes only these, and at most 10 MB. */
const HA_TYPES = new Set(["image/png", "image/jpeg", "image/gif"]);
const HA_MAX = 10 * 1024 * 1024;
/** Bigger than this on a side is more than any dashboard needs. */
const MAX_SIDE = 4096;

export interface Prepared {
  file: File;
  width: number;
  height: number;
  /** See-through edges were cut off. */
  trimmed?: boolean;
}

/** The picture drawn without its see-through edges, or nothing when there are none (or it is all see-through). */
function trimmed(im: HTMLImageElement, w: number, h: number, svg: boolean): { canvas: HTMLCanvasElement; width: number; height: number } | undefined {
  const k = Math.min(svg ? 2 : 1, MAX_SIDE / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * k));
  c.height = Math.max(1, Math.round(h * k));
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(im, 0, 0, c.width, c.height);
  let b;
  try {
    b = alphaBounds(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
  } catch {
    return undefined;
  }
  if (!b) return undefined;
  const bw = b.x1 - b.x0;
  const bh = b.y1 - b.y0;
  // Nothing worth cutting: a pixel or two of edge.
  if (bw >= c.width - 2 && bh >= c.height - 2) return undefined;
  const out = document.createElement("canvas");
  out.width = bw;
  out.height = bh;
  out.getContext("2d")!.drawImage(c, b.x0, b.y0, bw, bh, 0, 0, bw, bh);
  return { canvas: out, width: bw / (svg ? 2 : 1), height: bh / (svg ? 2 : 1) };
}

function decode(blob: Blob): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(blob);
  return new Promise<HTMLImageElement>((ok, bad) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = () => bad(new Error("This browser can't open that picture"));
    im.src = url;
  }).finally(() => setTimeout(() => URL.revokeObjectURL(url), 0));
}

const canvasBlob = (c: HTMLCanvasElement, type: string, q?: number) =>
  new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error("Couldn't convert the picture"))), type, q));

/**
 * Makes a picture Home Assistant will take: WebP, AVIF, SVG, BMP and the like become PNG (JPEG if that is
 * still too big), and very large pictures are made smaller. GIFs are kept as they are, so they still move.
 */
export async function prepareForUpload(file: File, opts: { trim?: boolean } = {}): Promise<Prepared> {
  let type = file.type || (/\.svg$/i.test(file.name) ? "image/svg+xml" : "");
  let blob: Blob = file;
  if (type === "image/svg+xml" && !file.type) blob = new Blob([await file.text()], { type });
  const im = await decode(blob);
  // An SVG with no size of its own draws at 300 × 150; give it something sensible.
  let w = im.naturalWidth || 512;
  let h = im.naturalHeight || 512;
  const svg = type === "image/svg+xml";
  // See-through edges are cut off, so the layer's box hugs what shows. GIFs (they may move) and JPEGs (never see-through) are left.
  if (opts.trim && type !== "image/gif" && type !== "image/jpeg") {
    const t = trimmed(im, w, h, svg);
    if (t) {
      let out = await canvasBlob(t.canvas, "image/png");
      if (out.size > HA_MAX) {
        const k = Math.sqrt(HA_MAX / out.size) * 0.9;
        const c2 = document.createElement("canvas");
        c2.width = Math.max(1, Math.round(t.canvas.width * k));
        c2.height = Math.max(1, Math.round(t.canvas.height * k));
        c2.getContext("2d")!.drawImage(t.canvas, 0, 0, c2.width, c2.height);
        out = await canvasBlob(c2, "image/png");
      }
      if (out.size <= HA_MAX) {
        const base = file.name.replace(/\.[^.]+$/, "") || "picture";
        return { file: new File([out], `${base}.png`, { type: "image/png" }), width: t.width, height: t.height, trimmed: true };
      }
    }
  }
  if (HA_TYPES.has(type) && file.size <= HA_MAX && Math.max(w, h) <= MAX_SIDE) return { file, width: w, height: h };
  if (type === "image/gif" && file.size <= HA_MAX) return { file, width: w, height: h };
  // SVGs are drawn at twice their size so they stay sharp; everything is kept under MAX_SIDE.
  const k = Math.min(svg ? 2 : 1, MAX_SIDE / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * k));
  c.height = Math.max(1, Math.round(h * k));
  c.getContext("2d")!.drawImage(im, 0, 0, c.width, c.height);
  let out = await canvasBlob(c, "image/png");
  type = "image/png";
  if (out.size > HA_MAX) {
    out = await canvasBlob(c, "image/jpeg", 0.9);
    type = "image/jpeg";
  }
  if (out.size > HA_MAX) throw new Error("That picture is too big, even made smaller");
  const base = file.name.replace(/\.[^.]+$/, "") || "picture";
  w = c.width / (svg ? 2 : 1);
  h = c.height / (svg ? 2 : 1);
  return { file: new File([out], `${base}.${type === "image/png" ? "png" : "jpg"}`, { type }), width: w, height: h };
}

/**
 * Downloads a picture from an address so it can be kept on Home Assistant. Fails when the site doesn't
 * allow it (most sites don't let other pages read their pictures); the caller then links to it instead.
 */
export async function fetchPicture(url: string, name = "picture"): Promise<File> {
  const r = await fetch(url, url.startsWith("http") ? { mode: "cors", credentials: "omit" } : undefined);
  if (!r.ok) throw new Error(`${r.status}`);
  const b = await r.blob();
  const type = b.type || (/\.svg(\?|$)/i.test(url) ? "image/svg+xml" : "");
  if (!type.startsWith("image/")) throw new Error("not a picture");
  const ext = type.split("/")[1]?.replace("svg+xml", "svg").replace("jpeg", "jpg") ?? "png";
  return new File([b], `${name.replace(/[^\w -]+/g, "").trim() || "picture"}.${ext}`, { type });
}

/** The picture's size, or undefined if it can't be loaded. */
export function pictureSize(url: string): Promise<{ width: number; height: number } | undefined> {
  return new Promise((ok) => {
    const im = new Image();
    const t = setTimeout(() => ok(undefined), 8000);
    im.onload = () => {
      clearTimeout(t);
      ok(im.naturalWidth ? { width: im.naturalWidth, height: im.naturalHeight } : undefined);
    };
    im.onerror = () => {
      clearTimeout(t);
      ok(undefined);
    };
    im.src = url;
  });
}

/** Already served by Home Assistant (or by this page): link it as it is. */
export function isLocal(url: string): boolean {
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  try {
    return new URL(url).origin === location.origin;
  } catch {
    return false;
  }
}

/** A picture served by this Home Assistant, as a path, so it still works from another address (such as remote access). */
export function localPath(url: string): string {
  if (url.startsWith("/")) return url;
  try {
    const u = new URL(url);
    return u.pathname + u.search;
  } catch {
    return url;
  }
}

/** Where a picture goes on the canvas, in %: as big as fits in 60 % of it, centred on the drop point. */
export function placePicture(
  size: { width: number; height: number } | undefined,
  canvas: { width: number; height: number },
  at?: { x: number; y: number },
): { x: number; y: number; width: number; height: number } {
  const cw = canvas.width || 1000;
  const ch = canvas.height || 600;
  const nw = size?.width || cw * 0.4;
  const nh = size?.height || ch * 0.5;
  const k = Math.min((cw * 0.6) / nw, (ch * 0.6) / nh, 1);
  const w = (nw * k * 100) / cw;
  const h = (nh * k * 100) / ch;
  const cx = at ? at.x : 50;
  const cy = at ? at.y : 50;
  const r = (n: number) => Math.round(n * 100) / 100;
  return {
    x: r(Math.max(0, Math.min(100 - w, cx - w / 2))),
    y: r(Math.max(0, Math.min(100 - h, cy - h / 2))),
    width: r(w),
    height: r(h),
  };
}
