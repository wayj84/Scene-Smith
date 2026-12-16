/** Recovery is local to a browser, Home Assistant user and dashboard view. */
export interface Draft { json: string; t: number }
const STORAGE = "layer-card-drafts";
const WEEK = 7 * 864e5;

function fingerprint(src: string): string {
  let h = 5381;
  for (let i = 0; i < src.length; i++) h = ((h * 33) ^ src.charCodeAt(i)) >>> 0;
  return `${h.toString(36)}-${src.length}`;
}

function read(): Record<string, Draft> {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE) ?? "{}");
    return Object.fromEntries(Object.entries(all).filter(([, value]) => {
      const d = value as Draft;
      return typeof d?.json === "string" && Number.isFinite(d.t) && Date.now() - d.t < WEEK;
    })) as Record<string, Draft>;
  } catch {
    return {};
  }
}

function write(all: Record<string, Draft>): void {
  try {
    const newest = Object.entries(all).sort((a,b) => b[1].t - a[1].t).slice(0,5);
    localStorage.setItem(STORAGE, JSON.stringify(Object.fromEntries(newest)));
  } catch {
    // Editing must still work if storage is unavailable or full.
  }
}

export class CardDrafts {
  private key: string;
  private legacy: string;

  constructor(private original: string, path: string, user: string) {
    // The original JSON includes draft_id when supplied for duplicate cards.
    this.legacy = fingerprint(original);
    this.key = JSON.stringify([path, user, this.legacy]);
  }

  offer(current: string): Draft | null {
    const all = read();
    const draft = all[this.key] ?? all[this.legacy];
    if (!draft || draft.json === current || draft.json === this.original) return null;
    try {
      return Array.isArray(JSON.parse(draft.json)?.layers) ? draft : null;
    } catch {
      return null;
    }
  }

  save(json: string): void {
    const all = read();
    delete all[this.legacy];
    if (json === this.original) delete all[this.key];
    else all[this.key] = { json, t: Date.now() };
    write(all);
  }

  discard(): void {
    this.save(this.original);
  }
}
