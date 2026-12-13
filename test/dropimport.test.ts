import { describe, expect, it } from "vitest";
import { localPath, nameFrom, placePicture } from "../src/dropimport";

describe("dropped pictures", () => {
  it("names layers from file names and addresses", () => {
    expect(nameFrom("sunset_photo.webp")).toBe("sunset photo");
    expect(nameFrom("https://x.com/img/garden-view.jpg?w=200")).toBe("garden view");
    expect(nameFrom("data:image/png;base64,AAAA")).toBe("Picture");
    expect(nameFrom("https://cdn.x.com/a1b2c3d4e5f6a7b8c9d0.png")).toBe("Picture");
  });
  it("centres a picture on the drop point, fitted to 60% of the canvas and kept on it", () => {
    expect(placePicture({ width: 200, height: 100 }, { width: 1000, height: 500 }, { x: 50, y: 50 })).toEqual({ x: 40, y: 40, width: 20, height: 20 });
    expect(placePicture({ width: 2000, height: 1000 }, { width: 1000, height: 500 })).toEqual({ x: 20, y: 20, width: 60, height: 60 });
    expect(placePicture({ width: 200, height: 100 }, { width: 1000, height: 500 }, { x: 99, y: 1 })).toEqual({ x: 80, y: 0, width: 20, height: 20 });
  });
  it("keeps this Home Assistant's pictures as paths", () => {
    expect(localPath("http://ha.local:8123/local/a.png?v=2")).toBe("/local/a.png?v=2");
    expect(localPath("/api/image/serve/x/original")).toBe("/api/image/serve/x/original");
  });
});
