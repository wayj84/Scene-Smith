/**
 * Background removal for picture layers, all in the browser:
 * - "auto": an AI cut-out model (BiRefNet lite or MODNet, run by Transformers.js). The library and the model
 *   download the first time they are used; the browser keeps them after that.
 * - "colour": takes out one colour (a plain studio or screenshot background). Instant and works offline.
 */

/** Transformers.js (Apache-2.0), loaded only when an AI cut-out is asked for. */
export const BG_LIB = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";

export type BgMethod = "best" | "people" | "colour";

/** The AI models: both have permissive licences (BiRefNet MIT, MODNet Apache-2.0). */
export const BG_MODELS: Record<Exclude<BgMethod, "colour">, { id: string; dtype: string; size: string; label: string; note: string }> = {
  best: {
    id: "onnx-community/BiRefNet_lite-ONNX",
    dtype: "fp16",
    size: "115 MB",
    label: "Auto: anything",
    note: "Best for objects, devices, furniture, logos and people. Downloads 115 MB once.",
  },
  people: {
    id: "Xenova/modnet",
    dtype: "fp32",
    size: "26 MB",
    label: "Auto: people and pets",
    note: "Fast portrait cut-out. Downloads 26 MB once.",
  },
};

export interface ColourOptions {
  /** 0 to 100: how far from the colour still counts as background. */
  tolerance: number;
  /** Only background touching the edges (keeps the same colour inside the subject). */
  edgesOnly: boolean;
  /** The colour to take out; the most common edge colour when not given. */
  colour?: [number, number, number];
  /** 0 to 100: soft edge width, in the same units as tolerance. */
  softness?: number;
}

/** The most common colour around the picture's edge, in coarse buckets, averaged inside the winning bucket. */
export function edgeColour(data: Uint8ClampedArray, w: number, h: number): [number, number, number] {
  const buckets = new Map<number, { n: number; r: number; g: number; b: number }>();
  const add = (x: number, y: number) => {
    const i = (y * w + x) * 4;
    if (data[i + 3] < 128) return;
    const key = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4);
    const b = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    b.n++;
    b.r += data[i];
    b.g += data[i + 1];
    b.b += data[i + 2];
    buckets.set(key, b);
  };
  for (let x = 0; x < w; x++) {
    add(x, 0);
    add(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    add(0, y);
    add(w - 1, y);
  }
  let best: { n: number; r: number; g: number; b: number } | undefined;
  for (const b of buckets.values()) if (!best || b.n > best.n) best = b;
  if (!best) return [255, 255, 255];
  return [Math.round(best.r / best.n), Math.round(best.g / best.n), Math.round(best.b / best.n)];
}

/**
 * Takes a colour out of RGBA pixels, in place. Pixels close to the colour go see-through; a soft band
 * past the tolerance fades out so edges aren't jagged. Returns how many pixels were changed.
 */
export function removeColour(data: Uint8ClampedArray, w: number, h: number, o: ColourOptions): number {
  const [cr, cg, cb] = o.colour ?? edgeColour(data, w, h);
  const tol = (Math.max(0, Math.min(100, o.tolerance)) / 100) * 441.7;
  const soft = ((o.softness ?? 8) / 100) * 441.7;
  const n = w * h;
  const dist = (p: number) => {
    const i = p * 4;
    const dr = data[i] - cr;
    const dg = data[i + 1] - cg;
    const db = data[i + 2] - cb;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };
  /** New alpha for a pixel at distance d: 0 inside the tolerance, ramping up through the soft band. */
  const alpha = (d: number) => (d <= tol ? 0 : soft > 0 && d < tol + soft ? (d - tol) / soft : 1);
  let changed = 0;
  const apply = (p: number, d: number) => {
    const a = alpha(d);
    if (a >= 1) return;
    const i = p * 4 + 3;
    const next = Math.round(data[i] * a);
    if (next !== data[i]) {
      data[i] = next;
      changed++;
    }
  };
  if (!o.edgesOnly) {
    for (let p = 0; p < n; p++) apply(p, dist(p));
    return changed;
  }
  // Flood fill from every edge pixel through background-coloured pixels (soft band included, so the
  // fill reaches the anti-aliased rim but stops at the subject).
  const seen = new Uint8Array(n);
  const stack: number[] = [];
  const push = (p: number) => {
    if (seen[p]) return;
    seen[p] = 1;
    if (dist(p) < tol + soft || data[p * 4 + 3] === 0) stack.push(p);
  };
  for (let x = 0; x < w; x++) {
    push(x);
    push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    push(y * w);
    push(y * w + w - 1);
  }
  while (stack.length) {
    const p = stack.pop()!;
    const d = dist(p);
    apply(p, d);
    // Only spread on from pixels that really are background, not from the soft rim.
    if (d > tol && data[p * 4 + 3] !== 0) continue;
    const x = p % w;
    if (x > 0) push(p - 1);
    if (x < w - 1) push(p + 1);
    if (p >= w) push(p - w);
    if (p < n - w) push(p + w);
  }
  return changed;
}

