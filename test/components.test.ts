import { it, expect } from "vitest";
import { resolveComponents } from "../src/components";
import type { LayerCardConfig } from "../src/types";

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
