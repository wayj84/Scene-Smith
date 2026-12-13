/**
 * Crop to content: finds the part of a picture that isn't see-through and works out the crop (in % of the layer)
 * that hides the empty edges, given how the layer shows the picture (fit and position).
 */
import { originOf } from "./style";

export interface ContentBox {
  /** The picture's own size, px. */
  iw: number;
  ih: number;
  /** The visible part, px from the picture's top-left corner (x1, y1 exclusive). */
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** The visible part of RGBA pixels (alpha above `threshold`), or null when every pixel is see-through. */
export function alphaBounds(data: Uint8ClampedArray, w: number, h: number, threshold = 8): { x0: number; y0: number; x1: number; y1: number } | null {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    const row = y * w * 4;
    for (let x = 0; x < w; x++) {
      if (data[row + x * 4 + 3] > threshold) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        y1 = y;
      }
    }
  }
  return x1 < 0 ? null : { x0, y0, x1: x1 + 1, y1: y1 + 1 };
}

/** Loads a picture and measures its visible part. Rejects when it can't be read (another site without CORS). */
export async function contentBox(url: string, maxSide = 1024): Promise<ContentBox | null> {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.decoding = "async";
  await new Promise<void>((ok, fail) => {
    img.onload = () => ok();
    img.onerror = () => fail(new Error("The picture couldn't be loaded"));
    img.src = url;
  });
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return null;
  // Big pictures are measured at a smaller size: plenty for a crop in % of the layer.
  const k = Math.min(1, maxSide / Math.max(iw, ih));
  const w = Math.max(1, Math.round(iw * k));
  const h = Math.max(1, Math.round(ih * k));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  let data: Uint8ClampedArray;
  try {
    data = ctx.getImageData(0, 0, w, h).data;
  } catch {
    throw new Error("This picture is on another site that doesn't let pages read it; upload it to Home Assistant first");
  }
  const b = alphaBounds(data, w, h);
  if (!b) return null;
  return { iw, ih, x0: b.x0 / k, y0: b.y0 / k, x1: Math.min(iw, b.x1 / k), y1: Math.min(ih, b.y1 / k) };
}

/** The crop (% hidden from each edge of a W × H layer) that leaves only the picture's visible part. */
export function cropToContent(
  box: ContentBox,
  W: number,
  H: number,
  fit: "contain" | "cover" | "stretch" | undefined = "contain",
  position?: string,
): { top?: number; right?: number; bottom?: number; left?: number } {
  let sx: number, sy: number;
  if (fit === "stretch") {
    sx = W / box.iw;
    sy = H / box.ih;
  } else {
    const s = fit === "cover" ? Math.max(W / box.iw, H / box.ih) : Math.min(W / box.iw, H / box.ih);
    sx = s;
    sy = s;
  }
  const p = originOf(position);
  const ox = (W - box.iw * sx) * (p.x / 100);
  const oy = (H - box.ih * sy) * (p.y / 100);
  const pct = (v: number, of: number) => Math.round(Math.max(0, Math.min(99, (v / (of || 1)) * 100)) * 10) / 10;
  const out = {
    left: pct(ox + box.x0 * sx, W),
    top: pct(oy + box.y0 * sy, H),
    right: pct(W - (ox + box.x1 * sx), W),
    bottom: pct(H - (oy + box.y1 * sy), H),
  };
  for (const k of Object.keys(out) as (keyof typeof out)[]) if (!out[k]) delete out[k];
  return out;
}
