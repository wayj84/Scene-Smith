import { describe, expect, it } from "vitest";
import { inRule, routeRule } from "../src/layout";
import { computeLayer, easingCss, layerStyle, originOf, originValue, resolveSettings, transitionOf } from "../src/style";
import { originShift } from "../src/geometry";

const on = { states: { "binary_sensor.door": { entity_id: "binary_sensor.door", state: "on", attributes: {} } } } as never;
const off = { states: { "binary_sensor.door": { entity_id: "binary_sensor.door", state: "off", attributes: {} } } } as never;
const open = { name: "Open", conditions: [{ condition: "state" as const, entity: "binary_sensor.door", state: "on" }], set: { x: 40, rotation: 30, transition: { duration: 500, easing: "spring" } } };

describe("states with transitions", () => {
  it("applies a state while its conditions pass", () => {
    const l = { x: 10, overrides: [open] };
    expect(resolveSettings(l, on).x).toBe(40);
    expect(resolveSettings(l, off).x).toBe(10);
  });
  it("forces the state being edited, whatever its conditions", () => {
    const l = { x: 10, overrides: [open, { conditions: [], set: { x: 70 } }] };
    expect(resolveSettings(l, off, undefined, undefined, undefined, 0).x).toBe(40);
    expect(resolveSettings(l, off).x).toBe(70);
  });
  it("uses the state's transition to animate back out when the layer has none", () => {
    const l = { x: 10, overrides: [open] };
    expect(resolveSettings(l, off).transition).toEqual({ duration: 500, easing: "spring" });
    expect(resolveSettings({ ...l, transition: 100 }, off).transition).toBe(100);
  });
  it("reads transitions as a number or with easing and delay", () => {
    expect(transitionOf(300)).toEqual({ ms: 300, ease: "ease", delay: 0 });
    expect(transitionOf({ duration: 400, easing: "ease-out", delay: 50 })).toEqual({ ms: 400, ease: "ease-out", delay: 50 });
    expect(transitionOf(0)).toBeUndefined();
    expect(transitionOf({ easing: "linear" })).toBeUndefined();
    expect(easingCss("spring")).toContain("cubic-bezier");
    expect(easingCss("bounce")).toMatch(/^linear\(/);
  });
  it("writes the transition with its easing and delay, and passes it to shapes and text", () => {
    const css = layerStyle({ transition: { duration: 500, easing: "snappy", delay: 100 } } as never, true, 1);
    expect(css).toContain("left 500ms cubic-bezier(0.7, 0, 0.3, 1) 100ms");
    expect(css).toContain("--lc-td: 500ms");
    expect(css).toContain("--lc-tl: 100ms");
  });
  it("routes canvas edits into the state being edited", () => {
    const l = { x: 10, name: "A", overrides: [open] };
    const p = routeRule(l, { x: 55, name: "B", locked: true }, 0);
    expect(p.name).toBe("B");
    expect(p.locked).toBe(true);
    expect(p.overrides?.[0].set).toEqual({ ...open.set, x: 55 });
    expect(p.overrides?.[0].name).toBe("Open");
    expect(routeRule(l, { x: 5 }, undefined)).toEqual({ x: 5 });
    expect(routeRule(l, { x: 5 }, 3)).toEqual({ x: 5 });
    expect(inRule(l, 0).x).toBe(40);
    expect(inRule(l, undefined).x).toBe(10);
  });
  it("plays a state's animation only in that state", () => {
    const l = { overrides: [{ conditions: open.conditions, set: { animation: { type: "pulse", repeat: 1 } } }] };
    expect(computeLayer(l as never, 0, on).style).toContain("animation: lc-pulse");
    expect(computeLayer(l as never, 0, off).style).not.toContain("animation:");
  });
});

describe("anchor point", () => {
  it("reads words and percentages", () => {
    expect(originOf(undefined)).toEqual({ x: 50, y: 50 });
    expect(originOf("top left")).toEqual({ x: 0, y: 0 });
    expect(originOf("bottom")).toEqual({ x: 50, y: 100 });
    expect(originOf("right")).toEqual({ x: 100, y: 50 });
    expect(originOf("25% 80%")).toEqual({ x: 25, y: 80 });
    expect(originOf("center")).toEqual({ x: 50, y: 50 });
  });
  it("stores presets as words and the middle as nothing", () => {
    expect(originValue(50, 50)).toBeUndefined();
    expect(originValue(0, 0)).toBe("top left");
    expect(originValue(50, 100)).toBe("bottom");
    expect(originValue(100, 50)).toBe("right");
    expect(originValue(12.34, 60)).toBe("12.3% 60%");
    for (const [x, y] of [[0, 0], [50, 0], [100, 100], [0, 50], [33, 66]]) expect(originOf(originValue(x, y))).toEqual({ x, y });
  });
  it("sets transform-origin only when it is not the middle", () => {
    expect(layerStyle({ origin: "bottom right", rotation: 10 } as never, true, 1)).toContain("transform-origin: 100% 100%");
    expect(layerStyle({ rotation: 10 } as never, true, 1)).not.toContain("transform-origin");
  });
  it("keeps a turned layer in place when its anchor moves", () => {
    const rect = { width: 100, height: 50 };
    expect(originShift(rect, 0, { x: 50, y: 50 }, { x: 0, y: 0 })).toEqual({ dx: 0, dy: 0 });
    // 180°: moving the anchor from the middle to the top-left corner needs the box to move by its whole size.
    const s = originShift(rect, 180, { x: 50, y: 50 }, { x: 0, y: 0 });
    expect(s.dx).toBeCloseTo(100);
    expect(s.dy).toBeCloseTo(50);
    // Check against the real mapping: a box point's screen position = T + O + R(p − O).
    const deg = 37, from = { x: 50, y: 50 }, to = { x: 20, y: 90 };
    const rad = (deg * Math.PI) / 180;
    const screen = (T: [number, number], o: { x: number; y: number }, p: [number, number]) => {
      const O = [(o.x / 100) * rect.width, (o.y / 100) * rect.height];
      const d = [p[0] - O[0], p[1] - O[1]];
      return [T[0] + O[0] + d[0] * Math.cos(rad) - d[1] * Math.sin(rad), T[1] + O[1] + d[0] * Math.sin(rad) + d[1] * Math.cos(rad)];
    };
    const sh = originShift(rect, deg, from, to);
    for (const p of [[0, 0], [100, 50], [30, 10]] as [number, number][]) {
      const a = screen([10, 20], from, p);
      const b = screen([10 + sh.dx, 20 + sh.dy], to, p);
      expect(b[0]).toBeCloseTo(a[0]);
      expect(b[1]).toBeCloseTo(a[1]);
    }
  });
});

describe("child-card font override", () => {
  it("reaches the layer style", () => {
    const css = computeLayer({ font: "Oswald", font_scale: 1.5, card: { type: "tile" } } as never, 0, off).style;
    expect(css).toContain("font-family: 'Oswald'");
    expect(css).toContain("--ha-font-size-m: 21px");
  });
});
