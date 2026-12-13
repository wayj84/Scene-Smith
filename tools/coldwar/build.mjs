// Builds the Cold War control panel pack: templates/coldwar-*.json (design files with their artwork inside).
// Run: node tools/coldwar/fetch-fonts.mjs && node tools/coldwar/build.mjs   (needs opentype.js installed)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "./art.mjs";

A.loadFonts();
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PACK = "Cold War control panel";
const r2 = (n) => Math.round(n * 100) / 100;

/** Collects pictures as design assets (each stored once) and lays layers out in design px. */
function designBuilder(W, H) {
  const assets = {};
  const layers = [];
  const asset = (key, svg) => {
    if (!assets[key]) assets[key] = { name: `${key}.svg`, type: "image/svg+xml", data: A.dataUrl(svg) };
    return `lc-asset:${key}`;
  };
  const box = (x, y, w, h) => ({ x: r2((x / W) * 100), y: r2((y / H) * 100), width: r2((w / W) * 100), height: r2((h / H) * 100) });
  const pic = (name, key, svg, x, y, w, h, extra = {}) => {
    const l = { name, picture: { url: asset(key, svg), fit: "stretch" }, ...box(x, y, w, h), interactive: false, ...extra };
    layers.push(l);
    return l;
  };
  const text = (name, content, x, y, w, h, t = {}, extra = {}) => {
    const l = { name, text: { content, size: 16, weight: 500, align: "center", valign: "middle", font: "Oswald", ...t }, ...box(x, y, w, h), interactive: false, ...extra };
    layers.push(l);
    return l;
  };
  const hit = (name, x, y, w, h, extra = {}) => {
    const l = { name, shape: { type: "rectangle", fill: "transparent" }, ...box(x, y, w, h), ...extra };
    layers.push(l);
    return l;
  };
  const push = (l) => (layers.push(l), l);
  return { assets, layers, asset, box, pic, text, hit, push, W, H };
}

const on = (entity, state = "on") => [{ condition: "state", entity, state }];
const notOn = (entity, state = "on") => [{ condition: "state", entity, state_not: state }];

/** A Dymo label: tape plus raised white letters. */
function dymo(b, name, content, x, y, w, h = 30, { rot = 0, tape = "#121212", size = 17 } = {}) {
  b.pic(`${name} tape`, tape === "#121212" ? "dymo" : `dymo_${tape.slice(1)}`, A.dymo(tape), x, y, w, h, rot ? { rotation: rot } : {});
  b.text(name, content, x + 6, y, w - 12, h, { font: "PT Sans Narrow", weight: 700, size, letter_spacing: 3.5, color: "#f3f3ee", transform: "uppercase", fit: "shrink" }, {
    ...(rot ? { rotation: rot } : {}),
    effects: [
      { type: "drop_shadow", color: "rgba(255,255,255,0.55)", x: 0, y: -1, blur: 0, opacity: 1 },
      { type: "drop_shadow", color: "rgba(0,0,0,0.9)", x: 0, y: 1, blur: 1, opacity: 1 },
    ],
  });
}

/** A round gauge (body, needle bound to the entity, glass). size = the picture's px (the flange is 82% of it). */
function gauge(b, name, key, g, entity, x, y, size, min, max, attribute) {
  b.pic(`${name} gauge`, `${key}_body`, g.body, x, y, size, size);
  b.pic(`${name} needle`, "needle", g.needle, x, y, size, size, {
    rotation: { entity, ...(attribute ? { attribute } : {}), min, max, from: g.from, to: g.to, default: g.from },
    transition: 900,
  });
  b.pic(`${name} glass`, "gauge_glass", g.glass, x, y, size, size);
  b.hit(`${name} tap`, x + size * 0.12, y + size * 0.12, size * 0.76, size * 0.76, { tap_action: { action: "more-info", entity } });
}

/** A lamp: dark lens always, lit lens on top while the conditions pass (with a soft glow). */
function lamp(b, name, color, x, y, size, when, { blink = false } = {}) {
  b.pic(`${name} lamp`, `lamp_${color}_off`, A.lamp({ color, on: false }), x, y, size, size);
  b.pic(`${name} lamp lit`, `lamp_${color}_on`, A.lamp({ color, on: true }), x, y, size, size, {
    visibility: when,
    ...(blink ? { animation: { type: "blink", duration: 1.2, fade: 0.25 } } : {}),
  });
}

