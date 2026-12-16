import { it, expect } from "vitest";
import { resolveComponents } from "../src/components";
import type { LayerCardConfig } from "../src/types";
import { mergeVariables } from "../src/components";
import { renameIds, designConfig } from "../src/design";
import { readFileSync } from "node:fs";
import { applyFixes, planOptimise } from "../src/optimise";

it("keeps local placement, maps entities and follows master changes without mutating YAML", () => {
  const c: LayerCardConfig = { type:"custom:layer-card", variables:{accent:"#c00"}, layers:[
    { id:"src", shape:{type:"rectangle"}, links:{fill:"accent"}, entity:"light.one", x:20, width:30 },
    { shape:{type:"ellipse"}, x:50, instance:{source:"src",entities:{"light.one":"light.two"}} },
  ] };
  const copy = resolveComponents(c).layers[1];
  expect(copy).toMatchObject({x:50,width:30,entity:"light.two",shape:{type:"rectangle",fill:"#c00"}});
  expect(c.layers[0].shape?.fill).toBeUndefined();
  c.layers[0].width = 48;
  expect(resolveComponents(c).layers[1].width).toBe(48);
  expect(resolveComponents({...c,layers:[copy]}).layers[0]).toEqual(copy);
});


it("imports another component pack without cross-linking IDs, colours or entities", () => {
  const file = JSON.parse(readFileSync("templates/studio-pulse.json","utf8"));
  const base = designConfig(file, {}, {});
  const copy = designConfig(file, {"media_player.deck":"media_player.room"}, {});
  base.variables!.accent = "#111111";
  const merged = mergeVariables(base, copy);
  const layers = renameIds(merged.layers, new Set(["pulse","echo","pulse-2"]));
  expect(layers[2].instance?.source).toBe("pulse-3");
  expect(layers[1].timeline?.entity).toBe("media_player.room");
  expect(layers[1].links?.fill).toBe("accent-2");
  expect(merged.variables?.accent).toBe("#111111");
  expect(resolveComponents({...merged,layers}).layers[2].shape?.fill).toBe("#63e3c5");
});

it("optimisation keeps trigger and frames and only changes looping by opt-in", () => {
  const cfg: LayerCardConfig = {type:"custom:layer-card", layers:[{shape:{type:"ellipse"}, timeline:{
    trigger:"tap", loop:true, frames:[{at:0},{at:100}]}}]};
  const fix = planOptimise(cfg,()=>undefined).find(f=>f.kind==="timeline")!;
  expect(fix.on).toBe(false);
  expect(applyFixes(cfg,[fix]).layers[0].timeline).toEqual({...cfg.layers[0].timeline,loop:false});
  expect(cfg.layers[0].timeline?.loop).toBe(true);
});

it("keeps the original width when a colour is bound as a length", () => {
  const config = resolveComponents({ type: "custom:layer-card", variables: { accent: "#c00" },
    layers: [{ width: 30, links: { width: "accent" } }] });
  expect(config.layers[0].width).toBe(30);
});
