import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CardDrafts } from "../src/drafts";

const original = JSON.stringify({layers: []});
const edit = JSON.stringify({layers: [{name:"One"}]});
const drafts = (path = "/dash/home", user = "alice", json = original) => new CardDrafts(json, path, user);

describe("local draft recovery", () => {
  let saved: string | null;
  beforeEach(() => {
    saved = null;
    vi.stubGlobal("localStorage", {
      getItem: () => saved,
      setItem: (_: string, json: string) => { saved = json; },
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("separates views, users and otherwise identical cards with draft IDs", () => {
    drafts().save(edit);
    expect(drafts("/dash/music").offer(original)).toBeNull();
    expect(drafts(undefined, "bob").offer(original)).toBeNull();
    expect(drafts(undefined, undefined, '{"layers":[],"draft_id":"second"}').offer(original)).toBeNull();
    expect(drafts().offer(original)?.json).toBe(edit);
  });

  it("drops an undone or discarded edit without clearing another view", () => {
    drafts().save(edit);
    drafts("/other").save(edit);
    drafts().save(original);
    expect(drafts().offer(original)).toBeNull();
    expect(drafts("/other").offer(original)?.json).toBe(edit);
    drafts("/other").discard();
    expect(drafts("/other").offer(original)).toBeNull();
  });

  it("recovers a legacy draft and moves the next edit into the current scope", () => {
    let hash = 5381;
    for (const char of original) hash = ((hash * 33) ^ char.charCodeAt(0)) >>> 0;
    saved = JSON.stringify({[`${hash.toString(36)}-${original.length}`]: {json:edit,t:Date.now()}});
    expect(drafts().offer(original)?.json).toBe(edit);
    drafts().save(edit);
    expect(drafts("/other").offer(original)).toBeNull();
  });

  it("ignores malformed storage and expires old drafts", () => {
    saved = "{";
    expect(drafts().offer(original)).toBeNull();
    drafts().save(edit);
    const clock = vi.spyOn(Date,"now").mockReturnValue(Date.now()+8*864e5);
    try { expect(drafts().offer(original)).toBeNull(); }
    finally { clock.mockRestore(); }
  });
});