/**
 * A bat-handle toggle. By default it shows the entity's on/off state and a tap toggles it; onWhen/offWhen
 * and tapOn (tap while off) / tapOff (tap while on) change that, e.g. for an alarm panel.
 */
function toggle(b, name, entity, x, y, w, { guarded = false, top = "ON", bottom = "OFF", onWhen = on(entity), offWhen = notOn(entity), tapOn, tapOff } = {}) {
  const h = (w * 260) / 160;
  const k = guarded ? "gsw" : "sw";
  b.pic(`${name} switch off`, `${k}_off`, A.toggleSwitch({ on: false, guarded, top, bottom }), x, y, w, h, { visibility: offWhen });
  b.pic(`${name} switch on`, `${k}_on`, A.toggleSwitch({ on: true, guarded, top, bottom }), x, y, w, h, { visibility: onWhen });
  const hold = { action: "more-info", entity };
  if (tapOn || tapOff) {
    b.hit(`${name} flip on`, x, y, w, h, { tap_action: tapOn ?? hold, hold_action: hold, visibility: offWhen });
    b.hit(`${name} flip off`, x, y, w, h, { tap_action: tapOff ?? hold, hold_action: hold, visibility: onWhen });
  } else b.hit(`${name} flip`, x, y, w, h, { tap_action: { action: "toggle", entity }, hold_action: hold });
  if (guarded) {
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    b.pic(`${name} cover open`, "guard_open", A.switchGuard({ open: true }), x, y, w, h, { id: `${id}-open`, hidden: true });
    b.pic(`${name} cover`, "guard_closed", A.switchGuard({ open: false }), x, y, w, h, {
      id: `${id}-cover`,
      interactive: true,
      tap_action: { action: "layer-card", toggle: [`${id}-cover`, `${id}-open`], reset_after: 8 },
    });
  }
  return h;
}

/** Nixie tubes showing a number: one text layer per tube, digits counted from the right. */
function nixie(b, name, key, bank, entity, x, y, scale, { mult = 1, dot, attribute } = {}) {
  b.pic(`${name} tubes`, key, bank.svg, x, y, bank.W * scale, bank.H * scale);
  const n = bank.cells.length;
  const src = `${entity}${attribute ? "." + attribute : ""}`;
  bank.cells.forEach((c, i) => {
    const place = n - 1 - i;
    const content = `{{ ${src}${mult !== 1 ? ` | multiply(${mult})` : ""} | digit(${place}) }}`;
    b.text(`${name} digit ${i + 1}`, content, x + c.x * scale, y + c.y * scale, c.w * scale, c.h * scale, {
      font: "Oswald", weight: 200, size: Math.round(c.h * scale * 0.86), color: "#ffc58a", line_height: 1,
    }, {
      effects: [
        { type: "outer_glow", color: "rgba(255,110,20,0.95)", size: Math.max(4, Math.round(8 * scale * 1.4)), opacity: 1 },
        { type: "drop_shadow", color: "rgba(255,80,0,0.8)", x: 0, y: 0, blur: 3, opacity: 1 },
      ],
    });
  });
  if (dot !== undefined) {
    const [dx, dy] = bank.dotAt(dot);
    b.push({ name: `${name} decimal point`, shape: { type: "ellipse", fill: "#ffc58a" }, ...b.box(x + dx * scale - 3.5, y + dy * scale - 3.5, 7, 7), interactive: false,
      effects: [{ type: "outer_glow", color: "rgba(255,110,20,0.95)", size: 6, opacity: 1 }] });
  }
  b.hit(`${name} tap`, x, y, bank.W * scale, bank.H * scale, { tap_action: { action: "more-info", entity } });
}

function designFile(b, { id, name, description, slots, design }) {
  return {
    layer_card_design: 1,
    id,
    name,
    description,
    pack: PACK,
    author: "Layer Card",
    config: { design: { preset: "custom", width: b.W, height: b.H, ...(design ?? {}) }, background: "#20231f", layers: b.layers },
    slots,
    assets: b.assets,
  };
}

