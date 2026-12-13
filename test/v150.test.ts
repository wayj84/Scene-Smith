import { describe, expect, it } from "vitest";
import { inRule, routeRule } from "../src/layout";
import { computeLayer, easingCss, layerStyle, originOf, originValue, resolveSettings, transitionOf } from "../src/style";
import { originShift } from "../src/geometry";
import { activeState } from "../src/edithelp";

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

import { maskCss } from "../src/style";
import { alphaBounds, cropToContent } from "../src/trim";

describe("mask adjustments", () => {
  const css = (m: object) => Object.fromEntries(maskCss(m as never));
  it("keeps older circle and ellipse masks as they were", () => {
    expect(css({ type: "circle" })["clip-path"]).toBe("circle(50% at 50% 50%)");
    expect(css({ type: "ellipse" })["clip-path"]).toBe("ellipse(50% 50% at 50% 50%)");
  });
  it("moves and sizes a radial fade and an ellipse", () => {
    expect(css({ type: "radial", x: 30, y: 70, width: 60 })["mask-image"]).toBe("radial-gradient(ellipse 30% 30% at 30% 70%, #000 50%, transparent 100%)");
    expect(css({ type: "ellipse", x: 40, width: 80, height: 50, feather: 10 })["mask-image"]).toBe(
      "radial-gradient(ellipse 40% 25% at 40% 50%, #000 calc(100% - 10px), transparent 100%)",
    );
  });
  it("draws an adjusted circle in a tile centred on its centre, sized by the shorter side", () => {
    const c = css({ type: "circle", x: 50, y: 50, width: 90 });
    expect(c["mask-image"]).toBe("radial-gradient(circle closest-side, #000 30%, transparent 30%)");
    expect(c["mask-size"]).toBe("300% 300%");
    expect(c["mask-position"]).toBe("50% 50%");
    expect(css({ type: "circle", x: 0, y: 100 })["mask-position"]).toBe("75% 25%");
  });
  it("lets the hidden part show through with density, inverted too", () => {
    expect(css({ type: "linear", density: 60 })["mask-image"]).toBe("linear-gradient(180deg, #000 50%, rgba(0, 0, 0, 0.4) 100%)");
    expect(css({ type: "linear", density: 60, invert: true })["mask-image"]).toBe("linear-gradient(180deg, rgba(0, 0, 0, 0.4) 50%, #000 100%)");
    const im = css({ type: "image", url: "/m.png", density: 75, x: 20 });
    expect(im["mask-image"]).toBe('url("/m.png"), linear-gradient(rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.25))');
    expect(im["mask-position"]).toBe("20% 50%, 0 0");
    expect(css({ type: "image", url: "/m.png", fit: "contain" })["mask-size"]).toBe("contain");
  });
});

describe("crop to content", () => {
  it("finds the visible part of a picture", () => {
    const w = 10, h = 8;
    const d = new Uint8ClampedArray(w * h * 4);
    for (const [x, y] of [[2, 3], [6, 5], [4, 1]]) d[(y * w + x) * 4 + 3] = 255;
    expect(alphaBounds(d, w, h)).toEqual({ x0: 2, y0: 1, x1: 7, y1: 6 });
    expect(alphaBounds(new Uint8ClampedArray(w * h * 4), w, h)).toBeNull();
  });
  it("turns it into a crop for the way the layer shows the picture", () => {
    const box = { iw: 100, ih: 100, x0: 25, y0: 10, x1: 75, y1: 100 };
    expect(cropToContent(box, 200, 200, "stretch")).toEqual({ left: 25, top: 10, right: 25 });
    // Whole picture in a wide layer: the picture sits in the middle 100 px of 300.
    expect(cropToContent(box, 300, 100, "contain")).toEqual({ left: 41.7, top: 10, right: 41.7 });
    expect(cropToContent(box, 300, 100, "contain", "left")).toEqual({ left: 8.3, top: 10, right: 75 });
  });
});

import { finishCrop, openCrop } from "../src/crop";

describe("finishing a crop", () => {
  const rect = { left: 100, top: 50, width: 200, height: 100 };
  it("shrinks the box to the crop and keeps the rest as bleed, and opens back out", () => {
    const l = { x: 25, y: "12.5%", width: 50, height: "100px", crop: { left: 10, right: 40, top: 20 } };
    const p = finishCrop(l as never, rect, 400, 400)!;
    expect(p).toEqual({ x: 30, y: "17.5%", width: 25, height: "80px", crop: undefined, bleed: { left: 20, top: 25, right: 80 } });
    const after = { ...l, ...p };
    const back = openCrop(after as never, { left: 120, top: 70, width: 100, height: 80 }, 400, 400)!;
    expect(back).toEqual({ x: 25, y: "12.5%", width: 50, height: "100px", crop: { left: 10, right: 40, top: 20 }, bleed: undefined });
  });
  it("leaves auto-height layers, folders and uncropped layers alone", () => {
    expect(finishCrop({ height: "auto", crop: { top: 10 } } as never, rect, 400, 400)).toBeUndefined();
    expect(finishCrop({ folder: {}, height: 50, crop: { top: 10 } } as never, rect, 400, 400)).toBeUndefined();
    expect(finishCrop({ height: 50 } as never, rect, 400, 400)).toBeUndefined();
  });
  it("keeps a turned layer's content where it is", () => {
    const l = { x: 0, y: 0, width: 50, height: 25, rotation: 30, crop: { left: 50 } };
    const p = finishCrop(l as never, rect, 400, 400)!;
    // Content point (0,0) of the box, on screen, before and after.
    const screen = (T: [number, number], w: number, h: number, p: [number, number]) => {
      const a = (30 * Math.PI) / 180, O = [T[0] + w / 2, T[1] + h / 2], d = [p[0] - O[0], p[1] - O[1]];
      return [O[0] + d[0] * Math.cos(a) - d[1] * Math.sin(a), O[1] + d[0] * Math.sin(a) + d[1] * Math.cos(a)];
    };
    const nx = (Number(p.x) / 100) * 400, ny = (Number(p.y) / 100) * 400, nw = (Number(p.width) / 100) * 400, nh = (Number(p.height) / 100) * 400;
    const bl = (p.bleed!.left! / 100) * nw;
    const a = screen([100, 50], 200, 100, [100, 50]);
    const b = screen([nx, ny], nw, nh, [nx - bl, ny]);
    expect(b[0]).toBeCloseTo(a[0], 0);
    expect(b[1]).toBeCloseTo(a[1], 0);
  });
});

describe("activeState", () => {
  it("picks the state that means active for the domain", () => {
    expect(activeState("media_player.deck")).toBe("playing");
    expect(activeState("cover.blind")).toBe("open");
    expect(activeState("lock.front")).toBe("unlocked");
    expect(activeState("person.wayne")).toBe("home");
    expect(activeState("light.lamp")).toBe("on");
  });
});
