import { describe, expect, it } from "vitest";
import { parseFaces } from "../src/fontcache";
import { tweakCss } from "../src/analyze";

describe("offline fonts", () => {
  it("keeps only the Latin faces of a Google Fonts stylesheet", () => {
    const css = `/* cyrillic */
@font-face { font-family: 'Oswald'; font-style: normal; font-weight: 400; src: url(https://x/cyr.woff2) format('woff2'); unicode-range: U+0400-045F; }
/* latin-ext */
@font-face { font-family: 'Oswald'; font-style: normal; font-weight: 400; src: url(https://x/ext.woff2) format('woff2'); unicode-range: U+0100-02BA; }
/* latin */
@font-face { font-family: 'Oswald'; font-style: normal; font-weight: 700; src: url(https://x/lat.woff2) format('woff2'); unicode-range: U+0000-00FF; }`;
    expect(parseFaces(css)).toEqual([
      { url: "https://x/ext.woff2", weight: "400", style: "normal", range: "U+0100-02BA" },
      { url: "https://x/lat.woff2", weight: "700", style: "normal", range: "U+0000-00FF" },
    ]);
  });
});

describe("Analyze card tweaks", () => {
  it("turns tweaks into one rule body", () => {
    expect(tweakCss({ path: ["a"], kind: "text", label: "", hide: true })).toBe("display: none !important");
    expect(tweakCss({ path: ["a"], kind: "background", label: "", color: "red" })).toBe("background: red !important");
    expect(tweakCss({ path: ["a"], kind: "icon", label: "", dx: 4, scale: 150 })).toContain("transform: translate(4px, 0px) scale(1.5) !important");
    expect(tweakCss({ path: ["a"], kind: "text", label: "" })).toBe("");
  });
});

import { entitiesIn, replaceEntities } from "../src/design";
describe("entities in a config", () => {
  it("doesn't take an action's name for an entity, and swapping leaves it alone", () => {
    const l = { entity: "media_player.deck", tap_action: { action: "perform-action", perform_action: "media_player.media_play_pause" } };
    expect(entitiesIn(l)).toEqual(["media_player.deck"]);
    expect(replaceEntities(l, { "media_player.media_play_pause": "media_player.x" }).tap_action.perform_action).toBe("media_player.media_play_pause");
  });
});