// =====================================================================================================
// 1. Climate station
// =====================================================================================================
function climate() {
  const W = 800, H = 500;
  const b = designBuilder(W, H);
  const CL = "climate.living_room", T_ = "sensor.living_room_temperature", HU = "sensor.living_room_humidity";
  const knob = { cx: 660, cy: 168 };
  const modes = [["off", -60], ["heat", -20], ["cool", 20], ["auto", 60]];
  b.pic("Panel", "panel_climate", A.panel(W, H, {
    frames: [
      { x: 22, y: 26, w: 500, h: 452, title: "Climate monitor" },
      { x: 540, y: 26, w: 238, h: 278, title: "Mode select" },
      { x: 540, y: 322, w: 238, h: 156, title: "Plant status" },
    ],
    ticks: [{ cx: knob.cx, cy: knob.cy, r: 74, angles: modes.map((m) => m[1]), ring: true }],
    plate: { x: 561, y: 226, w: 196, text: "ПУЛЬТ  КЛИМАТ-7" },
  }), 0, 0, W, H);
  // gauges
  const tg = A.gauge({ min: 0, max: 40, major: 5, mid: 1, minor: 0.5, unit: "°C", label: "Temperature",
    zones: [{ from: 0, to: 10, color: "#2f5d8a" }, { from: 18, to: 26, color: "#467c45" }, { from: 30, to: 40, color: "#b3261e" }] });
  const hg = A.gauge({ min: 0, max: 100, major: 10, mid: 5, minor: 1, numbers: 20, unit: "%", label: "Humidity", maker: "ТИП ВЛ-12 · 1964", seed: 17,
    zones: [{ from: 40, to: 60, color: "#467c45" }, { from: 80, to: 100, color: "#2f5d8a" }] });
  gauge(b, "Temperature", "gauge_temp", tg, T_, 38, 52, 236, 0, 40);
  gauge(b, "Humidity", "gauge_hum", hg, HU, 272, 52, 236, 0, 100);
  dymo(b, "Temperature label", `{{ ${CL}.friendly_name | default('Living room') }}`, 78, 286, 156, 30, { rot: -1.2 });
  dymo(b, "Humidity label", "Humidity", 322, 286, 136, 30, { rot: 0.8 });
  // setpoint nixies
  const bank = A.nixieBank(3, { dots: [1] });
  b.text("Setpoint caption", "SETPOINT  °C", 52, 352, 150, 24, { size: 15, letter_spacing: 4, color: "#eeecdf", align: "left" });
  b.text("Setpoint hint", "WHAT THE THERMOSTAT IS AIMING FOR", 52, 378, 170, 40, { size: 10, letter_spacing: 1.5, color: "#eeecdfb0", align: "left", weight: 400, line_height: 1.3 });
  nixie(b, "Setpoint", "nixie3", bank, CL, 226, 336, 0.62, { mult: 10, dot: 1, attribute: "temperature" });
  // mode knob
  modes.forEach(([m, a]) => {
    const t = ((a - 90) * Math.PI) / 180;
    const lx = knob.cx + 104 * Math.cos(t), ly = knob.cy + 104 * Math.sin(t);
    b.text(`Mode ${m}`, m.toUpperCase(), lx - 34, ly - 13, 68, 26, { size: 15, weight: 600, letter_spacing: 2, color: "#eeecdf" }, {
      interactive: true,
      tap_action: { action: "perform-action", perform_action: "climate.set_hvac_mode", target: { entity_id: CL }, data: { hvac_mode: m === "auto" ? "heat_cool" : m } },
    });
  });
  b.pic("Mode knob", "chicken_head", A.chickenHead(), knob.cx - 70, knob.cy - 70, 140, 140, {
    rotation: { entity: CL, map: { off: -60, heat: -20, cool: 20, heat_cool: 60, auto: 60, default: -60 } },
    transition: 450,
    interactive: true,
    tap_action: { action: "more-info", entity: CL },
  });
  b.text("Mode hint", "TAP A MODE TO SELECT", 560, 268, 198, 20, { size: 10, letter_spacing: 2, color: "#eeecdfa0", weight: 400 });
  // status lamps
  lamp(b, "Heating", "amber", 572, 352, 74, [{ condition: "state", entity: CL, attribute: "hvac_action", state: "heating" }]);
  lamp(b, "Cooling", "blue", 674, 352, 74, [{ condition: "state", entity: CL, attribute: "hvac_action", state: "cooling" }]);
  b.text("Heating caption", "HEATING", 562, 428, 94, 22, { size: 14, weight: 600, letter_spacing: 3, color: "#eeecdf" });
  b.text("Cooling caption", "COOLING", 664, 428, 94, 22, { size: 14, weight: 600, letter_spacing: 3, color: "#eeecdf" });
  return designFile(b, {
    id: "coldwar-climate",
    name: "Climate station",
    description: "Cold War panel: temperature and humidity gauges, nixie setpoint, a chicken-head mode selector and heating and cooling lamps.",
    slots: [
      { id: CL, domain: "climate", label: "Thermostat" },
      { id: T_, domain: "sensor", label: "Temperature", device_class: "temperature" },
      { id: HU, domain: "sensor", label: "Humidity", device_class: "humidity", optional: true },
    ],
  });
}

