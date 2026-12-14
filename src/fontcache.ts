/**
 * Offline fonts: the Google Fonts a card uses are kept in this browser (IndexedDB, which also works on plain
 * http where the Cache API doesn't), so text keeps its font when the device has no internet. Only the Latin
 * subsets are kept, which is what dashboards use, a few hundred kB per font.
 */
const DB = "layer-card-fonts";
const STORE = "fonts";

interface Face {
  url: string;
  weight: string;
  style: string;
  range?: string;
}
interface Saved {
  name: string;
  t: number;
  faces: (Omit<Face, "url"> & { data: ArrayBuffer })[];
}

let dbp: Promise<IDBDatabase | undefined> | undefined;
function db(): Promise<IDBDatabase | undefined> {
  if (dbp) return dbp;
  dbp = new Promise((res) => {
    try {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "name" });
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(undefined);
    } catch {
      res(undefined);
    }
  });
  return dbp;
}

async function read(name: string): Promise<Saved | undefined> {
  const d = await db();
  if (!d) return undefined;
  return new Promise((res) => {
    try {
      const r = d.transaction(STORE).objectStore(STORE).get(name);
      r.onsuccess = () => res(r.result as Saved | undefined);
      r.onerror = () => res(undefined);
    } catch {
      res(undefined);
    }
  });
}

async function write(s: Saved): Promise<void> {
  const d = await db();
  if (!d) return;
  await new Promise<void>((res) => {
    try {
      const tx = d.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(s);
      tx.oncomplete = () => res();
      tx.onerror = () => res();
    } catch {
      res();
    }
  });
}

/** The Latin @font-face rules in a Google Fonts stylesheet. */
export function parseFaces(css: string): Face[] {
  const out: Face[] = [];
  const re = /(?:\/\*\s*([\w-]+)\s*\*\/\s*)?@font-face\s*{([^}]*)}/g;
  for (const m of css.matchAll(re)) {
    const subset = m[1];
    if (subset && subset !== "latin" && subset !== "latin-ext") continue;
    const body = m[2];
    const url = /src:\s*url\(([^)]+)\)/.exec(body)?.[1]?.replace(/^['"]|['"]$/g, "");
    if (!url) continue;
    out.push({
      url,
      weight: /font-weight:\s*([^;]+)/.exec(body)?.[1].trim() ?? "400",
      style: /font-style:\s*([^;]+)/.exec(body)?.[1].trim() ?? "normal",
      range: /unicode-range:\s*([^;]+)/.exec(body)?.[1].trim(),
    });
  }
  return out;
}

function install(s: Saved): void {
  for (const f of s.faces) {
    try {
      const face = new FontFace(s.name, f.data, { weight: f.weight, style: f.style, ...(f.range ? { unicodeRange: f.range } : {}), display: "swap" });
      document.fonts.add(face);
      void face.load().catch(() => undefined);
    } catch {
      /* a face the browser won't take */
    }
  }
}

const MONTH = 30 * 864e5;

/**
 * Uses the saved copy of a font straight away if there is one, and saves (or refreshes) it from Google in the
 * background when the device is online, from the first of the stylesheet addresses Google answers.
 */
export async function offlineFont(name: string, cssUrls: string[]): Promise<void> {
  if (typeof indexedDB === "undefined" || typeof FontFace === "undefined") return;
  const saved = await read(name);
  if (saved?.faces.length) install(saved);
  if (saved && Date.now() - saved.t < MONTH) return;
  if (typeof navigator !== "undefined" && navigator.onLine === false) return;
  try {
    let css = "";
    for (const u of cssUrls) {
      const r = await fetch(u);
      if (r.ok) {
        css = await r.text();
        break;
      }
    }
    const faces = parseFaces(css);
    if (!faces.length) return;
    const files = new Map<string, Promise<ArrayBuffer>>();
    for (const f of faces) if (!files.has(f.url)) files.set(f.url, fetch(f.url).then((x) => (x.ok ? x.arrayBuffer() : Promise.reject(new Error(String(x.status))))));
    const out: Saved = { name, t: Date.now(), faces: [] };
    for (const f of faces) out.faces.push({ weight: f.weight, style: f.style, range: f.range, data: await files.get(f.url)! });
    await write(out);
  } catch {
    /* offline or blocked: keep what is saved */
  }
}