/** Decodes a picture to a canvas, at most `max` px on its longest side. */
export async function toCanvas(blob: Blob, max = 4096): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(blob);
  try {
    const im = new Image();
    await new Promise<void>((ok, bad) => {
      im.onload = () => ok();
      im.onerror = () => bad(new Error("This browser can't open that picture"));
      im.src = url;
    });
    const w0 = im.naturalWidth || 512;
    const h0 = im.naturalHeight || 512;
    const k = Math.min(1, max / Math.max(w0, h0));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w0 * k));
    c.height = Math.max(1, Math.round(h0 * k));
    c.getContext("2d")!.drawImage(im, 0, 0, c.width, c.height);
    return c;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export const pngOf = (c: HTMLCanvasElement) =>
  new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error("Couldn't save the picture"))), "image/png"));

/** The colour method on a whole picture: returns a PNG with the background see-through. */
export async function cutColour(src: Blob, o: ColourOptions): Promise<Blob> {
  const c = await toCanvas(src);
  const ctx = c.getContext("2d")!;
  const img = ctx.getImageData(0, 0, c.width, c.height);
  removeColour(img.data, c.width, c.height, o);
  ctx.putImageData(img, 0, 0);
  return pngOf(c);
}

type RawImage = { toBlob(type?: string, q?: number): Promise<Blob> };
type Segmenter = (input: string) => Promise<RawImage | RawImage[]>;
type TfLib = {
  pipeline?(task: string, model: string, o: Record<string, unknown>): Promise<Segmenter>;
  env?: { allowLocalModels?: boolean };
};

export interface Progress {
  /** 0 to 100 while downloading, undefined while working. */
  percent?: number;
  text: string;
}

const loaded = new Map<string, Promise<Segmenter>>();

async function lib(): Promise<TfLib> {
  const url = (window as unknown as { __layerCardBgLib?: string }).__layerCardBgLib ?? BG_LIB;
  try {
    const m = (await import(/* @vite-ignore */ /* webpackIgnore: true */ url)) as TfLib & { default?: TfLib };
    return m.pipeline ? m : m.default!;
  } catch {
    throw new Error("Couldn't load the cut-out tool from cdn.jsdelivr.net. Check the internet connection, or use Solid colour.");
  }
}

/** WebGPU is much faster where the browser has it (it needs https). */
async function hasWebGpu(): Promise<boolean> {
  try {
    const gpu = (navigator as unknown as { gpu?: { requestAdapter(): Promise<unknown> } }).gpu;
    return !!gpu && !!(await gpu.requestAdapter());
  } catch {
    return false;
  }
}

/** The AI method: returns a PNG of the picture with its background see-through. */
export async function cutAuto(src: Blob, method: Exclude<BgMethod, "colour">, progress: (p: Progress) => void): Promise<Blob> {
  const m = BG_MODELS[method];
  let seg = loaded.get(m.id);
  if (!seg) {
    seg = (async () => {
      progress({ text: "Loading the cut-out tool…" });
      const tf = await lib();
      if (tf.env) tf.env.allowLocalModels = false;
      const gpu = await hasWebGpu();
      progress({ text: `Downloading the model (${m.size}, only the first time)…`, percent: 0 });
      return tf.pipeline!("background-removal", m.id, {
        dtype: m.dtype,
        device: gpu ? "webgpu" : "wasm",
        progress_callback: (p: { status: string; progress?: number }) => {
          if (p.status === "progress_total" && typeof p.progress === "number")
            progress({ text: `Downloading the model (${m.size}, only the first time)…`, percent: Math.round(p.progress) });
        },
      });
    })();
    loaded.set(m.id, seg);
    seg.catch(() => loaded.delete(m.id));
  }
  let pipe: Segmenter;
  try {
    pipe = await seg;
  } catch (e) {
    const msg = (e as Error).message ?? "";
    throw new Error(/cut-out tool/.test(msg) ? msg : `Couldn't load the model from huggingface.co (${msg || "network error"}).`);
  }
  progress({ text: "Cutting out… (this can take a few seconds, longer on a slow device)" });
  // Big pictures are slow and the model works at about 1 MP anyway; the mask is scaled back up.
  const c = await toCanvas(src, 2048);
  const url = URL.createObjectURL(await pngOf(c));
  try {
    const out = await pipe(url);
    const raw = Array.isArray(out) ? out[0] : out;
    return await raw.toBlob("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Makes a transparent PNG fit Home Assistant's 10 MB upload limit by making it smaller (JPEG would lose the transparency). */
export async function fitPng(png: Blob, limit = 10 * 1024 * 1024): Promise<Blob> {
  let out = png;
  let side = 4096;
  while (out.size > limit && side > 256) {
    side = Math.round(side * 0.7);
    out = await pngOf(await toCanvas(png, side));
  }
  return out;
}
