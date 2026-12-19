import { describe, expect, it } from "vitest";
import { bindingValue, colorAt } from "../src/bind";
import { layerEffects } from "../src/effects";
import { inRule, routeRule } from "../src/layout";
import { computeLayer, transformCss } from "../src/style";
import { pathData, viewBoxOf } from "../src/shape";
import { shapeMask } from "../src/clipmask";
import { planOptimise, applyFixes } from "../src/optimise";
import type { Hass, LayerConfig } from "../src/types";

const temp = (state: string): Hass => ({ states: { "sensor.t": { entity_id: "sensor.t", state, attributes: {} } } });
const steps = [{ below: 20, value: "#3b82c4" }, { below: 26, value: "#2f9e6e" }, { below: 30, value: "#d9822b" }, { value: "#d64545" }];

describe("thresholds and colour scales", () => {
  it("picks the first step the value is under", () => {
    const b = { entity: "sensor.t", thresholds: steps };
    expect(bindingValue(b, "tint", temp("18.5"))).toBe("#3b82c4");
    expect(bindingValue(b, "tint", temp("20"))).toBe("#2f9e6e");
    expect(bindingValue(b, "tint", temp("29.9"))).toBe("#d9822b");
    expect(bindingValue(b, "tint", temp("35"))).toBe("#d64545");
  });
  it("uses the default when the state isn't a number", () => {
    expect(bindingValue({ entity: "sensor.t", thresholds: steps, default: "#888" }, "tint", temp("unavailable"))).toBe("#888");
  });
  it("honours above", () => {
    const b = { entity: "sensor.t", thresholds: [{ above: 10, below: 20, value: 1 }, { value: 0 }] };
    expect(bindingValue(b, "opacity", temp("15"))).toBe(1);
    expect(bindingValue(b, "opacity", temp("5"))).toBe(0);
  });
  it("blends colours between min and max", () => {
    const b = { entity: "sensor.t", min: 10, max: 30, from: "#000000", to: "#ffffff" };
    expect(bindingValue(b, "background", temp("20"))).toBe("#808080");
    expect(bindingValue(b, "background", temp("50"))).toBe("#ffffff");
    expect(colorAt(["#ff0000", "#00ff00", "#0000ff"], 0.5)).toBe("#00ff00");
  });
  it("binds tint, which also works with effects", () => {
    const l: LayerConfig = {
      shape: { type: "rectangle", fill: "#fff" },
      tint: { entity: "sensor.t", thresholds: steps },
      effects: [{ type: "drop_shadow", x: 0, y: 2, blur: 4, color: "#000" }],
    };
    const v = computeLayer(l, 0, temp("27"));
    expect(v.settings.tint).toBe("#d9822b");
    expect(v.effects.map((e) => e.type)).toEqual(["color_overlay", "drop_shadow"]);
    expect(v.style).toMatch(/filter: url\(#lc-fx-0-0\) /);
  });
});

describe("tint with effects", () => {
  it("keeps the tint as a colour overlay at the top of the stack", () => {
    expect(layerEffects({ tint: "red", effects: [{ type: "drop_shadow" }] }).map((e) => e.type)).toEqual(["color_overlay", "drop_shadow"]);
    expect(layerEffects({ effects: [{ type: "drop_shadow" }] }).map((e) => e.type)).toEqual(["drop_shadow"]);
  });
});

describe("backgrounds on layers that aren't cards", () => {
  it("text layers draw their background colour and gradient", () => {
    const v = computeLayer({ text: { content: "21 °C" }, background: "#123456", radius: 12 }, 0, temp("1"));
    expect(v.style).toContain("background: #123456");
    const g = computeLayer({ text: { content: "x" }, background_gradient: { colors: ["red", "blue"] } }, 0, temp("1"));
    expect(g.style).toContain("background: linear-gradient(180deg, red, blue)");
  });
  it("cards keep using the theme variable", () => {
    const v = computeLayer({ card: { type: "tile" }, background: "#123456" }, 0, temp("1"));
    expect(v.style).not.toMatch(/(^|; )background: /);
  });
});

describe("states can change shape, text and picture", () => {
  const l: LayerConfig = {
    shape: { type: "rectangle", fill: "#fff", stroke: "#000", stroke_width: 2 },
    overrides: [{ conditions: [{ condition: "numeric_state", entity: "sensor.t", above: 25 }], set: { shape: { fill: "red" } } }],
  };
  it("merges only what the state gives", () => {
    expect(computeLayer(l, 0, temp("30")).layer.shape).toEqual({ type: "rectangle", fill: "red", stroke: "#000", stroke_width: 2 });
    expect(computeLayer(l, 0, temp("20")).layer).toBe(l);
  });
  it("text content and colour can change; colours can follow an entity", () => {
    const t: LayerConfig = {
      text: { content: "Cold", color: { entity: "sensor.t", thresholds: steps } as unknown as string },
      overrides: [{ conditions: [{ condition: "numeric_state", entity: "sensor.t", above: 25 }], set: { text: { content: "Hot" } } }],
    };
    const v = computeLayer(t, 0, temp("31"));
    expect(v.text).toBe("Hot");
    expect(v.layer.text?.color).toBe("#d64545");
  });
  it("editing a state stores only the differences", () => {
    const routed = routeRule(l, { shape: { type: "rectangle", fill: "blue", stroke: "#000", stroke_width: 2 } }, 0);
    expect(routed.overrides?.[0].set.shape).toEqual({ fill: "blue" });
    expect(inRule({ ...l, overrides: routed.overrides }, 0).shape?.stroke).toBe("#000");
  });
});

describe("auto width text and padding", () => {
  it("marks text with width auto", () => {
    expect(computeLayer({ text: { content: "-10.5 °C" }, width: "auto", height: "32px" }, 0, temp("1")).autoWidth).toBe(true);
    expect(computeLayer({ text: { content: "x", fit: "fit" }, width: "auto" }, 0, temp("1")).autoWidth).toBe(false);
    expect(computeLayer({ card: { type: "tile" }, width: "auto" }, 0, temp("1")).autoWidth).toBe(false);
  });
});

describe("flip", () => {
  it("mirrors after rotation and slant", () => {
    expect(transformCss({ rotation: 90, flip_x: true })).toBe("rotate(90deg) scale(-1, 1)");
    expect(transformCss({ flip_y: true })).toBe("scale(1, -1)");
  });
});

describe("path shapes", () => {
  it("sanitises the path and view box", () => {
    expect(pathData("M0 0 L10 10 Z\"/><script>")).not.toMatch(/[<>"'\/]/);
    expect(pathData("M0 0 L10,10 Z")).toBe("M0 0 L10,10 Z");
    expect(viewBoxOf({ type: "path", view_box: "0 0 400 300" })).toBe("0 0 400 300");
    expect(viewBoxOf({ type: "path", view_box: "0 0 0 300" })).toBe("0 0 100 100");
  });
  it("makes a clipping mask", () => {
    expect(shapeMask({ type: "path", d: "M0 0 H100 V100 Z" }, 200, 100)).toContain(encodeURIComponent("<path d='M0 0 H100 V100 Z'"));
  });
});

describe("embedded SVG drawings", () => {
  it("offers to move big ones to media", () => {
    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg'>" + "<path d='M0 0'/>".repeat(200) + "</svg>");
    const cfg = { type: "custom:scene-smith", layers: [{ name: "Plan", picture: { url } }] };
    const fixes = planOptimise(cfg, () => undefined).filter((f) => f.kind === "svg");
    expect(fixes).toHaveLength(1);
    const out = applyFixes(cfg, fixes, { [fixes[0].id]: "media-source://media_source/local/Plan.svg" });
    expect(out.layers[0].picture?.url).toBe("media-source://media_source/local/Plan.svg");
  });
});
