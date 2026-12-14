import type { LayerCardConfig, LayerConfig } from "./types";

const POS = new Set(["x", "y"]);
const SIZE = new Set(["x", "y", "width", "height"]);

function nameOf(l: LayerConfig | undefined): string {
  if (!l) return "layer";
  return l.name || (l.text ? "Text" : l.picture ? "Picture" : l.shape ? "Shape" : l.control ? "Control" : l.folder ? "Folder" : l.card?.type?.replace(/^custom:/, "") || "Layer");
}

const WORDS: Record<string, string> = {
  opacity: "opacity",
  effects: "effects",
  text: "text",
  picture: "picture",
  shape: "shape",
  rotation: "rotation",
  hidden: "visibility",
  locked: "lock",
  overrides: "states",
  visibility: "conditions",
  background: "background",
  background_gradient: "background",
  blend_mode: "blend mode",
  control: "control",
  card: "card settings",
  animation: "animation",
  transition: "transition",
  mask: "mask",
  radius: "corners",
  name: "name",
  parent: "folder",
  clip_to_below: "clipping",
  tap_action: "tap action",
};

/** A short name for what changed between two versions of the card, for the History list. */
export function describeChange(a: LayerCardConfig, b: LayerCardConfig): string {
  const la = a.layers ?? [];
  const lb = b.layers ?? [];
  if (lb.length > la.length) {
    const n = lb.length - la.length;
    const same = (o: LayerConfig, l: LayerConfig) => (o.id && o.id === l.id) || (!o.id && !l.id && o.name === l.name);
    const fresh = lb.filter((l) => !la.some((o) => same(o, l)));
    return n === 1 ? `Add ${nameOf(fresh[0] ?? lb[lb.length - 1])}` : `Add ${n} layers`;
  }
  if (lb.length < la.length) {
    const n = la.length - lb.length;
    const same = (o: LayerConfig, l: LayerConfig) => (o.id && o.id === l.id) || (!o.id && !l.id && o.name === l.name);
    const gone = la.filter((l) => !lb.some((o) => same(o, l)));
    return n === 1 ? `Delete ${nameOf(gone[0])}` : `Delete ${n} layers`;
  }
  const changed: number[] = [];
  for (let i = 0; i < lb.length; i++) if (JSON.stringify(la[i]) !== JSON.stringify(lb[i])) changed.push(i);
  if (changed.length > 1) {
    const sa = new Set(la.map((l) => JSON.stringify(l)));
    if (lb.every((l) => sa.has(JSON.stringify(l)))) return "Change layer order";
  }
  if (changed.length) {
    const keys = new Set<string>();
    for (const i of changed) {
      const x = la[i] as unknown as Record<string, unknown>;
      const y = lb[i] as unknown as Record<string, unknown>;
      for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) if (JSON.stringify(x[k]) !== JSON.stringify(y[k])) keys.add(k);
    }
    const who = changed.length === 1 ? nameOf(lb[changed[0]]) : `${changed.length} layers`;
    const ks = [...keys];
    if (ks.every((k) => POS.has(k))) return `Move ${who}`;
    if (ks.every((k) => SIZE.has(k))) return `Resize ${who}`;
    if (ks.length === 1 && ks[0] === "rotation") return `Rotate ${who}`;
    if (ks.length === 1 && ks[0] === "name") return `Rename ${who}`;
    const words = [...new Set(ks.map((k) => WORDS[k] ?? k.replace(/_/g, " ")))].slice(0, 3);
    return `${who}: ${words.join(", ")}`;
  }
  const ca = a as unknown as Record<string, unknown>;
  const cb = b as unknown as Record<string, unknown>;
  const cardKeys = [...new Set([...Object.keys(ca), ...Object.keys(cb)])].filter((k) => k !== "layers" && JSON.stringify(ca[k]) !== JSON.stringify(cb[k]));
  return cardKeys.length ? `Card: ${cardKeys.slice(0, 3).map((k) => k.replace(/_/g, " ")).join(", ")}` : "Change";
}
