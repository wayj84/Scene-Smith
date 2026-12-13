import { describe, expect, it } from "vitest";
import { edgeColour, removeColour } from "../src/bgremove";

/** A w×h white picture with a red square in the middle and a white dot inside the square. */
function picture(w = 10, h = 10) {
  const d = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const inSquare = x >= 3 && x <= 6 && y >= 3 && y <= 6;
      const dot = x === 5 && y === 5;
      d.set(inSquare && !dot ? [220, 20, 20, 255] : [255, 255, 255, 255], i);
    }
  return d;
}
const alphaAt = (d: Uint8ClampedArray, x: number, y: number, w = 10) => d[(y * w + x) * 4 + 3];

describe("remove background: solid colour", () => {
  it("finds the edge colour", () => {
    expect(edgeColour(picture(), 10, 10)).toEqual([255, 255, 255]);
  });
  it("takes out the background around the subject but keeps the same colour inside it", () => {
    const d = picture();
    removeColour(d, 10, 10, { tolerance: 10, edgesOnly: true, softness: 0 });
    expect(alphaAt(d, 0, 0)).toBe(0);
    expect(alphaAt(d, 4, 4)).toBe(255);
    expect(alphaAt(d, 5, 5)).toBe(255);
  });
  it("takes the colour out everywhere when asked", () => {
    const d = picture();
    removeColour(d, 10, 10, { tolerance: 10, edgesOnly: false, softness: 0 });
    expect(alphaAt(d, 5, 5)).toBe(0);
    expect(alphaAt(d, 4, 4)).toBe(255);
  });
});
