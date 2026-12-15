import { describe, expect, it } from "vitest";
import { keepInPlace } from "../src/layout";
import type { LayerCardConfig } from "../src/types";

describe("keepInPlace: changing the canvas size keeps layers where they are", () => {
  const cfg = (layers: LayerCardConfig["layers"], extra: Partial<LayerCardConfig> = {}): LayerCardConfig =>
    ({ type: "custom:layer-card", design: { width: 1000, height: 500 }, layers, ...extra }) as LayerCardConfig;

  it("rescales % values so the px stay the same, and leaves px values alone", () => {
    const [a] = keepInPlace(cfg([{ x: 10, y: "20%", width: 50, height: "100px" }]), { width: 1000, height: 500 }, { width: 2000, height: 1000 });
    expect(a).toMatchObject({ x: 5, y: "10%", width: 25, height: "100px" });
  });

  it("covers states and scenes, and children of folders, but not what a shared space arranges", () => {
    const out = keepInPlace(
      cfg([
        { id: "f", folder: {} },
        { parent: "f", x: 40, overrides: [{ conditions: [], set: { x: 60 } }], scenes: { night: { width: 20 } } },
        { id: "s", share: {}, x: 10, width: 40 },
        { parent: "s", width: 50 },
      ] as LayerCardConfig["layers"]),
      { width: 1000, height: 500 },
      { width: 500, height: 500 },
    );
    expect(out[1]).toMatchObject({ x: 80, overrides: [{ set: { x: 120 } }], scenes: { night: { width: 40 } } });
    expect(out[2]).toMatchObject({ x: 20, width: 80 });
    expect(out[3]).toMatchObject({ width: 50 });
  });

  it("a device layout with its own canvas keeps the old values when the main canvas changes", () => {
    const c = cfg([{ x: 10, layouts: { phone: { y: 5 } } }] as LayerCardConfig["layers"], {
      layouts: [{ id: "phone", name: "Phone", design: { width: 400, height: 800 } }],
    } as Partial<LayerCardConfig>);
    const [a] = keepInPlace(c, { width: 1000, height: 500 }, { width: 2000, height: 500 });
    expect(a).toMatchObject({ x: 5, layouts: { phone: { x: 10, y: 5 } } });
  });

  it("only that layout's values change when its own canvas changes", () => {
    const c = cfg([{ x: 10, y: 10 }]);
    const [a] = keepInPlace(c, { width: 400, height: 800 }, { width: 800, height: 800 }, "phone");
    expect(a).toMatchObject({ x: 10, y: 10, layouts: { phone: { x: 5, y: 10 } } });
  });
});