// =====================================================================================================
// 2. Lighting control board
// =====================================================================================================
function lighting() {
  const W = 800, H = 430, N = 6;
  const b = designBuilder(W, H);
  const col = 122, x0 = 34;
  b.pic("Panel", "panel_lighting", A.panel(W, H, {
    paint: A.PAINTS.grey,
    seed: 9,
    frames: [{ x: 22, y: 26, w: W - 44, h: H - 52, title: "Lighting distribution · bus A" }],
    marks: Array.from({ length: N - 1 }, (_, i) => `<line x1="${x0 + (i + 1) * col}" y1="70" x2="${x0 + (i + 1) * col}" y2="${H - 70}" stroke="#eeecdf" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="3 5"/>`).join(""),
    plate: { x: W - 236, y: H - 40, w: 190, text: "MK IV  LIGHTING BOARD" },
  }), 0, 0, W, H);
  const slots = [];
  for (let i = 0; i < N; i++) {
    const id = `light.light_${i + 1}`;
    const cx = x0 + i * col + col / 2;
    b.text(`Circuit ${i + 1} number`, `CCT ${String(i + 1).padStart(2, "0")}`, cx - 40, 54, 80, 20, { size: 13, weight: 600, letter_spacing: 3, color: "#eeecdf" });
    lamp(b, `Light ${i + 1}`, "amber", cx - 32, 76, 64, on(id));
    toggle(b, `Light ${i + 1}`, id, cx - 50, 146, 100);
    dymo(b, `Light ${i + 1} label`, `{{ ${id}.friendly_name | default('Light ${i + 1}') }}`, cx - 54, 324, 108, 28, { rot: [-1.5, 0.8, -0.6, 1.2, -1, 0.5][i], size: 14 });
    slots.push({ id, domain: "light", label: `Light ${i + 1}`, optional: i > 0 });
  }
  return designFile(b, {
    id: "coldwar-lighting",
    name: "Lighting control board",
    description: "Cold War panel: six bat-handle switches with amber jewel lamps and Dymo labels. Flip a switch to toggle the light, hold it for details.",
    slots,
  });
}

