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
