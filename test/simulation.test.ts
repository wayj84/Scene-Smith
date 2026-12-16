import { expect, it, vi } from "vitest";
import { simulatedHass, stateOptions } from "../src/simulation";
import { checkConditions } from "../src/conditions";
import { renderTemplate } from "../src/template";

it("keeps state and attribute overrides independent of the live source", () => {
  const lamp = { entity_id: "light.desk", state: "off", attributes: { brightness: 50 } };
  const live = { states: { "light.desk": lamp } };
  const edits = new Map([["light.desk", { attributes: { brightness: 100 } }]]);
  const preview = simulatedHass(live, edits);
  expect(preview.states["light.desk"].state).toBe("off");
  expect(preview.states["light.desk"].attributes.brightness).toBe(100);
  expect(lamp.attributes.brightness).toBe(50);
  edits.clear();
  expect(simulatedHass(live, edits).states["light.desk"]).toBe(lamp);
});

it("does not claim a backend template subscription on behalf of the live card", () => {
  const subscribeMessage = vi.fn(async () => undefined);
  const live = { states: {}, connection: { subscribeMessage } };
  const preview = simulatedHass(live, new Map());
  const conditions = [{ condition: "template" as const, value_template: "{{ simulation_condition() }}" }];
  for (const hass of [preview, live]) {
    checkConditions(conditions, hass);
    renderTemplate("{{ simulation_value() }}", hass);
    expect(subscribeMessage).toHaveBeenCalledTimes(hass === live ? 2 : 0);
  }
});

it("offers domain presets, entity options and unavailable states", () => {
  expect(stateOptions("media_player.desk", {})).toContain("playing");
  expect(stateOptions("select.input", { options: ["HDMI", "USB"] })).toEqual(["HDMI", "USB", "unknown", "unavailable"]);
});