// =====================================================================================================
// 3. Perimeter annunciator (security)
// =====================================================================================================
function security() {
  const W = 800, H = 500;
  const b = designBuilder(W, H);
  const AL = "alarm_control_panel.home";
  b.pic("Panel", "panel_security", A.panel(W, H, {
    paint: A.PAINTS.olive,
    seed: 21,
    frames: [
      { x: 22, y: 26, w: 492, h: 300, title: "Perimeter annunciator" },
      { x: 532, y: 26, w: 246, h: 452, title: "Alarm control" },
      { x: 22, y: 344, w: 492, h: 134, title: "Status" },
    ],
  }), 0, 0, W, H);
  const tiles = [
    ["binary_sensor.front_door", "door", "Front door", "red"],
    ["binary_sensor.back_door", "door", "Back door", "red"],
    ["binary_sensor.garage_door", "garage_door", "Garage", "red"],
    ["binary_sensor.window", "window", "Windows", "amber"],
    ["binary_sensor.hall_motion", "motion", "Motion hall", "amber"],
    ["binary_sensor.yard_motion", "motion", "Motion yard", "amber"],
    ["binary_sensor.smoke", "smoke", "Smoke", "red"],
    ["binary_sensor.leak", "moisture", "Water leak", "amber"],
  ];
  const tw = 112, th = 108, gx = 40, gy = 58;
  const slots = [];
  tiles.forEach(([id, dc, label, color], i) => {
    const x = gx + (i % 4) * (tw + 4), y = gy + Math.floor(i / 4) * (th + 22);
    b.pic(`${label} tile`, "tile_off", A.annunciator({ on: false, W: 224, H: 216 }), x, y, tw, th);
    b.pic(`${label} tile lit`, `tile_${color}`, A.annunciator({ on: true, color, W: 224, H: 216 }), x, y, tw, th, {
      visibility: on(id),
      animation: { type: "blink", duration: 1, fade: 0.55 },
    });
    b.text(`${label} legend`, `{{ ${id}.friendly_name | default('${label}') | upper }}`, x + 14, y + 14, tw - 28, th - 28, { size: 15, weight: 600, letter_spacing: 1.5, line_height: 1.05, color: "#9a968a", fit: "shrink" }, {
      visibility: notOn(id),
      effects: [{ type: "drop_shadow", color: "rgba(0,0,0,0.8)", x: 0, y: 1, blur: 0, opacity: 1 }],
    });
    b.text(`${label} legend lit`, `{{ ${id}.friendly_name | default('${label}') | upper }}`, x + 14, y + 14, tw - 28, th - 28, { size: 15, weight: 600, letter_spacing: 1.5, line_height: 1.05, color: "#2b0a04", fit: "shrink" }, {
      visibility: on(id),
    });
    b.hit(`${label} tap`, x, y, tw, th, { tap_action: { action: "more-info", entity: id } });
    slots.push({ id, domain: "binary_sensor", label, device_class: dc, optional: i > 0 });
  });
  // status strip: armed / disarmed / triggered lamps
  const st = [["Ready", "green", [{ condition: "state", entity: AL, state: "disarmed" }]], ["Armed", "red", [{ condition: "state", entity: AL, state: ["armed_away", "armed_home", "armed_night", "armed_vacation", "armed_custom_bypass"] }]], ["Alarm", "red", [{ condition: "state", entity: AL, state: "triggered" }]], ["Pending", "amber", [{ condition: "state", entity: AL, state: ["arming", "pending"] }]]];
  st.forEach(([label, color, when], i) => {
    const x = 52 + i * 116;
    lamp(b, label, color, x, 370, 62, when, { blink: label === "Alarm" || label === "Pending" });
    b.text(`${label} caption`, label.toUpperCase(), x - 14, 432, 90, 20, { size: 13, weight: 600, letter_spacing: 3, color: "#eeecdf" });
  });
  // guarded arm switch
  b.text("Arm caption", "ARM  SYSTEM", 560, 56, 190, 24, { size: 16, weight: 600, letter_spacing: 4, color: "#eeecdf" });
  const disarmed = [{ condition: "state", entity: AL, state: "disarmed" }];
  toggle(b, "Arm", AL, 600, 84, 110, {
    guarded: true,
    bottom: "SAFE",
    onWhen: [{ condition: "state", entity: AL, state_not: "disarmed" }],
    offWhen: disarmed,
    tapOn: { action: "perform-action", perform_action: "alarm_control_panel.alarm_arm_away", target: { entity_id: AL } },
  });
  b.text("Arm hint", "LIFT COVER · FLIP TO ARM\nHOLD FOR KEYPAD", 552, 270, 206, 36, { size: 10, weight: 400, letter_spacing: 1.5, line_height: 1.4, color: "#eeecdfb0" });
  // panic button
  b.text("Siren caption", "SIREN", 560, 318, 190, 22, { size: 16, weight: 600, letter_spacing: 6, color: "#eeecdf" });
  b.pic("Siren button", "mushroom", A.mushroom(), 590, 344, 130, 130, {
    interactive: true,
    tap_action: { action: "perform-action", perform_action: "homeassistant.toggle", target: { entity_id: "siren.siren" }, confirmation: { text: "Sound the siren?" } },
  });
  slots.push({ id: AL, domain: "alarm_control_panel", label: "Alarm", optional: true });
  slots.push({ id: "siren.siren", domain: "siren", label: "Siren (or a switch or script)", optional: true });
  return designFile(b, {
    id: "coldwar-security",
    name: "Perimeter annunciator",
    description: "Cold War panel: eight backlit annunciator tiles that flash when a door, window, motion, smoke or leak sensor trips, a guarded arm switch, status lamps and a siren button.",
    slots,
  });
}

