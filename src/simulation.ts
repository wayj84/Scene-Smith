import type { Hass } from "./types";

export interface OverrideState {
  state?: string;
  attributes: Record<string, unknown>;
}

const noop = async () => undefined;

/** Overlay only edited fields, so live readings continue to arrive for everything else. */
export function simulatedHass(live: Hass, edits: Map<string, OverrideState>): Hass {
  const states = { ...live.states };
  for (const [id, edit] of edits) {
    const source = live.states[id];
    states[id] = {
      ...source, entity_id: id, state: edit.state ?? source?.state ?? "unknown",
      attributes: { ...source?.attributes, ...edit.attributes },
    };
  }
  // Do not hand a live HA connection to preview controls or embedded cards.
  return {
    ...live, states, layerCardSimulation: true, callService: noop, callApi: noop, callWS: noop, sendWS: noop,
    connection: { subscribeMessage: async () => noop, sendMessage: noop, sendMessagePromise: noop },
  };
}

export function stateOptions(id: string, attributes: Record<string, unknown>): string[] {
  const domain = id.split(".")[0];
  const presets: Record<string, string[]> = {
    media_player: ["playing", "paused", "idle", "off"],
    cover: ["open", "opening", "closed", "closing"],
    lock: ["locked", "unlocked"], person: ["home", "not_home"],
    climate: ["heat", "cool", "auto", "off"], sun: ["above_horizon", "below_horizon"],
    fan: ["on", "off"], switch: ["on", "off"], light: ["on", "off"],
    binary_sensor: ["on", "off"], input_boolean: ["on", "off"],
  };
  const choices = Array.isArray(attributes.options) ? attributes.options.map(String) : presets[domain] ?? [];
  return [...new Set([...choices, "unknown", "unavailable"])];
}
