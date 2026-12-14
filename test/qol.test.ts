import { describe, expect, it } from "vitest";
import { gapSnap } from "../src/geometry";
import { describeChange } from "../src/history";
import { recolorFilter } from "../src/style";
import type { LayerCardConfig } from "../src/types";

describe("smart spacing", () => {
  const L = { left: 0, top: 0, width: 100, height: 100 };
  const R = { left: 500, top: 0, width: 100, height: 100 };
  it("snaps halfway between neighbours and marks both gaps", () => {
    const g = gapSnap({ left: 245, top: 20, width: 100, height: 40 }, [L, R], 6);
    expect(g.left).toBe(250);
    expect(g.marks.map((m) => m.text)).toEqual(["150", "150"]);
    expect(g.equalX).toBe(150);
  });
  it("matches a gap already used in the row", () => {
    const g = gapSnap({ left: 704, top: 0, width: 50, height: 50 }, [L, { left: 150, top: 0, width: 100, height: 100 }, { left: 600, top: 0, width: 50, height: 50 }], 6);
    expect(g.left).toBe(700);
  });
  it("leaves an axis alone that is already snapped, and ignores boxes in other rows", () => {
    const g = gapSnap({ left: 245, top: 300, width: 100, height: 40 }, [L, R], 6);
    expect(g.left).toBe(245);
    expect(gapSnap({ left: 245, top: 20, width: 100, height: 40 }, [L, R], 6, true).left).toBe(245);
  });
});

describe("history names", () => {
  const base: LayerCardConfig = { type: "custom:layer-card", layers: [{ name: "Lamp", x: 0, y: 0 }, { name: "Fan" }] } as LayerCardConfig;
  const with_ = (layers: unknown[]) => ({ ...base, layers }) as LayerCardConfig;
  it("names moves, resizes, adds, deletes and reorders", () => {
    expect(describeChange(base, with_([{ name: "Lamp", x: 5, y: 0 }, { name: "Fan" }]))).toBe("Move Lamp");
    expect(describeChange(base, with_([{ name: "Lamp", x: 0, y: 0, width: 9 }, { name: "Fan" }]))).toBe("Resize Lamp");
    expect(describeChange(base, with_([...base.layers, { name: "Clock" }]))).toBe("Add Clock");
    expect(describeChange(base, with_([base.layers[1]]))).toBe("Delete Lamp");
    expect(describeChange(base, with_([base.layers[1], base.layers[0]]))).toBe("Change layer order");
    expect(describeChange(base, with_([{ name: "Lamp", x: 0, y: 0, opacity: 0.5 }, { name: "Fan" }]))).toBe("Lamp: opacity");
    expect(describeChange(base, { ...base, light: { angle: 90, altitude: 30 } } as LayerCardConfig)).toBe("Card: light");
  });
});

describe("picture recolour", () => {
  it("builds a filter only from what is set", () => {
    expect(recolorFilter({})).toBe("");
    expect(recolorFilter({ hue: 30, saturation: -50, lightness: 20 })).toBe("hue-rotate(30deg) saturate(50%) brightness(120%)");
  });
});