// =====================================================================================================
// 4. Presence radar
// =====================================================================================================
function presence() {
  const W = 800, H = 480;
  const b = designBuilder(W, H);
  b.pic("Panel", "panel_radar", A.panel(W, H, {
    seed: 33,
    frames: [
      { x: 22, y: 26, w: 450, h: 432, title: "Surveillance radar" },
      { x: 490, y: 26, w: 288, h: 432, title: "Contacts" },
    ],
  }), 0, 0, W, H);
  const r = A.radar();
  const size = 410, rx = 42, ry = 40, sc = size / r.S;
  b.pic("Radar scope", "radar_body", r.body, rx, ry, size, size);
  const people = [["person.one", 40, 0.55], ["person.two", 150, 0.35], ["person.three", 235, 0.7], ["person.four", 310, 0.45]];
  const slots = [];
  people.forEach(([id, bearing, range], i) => {
    const t = ((bearing - 90) * Math.PI) / 180;
    const cx = rx + (r.C + Math.cos(t) * r.R * range) * sc, cy = ry + (r.C + Math.sin(t) * r.R * range) * sc;
    b.pic(`Contact ${i + 1} blip`, "blip", A.blip(), cx - 13, cy - 13, 26, 26, {
      visibility: on(id, "home"),
      animation: { type: "pulse", duration: 4, fade: 0.25, delay: i * 0.7 },
    });
    b.text(`Contact ${i + 1} mark`, `${String.fromCharCode(65 + i)}`, cx + 8, cy - 22, 20, 16, { size: 11, weight: 500, color: "#9dffaa", align: "left" }, { visibility: on(id, "home") });
    const y = 66 + i * 98;
    b.pic(`Contact ${i + 1} lamp`, "lamp_green_off", A.lamp({ color: "green", on: false }), 506, y, 56, 56);
    b.pic(`Contact ${i + 1} home lamp`, "lamp_green_on", A.lamp({ color: "green", on: true }), 506, y, 56, 56, { visibility: on(id, "home") });
    b.text(`Contact ${i + 1} letter`, `CONTACT ${String.fromCharCode(65 + i)}`, 572, y + 2, 120, 20, { size: 12, weight: 600, letter_spacing: 3, color: "#eeecdf", align: "left" });
    dymo(b, `Contact ${i + 1} name`, `{{ ${id}.friendly_name | default('Person ${i + 1}') }}`, 572, y + 24, 190, 28, { rot: [-1, 0.6, -0.4, 1][i], size: 15 });
    b.text(`Contact ${i + 1} zone`, `{{ ${id} | map('home', 'IN RANGE', 'not_home', 'OUT OF RANGE') | upper }}`, 572, y + 56, 190, 18, { size: 11, weight: 500, letter_spacing: 2, color: "#eeecdfc0", align: "left" });
    b.hit(`Contact ${i + 1} tap`, 500, y - 4, 272, 86, { tap_action: { action: "more-info", entity: id } });
    slots.push({ id, domain: "person", label: `Person ${i + 1}`, optional: i > 0 });
  });
  b.pic("Radar sweep", "radar_sweep", r.sweep, rx, ry, size, size, { animation: { type: "spin", duration: 4, easing: "linear" } });
  b.pic("Radar glass", "radar_glass", r.glass, rx, ry, size, size);
  return designFile(b, {
    id: "coldwar-radar",
    name: "Presence radar",
    description: "Cold War panel: a radar scope with a sweeping beam and a blip for everyone at home, plus a contact list with lamps and Dymo name tags.",
    slots,
  });
}

