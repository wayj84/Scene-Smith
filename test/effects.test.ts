import { describe, expect, it } from "vitest";
import { EFFECTS, contourTable, effectFilter, effectSvg, layerEffects, newEffect, shadowOffset, upgradeEffect, withLight, type EffectType } from "../src/effects";
import { layerStyle } from "../src/style";

describe("effects stack", () => {
  it("applies effects in list order and skips hidden ones", () => {
    const css = layerStyle(
      {
        effects: [
          { type: "blur", amount: 2 },
          { type: "drop_shadow", x: 0, y: 4, blur: 8, color: "black", enabled: false },
          { type: "stroke", size: 2, color: "white" },
          { type: "grayscale", amount: 50 },
        ],
      },
      true,
      1,
      "lc-fx-3",
    );
    expect(css).toContain("filter: blur(2px) url(#lc-fx-3-2) grayscale(50%)");
    expect(css).not.toContain("drop-shadow");
  });
  it("sends backdrop blur to backdrop-filter", () => {
    const css = layerStyle({ effects: [{ type: "backdrop_blur", amount: 6 }] }, true, 1, "p");
    expect(css).toContain("backdrop-filter: blur(6px)");
    expect(css).not.toMatch(/(^|; )filter:/);
  });
  it("turns older settings into effects when there is no list", () => {
    expect(layerEffects({ tint: "red", blur: 3, shadow: { y: 2 }, backdrop_blur: 4 }).map((e) => e.type)).toEqual([
      "color_overlay",
      "blur",
      "drop_shadow",
      "backdrop_blur",
    ]);
    expect(layerEffects({ effects: [], blur: 3 })).toEqual([]);
  });
  it("has defaults and a renderer for every effect", () => {
    for (const t of Object.keys(EFFECTS) as EffectType[]) {
      const e = newEffect(t);
      const f = effectFilter(e, "id");
      const sv = effectSvg(e, "id");
      if (t === "backdrop_blur") expect(f).toBeUndefined();
      else expect(f || sv).toBeTruthy();
      if (f?.startsWith("url(")) expect(sv).toBeTruthy();
    }
  });
});

describe("Photoshop-style effects", () => {
  it("draws simple shadows and glows with CSS, the rest with SVG filters", () => {
    const plain = newEffect("drop_shadow");
    expect(effectFilter(plain, "x")).toMatch(/^drop-shadow\(/);
    expect(effectFilter({ ...plain, spread: 20 }, "x")).toBe("url(#x)");
    expect(effectFilter({ ...plain, noise: 10 }, "x")).toBe("url(#x)");
    expect(effectFilter({ ...newEffect("outer_glow"), technique: "precise" }, "x")).toBe("url(#x)");
  });
  it("turns an angle and distance into an offset away from the light", () => {
    // Light from above (90°): the shadow falls straight down.
    expect(shadowOffset({ type: "drop_shadow", angle: 90, distance: 5 })).toEqual([-0, 5]);
    // Older x / y shadows keep their offset.
    expect(shadowOffset({ type: "drop_shadow", x: 3, y: 4 })).toEqual([3, 4]);
    const up = upgradeEffect({ type: "drop_shadow", x: 0, y: 4, blur: 8 });
    expect([up.angle, up.distance, up.size, up.x, up.opacity]).toEqual([90, 4, 8, undefined, 1]);
  });
  it("follows the global light when asked", () => {
    const e = { ...newEffect("bevel_emboss"), angle: 10 };
    expect(withLight(e, { angle: 200, altitude: 45 })).toMatchObject({ angle: 200, altitude: 45 });
    expect(withLight({ ...e, global_light: false }, { angle: 200, altitude: 45 }).angle).toBe(10);
  });
  it("has contour tables and every bevel style", () => {
    expect(contourTable("linear").split(" ")[0]).toBe("0.000");
    expect(contourTable("cone").split(" ")[16]).toBe("1.000");
    for (const style of ["inner", "outer", "emboss", "pillow", "stroke"])
      for (const technique of ["smooth", "chisel_hard", "chisel_soft"])
        expect(effectSvg({ ...newEffect("bevel_emboss"), style, technique }, "b")).toBeTruthy();
  });
});
