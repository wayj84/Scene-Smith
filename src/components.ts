import { toCssLength } from "./units";
import type { LayerCardConfig, LayerConfig } from "./types";
import { replaceEntities } from "./design";

export const fields = ["background", "color", "opacity", "radius", "rotation", "font", "width", "height", "x", "y", "fill"] as const;
export type Field = typeof fields[number];
export type Variables = Record<string, string | number>;
export interface Instance {
  source: string;
  entities?: Record<string, string>;
  local?: (keyof LayerConfig)[];
}

const localKeys: (keyof LayerConfig)[] = [
  "id", "name", "parent", "locked", "x", "y", "hidden", "constraints", "instance", "layouts", "scenes",
];

function bind(layer: LayerConfig, variables: Variables): LayerConfig {
  if (!layer.links) return layer;
  const result = { ...layer };
  for (const field of fields) {
    const name = layer.links[field];
    if (!name || !Object.prototype.hasOwnProperty.call(variables, name)) continue;
    const value = variables[name];
    if (typeof value !== "string" && typeof value !== "number") continue;
    if (["x", "y", "width", "height"].includes(field)) {
      // An incompatible variable should leave the layer's original dimensions intact.
      try { toCssLength(value); } catch { continue; }
    }
    if (field === "fill") {
      if (result.shape) result.shape = { ...result.shape, fill: String(value) };
    } else if (field === "rotation" || field === "opacity") {
      if (Number.isFinite(Number(value))) result[field] = Number(value);
    } else Object.assign(result, { [field]: value });
  }
  return result;
}

/** Materialize the ordinary layer properties too, so detaching or removing a source keeps the last design. */
export function resolveComponents(config: LayerCardConfig): LayerCardConfig {
  if (!config.layers.some(l => l?.links || l?.instance)) return config;
  const variables = config.variables ?? {};
  const masters = new Map(config.layers.filter(l => l?.id && !l.instance && !l.folder && !l.share).map(l => [l.id, l]));
  const layers = config.layers.map(layer => {
    const link = layer.instance;
    if (!link) return bind(layer, variables);
    const source = masters.get(link.source);
    if (!source) return layer;
    const mapped = replaceEntities(source, link.entities ?? {});
    const merged = { ...mapped };
    for (const key of [...localKeys, ...(link.local ?? [])]) {
      if (Object.prototype.hasOwnProperty.call(layer, key)) Object.assign(merged, { [key]: layer[key] });
      else delete merged[key];
    }
    return bind(merged, variables);
  });
  return { ...config, layers };
}

/** Adding a pack must not change the receiving card's palette. */
export function mergeVariables(base: LayerCardConfig, incoming: LayerCardConfig): LayerCardConfig {
  if (!incoming.variables) return { ...incoming, variables: base.variables };
  const variables = { ...base.variables };
  const remap = new Map<string,string>();
  for (const [key, value] of Object.entries(incoming.variables)) {
    let name = key, suffix = 2;
    while (Object.prototype.hasOwnProperty.call(variables, name) && variables[name] !== value) name = key + "-" + suffix++;
    variables[name] = value;
    remap.set(key,name);
  }
  const layers = incoming.layers.map(l => !l.links ? l : {
    ...l, links:Object.fromEntries(Object.entries(l.links).map(([k,v]) => [k,remap.get(v) ?? v])),
  });
  return { ...incoming, layers, variables };
}