// =====================================================================================================
// 5. Power console
// =====================================================================================================
function power() {
  const W = 800, H = 500;
  const b = designBuilder(W, H);
  const PW = "sensor.house_power", EN = "sensor.energy_today", VO = "sensor.mains_voltage";
  b.pic("Panel", "panel_power", A.panel(W, H, {
    paint: A.PAINTS.grey,
    seed: 41,
    frames: [
      { x: 22, y: 26, w: 456, h: 290, title: "Main load" },
      { x: 496, y: 26, w: 282, h: 290, title: "Mains voltage" },
      { x: 22, y: 334, w: 300, h: 144, title: "Energy today" },
      { x: 340, y: 334, w: 438, h: 144, title: "Breakers" },
    ],
  }), 0, 0, W, H);
  const pm = A.panelMeter({ min: 0, max: 5, major: 1, mid: 0.5, minor: 0.1, unit: "kW", label: "Household load", zones: [{ from: 4, to: 5, color: "#b3261e" }] });
  const mw = 372, ms = mw / 460, mx = 64, my = 44;
  b.pic("Load meter", "meter_body", pm.body, mx, my, mw, 330 * ms);
  const L = pm.L * ms;
  b.pic("Load needle", "meter_needle", pm.needle, mx + pm.pivot[0] * ms - L, my + pm.pivot[1] * ms - L, 2 * L, 2 * L, {
    rotation: { entity: PW, min: 0, max: 5000, from: pm.from, to: pm.to, default: pm.from },
    transition: 900,
  });
  b.pic("Load glass", "meter_glass", pm.glass, mx, my, mw, 330 * ms);
  b.hit("Load tap", mx, my, mw, 330 * ms, { tap_action: { action: "more-info", entity: PW } });
  const vg = A.gauge({ min: 180, max: 280, major: 20, mid: 10, minor: 2, numbers: 20, unit: "V~", label: "Mains", maker: "ТИП В-220 · 1961", seed: 23,
    zones: [{ from: 180, to: 207, color: "#b3261e" }, { from: 216, to: 253, color: "#467c45" }, { from: 253, to: 280, color: "#b3261e" }] });
  gauge(b, "Voltage", "gauge_volt", vg, VO, 524, 46, 226, 180, 280);
  dymo(b, "Voltage label", "Mains", 584, 272, 106, 28, { rot: 1 });
  const bank = A.nixieBank(4, { dots: [2] });
  nixie(b, "Energy", "nixie4", bank, EN, 46, 364, 0.6, { mult: 10, dot: 2 });
  b.text("Energy unit", "kWh", 262, 400, 50, 30, { size: 20, weight: 600, letter_spacing: 2, color: "#eeecdf", align: "left" });
  const slots = [
    { id: PW, domain: "sensor", label: "Power (W)", device_class: "power" },
    { id: VO, domain: "sensor", label: "Voltage", device_class: "voltage", optional: true },
    { id: EN, domain: "sensor", label: "Energy today (kWh)", device_class: "energy", optional: true },
  ];
  for (let i = 0; i < 3; i++) {
    const id = `switch.breaker_${i + 1}`;
    const x = 368 + i * 140;
    toggle(b, `Breaker ${i + 1}`, id, x, 356, 64);
    lamp(b, `Breaker ${i + 1}`, "red", x + 66, 362, 46, on(id));
    dymo(b, `Breaker ${i + 1} label`, `{{ ${id}.friendly_name | default('Circuit ${i + 1}') }}`, x + 64, 418, 66, 22, { size: 10, rot: [-1, 1, -0.5][i] });
    slots.push({ id, domain: "switch", label: `Breaker ${i + 1}`, optional: true });
  }
  return designFile(b, {
    id: "coldwar-power",
    name: "Power console",
    description: "Cold War panel: an edgewise load meter, a mains voltage gauge, nixie kWh counter and three breaker switches with lamps.",
    slots,
  });
}

const designs = [climate(), lighting(), security(), presence(), power()];
const dir = path.join(root, "templates");
for (const d of designs) {
  const f = path.join(dir, `${d.id}.json`);
  fs.writeFileSync(f, JSON.stringify(d, null, 1) + "\n");
  console.log(d.id, Math.round(fs.statSync(f).size / 1024) + " KB", d.config.layers.length, "layers");
}
const idxFile = path.join(dir, "index.json");
const idx = JSON.parse(fs.readFileSync(idxFile, "utf8"));
for (const d of designs) if (!idx.templates.includes(`${d.id}.json`)) idx.templates.push(`${d.id}.json`);
fs.writeFileSync(idxFile, JSON.stringify(idx, null, 2) + "\n");
