// Browser tests: the built card (dist/layer-card.js) in Chromium with a stand-in Home Assistant.
// Run with `npm run e2e` after `npm run build`.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
let server, browser, base;

before(async () => {
  server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://x").pathname;
    const file = url === "/" ? path.join(here, "fixture.html") : path.join(root, "dist", path.basename(url));
    if (!fs.existsSync(file)) return res.writeHead(404).end();
    res.setHeader("content-type", file.endsWith(".js") ? "text/javascript" : "text/html");
    res.end(fs.readFileSync(file));
  });
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}/`;
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
});
after(async () => {
  await browser?.close();
  server?.close();
});

/** Opens the fixture with a card of `config` and entity `states`. */
async function mount(config, states, { clockTime, ...opts } = {}) {
  const page = await browser.newPage(opts);
  if (clockTime) await page.clock.install({ time: clockTime });
  await page.goto(base);
  await page.waitForFunction(() => customElements.get("layer-card"));
  await page.evaluate(
    ([config, states]) => {
      const el = document.createElement("layer-card");
      el.setConfig({ type: "custom:layer-card", ...config });
      el.hass = window.makeHass(Object.fromEntries(states.map(([id, s, a]) => [id, window.ent(id, s, a)])));
      document.getElementById("host").appendChild(el);
      window.card = el;
    },
    [config, states],
  );
  await page.waitForFunction(() => window.card.shadowRoot?.querySelector(".layer"));
  return page;
}

/** Changes an entity's state, as Home Assistant does: a new hass object. */
function setState(page, id, state, attributes = {}) {
  return page.evaluate(
    ([id, state, attributes]) => {
      const h = window.card.hass ?? window.card._hass;
      window.card.hass = { ...h, states: { ...h.states, [id]: window.ent(id, state, attributes) } };
    },
    [id, state, attributes],
  );
}

const shown = (page, i) =>
  page.evaluate((i) => {
    const el = window.card.shadowRoot.querySelector(`[data-layer="${i}"]`);
    return !!el && getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden";
  }, i);

test("draws shapes, text with live values, and cards", async () => {
  const page = await mount(
    {
      aspect_ratio: "2:1",
      layers: [
        { name: "Bg", shape: { type: "rectangle", fill: "#123456" } },
        { name: "Temp", text: { content: "It is {{ sensor.t | round(1) | unit }}" }, x: 10, y: 10, width: 50, height: 20 },
        { name: "Child", card: { type: "stub", text: "hello" }, x: 50, y: 50, width: 40, height: 40 },
      ],
    },
    [["sensor.t", "21.456", { unit_of_measurement: "°C" }]],
  );
  const text = await page.evaluate(() => window.card.shadowRoot.querySelector('[data-layer="1"] .text').textContent.trim());
  assert.equal(text, "It is 21.5°C");
  await setState(page, "sensor.t", "19", { unit_of_measurement: "°C" });
  await page.waitForFunction(() => window.card.shadowRoot.querySelector('[data-layer="1"] .text').textContent.includes("19.0°C"));
  const child = await page.evaluate(() => window.card.shadowRoot.querySelector("stub-card")?.textContent);
  assert.equal(child, "hello");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("visibility conditions and overrides follow entities", async () => {
  const page = await mount(
    {
      layers: [
        { name: "Lamp", shape: { type: "ellipse", fill: "gold" }, visibility: [{ condition: "state", entity: "light.a", state: "on" }] },
        {
          name: "Dim",
          shape: { type: "rectangle", fill: "red" },
          overrides: [{ conditions: [{ condition: "state", entity: "light.a", state: "off" }], set: { opacity: 0.25 } }],
        },
      ],
    },
    [["light.a", "on"]],
  );
  assert.equal(await shown(page, 0), true);
  await setState(page, "light.a", "off");
  await page.waitForFunction(() => {
    const el = window.card.shadowRoot.querySelector('[data-layer="0"]');
    return !el || getComputedStyle(el).display === "none";
  });
  const op = await page.evaluate(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="1"]')).opacity);
  assert.equal(op, "0.25");
  await page.close();
});

test("sliders work from the keyboard and tell screen readers their value", async () => {
  const page = await mount(
    { layers: [{ name: "Dimmer", control: { type: "slider", entity: "light.a" }, x: 10, y: 40, width: 80, height: 20 }] },
    [["light.a", "on", { brightness: 128, friendly_name: "Lounge lamp" }]],
  );
  const slider = page.locator("layer-card").locator('[role="slider"]');
  assert.equal(await slider.getAttribute("aria-label"), "Lounge lamp");
  assert.equal(await slider.getAttribute("tabindex"), "0");
  await slider.focus();
  await page.keyboard.press("End");
  await page.waitForFunction(() => window.calls.length > 0, null, { timeout: 3000 });
  const last = await page.evaluate(() => window.calls.at(-1));
  assert.equal(last.domain, "light");
  assert.equal(last.service, "turn_on");
  await page.close();
});

test("toggles switch with Space", async () => {
  const page = await mount(
    { layers: [{ name: "Fan", control: { type: "toggle", entity: "switch.fan" }, x: 10, y: 10, width: 20, height: 10 }] },
    [["switch.fan", "off", { friendly_name: "Fan" }]],
  );
  const sw = page.locator("layer-card").locator('[role="switch"]');
  assert.equal(await sw.getAttribute("aria-checked"), "false");
  await sw.focus();
  await page.keyboard.press(" ");
  await page.waitForFunction(() => window.calls.length > 0, null, { timeout: 3000 });
  assert.match(JSON.stringify(await page.evaluate(() => window.calls)), /switch|homeassistant/);
  await page.close();
});

test("layers with tap actions can be reached with Tab and pressed with Enter", async () => {
  const page = await mount(
    { layers: [{ name: "Door", shape: { type: "rectangle", fill: "blue" }, tap_action: { action: "more-info" }, entity: "lock.door" }] },
    [["lock.door", "locked"]],
  );
  const btn = page.locator("layer-card").locator('.tap[role="button"]');
  assert.equal(await btn.getAttribute("aria-label"), "Door");
  await btn.focus();
  await page.keyboard.press("Enter");
  const a = await page.evaluate(() => window.actions);
  assert.equal(a.length, 1);
  assert.equal(a[0].action, "tap");
  assert.equal(a[0].config.tap_action.action, "more-info");
  await page.close();
});

test("loop animations stop for people who ask for less motion", async () => {
  const page = await mount(
    { layers: [{ name: "Fan", shape: { type: "ellipse", fill: "grey" }, animation: { type: "spin", duration: 2 } }] },
    [],
    { reducedMotion: "reduce" },
  );
  const dur = await page.evaluate(() => {
    const el = window.card.shadowRoot.querySelector('[data-layer="0"]');
    const all = [el, ...el.querySelectorAll("*")].map((e) => getComputedStyle(e)).filter((s) => s.animationName !== "none");
    return all.map((s) => s.animationDuration);
  });
  assert.ok(dur.length > 0, "the layer has an animation");
  for (const d of dur) assert.ok(parseFloat(d) < 0.01, `animation ${d} should be cut short`);
  await page.close();
});

test("the editor loads, shows its Edit button, and opens the workspace with the layers listed", async () => {
  const page = await mount(
    { layers: [{ name: "First", shape: { type: "rectangle", fill: "red" } }, { name: "Second", text: { content: "Hi" } }] },
    [["light.a", "on"]],
  );
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
    window.editor = ed;
  });
  const edit = page.locator("layer-card-editor").locator("button.edit-btn");
  await edit.waitFor();
  await edit.click();
  const ws = page.locator("dialog.lc-ws");
  await ws.waitFor();
  // The layers panel lists every layer, top first.
  await ws.locator("layer-card-editor").getByText("First", { exact: true }).first().waitFor();
  await ws.locator("layer-card-editor").getByText("Second", { exact: true }).first().waitFor();
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("the editor uses Home Assistant's own pickers when they are loaded", async () => {
  const page = await mount(
    { layers: [{ name: "Dimmer", control: { type: "slider", entity: "light.a" }, x: 10, y: 40, width: 80, height: 20 }] },
    [["light.a", "on", { brightness: 128 }], ["light.b", "off"]],
  );
  // A stand-in for Home Assistant's ha-selector: it records what it was asked to pick.
  await page.evaluate(() => {
    customElements.define(
      "ha-selector",
      class extends HTMLElement {
        set selector(v) {
          this._s = v;
          this.dataset.kind = Object.keys(v ?? {})[0] ?? "";
        }
        get selector() {
          return this._s;
        }
      },
    );
  });
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws layer-card-editor");
  await ws.getByText("Dimmer", { exact: true }).first().click();
  await ws.getByText("Control", { exact: true }).first().click();
  const ent = ws.locator('ha-selector[data-kind="entity"]').first();
  await ent.waitFor({ state: "attached" });
  assert.equal(await ent.evaluate((el) => el.value), "light.a");
  assert.ok((await ws.locator('ha-selector[data-kind="icon"]').count()) > 0, "icon picker");
  // Picking an entity changes the layer: the picker then shows the new entity.
  await ent.evaluate((el) => el.dispatchEvent(new CustomEvent("value-changed", { detail: { value: "light.b" }, bubbles: true, composed: true })));
  await page.waitForFunction(
    () => {
      const find = (root) => {
        for (const el of root.querySelectorAll("*")) {
          if (el.tagName === "HA-SELECTOR" && el.dataset.kind === "entity" && el.value === "light.b") return true;
          if (el.shadowRoot && find(el.shadowRoot)) return true;
        }
        return false;
      };
      return find(document);
    },
    null,
    { timeout: 3000 },
  );
  await page.close();
});

test("taps inside the card show, hide and toggle layers: a popup without helpers", async () => {
  const page = await mount(
    {
      layers: [
        { name: "Open", shape: { type: "rectangle", fill: "blue" }, width: 20, height: 20, tap_action: { action: "layer-card", toggle: "menu" } },
        { name: "Menu", id: "menu", folder: {}, hidden: true },
        { name: "Panel", parent: "menu", shape: { type: "rectangle", fill: "white" }, x: 30, y: 30, width: 40, height: 40 },
        { name: "Close", parent: "menu", shape: { type: "ellipse", fill: "red" }, x: 60, y: 30, width: 10, height: 10, tap_action: { action: "layer-card", hide: "menu" } },
        { name: "Toast", shape: { type: "rectangle", fill: "green" }, hidden: true, x: 0, y: 80, width: 100, height: 20 },
        { name: "Ping", shape: { type: "rectangle", fill: "grey" }, x: 80, y: 0, width: 20, height: 20, tap_action: { action: "layer-card", show: "Toast", reset_after: 1 } },
      ],
    },
    [],
  );
  const menuShown = () =>
    page.evaluate(() => {
      const el = window.card.shadowRoot.querySelector('[data-layer="1"]');
      return !!el && getComputedStyle(el).display !== "none";
    });
  assert.equal(await menuShown(), false);
  const press = (i) => page.locator("layer-card").locator(`[data-layer="${i}"] > .tap`).click();
  await press(0);
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="1"]')).display !== "none");
  await press(3);
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="1"]')).display === "none");
  // Nothing went to Home Assistant.
  assert.deepEqual(await page.evaluate(() => window.actions), []);
  // A layer shown for a while hides itself again.
  await press(5);
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="4"]')).display !== "none");
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="4"]')).display === "none", null, { timeout: 3000 });
  await page.close();
});

test("text shows how long ago and local numbers", async () => {
  const page = await mount(
    { layers: [{ name: "T", text: { content: "{{ sensor.p | number(0) }} W · {{ binary_sensor.d.last_changed | ago }}" } }] },
    [["sensor.p", "12345.6"], ["binary_sensor.d", "on"]],
  );
  await page.evaluate(() => {
    const h = window.card.hass ?? window.card._hass;
    const d = { ...h.states["binary_sensor.d"], last_changed: new Date(Date.now() - 3 * 3600_000).toISOString() };
    window.card.hass = { ...h, states: { ...h.states, "binary_sensor.d": d } };
  });
  await page.waitForFunction(() => window.card.shadowRoot.querySelector(".text")?.textContent.includes("3 hours ago"));
  const t = await page.evaluate(() => window.card.shadowRoot.querySelector(".text").textContent.trim());
  assert.equal(t, "12,346 W · 3 hours ago");
  await page.close();
});

test("the editor sets up show and hide actions for layers in this card", async () => {
  const page = await mount(
    {
      layers: [
        { name: "Open", shape: { type: "rectangle", fill: "blue" }, tap_action: { action: "layer-card", toggle: "menu" } },
        { name: "Menu", id: "menu", folder: {}, hidden: true },
      ],
    },
    [],
  );
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws layer-card-editor");
  await ws.getByText("Open", { exact: true }).first().click();
  await ws.locator(".tabs button", { hasText: "Actions" }).first().click();
  const row = ws.locator(".local-action").first();
  await row.waitFor();
  const sel = row.locator("label", { hasText: "menu" }).locator("select");
  assert.equal(await sel.inputValue(), "toggle");
  await sel.selectOption("show");
  assert.equal(await row.locator("label", { hasText: "menu" }).locator("select").inputValue(), "show");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("map style: a drag moves the card and doesn't tap; a plain tap still does", async () => {
  const page = await mount(
    {
      movement: "map",
      map: { start: "center" },
      design: { width: 400, height: 300, pages: 2, pages_across: 2 },
      layers: [
        { name: "Bg", shape: { type: "rectangle", fill: "#333" }, x: 0, y: 0, width: 100, height: 100 },
        { name: "Go", shape: { type: "rectangle", fill: "red" }, x: 40, y: 40, width: 20, height: 20, tap_action: { action: "call-service", service: "light.toggle", target: { entity_id: "light.a" } } },
      ],
    },
    [["light.a", "on"]],
    { viewport: { width: 500, height: 700 } },
  );
  await page.evaluate(() => (document.getElementById("host").style.width = "400px"));
  await page.waitForFunction(() => window.card.shadowRoot.querySelector("ha-card.move-map"));
  const transform = () => page.evaluate(() => window.card.shadowRoot.querySelector(".scaler").style.transform);
  const t0 = await transform();
  const r = await page.evaluate(() => {
    const b = window.card.shadowRoot.querySelector('[data-layer="1"]').getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  });
  await page.mouse.move(r.x, r.y);
  await page.mouse.down();
  await page.mouse.move(r.x + 80, r.y + 60, { steps: 6 });
  await page.mouse.up();
  await page.waitForTimeout(300);
  assert.notEqual(await transform(), t0);
  assert.equal(await page.evaluate(() => window.actions.length), 0);
  const r2 = await page.evaluate(() => {
    const b = window.card.shadowRoot.querySelector('[data-layer="1"]').getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  });
  await page.mouse.click(r2.x, r2.y);
  await page.waitForFunction(() => window.actions.length > 0, null, { timeout: 3000 });
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("horizontal pages scroll sideways with page dots", async () => {
  const page = await mount(
    {
      movement: "horizontal",
      page_dots: "bottom",
      design: { width: 400, height: 300, pages_across: 3 },
      layers: [{ name: "A", shape: { type: "rectangle", fill: "red" }, x: 0, y: 0, width: 33, height: 100 }],
    },
    [],
  );
  await page.evaluate(() => (document.getElementById("host").style.width = "400px"));
  await page.waitForFunction(() => window.card.shadowRoot.querySelectorAll(".dots span").length === 3 && window.card.shadowRoot.querySelector(".hscroller").clientWidth === 400);
  await page.waitForTimeout(200);
  await page.evaluate(() => window.card.shadowRoot.querySelectorAll(".dots span")[2].click());
  await page.waitForFunction(() => window.card.shadowRoot.querySelector(".hscroller").scrollLeft > 700, null, { timeout: 3000 });
  await page.close();
});

test("Magic Move: a tap switches scene and the layers glide there, fading out what the scene hides", async () => {
  const page = await mount(
    {
      design: { width: 800, height: 400 },
      scenes: [{ id: "movie", name: "Movie" }],
      magic_move: { duration: 400 },
      layers: [
        { name: "Box", shape: { type: "rectangle", fill: "blue" }, x: 0, y: 0, width: 20, height: 20, scenes: { movie: { x: 70, y: 60 } } },
        { name: "Lamp", shape: { type: "ellipse", fill: "gold" }, x: 40, y: 40, width: 10, height: 10, scenes: { movie: { hidden: true } } },
        { name: "Go", shape: { type: "rectangle", fill: "grey" }, x: 90, y: 0, width: 10, height: 10, tap_action: { action: "layer-card", scene: "next" } },
      ],
    },
    [],
  );
  const left = () => page.evaluate(() => window.card.shadowRoot.querySelector('[data-layer="0"]').getBoundingClientRect().left - window.card.shadowRoot.querySelector(".canvas").getBoundingClientRect().left);
  const start = await left();
  await page.locator("layer-card").locator('[data-layer="2"] > .tap').click();
  await page.waitForTimeout(150);
  const mid = await left();
  // Part way there, and the hidden layer is still drawn, fading.
  assert.ok(mid > start + 5, `moving (${start} → ${mid})`);
  assert.equal(await shown(page, 1), true);
  await page.waitForTimeout(600);
  const end = await left();
  assert.ok(end > mid, `arrived (${mid} → ${end})`);
  assert.equal(await shown(page, 1), false);
  // And back again.
  await page.locator("layer-card").locator('[data-layer="2"] > .tap').click();
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="1"]')).display !== "none");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("on a phone the workspace has bottom tabs, pages and layer chips", async () => {
  const page = await mount(
    { layers: [{ name: "First", shape: { type: "rectangle", fill: "red" }, x: 10, y: 10, width: 50, height: 50 }] },
    [],
    { viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true },
  );
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws");
  await ws.waitFor();
  assert.ok(await ws.evaluate((d) => d.classList.contains("phone")), "phone layout");
  await ws.locator('.p-tabs [data-p="layers"]').click();
  await page.waitForFunction(() => {
    const find = (r) => { for (const e of r.querySelectorAll("*")) { if (e.tagName === "DIALOG") return e; if (e.shadowRoot) { const x = find(e.shadowRoot); if (x) return x; } } };
    const d = find(document) ?? document.querySelector("dialog");
    return d.classList.contains("page-open") && d.querySelector("layer-card-editor").getAttribute("sheet") === "layers";
  });
  await ws.locator("layer-card-editor").getByText("First", { exact: true }).first().click();
  // Picking a layer closes the page and shows its quick controls.
  await ws.locator(".p-chips").waitFor();
  assert.ok(await ws.evaluate((d) => d.classList.contains("has-sel") && !d.classList.contains("page-open")), "layer chips");
  await ws.locator('.p-chips [data-chip="size"]').click();
  await ws.locator(".p-strip .vw").waitFor();
  assert.equal(await ws.locator(".p-strip .vw").textContent(), "50%");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("pictures dragged in or pasted become picture layers, uploaded as a type Home Assistant takes", async () => {
  const page = await mount({ layers: [{ name: "Base", shape: { type: "rectangle", fill: "red" } }] }, []);
  await page.evaluate(async () => {
    const h = window.card._hass ?? window.card.hass;
    window.uploads = [];
    // Home Assistant's picture upload: remembers what it was sent.
    h.fetchWithAuth = async (path, init) => {
      const f = init.body.get("file");
      window.uploads.push({ path, type: f.type, name: f.name });
      return new Response(JSON.stringify({ id: `img${window.uploads.length}` }), { status: 200 });
    };
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = h;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws");
  await ws.waitFor();
  await page.evaluate(() => {
    window.wsd = () => document.querySelector("layer-card-editor").shadowRoot.querySelector("dialog.lc-ws");
  });
  await page.waitForFunction(() => window.wsd()?.querySelector("layer-card")?.shadowRoot?.querySelector(".canvas"));
  const layers = () => page.evaluate(() => window.wsd().querySelector("layer-card-editor")._config.layers);

  // A WebP file from the desktop, dropped on the canvas: converted to PNG, uploaded, centred where dropped.
  await page.evaluate(async () => {
    const c = document.createElement("canvas");
    c.width = 200;
    c.height = 100;
    c.getContext("2d").fillRect(0, 0, 200, 100);
    const blob = await new Promise((r) => c.toBlob(r, "image/webp"));
    const dt = new DataTransfer();
    dt.items.add(new File([blob], "sunset_photo.webp", { type: "image/webp" }));
    const cv = window.wsd().querySelector("layer-card").shadowRoot.querySelector(".canvas").getBoundingClientRect();
    const at = { clientX: cv.left + cv.width * 0.5, clientY: cv.top + cv.height * 0.5, bubbles: true, cancelable: true, dataTransfer: dt };
    const view = window.wsd().querySelector(".view");
    view.dispatchEvent(new DragEvent("dragenter", at));
    view.dispatchEvent(new DragEvent("dragover", at));
    view.dispatchEvent(new DragEvent("drop", at));
  });
  await page.waitForFunction(() => window.wsd().querySelector("layer-card-editor")._config.layers.length === 2);
  let ls = await layers();
  assert.equal(ls[1].name, "sunset photo");
  assert.equal(ls[1].picture.url, "/api/image/serve/img1/original");
  assert.equal(Math.round(ls[1].x + ls[1].width / 2), 50);
  const up = await page.evaluate(() => window.uploads);
  assert.equal(up[0].path, "/api/image/upload");
  assert.equal(up[0].type, "image/png");
  assert.equal(await ws.locator(".view").evaluate((v) => v.classList.contains("dropping")), false);

  // A picture dragged out of a web page (as HTML with an <img>) from this site: linked as it is.
  await page.evaluate(() => {
    const dt = new DataTransfer();
    dt.setData("text/html", '<a href="/page"><img src="/local/garden.png"></a>');
    dt.setData("text/uri-list", "http://example.invalid/page");
    window.wsd().querySelector(".view").dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: dt }));
  });
  await page.waitForFunction(() => window.wsd().querySelector("layer-card-editor")._config.layers.length === 3);
  ls = await layers();
  assert.equal(ls[2].picture.url, "/local/garden.png");
  assert.equal(ls[2].name, "garden");

  // Ctrl+V with a picture on the clipboard.
  await page.evaluate(async () => {
    const c = document.createElement("canvas");
    c.width = c.height = 50;
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    const dt = new DataTransfer();
    dt.items.add(new File([blob], "image.png", { type: "image/png" }));
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "v", ctrlKey: true, bubbles: true, cancelable: true }));
    window.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
  });
  await page.waitForFunction(() => window.wsd().querySelector("layer-card-editor")._config.layers.length === 4);
  ls = await layers();
  assert.equal(ls[3].picture.url, "/api/image/serve/img2/original");
  assert.equal((await page.evaluate(() => window.uploads))[1].type, "image/png");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("remove background: solid colour and the AI cut-out make a transparent PNG and swap the picture", async () => {
  // A white picture with a red square: made in the page, as a data URL.
  const page = await mount({ layers: [{ name: "Logo", picture: { url: "" }, x: 10, y: 10, width: 50, height: 50 }] }, []);
  await page.evaluate(async () => {
    const c = document.createElement("canvas");
    c.width = c.height = 60;
    const g = c.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, 60, 60);
    g.fillStyle = "#d22";
    g.fillRect(20, 20, 20, 20);
    const cfg = JSON.parse(window.card.configJson);
    cfg.layers[0].picture.url = c.toDataURL("image/png");
    window.card.setConfig(cfg);
    const h = window.card._hass ?? window.card.hass;
    window.uploads = [];
    const served = await new Promise((r) => c.toBlob(r, "image/png"));
    h.fetchWithAuth = async (path, init) => {
      // Reading a picture back from Home Assistant.
      if (!init) return new Response(served, { status: 200, headers: { "content-type": "image/png" } });
      const f = init.body.get("file");
      const bmp = await createImageBitmap(f);
      const cv = new OffscreenCanvas(bmp.width, bmp.height);
      const cx = cv.getContext("2d");
      cx.drawImage(bmp, 0, 0);
      window.uploads.push({ type: f.type, corner: cx.getImageData(1, 1, 1, 1).data[3], middle: cx.getImageData(30, 30, 1, 1).data[3] });
      return new Response(JSON.stringify({ id: `cut${window.uploads.length}` }), { status: 200 });
    };
    // A stand-in for Transformers.js: "cuts out" by returning a fixed transparent PNG.
    const fake = `export async function pipeline(task, model, o) {
      window.bgModel = { task, model, dtype: o.dtype };
      o.progress_callback?.({ status: "progress_total", progress: 50 });
      return async () => ({ toBlob: async () => { const c = new OffscreenCanvas(60, 60); c.getContext("2d"); return c.convertToBlob({ type: "image/png" }); } });
    }`;
    window.__layerCardBgLib = `data:text/javascript,${encodeURIComponent(fake)}`;
    localStorage.removeItem("layer-card-bg-method");
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = h;
    ed.setConfig(cfg);
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws layer-card-editor");
  await ws.getByText("Logo", { exact: true }).first().click();
  await ws.locator(".tabs button", { hasText: "Picture" }).first().click();
  await ws.locator("button.bg-remove-btn").click();
  const modal = ws.locator(".modal.bg-remove");
  await modal.waitFor();

  // Solid colour: instant; the white goes, the red square stays.
  await modal.locator(".choice", { hasText: "Solid colour" }).click();
  await modal.locator(".bgr-img.checker img").waitFor();
  await modal.locator("button", { hasText: "Use this" }).click();
  await modal.waitFor({ state: "detached" });
  const up = await page.evaluate(() => window.uploads);
  assert.deepEqual(up[0], { type: "image/png", corner: 0, middle: 255 });
  const url = () => page.evaluate(() => window.card.shadowRoot ? document.querySelector("layer-card-editor").shadowRoot.querySelector("dialog.lc-ws layer-card-editor")._config.layers[0].picture.url : "");
  assert.equal(await url(), "/api/image/serve/cut1/original");

  // The AI cut-out (with the stand-in library), remembered as the last method used.
  await ws.locator("button.bg-remove-btn").click();
  await modal.waitFor();
  await modal.locator(".choice", { hasText: "Auto: anything" }).click();
  await modal.locator("button", { hasText: "Cut out" }).click();
  await modal.locator(".bgr-img.checker img").waitFor();
  assert.deepEqual(await page.evaluate(() => window.bgModel), { task: "background-removal", model: "onnx-community/BiRefNet_lite-ONNX", dtype: "fp16" });
  await modal.locator("button", { hasText: "Use this" }).click();
  await modal.waitFor({ state: "detached" });
  assert.equal(await url(), "/api/image/serve/cut2/original");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

/** Opens the workspace editor for the mounted card. */
async function openWorkspace(page) {
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws");
  await ws.waitFor();
  await ws.locator("layer-card-overlay").waitFor();
  return ws;
}
const wsConfig = (ws) => ws.locator("layer-card-editor").evaluate((e) => JSON.parse(JSON.stringify(e._config)));
const busSel = (page) => page.evaluate(() => window.__layerCardBus.selected);
const boxCentre = async (ws, i) => {
  const b = await ws.locator(`layer-card-overlay .box[data-i="${i}"]`).boundingBox();
  return [b.x + b.width / 2, b.y + b.height / 2];
};

test("a locked layer lets clicks through to the layer under it, even while it is selected", async () => {
  const page = await mount(
    {
      design: { width: 800, height: 400 },
      layers: [
        { name: "Under", shape: { type: "rectangle", fill: "blue" }, x: 10, y: 10, width: 60, height: 60 },
        { name: "Glass", shape: { type: "rectangle", fill: "#ffffff40" }, x: 0, y: 0, width: 100, height: 100, locked: true },
      ],
    },
    [],
  );
  const ws = await openWorkspace(page);
  await ws.locator("layer-card-editor").getByText("Glass", { exact: true }).first().click();
  await page.waitForFunction(() => window.__layerCardBus.selected === 1);
  const [x, y] = await boxCentre(ws, 0);
  await page.mouse.click(x, y);
  await page.waitForFunction(() => window.__layerCardBus.selected === 0);
  assert.equal(await busSel(page), 0);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("a selected folder gets a box that moves and scales everything in it", async () => {
  const page = await mount(
    {
      design: { width: 800, height: 400 },
      layers: [
        { name: "Group", id: "g", folder: {} },
        { name: "A", parent: "g", shape: { type: "rectangle", fill: "red" }, x: 10, y: 10, width: 10, height: 20 },
        { name: "B", parent: "g", text: { content: "Hi", size: 20 }, x: 30, y: 30, width: 20, height: 20 },
      ],
    },
    [],
  );
  const ws = await openWorkspace(page);
  await ws.locator("layer-card-editor").getByText("Group", { exact: true }).first().click();
  const box = ws.locator('layer-card-overlay .box.folder[data-i="0"]');
  await box.waitFor();
  const b = await box.boundingBox();
  // Move: drag the folder's box by a tenth of the canvas width.
  const canvas = await ws.locator("layer-card-overlay .overlay").boundingBox();
  const dx = canvas.width / 10;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2 + dx / 2, b.y + b.height / 2, { steps: 3 });
  await page.mouse.move(b.x + b.width / 2 + dx, b.y + b.height / 2, { steps: 3 });
  await page.mouse.up();
  let c = await wsConfig(ws);
  assert.ok(Math.abs(c.layers[1].x - 20) < 1.5, `A moved: ${c.layers[1].x}`);
  assert.ok(Math.abs(c.layers[2].x - 40) < 1.5, `B moved: ${c.layers[2].x}`);
  assert.equal(c.layers[0].x, undefined, "the folder itself has no place");
  // Scale: drag the bottom-right handle out to double the box.
  const se = await ws.locator('layer-card-overlay .box.folder[data-i="0"] .handle.se').boundingBox();
  const b2 = await box.boundingBox();
  await page.mouse.move(se.x + se.width / 2, se.y + se.height / 2);
  await page.mouse.down();
  await page.mouse.move(se.x + se.width / 2 + b2.width / 2, se.y + se.height / 2 + b2.height / 2, { steps: 3 });
  await page.mouse.move(se.x + se.width / 2 + b2.width, se.y + se.height / 2 + b2.height, { steps: 3 });
  await page.mouse.up();
  c = await wsConfig(ws);
  assert.ok(Math.abs(c.layers[1].width - 20) < 2, `A scaled: ${c.layers[1].width}`);
  assert.ok(Math.abs(c.layers[2].width - 40) < 3, `B scaled: ${c.layers[2].width}`);
  assert.ok(c.layers[2].text.size > 30, `text scaled: ${c.layers[2].text.size}`);
  assert.ok(Math.abs(c.layers[1].x - 20) < 1.5, `top-left corner stays: ${c.layers[1].x}`);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("states: edit one on the canvas, then the layer animates into it when the entity changes", async () => {
  const page = await mount(
    {
      design: { width: 800, height: 400 },
      layers: [
        {
          name: "Door", shape: { type: "rectangle", fill: "grey" }, x: 10, y: 10, width: 20, height: 40,
          overrides: [{ name: "Open", conditions: [{ condition: "state", entity: "binary_sensor.door", state: "on" }], set: { transition: { duration: 600, easing: "ease-in-out" } } }],
        },
      ],
    },
    [["binary_sensor.door", "off"]],
  );
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.getByText("Door", { exact: true }).first().click();
  await ed.locator(".tabs button", { hasText: "When" }).click();
  await ed.getByRole("button", { name: "✎ Edit on canvas" }).click();
  await page.waitForFunction(() => window.__layerCardBus.ruleEdit?.rule === 0);
  // Drag the layer: the move goes into the state, not the layer.
  const [x, y] = await boxCentre(ws, 0);
  const canvas = await ws.locator("layer-card-overlay .overlay").boundingBox();
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + canvas.width / 4, y, { steps: 4 });
  await page.mouse.move(x + canvas.width / 2, y, { steps: 4 });
  await page.mouse.up();
  const c = await wsConfig(ws);
  assert.equal(c.layers[0].x, 10, "the layer stays");
  assert.ok(Math.abs(c.layers[0].overrides[0].set.x - 60) < 1.5, `the state moved: ${c.layers[0].overrides[0].set.x}`);
  assert.deepEqual(c.layers[0].overrides[0].set.transition, { duration: 600, easing: "ease-in-out" });
  await ed.getByRole("button", { name: "✓ Done" }).click();
  await page.waitForFunction(() => !window.__layerCardBus.ruleEdit);
  await page.locator("dialog.lc-ws").evaluate((d) => d.close?.());
  // On the dashboard card: the entity turns on and the layer glides over.
  await page.evaluate((c) => window.card.setConfig(c), c);
  const left = () => page.evaluate(() => window.card.shadowRoot.querySelector('[data-layer="0"]').getBoundingClientRect().left - window.card.shadowRoot.querySelector(".canvas").getBoundingClientRect().left);
  const start = await left();
  await setState(page, "binary_sensor.door", "on");
  await page.waitForTimeout(250);
  const mid = await left();
  await page.waitForTimeout(700);
  const end = await left();
  assert.ok(mid > start + 5 && end > mid + 5, `glides: ${start} → ${mid} → ${end}`);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("anchor point: picking one keeps a turned layer in place and shows its target on the canvas", async () => {
  const page = await mount(
    { design: { width: 800, height: 400 }, layers: [{ name: "Arm", shape: { type: "rectangle", fill: "red" }, x: 40, y: 20, width: 20, height: 40, rotation: 45 }] },
    [],
  );
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.getByText("Arm", { exact: true }).first().click();
  await ed.locator(".tabs button", { hasText: "Layer" }).first().click();
  const rect = () => ws.locator('layer-card [data-layer="0"]').first().evaluate((el) => {
    const r = el.getBoundingClientRect();
    return [r.left, r.top, r.width, r.height].map(Math.round);
  });
  const before = await rect();
  await ed.getByRole("button", { name: "Bottom right", exact: true }).first().click();
  await page.waitForTimeout(200);
  const c = await wsConfig(ws);
  assert.equal(c.layers[0].origin, "bottom right");
  const after = await rect();
  for (let k = 0; k < 4; k++) assert.ok(Math.abs(after[k] - before[k]) <= 2, `stays put: ${before} → ${after}`);
  const style = await ws.locator('layer-card [data-layer="0"]').first().getAttribute("style");
  assert.match(style, /transform-origin: 100% 100%/);
  const anchor = ws.locator("layer-card-overlay .anchor");
  await anchor.waitFor();
  // Turning by the handle pivots around the anchor: the target stays where it is.
  const centre = async (loc) => {
    const b = await loc.boundingBox();
    return [b.x + b.width / 2, b.y + b.height / 2];
  };
  const a0 = await centre(anchor);
  const h = await centre(ws.locator("layer-card-overlay .box.selected .rotate"));
  await page.mouse.move(h[0], h[1]);
  await page.mouse.down();
  await page.mouse.move(h[0] + 20, h[1] + 30, { steps: 4 });
  await page.mouse.move(h[0] + 40, h[1] + 60, { steps: 4 });
  await page.mouse.up();
  const turned = await wsConfig(ws);
  assert.notEqual(turned.layers[0].rotation, 45, "turned");
  const a1 = await centre(anchor);
  assert.ok(Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) < 3, `anchor stays: ${a0} → ${a1}`);
  // ⊕ Adjust: a click in the layer moves the anchor there; Esc puts it back; ✓ keeps it.
  const box = ws.locator('layer-card-overlay .box[data-i="0"]');
  await ed.getByRole("button", { name: "⊕ Adjust" }).click();
  await page.waitForFunction(() => window.__layerCardBus.mode === "anchor");
  await ws.locator('layer-card-overlay .anchor:not(.passive)').waitFor();
  let c0 = await centre(box);
  await page.mouse.click(c0[0], c0[1]);
  let cfg = await wsConfig(ws);
  assert.equal(cfg.layers[0].origin, undefined, "clicked the middle");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => window.__layerCardBus.mode === "move");
  cfg = await wsConfig(ws);
  assert.equal(cfg.layers[0].origin, "bottom right", "Esc puts it back");
  await ed.getByRole("button", { name: "⊕ Adjust" }).click();
  await page.waitForFunction(() => window.__layerCardBus.mode === "anchor");
  c0 = await centre(box);
  await page.mouse.click(c0[0], c0[1]);
  await ws.locator('.mode-bar button[data-a="mode-done"]').click();
  await page.waitForFunction(() => window.__layerCardBus.mode === "move");
  cfg = await wsConfig(ws);
  assert.equal(cfg.layers[0].origin, undefined, "✓ keeps it");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("a clipped layer's blend mode still mixes with the layer below", async () => {
  const page = await mount(
    {
      design: { width: 400, height: 200 },
      layers: [
        { name: "Base", shape: { type: "rectangle", fill: "#808080" }, x: 0, y: 0, width: 100, height: 100 },
        { name: "Top", shape: { type: "rectangle", fill: "#ff0000" }, x: 0, y: 0, width: 100, height: 100, clip_to_below: true, blend_mode: "multiply" },
      ],
    },
    [],
  );
  await page.waitForFunction(() => window.card.shadowRoot.querySelector('.cm[data-clip="1"]'));
  const s = await page.evaluate(() => {
    const cm = window.card.shadowRoot.querySelector('.cm[data-clip="1"]');
    return { outer: getComputedStyle(cm).mixBlendMode, inner: getComputedStyle(cm.querySelector('.layer[data-layer="1"]')).mixBlendMode };
  });
  assert.deepEqual(s, { outer: "multiply", inner: "normal" });
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("mask handles: drag the centre and size on the canvas", async () => {
  const page = await mount(
    { design: { width: 800, height: 400 }, layers: [{ name: "Photo", shape: { type: "rectangle", fill: "teal" }, x: 0, y: 0, width: 50, height: 50, mask: { type: "circle" } }] },
    [],
  );
  const ws = await openWorkspace(page);
  await ws.locator("layer-card-editor").getByText("Photo", { exact: true }).first().click();
  const c = ws.locator("layer-card-overlay .mcentre");
  await c.waitFor();
  const b = await c.boundingBox();
  const box = await ws.locator('layer-card-overlay .box[data-i="0"]').boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2 - box.width / 8, b.y + b.height / 2, { steps: 3 });
  await page.mouse.move(b.x + b.width / 2 - box.width / 4, b.y + b.height / 2, { steps: 3 });
  await page.mouse.up();
  let m = (await wsConfig(ws)).layers[0].mask;
  assert.ok(Math.abs(m.x - 25) < 2 && Math.abs(m.y - 50) < 1, `centre moved: ${m.x}, ${m.y}`);
  assert.ok(m.width > 100, `kept the old circle's size: ${m.width}`);
  const sz = await ws.locator("layer-card-overlay .msize").boundingBox();
  await page.mouse.move(sz.x + sz.width / 2, sz.y + sz.height / 2);
  await page.mouse.down();
  await page.mouse.move(sz.x - 20, sz.y + sz.height / 2, { steps: 3 });
  await page.mouse.move(sz.x - 40, sz.y + sz.height / 2, { steps: 3 });
  await page.mouse.up();
  const m2 = (await wsConfig(ws)).layers[0].mask;
  assert.ok(m2.width < m.width, `smaller: ${m.width} → ${m2.width}`);
  const style = await ws.locator('layer-card [data-layer="0"]').first().evaluate((el) => el.outerHTML);
  assert.match(style, /mask-position/);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("crop to content hides a picture's see-through edges", async () => {
  const page = await mount({ design: { width: 400, height: 400 }, layers: [{ name: "Blank", shape: { type: "rectangle" } }] }, []);
  // A 100 × 100 picture, see-through except a block from (20, 30) to (60, 90).
  const url = await page.evaluate(() => {
    const c = document.createElement("canvas");
    c.width = 100;
    c.height = 100;
    const x = c.getContext("2d");
    x.fillStyle = "red";
    x.fillRect(20, 30, 40, 60);
    return c.toDataURL("image/png");
  });
  await page.evaluate((url) => window.card.setConfig({ type: "custom:layer-card", design: { width: 400, height: 400 }, layers: [{ name: "Pic", picture: { url, fit: "stretch" }, x: 0, y: 0, width: 50, height: 50 }] }), url);
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.getByText("Pic", { exact: true }).first().click();
  await ed.locator(".tabs button", { hasText: "Layer" }).first().click();
  await ed.getByText("Transform and crop").first().click();
  await ed.getByRole("button", { name: "✂ Crop to content" }).click();
  // The layer's box shrinks to the visible block; the rest of the picture reaches past it, hidden.
  let l;
  for (let k = 0; k < 20 && !l?.bleed; k++) {
    l = (await wsConfig(ws)).layers[0];
    if (!l.bleed) await page.waitForTimeout(100);
  }
  assert.deepEqual([l.x, l.y, l.width, l.height, l.crop], [10, 15, 20, 30, undefined]);
  assert.deepEqual(l.bleed, { left: 50, top: 50, right: 100, bottom: 16.67 });
  // Crop opens it out to the whole picture again, and Done shrinks it back.
  await page.evaluate(() => { window.__layerCardBus.mode = "crop"; window.__layerCardBus.dispatchEvent(new CustomEvent("state")); });
  for (let k = 0; k < 20 && l.bleed; k++) {
    l = (await wsConfig(ws)).layers[0];
    if (l.bleed) await page.waitForTimeout(100);
  }
  assert.deepEqual([l.x, l.y, l.width, l.height], [0, 0, 50, 50]);
  assert.deepEqual(l.crop, { top: 30, left: 20, bottom: 10, right: 40 });
  await page.evaluate(() => { window.__layerCardBus.mode = "move"; window.__layerCardBus.dispatchEvent(new CustomEvent("state")); });
  for (let k = 0; k < 20 && !l.bleed; k++) {
    l = (await wsConfig(ws)).layers[0];
    if (!l.bleed) await page.waitForTimeout(100);
  }
  assert.deepEqual([l.x, l.y, l.width, l.height], [10, 15, 20, 30]);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("a clipping mask follows a cropped base, finished crops included", async () => {
  const page = await mount(
    {
      design: { width: 400, height: 200 },
      layers: [
        { name: "Base", shape: { type: "ellipse", fill: "#888" }, x: 30, y: 10, width: 20, height: 80, bleed: { left: 100 } },
        { name: "Red", shape: { type: "rectangle", fill: "red" }, x: 0, y: 0, width: 100, height: 100, clip_to_below: true },
      ],
    },
    [],
  );
  // The card measures the base after it is laid out, so wait for the mask to settle on it.
  await page.waitForFunction(() => window.card.shadowRoot.querySelector('.cm[data-clip="1"]')?.offsetWidth === 160, null, { timeout: 5000 }).catch(() => {});
  const m = await page.evaluate(() => {
    const cm = window.card.shadowRoot.querySelector('.cm[data-clip="1"]');
    const s = getComputedStyle(cm);
    return { left: cm.offsetLeft, width: cm.offsetWidth, image: s.maskImage || s.webkitMaskImage, comp: s.maskComposite };
  });
  // The mask covers the whole ellipse (twice the box, reaching left) and is cut to the box that shows.
  assert.equal(m.left, 40);
  assert.equal(m.width, 160);
  assert.match(m.image, /linear-gradient/);
  assert.match(m.comp, /intersect/);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("duplicate puts the copy in the exact same spot; a new state starts from the entity's active state", async () => {
  const page = await mount({ design: { width: 400, height: 400 }, layers: [{ name: "Arm", entity: "media_player.deck", shape: { type: "rectangle" }, x: 12, y: 34, width: 20, height: 30, rotation: 15 }] }, []);
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.getByText("Arm", { exact: true }).first().click();
  await ed.locator('button[title="Duplicate (Ctrl+D)"]').click();
  let ls;
  for (let k = 0; k < 20 && (ls?.length ?? 0) < 2; k++) {
    ls = (await wsConfig(ws)).layers;
    if (ls.length < 2) await page.waitForTimeout(100);
  }
  assert.equal(ls.length, 2);
  for (const l of ls) assert.deepEqual([l.x, l.y, l.width, l.height, l.rotation], [12, 34, 20, 30, 15]);
  await ed.locator(".tabs button", { hasText: "When" }).first().click();
  await ed.getByRole("button", { name: "+ Add state" }).click();
  let o;
  for (let k = 0; k < 20 && !o; k++) {
    const c = await wsConfig(ws);
    o = c.layers.find((l) => l.overrides?.length)?.overrides[0];
    if (!o) await page.waitForTimeout(100);
  }
  assert.deepEqual(o.conditions, [{ condition: "state", entity: "media_player.deck", state: "playing" }]);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("an entity link can be narrowed to one device's entities", async () => {
  const page = await mount({ design: { width: 400, height: 400 }, layers: [{ name: "Arm", shape: { type: "rectangle" }, rotation: { entity: "sensor.deck_level" } }] },
    [["sensor.deck_level", "3"], ["media_player.deck", "playing"], ["light.lamp", "on"]]);
  await page.evaluate(() => {
    const h = { ...window.card.hass, devices: { d1: { name: "Turntable" }, d2: { name: "Lamp" } },
      entities: { "sensor.deck_level": { device_id: "d1" }, "media_player.deck": { device_id: "d1" }, "light.lamp": { device_id: "d2" } } };
    window.card.hass = h;
  });
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.getByText("Arm", { exact: true }).first().click();
  await ed.locator(".tabs button", { hasText: "Layer" }).first().click();
  const bind = ed.locator(".binding").first();
  await bind.waitFor();
  const dev = bind.locator("select").first();
  // Nothing narrows the list until a device is picked; then only its entities are offered.
  const opts = () => bind.locator("datalist option").evaluateAll((o) => o.map((x) => x.value).sort());
  assert.equal(await dev.inputValue(), "");
  assert.ok((await opts()).length >= 3);
  await dev.selectOption("d1");
  await page.waitForTimeout(100);
  assert.deepEqual(await opts(), ["media_player.deck", "sensor.deck_level"]);
  await dev.selectOption("d2");
  await page.waitForTimeout(100);
  assert.deepEqual(await opts(), ["light.lamp"]);
  await dev.selectOption("");
  await page.waitForTimeout(100);
  assert.ok((await opts()).length >= 3);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("text Align and In the box work over paragraph alignment, auto height and lock scale", async () => {
  const page = await mount({ design: { width: 400, height: 400 }, layers: [
    { name: "Para", text: { content: '<div style="text-align: left">Hello</div><div>World</div>', size: 20 }, x: 0, y: 0, width: 50, height: "auto" },
    { name: "Locked", text: { content: "Hi", size: 20, align: "right", valign: "bottom" }, x: 0, y: 50, width: 50, height: 25, lock_scale: { width: 200, height: 100 } },
  ] }, []);
  // Lock scale keeps the text's own box: it sits bottom right.
  const gap = () => page.evaluate(() => {
    const t = window.card.shadowRoot.querySelectorAll(".text")[1];
    const L = t.closest(".layer").getBoundingClientRect();
    const r = document.createRange();
    r.selectNodeContents(t);
    const b = r.getBoundingClientRect();
    return [Math.round(L.right - b.right), Math.round(L.bottom - b.bottom)];
  });
  // The scale box is sized after the first frame: wait for it to settle.
  let lock = await gap();
  for (let k = 0; k < 20 && !(lock[0] <= 1 && lock[1] <= 4); k++) {
    await page.waitForTimeout(100);
    lock = await gap();
  }
  assert.ok(lock[0] <= 1 && lock[1] <= 4, `lock scale text at ${lock}`);
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.getByText("Para", { exact: true }).first().click();
  await ed.locator(".tabs button", { hasText: "Text" }).first().click();
  await ed.locator('.align-row button[title="Right"]').click();
  let t;
  for (let k = 0; k < 20 && t?.align !== "right"; k++) {
    t = (await wsConfig(ws)).layers[0].text;
    if (t.align !== "right") await page.waitForTimeout(100);
  }
  assert.equal(t.content, "<div>Hello</div><div>World</div>");
  // An auto-height box gets room to move the text in.
  await ed.locator('.align-row button[title="Bottom"]').click();
  let l;
  for (let k = 0; k < 20 && l?.text.valign !== "bottom"; k++) {
    l = (await wsConfig(ws)).layers[0];
    if (l.text.valign !== "bottom") await page.waitForTimeout(100);
  }
  assert.equal(l.text.valign, "bottom");
  assert.match(String(l.height), /%$/);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("a slider on a slow speaker sends one volume at a time and always the last one", async () => {
  const page = await mount(
    { layers: [{ name: "Volume", control: { type: "slider", entity: "media_player.deck" }, x: 0, y: 40, width: 100, height: 20 }] },
    [["media_player.deck", "playing", { volume_level: 0.2, supported_features: 4 }]],
  );
  // The speaker takes 400 ms to answer each call.
  await page.evaluate(() => {
    window.inflight = 0;
    window.maxInflight = 0;
    // The same hass object the controls already hold: only its service call is slowed.
    (window.card._hass ?? window.card.hass).callService = async (domain, service, data) => {
      window.calls.push({ domain, service, data });
      window.inflight++;
      window.maxInflight = Math.max(window.maxInflight, window.inflight);
      await new Promise((r) => setTimeout(r, 400));
      window.inflight--;
    };
  });
  const box = await page.locator("layer-card").locator('[role="slider"]').boundingBox();
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width * 0.2, y);
  await page.mouse.down();
  for (let k = 0; k <= 30; k++) {
    await page.mouse.move(box.x + box.width * (0.2 + (0.6 * k) / 30), y);
    await page.waitForTimeout(20);
  }
  await page.mouse.up();
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => ({ calls: window.calls.filter((c) => c.service === "volume_set").map((c) => c.data.volume_level), max: window.maxInflight }));
  assert.equal(r.max, 1, "never more than one call waiting on the speaker");
  assert.ok(r.calls.length <= 5, `few calls: ${r.calls}`);
  assert.equal(r.calls.at(-1), 0.8);
  await page.close();
});

test("switches, buttons and choices show the tap at once and send one call at a time, last tap wins", async () => {
  const page = await mount(
    { layers: [
      { name: "Sw", control: { type: "toggle", entity: "switch.fan" }, x: 0, y: 0, width: 30, height: 20 },
      { name: "Btn", control: { type: "button", entity: "light.lamp", text: "Lamp" }, x: 40, y: 0, width: 30, height: 20 },
      { name: "Pick", control: { type: "select", entity: "input_select.mode", style: "pill" }, x: 0, y: 50, width: 100, height: 20 },
    ] },
    [["switch.fan", "off"], ["light.lamp", "off"], ["input_select.mode", "Home", { options: ["Home", "Away", "Night"] }]],
  );
  await page.evaluate(() => {
    window.inflight = 0;
    window.maxInflight = 0;
    (window.card._hass ?? window.card.hass).callService = async (domain, service, data) => {
      window.calls.push({ domain, service, data });
      window.inflight++;
      window.maxInflight = Math.max(window.maxInflight, window.inflight);
      await new Promise((r) => setTimeout(r, 400));
      window.inflight--;
    };
  });
  const card = page.locator("layer-card");
  const sw = card.locator('[role="switch"]');
  // Three quick taps: on, off, on. It shows on at once, and ends on.
  await sw.click();
  assert.equal(await sw.getAttribute("aria-checked"), "true");
  await sw.click();
  await sw.click();
  assert.equal(await sw.getAttribute("aria-checked"), "true");
  await card.locator("button.btn").click();
  assert.match(await card.locator("button.btn").getAttribute("class"), /\bon\b/);
  await card.locator('[role="radio"]', { hasText: "Night" }).click();
  assert.equal(await card.locator('[role="radio"]', { hasText: "Night" }).getAttribute("aria-checked"), "true");
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => ({ calls: window.calls.map((c) => `${c.domain}.${c.service}:${c.data.entity_id}${c.data.option ? `=${c.data.option}` : ""}`), max: window.maxInflight }));
  const fan = r.calls.filter((c) => c.endsWith("switch.fan"));
  assert.ok(fan.length <= 2, `few switch calls: ${fan}`);
  assert.equal(fan.at(-1), "homeassistant.turn_on:switch.fan");
  assert.ok(r.calls.includes("homeassistant.turn_on:light.lamp"));
  assert.ok(r.calls.includes("input_select.select_option:input_select.mode=Night"));
  await page.close();
});

/** Drags a small red picture file in from outside and lets go at (x, y) on the page. */
async function dropPicture(page, x, y) {
  await page.evaluate(async ([x, y]) => {
    const c = document.createElement("canvas");
    c.width = c.height = 8;
    const g = c.getContext("2d");
    g.fillStyle = "red";
    g.fillRect(0, 0, 8, 8);
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    const dt = new DataTransfer();
    dt.items.add(new File([blob], "red.png", { type: "image/png" }));
    // The deepest element there, through shadow roots (the workspace lives in one).
    let at = document.elementFromPoint(x, y);
    while (at?.shadowRoot) {
      const inner = at.shadowRoot.elementFromPoint(x, y);
      if (!inner || inner === at) break;
      at = inner;
    }
    for (const type of ["dragenter", "dragover", "drop"])
      at.dispatchEvent(new DragEvent(type, { dataTransfer: dt, clientX: x, clientY: y, bubbles: true, composed: true, cancelable: true }));
  }, [x, y]);
}

test("dropping a picture on a picture layer or a control part offers to replace it", async () => {
  const blue = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="blue"/></svg>');
  const page = await mount({ design: { width: 400, height: 400 }, layers: [
    { name: "Photo", picture: { url: blue, fit: "stretch" }, x: 0, y: 0, width: 50, height: 50 },
    { name: "Vol", control: { type: "slider", entity: "light.a", thickness: 6 }, x: 0, y: 60, width: 100, height: 10 },
  ] }, [["light.a", "on", { brightness: 128 }]]);
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  const card = ws.locator("layer-card");
  // Over the photo: it lights up with its name.
  const photo = await card.locator('.layer[data-layer="0"]').boundingBox();
  await dropPicture(page, photo.x + photo.width / 2, photo.y + photo.height / 2);
  const menu = ed.locator(".drop-menu");
  await menu.waitFor();
  await menu.getByRole("button", { name: "Replace picture" }).click();
  let l;
  for (let k = 0; k < 30 && !String(l?.picture?.url).startsWith("data:image/png"); k++) {
    l = (await wsConfig(ws)).layers[0];
    await page.waitForTimeout(100);
  }
  assert.match(l.picture.url, /^data:image\/png/);
  assert.deepEqual([l.x, l.y, l.width, l.height, l.picture.fit], [0, 0, 50, 50, "stretch"]);
  // Over the slider's handle: the handle is the part offered first.
  const thumb = await card.locator("layer-card-control").locator(".thumb").boundingBox();
  await dropPicture(page, thumb.x + thumb.width / 2, thumb.y + thumb.height / 2);
  await menu.waitFor();
  assert.match(await menu.locator("button.on").innerText(), /handle/i);
  await menu.locator("button.on").click();
  let c;
  for (let k = 0; k < 30 && !c?.images?.thumb; k++) {
    c = (await wsConfig(ws)).layers[1].control;
    await page.waitForTimeout(100);
  }
  assert.match(c.images.thumb, /^data:image\/png/);
  // The handle now shows the picture.
  assert.match(await card.locator("layer-card-control").locator(".slider").getAttribute("style"), /--thumb:url\("data:image\/png/);
  // "Add as a new layer" still adds one.
  await dropPicture(page, photo.x + photo.width / 2, photo.y + photo.height / 2);
  await menu.waitFor();
  await menu.getByRole("button", { name: "Add as a new layer" }).click();
  let n = 2;
  for (let k = 0; k < 30 && n === 2; k++) {
    n = (await wsConfig(ws)).layers.length;
    await page.waitForTimeout(100);
  }
  assert.equal(n, 3);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("on an iPad the workspace has finger-sized targets, double-tap types, holding a row opens its menu, the pasteboard pans", async () => {
  const page = await mount(
    {
      design: { width: 800, height: 500 },
      layers: [
        { name: "Title", text: { content: "Hello" }, x: 5, y: 5, width: 60, height: 15 },
        { name: "Dot", shape: { type: "ellipse", fill: "orange" }, x: 70, y: 30, width: 15, height: 20 },
      ],
    },
    [],
    { viewport: { width: 1194, height: 834 }, hasTouch: true, isMobile: true },
  );
  const ws = await openWorkspace(page);
  assert.ok(await ws.evaluate((d) => d.classList.contains("tablet") && !d.classList.contains("phone")), "tablet layout");
  const ed = ws.locator("layer-card-editor");
  assert.ok(await ed.evaluate((e) => e.hasAttribute("touch")), "editor knows it is on a touch screen");
  const row = ed.locator(".layer-row", { hasText: "Dot" }).first();
  assert.ok((await row.boundingBox()).height >= 44, "layer rows are finger height");
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
  // Double-tap a text layer: the box to type in opens.
  const [tx, ty] = await boxCentre(ws, 0);
  await page.touchscreen.tap(tx, ty);
  await page.waitForTimeout(120);
  await page.touchscreen.tap(tx, ty);
  await ed.locator(".inline-text").waitFor();
  await page.evaluate(() => window.__layerCardBus.dispatchEvent(new CustomEvent("menu", { detail: "deselect" })));
  await ed.evaluate((e) => e._closeInline?.());
  // Holding a row opens the layer's menu, with Rename.
  const rb = await row.boundingBox();
  await touch("touchStart", [[rb.x + rb.width / 2, rb.y + rb.height / 2]]);
  await page.waitForTimeout(800);
  await touch("touchEnd", []);
  await ed.locator(".ctx-menu").getByText("Rename", { exact: true }).waitFor();
  await ed.locator(".menu-back").dispatchEvent("pointerdown");
  // One finger on the empty pasteboard pans the canvas.
  const before = await ws.locator('layer-card-overlay .box[data-i="1"]').boundingBox().catch(() => null);
  const v = await ws.locator(".view").boundingBox();
  const from = [v.x + 20, v.y + v.height - 20];
  await touch("touchStart", [from]);
  for (let k = 1; k <= 8; k++) {
    await touch("touchMove", [[from[0] + k * 10, from[1] - k * 5]]);
    await page.waitForTimeout(16);
  }
  await touch("touchEnd", []);
  await page.waitForTimeout(100);
  const [cx] = await boxCentre(ws, 1).catch(() => [NaN]);
  if (before) assert.ok(Math.abs(cx - (before.x + before.width / 2) - 80) < 3, `panned by the finger (${cx - (before.x + before.width / 2)})`);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("text Fit grows or shrinks the words to fill the box, with or without wrapping", async () => {
  const page = await mount({ design: { width: 400, height: 400 }, layers: [
    { name: "Big", text: { content: "Hi", size: 10, fit: "fit", align: "center", valign: "middle" }, x: 0, y: 0, width: 50, height: 25 },
    { name: "Long", text: { content: "one two three four five six seven eight nine ten", size: 40, fit: "fit" }, x: 0, y: 50, width: 50, height: 25 },
    { name: "Lines", text: { content: "first line\nsecond", size: 12, fit: "fit", fit_wrap: false }, x: 50, y: 50, width: 50, height: 25 },
    { name: "Cap", text: { content: "Hi", size: 10, fit: "fit", fit_max: 20 }, x: 50, y: 0, width: 50, height: 25 },
  ] }, []);
  await page.waitForTimeout(300);
  const r = await page.evaluate(() => [...window.card.shadowRoot.querySelectorAll(".text.fit")].map((t) => {
    const L = t.getBoundingClientRect();
    const b = t.querySelector(".fitbox").getBoundingClientRect();
    return { L: [L.left, L.top, L.width, L.height], b: [b.left, b.top, b.width, b.height], lines: Math.round(t.querySelector(".fitbox").scrollHeight) };
  }));
  const [big, long, lines, cap] = r;
  // "Hi" grows until it fills the height (it's wider than tall), centred.
  assert.ok(big.b[3] > big.L[3] * 0.9 || big.b[2] > big.L[2] * 0.9, `big fills: ${JSON.stringify(big)}`);
  assert.ok(Math.abs(big.b[0] + big.b[2] / 2 - (big.L[0] + big.L[2] / 2)) < 2);
  // Long text shrinks and stays inside.
  for (const x of [long, lines, cap]) assert.ok(x.b[2] <= x.L[2] + 1 && x.b[3] <= x.L[3] + 1, JSON.stringify(x));
  // Without wrapping the two lines stay two lines.
  const fs = await page.evaluate(() => getComputedStyle(window.card.shadowRoot.querySelectorAll(".text.fit .fitbox")[2]).whiteSpace);
  assert.equal(fs, "pre");
  // Largest 20 px: the scale stops at 2× the 10 px size.
  const capScale = await page.evaluate(() => /scale\(([\d.]+)\)/.exec(window.card.shadowRoot.querySelectorAll(".text.fit .fitbox")[3].style.transform)[1]);
  assert.ok(Number(capScale) <= 2.001, capScale);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("a picture with see-through edges is trimmed as it is added", async () => {
  const page = await mount({ design: { width: 400, height: 400 }, layers: [{ name: "Blank", shape: { type: "rectangle" }, x: 0, y: 0, width: 5, height: 5 }] }, []);
  const ws = await openWorkspace(page);
  const view = await ws.locator(".view").boundingBox();
  await page.evaluate(async ([x, y]) => {
    // 100 × 80 picture, see-through except a 30 × 20 block.
    const c = document.createElement("canvas");
    c.width = 100;
    c.height = 80;
    c.getContext("2d").fillStyle = "red";
    c.getContext("2d").fillRect(40, 30, 30, 20);
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    const dt = new DataTransfer();
    dt.items.add(new File([blob], "padded.png", { type: "image/png" }));
    let at = document.elementFromPoint(x, y);
    while (at?.shadowRoot) {
      const inner = at.shadowRoot.elementFromPoint(x, y);
      if (!inner || inner === at) break;
      at = inner;
    }
    for (const type of ["dragenter", "dragover", "drop"])
      at.dispatchEvent(new DragEvent(type, { dataTransfer: dt, clientX: x, clientY: y, bubbles: true, composed: true, cancelable: true }));
  }, [view.x + view.width - 30, view.y + view.height - 30]);
  let l;
  for (let k = 0; k < 30 && !l; k++) {
    l = (await wsConfig(ws)).layers.find((x) => x.picture);
    if (!l) await page.waitForTimeout(100);
  }
  const size = await page.evaluate((u) => new Promise((ok) => { const i = new Image(); i.onload = () => ok([i.naturalWidth, i.naturalHeight]); i.src = u; }), l.picture.url);
  assert.deepEqual(size, [30, 20]);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

/** Reads the workspace config until `ok` says it is ready (changes reach the editor a frame later). */
async function waitConfig(page, ws, ok, tries = 30) {
  let c;
  for (let k = 0; k < tries; k++) {
    c = await wsConfig(ws);
    if (ok(c)) return c;
    await page.waitForTimeout(100);
  }
  return c;
}

test("Alt+drag drops a copy and leaves the original; Alt+click picks the layer underneath", async () => {
  const page = await mount(
    {
      design: { width: 400, height: 400 },
      layers: [
        { name: "Low", shape: { type: "rectangle", fill: "blue" }, x: 10, y: 10, width: 40, height: 40 },
        { name: "High", shape: { type: "rectangle", fill: "red" }, x: 20, y: 20, width: 40, height: 40 },
      ],
    },
    [],
  );
  const ws = await openWorkspace(page);
  const canvas = await ws.locator("layer-card-overlay .overlay").boundingBox();
  // Alt+click where both overlap: the top one first, then the one under it.
  const px = canvas.x + canvas.width * 0.35;
  const py = canvas.y + canvas.height * 0.35;
  await page.mouse.click(px, py);
  await page.waitForFunction(() => window.__layerCardBus.selected === 1);
  await page.keyboard.down("Alt");
  await page.mouse.click(px, py);
  await page.keyboard.up("Alt");
  await page.waitForFunction(() => window.__layerCardBus.selected === 0);
  // Alt+drag the selected (lower) layer: a copy lands where it was dropped.
  await page.keyboard.down("Alt");
  await page.mouse.move(px, py);
  await page.mouse.down();
  await page.mouse.move(px + canvas.width * 0.2, py, { steps: 4 });
  await page.mouse.move(px + canvas.width * 0.4, py + canvas.height * 0.2, { steps: 4 });
  await page.mouse.up();
  await page.keyboard.up("Alt");
  const c = await waitConfig(page, ws, (c) => c.layers.length === 3);
  assert.equal(c.layers.length, 3);
  assert.deepEqual([c.layers[0].name, c.layers[0].x, c.layers[0].y], ["Low", 10, 10], "the original stays");
  assert.equal(c.layers[1].name, "Low copy");
  assert.ok(Math.abs(c.layers[1].x - 50) < 3 && Math.abs(c.layers[1].y - 30) < 3, `the copy moved: ${c.layers[1].x}, ${c.layers[1].y}`);
  assert.equal(await busSel(page), 1, "the copy is selected");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("dragging between two layers snaps to an even gap and shows the distances", async () => {
  const page = await mount(
    {
      design: { width: 1000, height: 400 },
      layers: [
        { name: "L", shape: { type: "rectangle" }, x: "0px", y: "100px", width: "100px", height: "100px" },
        { name: "R", shape: { type: "rectangle" }, x: "500px", y: "100px", width: "100px", height: "100px" },
        { name: "M", shape: { type: "rectangle" }, x: "180px", y: "130px", width: "100px", height: "40px" },
      ],
    },
    [],
  );
  const ws = await openWorkspace(page);
  const ov = ws.locator("layer-card-overlay");
  const [x, y] = await boxCentre(ws, 2);
  const s = await ov.evaluate((o) => o.scale);
  await page.mouse.move(x, y);
  await page.mouse.down();
  // Even spacing is at left 250px (gaps of 150): drag 68px, close enough to snap.
  await page.mouse.move(x + 30 * s, y, { steps: 3 });
  await page.mouse.move(x + 68 * s, y, { steps: 3 });
  const marks = await ov.evaluate((o) => [...o.shadowRoot.querySelectorAll(".gap")].map((g) => [g.textContent.trim(), g.classList.contains("eq")]));
  await page.mouse.up();
  assert.deepEqual(marks, [["150", true], ["150", true]]);
  const c = await waitConfig(page, ws, (c) => c.layers[2].x === "250px");
  assert.equal(c.layers[2].x, "250px");
  assert.equal(await ov.evaluate((o) => o.shadowRoot.querySelectorAll(".gap").length), 0, "marks go when the drag ends");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("Ctrl+G folders, Ctrl+Shift+G unfolders, Ctrl+] and Ctrl+[ restack; history lists the steps and jumps back", async () => {
  const page = await mount(
    {
      design: { width: 400, height: 400 },
      layers: ["A", "B", "C"].map((n, k) => ({ name: n, shape: { type: "rectangle" }, x: k * 20, y: 0, width: 10, height: 10 })),
    },
    [],
  );
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.locator(".layer-row .name", { hasText: /^A$/ }).click();
  await page.keyboard.press("Control+BracketRight");
  let c = await waitConfig(page, ws, (c) => c.layers[1].name === "A");
  assert.deepEqual(c.layers.map((l) => l.name), ["B", "A", "C"]);
  await page.keyboard.press("Control+Shift+BracketRight");
  c = await waitConfig(page, ws, (c) => c.layers[2].name === "A");
  assert.deepEqual(c.layers.map((l) => l.name), ["B", "C", "A"]);
  await page.keyboard.press("Control+BracketLeft");
  c = await waitConfig(page, ws, (c) => c.layers[1].name === "A");
  assert.deepEqual(c.layers.map((l) => l.name), ["B", "A", "C"]);
  await page.keyboard.press("Control+g");
  c = await waitConfig(page, ws, (c) => c.layers.some((l) => l.folder));
  const f = c.layers.find((l) => l.folder);
  assert.ok(f, "a folder was made");
  assert.equal(c.layers.find((l) => l.name === "A").parent, f.id);
  await page.keyboard.press("Control+Shift+g");
  c = await waitConfig(page, ws, (c) => !c.layers.some((l) => l.folder));
  assert.equal(c.layers.find((l) => l.name === "A").parent, undefined);
  // History: every step by name; clicking the first goes back to the start.
  await ed.evaluate((e) => e._onMenu(new CustomEvent("menu", { detail: "history" })));
  const rows = ed.locator(".hist-row");
  await rows.first().waitFor();
  const names = await rows.allTextContents();
  assert.equal(names[0].trim(), "Opened");
  assert.equal(names.length, 6, names.join(" | "));
  assert.match(names[1], /order/i);
  assert.match(names[4], /Add Folder/);
  await rows.first().click();
  c = await waitConfig(page, ws, (c) => c.layers[0].name === "A");
  assert.deepEqual(c.layers.map((l) => l.name), ["A", "B", "C"]);
  assert.equal(await ed.locator(".hist-row.ahead").count(), 5);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("layer search, missing-entity warnings, picture recolour and pasting a layer style", async () => {
  const pic = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="red"/></svg>');
  const page = await mount(
    {
      design: { width: 400, height: 400 },
      layers: [
        { name: "Lamp", entity: "light.gone", shape: { type: "rectangle" }, x: 0, y: 0, width: 10, height: 10, opacity: 0.5, effects: [{ type: "drop_shadow" }] },
        { name: "Photo", picture: { url: pic }, x: 20, y: 0, width: 20, height: 20 },
        { name: "Fan", entity: "fan.ceiling", shape: { type: "ellipse" }, x: 50, y: 0, width: 10, height: 10 },
        { name: "Note", text: { content: "Hello" }, x: 70, y: 0, width: 20, height: 10 },
      ],
    },
    [["fan.ceiling", "on", { friendly_name: "Ceiling fan" }]],
  );
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  // Search finds by entity name and by kind.
  const find = ed.locator(".layer-find input");
  await find.fill("ceiling");
  await page.waitForTimeout(100);
  assert.deepEqual((await ed.locator(".layer-row .name").allTextContents()).map((t) => t.trim()), ["Fan"]);
  await find.fill("picture");
  await page.waitForTimeout(100);
  assert.deepEqual((await ed.locator(".layer-row .name").allTextContents()).map((t) => t.trim()), ["Photo"]);
  await find.fill("");
  await page.waitForTimeout(100);
  // Only the layer whose entity is gone gets a warning, and it opens the swap window.
  assert.equal(await ed.locator(".layer-row .icon.warn").count(), 1);
  await ed.locator(".layer-row .icon.warn").click();
  await ed.locator(".ent-id.missing", { hasText: "light.gone" }).waitFor();
  await page.keyboard.press("Escape");
  // Copy Lamp's style, paste it on Fan.
  await ed.locator(".layer-row .name", { hasText: /^Lamp$/ }).click();
  await ed.evaluate((e) => e._onMenu(new CustomEvent("menu", { detail: "copy-style" })));
  await ed.locator(".layer-row .name", { hasText: /^Fan$/ }).click();
  await ed.evaluate((e) => e._onMenu(new CustomEvent("menu", { detail: "paste-style" })));
  let c = await waitConfig(page, ws, (c) => c.layers[2].opacity === 0.5);
  assert.equal(c.layers[2].opacity, 0.5);
  assert.equal(c.layers[2].effects?.[0]?.type, "drop_shadow");
  assert.equal(c.layers[2].entity, "fan.ceiling", "the entity stays");
  // Recolour the picture: hue filter plus a theme-colour tint.
  await ed.locator(".layer-row .name", { hasText: /^Photo$/ }).click();
  await ed.evaluate((e) => {
    const i = e._selected;
    e._patchLayer(i, { picture: { ...e._config.layers[i].picture, hue: 90, tint: "theme" } });
  });
  const tint = ws.locator("layer-card .picture.tint").first();
  await tint.waitFor({ state: "attached" });
  const filt = await ws.locator("layer-card img.picture").first().evaluate((el) => getComputedStyle(el).filter);
  assert.match(filt, /hue-rotate\(90deg\)/);
  assert.equal(await tint.evaluate((el) => getComputedStyle(el).mixBlendMode), "color");
  await ed.locator(".tabs button", { hasText: "Picture" }).first().click();
  await ed.locator("details.recolor[open] summary").waitFor();
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("unsaved changes are kept as a draft and offered next time the card is edited", async () => {
  const config = { design: { width: 400, height: 400 }, layers: [{ name: "One", shape: { type: "rectangle" }, x: 0, y: 0, width: 10, height: 10 }] };
  const page = await mount(config, []);
  await page.evaluate(() => localStorage.removeItem("layer-card-drafts"));
  let ws = await openWorkspace(page);
  let ed = ws.locator("layer-card-editor");
  await ed.evaluate((e) => e._patchLayer(0, { name: "Renamed" }));
  await waitConfig(page, ws, (c) => c.layers[0].name === "Renamed");
  // The page closes without saving: a fresh load of the same saved card.
  await page.reload();
  await page.waitForFunction(() => customElements.get("layer-card"));
  await page.evaluate((config) => {
    const el = document.createElement("layer-card");
    el.setConfig({ type: "custom:layer-card", ...config });
    el.hass = window.makeHass({});
    document.getElementById("host").appendChild(el);
    window.card = el;
  }, config);
  ws = await openWorkspace(page);
  ed = ws.locator("layer-card-editor");
  await ed.locator(".draft-offer").waitFor();
  await ed.locator(".draft-offer button", { hasText: "Restore" }).click();
  const c = await waitConfig(page, ws, (c) => c.layers[0].name === "Renamed");
  assert.equal(c.layers[0].name, "Renamed");
  assert.equal(await ed.locator(".draft-offer").count(), 0);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("Analyze card: finds a card's parts, tweaks them, pulls one out as a layer, and fails safe when the card changes", async () => {
  const page = await mount(
    { design: { width: 400, height: 200 }, layers: [{ name: "Tile", card: { type: "tile", entity: "light.lamp" }, x: 5, y: 10, width: 90, height: 40 }] },
    [["light.lamp", "on", { friendly_name: "Lamp", icon: "mdi:lamp" }]],
  );
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.locator(".layer-row .name", { hasText: /^Tile$/ }).click();
  await ed.locator(".tabs button", { hasText: "Card" }).first().click();
  await ed.locator("details.analyze summary").click();
  await ed.locator("details.analyze button", { hasText: "Analyze" }).first().click();
  const labels = await ed.locator(".an-part .an-label").allTextContents();
  assert.deepEqual(labels.map((t) => t.trim()), ["Card background", "Icon (mdi:lamp)", "Lamp", "On", "Toggle"]);
  // Hide the state line: the card on the canvas hides it.
  await ed.locator(".an-part").filter({ has: page.locator(".an-label", { hasText: /^On$/ }) }).locator('input[type="checkbox"]').check();
  const child = () => ws.locator("layer-card").first().evaluate((c) => {
    const t = c.childCard(0);
    return getComputedStyle(t.shadowRoot.querySelector(".secondary")).display;
  });
  for (let k = 0; k < 20 && (await child()) !== "none"; k++) await page.waitForTimeout(100);
  assert.equal(await child(), "none");
  // Hovering a part outlines it on the canvas, right over it.
  await ed.locator(".an-part").filter({ has: page.locator(".an-label", { hasText: /^Lamp$/ }) }).hover();
  const hl = await ed.locator(".an-hl").boundingBox();
  const real = await ws.locator("layer-card").first().evaluate((c) => {
    const r = c.childCard(0).shadowRoot.querySelector(".primary").getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
  assert.ok(Math.abs(hl.x - real.x) < 2 && Math.abs(hl.y - real.y) < 2 && Math.abs(hl.width - real.width) < 2, `${JSON.stringify(hl)} vs ${JSON.stringify(real)}`);
  // Pull the name out as a text layer that follows the entity's name.
  await ed.locator(".an-part").filter({ has: page.locator(".an-label", { hasText: /^Lamp$/ }) }).locator("button", { hasText: "Pull out" }).click();
  let c = await waitConfig(page, ws, (c) => c.layers.length === 2);
  assert.equal(c.layers[1].text?.content, "{{ light.lamp.friendly_name }}");
  assert.ok(c.layers[1].x > 5 && c.layers[1].x < 60, `placed over the card: ${c.layers[1].x}`);
  assert.equal(c.layers[0].analyze.parts.filter((t) => t.hide).length, 2, "the state and the pulled-out name are hidden in the card");
  // The card changes (as after a Home Assistant update): nothing breaks, and the editor offers ways out.
  await ed.evaluate((e) => e._patchLayer(0, { card: { type: "tile", entity: "light.lamp", variant: 2 } }));
  await ed.locator(".layer-row .name", { hasText: /^Tile$/ }).click();
  await ed.locator(".tabs button", { hasText: "Card" }).first().click();
  await ed.locator("details.analyze").evaluate((d) => (d.open = true));
  await ed.locator("details.analyze button", { hasText: /Analyze/ }).first().click();
  const note = ed.locator(".an-note.warn");
  await note.waitFor();
  assert.match(await note.textContent(), /2 tweaks no longer match/);
  await note.locator("button", { hasText: "Keep matching tweaks" }).click();
  c = await waitConfig(page, ws, (c) => !c.layers[0].analyze);
  assert.equal(c.layers[0].analyze, undefined);
  // On the dashboard: tweaks that match apply, ones that don't are skipped without errors.
  await page.evaluate(() => {
    window.card.setConfig({
      type: "custom:layer-card",
      design: { width: 400, height: 200 },
      layers: [{ name: "Tile", card: { type: "tile", entity: "light.lamp" }, analyze: { parts: [
        { path: ["ha-card > div.info > span.primary"], kind: "text", label: "Lamp", color: "rgb(255, 0, 0)" },
        { path: ["ha-card > div.gone"], kind: "text", label: "x", hide: true },
      ] } }],
    });
  });
  await page.waitForFunction(() => {
    const t = window.card.childCard(0);
    return t?.shadowRoot && getComputedStyle(t.shadowRoot.querySelector(".primary")).color === "rgb(255, 0, 0)";
  });
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("low-power mode pauses animations after the idle time and wakes on a touch", async () => {
  const page = await mount(
    { design: { width: 400, height: 200 }, low_power: { idle: 1 }, layers: [{ name: "Spin", shape: { type: "rectangle" }, animation: { type: "spin", duration: 2 } }] },
    [],
  );
  await page.waitForTimeout(100);
  assert.equal(await page.evaluate(() => window.card.hasAttribute("low-power")), false);
  // Make a minute pass.
  await page.evaluate(() => {
    const lp = window.card._lowPower;
    lp._last -= 61000;
    lp._check();
  });
  assert.equal(await page.evaluate(() => window.card.hasAttribute("low-power")), true);
  const state = await page.evaluate(() => getComputedStyle(window.card.shadowRoot.querySelector(".layer")).animationPlayState);
  assert.match(state, /paused/);
  await page.mouse.click(5, 5);
  await page.waitForFunction(() => !window.card.hasAttribute("low-power"));
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("Sections and masonry sizes follow the design's shape", async () => {
  const page = await mount({ design: { width: 400, height: 800 }, layers: [{ name: "A", shape: { type: "rectangle" } }] }, []);
  assert.deepEqual(await page.evaluate(() => window.card.getGridOptions()), { columns: 6, rows: "auto", min_columns: 3, min_rows: 1 });
  assert.equal(await page.evaluate(() => window.card.getCardSize()), 16);
  await page.evaluate(() => window.card.setConfig({ type: "custom:layer-card", height: "248px", layers: [{ shape: { type: "rectangle" } }] }));
  assert.deepEqual(await page.evaluate(() => window.card.getGridOptions()), { columns: 12, rows: 4, min_columns: 3, min_rows: 1 });
  await page.close();
});

test("tap actions: an action without a target works on the layer's entity", async () => {
  const page = await mount(
    { design: { width: 400, height: 200 }, layers: [{ name: "Deck", entity: "media_player.deck", shape: { type: "rectangle", fill: "red" }, x: 0, y: 0, width: 50, height: 50 }] },
    [["media_player.deck", "playing", { friendly_name: "Deck" }]],
  );
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.locator(".layer-row .name", { hasText: /^Deck$/ }).click();
  await ed.locator(".tabs button", { hasText: "Actions" }).first().click();
  const tapRow = ed.locator(".action-row").first();
  await ed.evaluate((e) => e._patchLayer(e._selected, { tap_action: { action: "perform-action", perform_action: "media_player.media_play_pause" } }));
  const c = await waitConfig(page, ws, (c) => c.layers[0].tap_action);
  assert.deepEqual(c.layers[0].tap_action, { action: "perform-action", perform_action: "media_player.media_play_pause" });
  await tapRow.locator(".aim-note", { hasText: "Deck" }).waitFor();
  assert.equal(await ed.locator(".layer-row .icon.warn").count(), 0, "the action's name isn't taken for a missing entity");
  await page.keyboard.press("Escape");
  // On the dashboard the tap goes to the deck.
  await page.evaluate((c) => window.card.setConfig({ type: "custom:layer-card", ...c }), c);
  await page.evaluate(() => (window.actions = []));
  const box = await page.locator("#host layer-card").first().locator('.layer[data-layer="0"]').first().boundingBox();
  await page.mouse.click(box.x + 10, box.y + 10);
  await page.waitForFunction(() => window.actions.length > 0);
  const sent = await page.evaluate(() => window.actions[0]);
  assert.deepEqual(sent.config.tap_action.target, { entity_id: "media_player.deck" });
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("long text: justify, indents, paragraph spacing, columns and scrolling", async () => {
  const words = "The quick brown fox jumps over the lazy dog and keeps on running through the field. ";
  const content = `${words.repeat(4)}\n${words.repeat(4)}\n${words.repeat(4)}`;
  const page = await mount(
    {
      design: { width: 600, height: 400 },
      layers: [
        { name: "Cols", text: { content, size: 14, align: "justify", indent_first: 20, space_after: 10, indent_left: 8, columns: 2, column_gap: 30, column_rule: true, hyphenate: true }, x: 0, y: 0, width: 100, height: 50 },
        { name: "Vert", text: { content, size: 14, scroll: "vertical" }, x: 0, y: 55, width: 30, height: 40 },
        { name: "Tick", text: { content: "Breaking news: the kettle is on", size: 14, scroll: "horizontal", scroll_auto: 10 }, x: 35, y: 55, width: 30, height: 10 },
      ],
    },
    [],
  );
  const info = await page.evaluate(() => {
    const r = window.card.shadowRoot;
    const tb = r.querySelector('.layer[data-layer="0"] .tbody');
    const cs = getComputedStyle(tb);
    const p = getComputedStyle(tb.querySelector(".tp"));
    const v = r.querySelector('.layer[data-layer="1"] .text');
    const marq = r.querySelector('.layer[data-layer="2"] .marq');
    return {
      cols: cs.columnCount, gap: cs.columnGap, hy: cs.hyphens, pl: cs.paddingLeft, paras: tb.querySelectorAll(".tp").length,
      indent: p.textIndent, after: p.paddingBottom, align: getComputedStyle(tb).textAlign,
      vScroll: v.scrollHeight > v.clientHeight + 10, vOverflow: getComputedStyle(v).overflowY,
      anim: getComputedStyle(marq).animationName, copies: marq.querySelectorAll(".mq").length,
    };
  });
  assert.deepEqual(info, { cols: "2", gap: "30px", hy: "auto", pl: "8px", paras: 3, indent: "20px", after: "10px", align: "justify", vScroll: true, vOverflow: "auto", anim: "lc-marq", copies: 2 });
  await page.locator("#host layer-card").screenshot({ path: "/tmp/longtext.png" });
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("clicking a layer inside a folder picks that layer, even while the folder is selected; dragging the folder still moves it all", async () => {
  const page = await mount(
    {
      design: { width: 800, height: 400 },
      layers: [
        { name: "Group", id: "g", folder: {} },
        { name: "A", parent: "g", shape: { type: "rectangle", fill: "red" }, x: 10, y: 10, width: 20, height: 30 },
        { name: "B", parent: "g", shape: { type: "rectangle", fill: "blue" }, x: 50, y: 10, width: 20, height: 30 },
      ],
    },
    [],
  );
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  const [bx, by] = await boxCentre(ws, 2);
  await page.mouse.click(bx, by);
  await page.waitForFunction(() => window.__layerCardBus.selected === 2);
  await ed.getByText("Group", { exact: true }).first().click();
  await page.waitForFunction(() => window.__layerCardBus.selected === 0);
  const [ax, ay] = await boxCentre(ws, 1);
  await page.mouse.click(ax, ay);
  await page.waitForFunction(() => window.__layerCardBus.selected === 1);
  assert.equal(await busSel(page), 1);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("a picture layer whose entity or address doesn't resolve shows nothing: no placeholder, no broken icon", async () => {
  const page = await mount(
    {
      design: { width: 400, height: 200 },
      layers: [
        { name: "Art", picture: { url: "{{ media_player.deck.entity_picture }}" }, x: 0, y: 0, width: 40, height: 40 },
        { name: "Empty", picture: { url: "" }, x: 50, y: 0, width: 40, height: 40 },
        { name: "Bad", picture: { url: "/nope/missing.png" }, x: 0, y: 50, width: 40, height: 40 },
      ],
    },
    [["media_player.deck", "off", {}]],
  );
  await page.waitForTimeout(400);
  const r = await page.evaluate(() => {
    const root = window.card.shadowRoot;
    const at = (i) => root.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`);
    const bad = at(2).querySelector("img");
    return {
      art: at(0).querySelector("img, .picture") === null,
      empty: at(1).querySelector("img, .picture") === null,
      placeholder: root.querySelectorAll(".picture.empty").length,
      badHidden: !!bad && getComputedStyle(bad).visibility === "hidden",
    };
  });
  assert.deepEqual(r, { art: true, empty: true, placeholder: 0, badHidden: true });
  // The entity gets a picture: it shows.
  await setState(page, "media_player.deck", "playing", { entity_picture: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'/%3E" });
  await page.waitForFunction(() => window.card.shadowRoot.querySelector('.layer[data-layer="0"] img.picture'));
  await page.close();
});

test("a click on the canvas picks the layer when its folders are open, or the outermost closed folder around it", async () => {
  const page = await mount(
    {
      design: { width: 800, height: 400 },
      layers: [
        { name: "Outer", id: "o", folder: {} },
        { name: "Inner", id: "n", parent: "o", folder: { collapsed: true } },
        { name: "A", parent: "n", shape: { type: "rectangle", fill: "red" }, x: 10, y: 10, width: 20, height: 30 },
        { name: "B", parent: "o", shape: { type: "rectangle", fill: "blue" }, x: 50, y: 10, width: 20, height: 30 },
      ],
    },
    [],
  );
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  const [ax, ay] = await boxCentre(ws, 2);
  const [bx, by] = await boxCentre(ws, 3);
  await page.mouse.click(ax, ay);
  await page.waitForFunction(() => window.__layerCardBus.selected === 1);
  await page.mouse.click(bx, by);
  await page.waitForFunction(() => window.__layerCardBus.selected === 3);
  // Close the outer folder: now both pick it, and a drag moves everything in it.
  await ed.evaluate((e) => e._patchLayer(0, { folder: { collapsed: true } }));
  await waitConfig(page, ws, (c) => c.layers[0].folder?.collapsed);
  await page.mouse.click(bx, by);
  await page.waitForFunction(() => window.__layerCardBus.selected === 0);
  await page.mouse.click(1, 1);
  await page.mouse.click(ax, ay);
  await page.waitForFunction(() => window.__layerCardBus.selected === 0);
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("crop to content trims each new picture's see-through edges; refresh reloads a fixed address", async () => {
  const page = await mount(
    {
      design: { width: 400, height: 200 },
      layers: [
        { name: "Logo", picture: { url: "{{ media_player.deck.entity_picture }}", trim: true, position: "left" }, x: 0, y: 0, width: 50, height: 50 },
        { name: "Cam", picture: { url: "/local/cam.png", refresh: 5 }, x: 50, y: 0, width: 50, height: 50 },
      ],
    },
    [["media_player.deck", "off", {}]],
  );
  // A logo with wide see-through margins: 300 × 200 with a 60 × 20 solid part.
  const logo = (w, h, cw, ch) =>
    page.evaluate(([w, h, cw, ch]) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      c.getContext("2d").fillRect(37, 51, cw, ch);
      return c.toDataURL("image/png");
    }, [w, h, cw, ch]);
  const shown = () =>
    page.evaluate(() => {
      const img = window.card.shadowRoot.querySelector('.layer[data-layer="0"] img.picture');
      return img && img.complete && img.src.startsWith("blob:") ? [img.naturalWidth, img.naturalHeight] : null;
    });
  await setState(page, "media_player.deck", "playing", { entity_picture: await logo(300, 200, 60, 20) });
  await page.waitForFunction(() => {
    const img = window.card.shadowRoot.querySelector('.layer[data-layer="0"] img.picture');
    return img?.src.startsWith("blob:") && img.complete && img.naturalWidth > 0;
  });
  assert.deepEqual(await shown(), [60, 20]);
  // The song changes: the new logo is trimmed too.
  await setState(page, "media_player.deck", "playing", { entity_picture: await logo(400, 400, 120, 90) });
  await page.waitForFunction(() => window.card.shadowRoot.querySelector('.layer[data-layer="0"] img.picture')?.naturalWidth === 120);
  assert.deepEqual(await shown(), [120, 90]);
  // Refresh: the fixed address gets a stamp that changes every 5 minutes.
  const cam = await page.evaluate(() => window.card.shadowRoot.querySelector('.layer[data-layer="1"] img.picture').getAttribute("src"));
  assert.match(cam, /^\/local\/cam\.png\?_lc=\d+$/);
  await page.close();
});

test("Optimise on the Performance page shrinks big pictures, turns on low power and swaps blur, as one undo step", async () => {
  const page = await mount({ design: { width: 400, height: 200 }, layers: [{ name: "Base", shape: { type: "rectangle", fill: "red" } }] }, []);
  // A 2000 × 2000 solid picture served by "Home Assistant".
  const png = await page.evaluate(() => {
    const c = document.createElement("canvas");
    c.width = 2000;
    c.height = 2000;
    const g = c.getContext("2d");
    g.fillStyle = "#3a6";
    g.fillRect(0, 0, 2000, 2000);
    return c.toDataURL("image/png").split(",")[1];
  });
  await page.route("**/local/big.png", (r) => r.fulfill({ status: 200, contentType: "image/png", body: Buffer.from(png, "base64") }));
  await page.evaluate(() => {
    const h = window.card._hass ?? window.card.hass;
    window.uploads = [];
    h.fetchWithAuth = async (path, init) => {
      const f = init.body.get("file");
      window.uploads.push({ path, type: f.type, size: f.size });
      return new Response(JSON.stringify({ id: `img${window.uploads.length}` }), { status: 200 });
    };
    window.card.setConfig({
      type: "custom:layer-card",
      design: { width: 400, height: 200 },
      layers: [
        { name: "Photo", picture: { url: "/local/big.png" }, x: 0, y: 0, width: 10, height: 10 },
        { name: "Glass", shape: { type: "rectangle" }, effects: [{ type: "backdrop_blur", amount: 10 }], x: 20, y: 0, width: 30, height: 30 },
        { name: "Spin", shape: { type: "rectangle" }, animation: { type: "spin", duration: 2 }, x: 60, y: 0, width: 10, height: 10 },
      ],
    });
  });
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.evaluate((e) => e._openView("weight"));
  await ed.locator("button.opt-open").click();
  const fixes = ed.locator(".opt-fix");
  await fixes.first().waitFor();
  const ids = await fixes.evaluateAll((els) => els.map((e) => [e.dataset.fix, e.querySelector("input").checked]));
  assert.deepEqual(Object.fromEntries(ids), { "shrink-picture-0": true, "blur-1": false, low_power: true });
  // Tick the blur swap too; the score falls.
  await ed.locator('.opt-fix[data-fix="blur-1"] input').check();
  const score = await ed.locator(".opt-score").textContent();
  const [b, a] = score.match(/\d+/g).map(Number);
  assert.ok(a < b, score);
  await ed.locator("button.opt-apply").click();
  await page.waitForFunction(() => window.uploads.length === 1);
  await ed.locator("button.opt-open, .opt-panel").first().waitFor({ state: "detached" }).catch(() => {});
  await page.waitForFunction(() => {
    const c = document.querySelector("layer-card-editor").shadowRoot.querySelector("dialog.lc-ws layer-card-editor")._config;
    return c.low_power?.idle === 5;
  });
  const cfg = await wsConfig(ws);
  assert.equal(cfg.layers[0].picture.url, "/api/image/serve/img1/original");
  assert.equal(cfg.layers[1].effects, undefined);
  assert.match(cfg.layers[1].background, /color-mix/);
  assert.equal(cfg.low_power.idle, 5);
  const up = await page.evaluate(() => window.uploads[0]);
  assert.equal(up.type, "image/jpeg");
  // One undo puts it all back.
  await ed.evaluate((e) => e.undo());
  const back = await wsConfig(ws);
  assert.equal(back.layers[0].picture.url, "/local/big.png");
  assert.equal(back.layers[1].effects.length, 1);
  assert.equal(back.low_power, undefined);
  await page.close();
});

test("a camera set to 'still picture until tapped' shows its snapshot and connects on a tap", async () => {
  const page = await mount(
    { design: { width: 400, height: 200 }, layers: [{ name: "Cam", video: { source: "camera", entity: "camera.door", still_until_tap: true }, x: 0, y: 0, width: 50, height: 50 }] },
    [["camera.door", "streaming", { entity_picture: "/api/camera_proxy/camera.door?token=1" }]],
  );
  const v = () => page.evaluate(() => {
    const el = window.card.shadowRoot.querySelector("layer-card-video");
    return { still: !!el.shadowRoot.querySelector(".still-tap"), img: el.shadowRoot.querySelector(".still-tap img")?.getAttribute("src") };
  });
  await page.waitForFunction(() => window.card.shadowRoot.querySelector("layer-card-video")?.shadowRoot?.querySelector(".still-tap"));
  assert.deepEqual(await v(), { still: true, img: "/api/camera_proxy/camera.door?token=1" });
  await page.evaluate(() => window.card.shadowRoot.querySelector("layer-card-video").shadowRoot.querySelector(".still-tap").click());
  await page.waitForFunction(() => !window.card.shadowRoot.querySelector("layer-card-video").shadowRoot.querySelector(".still-tap"));
  await page.close();
});

test("automatic scenes track entities and media queries used only by scenes", async () => {
  const page = await mount({
    design: { width: 800, height: 400 },
    scenes: [
      { id: "on", when: [{ condition: "state", entity: "light.a", state: "on" }] },
      { id: "small", when: [{ condition: "screen", media_query: "(max-width: 700px)" }] },
    ],
    layers: [{ shape: { type: "rectangle" }, x: 0, width: 20, scenes: { on: { x: 70 }, small: { x: 40 } } }],
  }, [["light.a", "off"]], { viewport: { width: 900, height: 600 } });
  const at = x => page.waitForFunction(x => Math.abs(card.shadowRoot.querySelector(".layer").getBoundingClientRect().left - x) < 1, x, {timeout:3000});
  await at(0);
  await setState(page, "light.a", "on");
  await at(560);
  await setState(page, "light.a", "off");
  await at(0);
  await page.setViewportSize({ width: 650, height: 600 });
  await at(320);
  await page.close();
});

test("cancelled or interrupted gestures never fire a hold", async () => {
  const page = await mount({layers:[{shape:{type:"rectangle"}, hold_action:{action:"toggle"}, tap_action:{action:"more-info"}}]}, []);
  const tap = page.locator("layer-card .tap");
  for (const event of ["pointercancel", "pointermove", "pointerleave"]) {
    await tap.dispatchEvent("pointerdown", { pointerId: 1 });
    await tap.dispatchEvent(event, { pointerId: 1, clientX: 80 });
    if (event !== "pointercancel") await tap.dispatchEvent("pointerup", { pointerId: 1 });
  }
  await tap.dispatchEvent("pointerdown", { pointerId: 2 });
  await tap.dispatchEvent("pointerup", { pointerId: 3 });
  await page.evaluate(() => { card.remove(); host.append(card); });
  await page.waitForTimeout(600);
  assert.deepEqual(await page.evaluate(() => actions), []);
  await tap.dispatchEvent("pointerdown", {pointerId: 4});
  await page.waitForTimeout(550);
  await tap.dispatchEvent("pointerup", {pointerId: 4});
  assert.deepEqual(await page.evaluate(() => actions.map(a => a.action)), ["hold"]);
  await page.close();
});

test("repeated temporary actions restore the original state without reverting other layers", async () => {
  const page = await mount({layers:["Base","Toast","Menu"].map((name,i)=>({name, hidden:i>0, shape:{type:"rectangle"}}))}, []);
  const ping = () => page.evaluate(() => card.runLocalAction({show:"Toast", reset_after:0.5}));
  await ping();
  await page.waitForTimeout(300);
  await ping();
  await page.evaluate(() => card.runLocalAction({show:"Menu"}));
  await page.waitForTimeout(300);
  assert.equal(await shown(page,1),true);
  await page.waitForTimeout(350);
  assert.equal(await shown(page,1),false);
  assert.equal(await shown(page,2),true);
  await page.close();
});

test("gallery search finds starter designs by entity and recovers from no matches", async () => {
  const page = await mount({ layers: [{ shape: { type: "rectangle" } }] }, []);
  await page.route("https://**", route => route.abort());
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.evaluate(e => e._openGallery());
  const search = ed.getByRole("searchbox", { name: "Search designs" });
  await search.fill("MEDIA_PLAYER");
  const tiles = ed.locator(".gallery .design-tile");
  await tiles.first().waitFor({ timeout: 4000 });
  assert.ok((await tiles.first().innerText()).includes("media_player"));
  await search.fill("zzz-no-design");
  await ed.getByText(/No matching designs/).waitFor({ timeout: 4000 });
  assert.equal(await tiles.count(), 0);
  await search.fill("");
  await tiles.nth(1).waitFor({ timeout: 4000 });
  assert.deepEqual(await page.evaluate(() => errors), []);
  await page.close();
});

test("automatic scene follows the clock without a Home Assistant update", async () => {
  const page = await mount({
    design: { width: 800, height: 400 },
    scenes: [{ id: "noon", when: [{ condition: "time", after: "12:00" }] }],
    magic_move: { duration: 0 },
    layers: [{ shape: { type: "rectangle" }, x: 0, width: 20, scenes: { noon: { x: 50 } } }],
  }, [], { timezoneId: "UTC", clockTime: new Date("2026-01-01T11:59:45Z") });
  const left = () => page.evaluate(() => card.shadowRoot.querySelector(".layer").getBoundingClientRect().left);
  assert.equal(await left(), 0);
  await page.clock.runFor(31000);
  assert.equal(await left(), 400);
  await page.close();
});

test("touch taps, double taps and interruption during a pending tap", async () => {
  const page = await mount({
    layers: [{ shape: { type: "rectangle" }, width: 50, height: 50,
      tap_action: { action: "more-info" }, double_tap_action: { action: "toggle" } }],
  }, [], { hasTouch: true });
  const tap = page.locator("layer-card .tap");
  await tap.tap();
  await page.waitForTimeout(350);
  await tap.tap();
  await tap.tap();
  await page.waitForTimeout(350);
  await tap.tap();
  await page.evaluate(() => { card.remove(); host.append(card); });
  await page.waitForTimeout(350);
  assert.deepEqual(await page.evaluate(() => actions.map(a => a.action)), ["tap", "double_tap"]);
  await page.close();
});

test("overlapping temporary layers catch up on reconnect and respect permanent changes", async () => {
  const page = await mount({ layers: ["Base", "A", "B", "C"].map((name, i) =>
    ({ name, hidden: i > 0, shape: { type: "rectangle" } })) }, []);
  await page.evaluate(async () => {
    card.runLocalAction({ show: ["A", "B", "C"], reset_after: 0.3 });
    card.runLocalAction({ show: "B", reset_after: 60 });
    card.runLocalAction({ show: "C" });
    await card.updateComplete;
    card.remove();
  });
  await page.waitForTimeout(450);
  await page.evaluate(async () => { host.append(card); await card.updateComplete; });
  assert.equal(await shown(page, 1), false);
  assert.equal(await shown(page, 2), true);
  assert.equal(await shown(page, 3), true);
  await page.close();
});

test("child updates follow slot reordering and hidden cards catch up when shown", async () => {
  const child = { card: { type: "markdown", text: "Child" }, visibility: [{ condition: "state", entity: "light.a", state: "on" }] };
  const shape = { shape: { type: "rectangle" } };
  const page = await mount({ layers: [child, shape] }, [["light.a", "on"]]);
  await page.locator("stub-card").waitFor({ state: "attached" });
  await page.evaluate(([shape, child]) => card.setConfig({ type: "custom:layer-card", layers: [shape, child] }), [shape, child]);
  const reading = () => page.evaluate(() => card.childCard(1)._hass.states["sensor.value"]?.state);
  await setState(page, "sensor.value", "1");
  assert.equal(await reading(), "1");
  await setState(page, "light.a", "off");
  await setState(page, "sensor.value", "2");
  assert.equal(await reading(), "1");
  await setState(page, "light.a", "on");
  assert.equal(await reading(), "2");
  await page.close();
});

test("simulator isolates preview actions, live states and saved configuration", async () => {
  const page = await mount({design:{width:400,height:300},layers: [
    {width:50, height:50, shape: {type:"rectangle"}, entity:"light.desk", tap_action:{action:"toggle"}},
    {width:50, height:50, shape: {type:"ellipse"}, visibility:[{condition:"state", entity:"light.desk", state:"on"}]},
  ]}, [["light.desk","off",{brightness:0}]]);
  page.setDefaultTimeout(4000);
  const ws = await openWorkspace(page);
  const initial = await wsConfig(ws);
  // HA forwards live values through its matching preview card.
  await page.evaluate(() => {
    card.preview = true;
    card.setConfig(JSON.parse(card.configJson));
  });
  await ws.locator('.status [data-a="simulate"]').click();
  const sim = ws.locator(".lc-tool.sim");
  const pc = sim.locator("layer-card");
  await sim.getByRole("button",{name:"on",exact:true}).click();
  await pc.locator('[data-layer="1"]').waitFor({state:"visible"});
  assert.equal(await shown(page,1),false);
  await sim.getByRole("slider").fill("128");
  assert.equal(await pc.evaluate(el => el.hass.states["light.desk"].attributes.brightness),128);
  await sim.locator("summary").click();
  const attrs = sim.getByLabel("Attributes for light.desk");
  await attrs.fill("{");
  await sim.getByRole("alert").waitFor();
  await attrs.fill('{"brightness":192}');
  assert.equal(await pc.evaluate(el => el.hass.states["light.desk"].attributes.brightness),192);
  await pc.evaluate(el => {
    el.hass.callService("light","toggle",{});
    el.shadowRoot.querySelector(".tap").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}));
  });
  assert.deepEqual(await page.evaluate(() => [calls,actions]),[[],[]]);
  assert.equal(await pc.evaluate(el => el.parentElement.inert),true);
  await sim.getByLabel("Add entity").fill("sensor.missing");
  await sim.getByRole("button",{name:"Add",exact:true}).click();
  await sim.getByLabel("State for sensor.missing").fill("24");
  assert.equal(await pc.evaluate(el => el.hass.states["sensor.missing"].state),"24");
  await setState(page, "light.desk", "off", { brightness: 37, color_temp: 300 });
  const desk = await pc.evaluate(el => el.hass.states["light.desk"]);
  assert.equal(desk.state, "on");
  assert.deepEqual(desk.attributes, { brightness: 192, color_temp: 300 });
  await sim.getByRole("button",{name:"Reset all"}).click();
  assert.equal(await pc.evaluate(el => el.hass.states["light.desk"].attributes.brightness), 37);
  await pc.locator('[data-layer="1"]').waitFor({state:"hidden"});
  assert.equal(await pc.evaluate(el => el.hass.states["sensor.missing"]),undefined);
  await sim.getByRole("button",{name:"Done"}).click();
  assert.deepEqual(await wsConfig(ws),initial);
  assert.deepEqual(await page.evaluate(() => errors),[]);
  await page.close();
});

test("command palette opens layer settings and simulator using keyboard", async () => {
  const page = await mount({layers:[{shape:{type:"rectangle"},name:"Box"}]},[]);
  page.setDefaultTimeout(4000);
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.evaluate(el => el._select(0));
  await page.keyboard.press("Control+k");
  const input = ws.locator(".lc-tool input[type=search]");
  await input.fill("opacity");
  await input.press("Enter");
  await ed.locator('[data-setting="appearance"]').waitFor();
  await ws.locator('[data-menu="view"] > button').click();
  await ws.locator('.menubar [data-a="commands"]').click();
  await input.fill("simulate");
  await input.press("Enter");
  await ws.locator(".lc-tool.sim").waitFor();
  await page.keyboard.press("Escape");
  await ws.locator(".lc-tool.sim").waitFor({state:"hidden"});
  assert.equal(await ws.isVisible(),true);
  assert.deepEqual(await page.evaluate(() => errors),[]);
  await page.close();
});

test("simulation stays in reach on a phone with a wider dashboard", async () => {
  // The fixture's 800px host deliberately exceeds the mobile viewport.
  const page = await mount({
    design: { width: 400, height: 300 },
    layers: [{ entity: "light.desk", shape: { type: "rectangle" }, width: 50, height: 50 }],
  }, [["light.desk", "on", { brightness: 130 }]], {
    viewport: { width: 390, height: 760 }, hasTouch: true, isMobile: true,
  });
  page.setDefaultTimeout(5000);
  const ws = await openWorkspace(page);
  await ws.locator(".pm-btn").tap();
  await ws.locator('.pmenu [data-a="simulate"]').tap();
  const sim = ws.locator(".lc-tool.sim");
  await sim.getByRole("button", { name: "off", exact: true }).tap();
  assert.equal(await sim.locator("layer-card").evaluate(el => el.hass.states["light.desk"].state), "off");
  await sim.getByRole("button", { name: "Done" }).tap();
  assert.deepEqual(await page.evaluate(() => [calls, actions, errors]), [[], [], []]);
  await page.close();
});

async function studio(page) {
  page.setDefaultTimeout(5000);
  const ws = await openWorkspace(page);
  await ws.locator('[data-menu="view"] > button').click();
  await ws.locator('.menubar [data-a="studio"]').click();
  const panel = ws.locator(".studio");
  await panel.getByLabel("Selected layer").selectOption("0");
  return { ws, panel };
}

test("studio makes a linked instance and binds the source to a card variable", async () => {
  const page = await mount({ layers: [{ name:"Tile", shape:{ type:"rectangle" }, width:30, height:30 }] }, []);
  const { ws, panel } = await studio(page);
  await panel.getByText("Create linked instance").click();
  await panel.getByText("Select source").click();
  await panel.getByText("Variables",{exact:true}).click();
  await panel.getByLabel("Variable name").fill("accent");
  await panel.getByLabel("Initial value").fill("#11aaff");
  await panel.getByText("Add variable").click();
  await panel.getByLabel("Field").selectOption("fill");
  await panel.locator("select").last().selectOption("accent");
  const config = await wsConfig(ws);
  assert.equal(config.layers[1].instance.source,config.layers[0].id);
  assert.equal(config.layers[1].shape.fill,"#11aaff");
  await panel.getByLabel("accent",{exact:true}).fill("#aa0000");
  await panel.getByLabel("accent",{exact:true}).blur();
  assert.equal((await wsConfig(ws)).layers[1].shape.fill,"#aa0000");
  assert.deepEqual(await page.evaluate(() => errors),[]);
  await page.close();
});

test("responsive anchors keep screen margins and grids reflow on resize", async () => {
  const page = await mount({design:{width:800,height:400}, layers:[
    {shape:{type:"rectangle"}, width:25,height:25,constraints:{horizontal:"end",insetX:12,vertical:"start",insetY:8,ratio:2}},
    {id:"g",share:{arrange:"grid",min_cell:170,gap:0},width:100,height:50,y:50},
    ...[1,2,3,4].map(()=>({parent:"g",shape:{type:"rectangle"}})),
  ]},[]);
  for (const width of [800,400]) {
    await page.evaluate(w => host.style.width = w + "px",width);
    await page.waitForFunction(w => {
      const box = card.shadowRoot.querySelector('[data-layer="0"]').getBoundingClientRect();
      const grid = card.shadowRoot.querySelector('[data-layer="1"]');
      return Math.abs(box.right-w+12)<1 && Math.abs(box.top-8)<1 && Math.abs(box.width/box.height-2)<0.01 &&
        getComputedStyle(grid).gridTemplateColumns.split(" ").length === (w===800 ? 4 : 2);
    },width,{timeout:3000});
  }
  await page.close();
});

test("timeline triggers and entity styles follow changes and respect reduced motion", async () => {
  const cfg = { design:{width:800,height:400}, layers:[{ entity:"light.test", shape:{type:"rectangle"},width:50,height:50,
    timeline:{trigger:"entity",duration:2000,frames:[{at:0,x:10},{at:100,x:0}]},
    interactions:{active:{opacity:0.4},hover:{scale:1.2}} }] };
  const page = await mount(cfg,[["light.test","off"]]);
  const layer = page.locator("layer-card .layer").first();
  await setState(page,"light.test","on");
  assert.equal(await layer.evaluate(el=>getComputedStyle(el).opacity),"0.4");
  assert.equal(await layer.evaluate(el=>el.getAnimations().some(a=>a.effect.getTiming().duration===2000)),true);
  await layer.hover({timeout:3000,force:true});
  assert.equal(await layer.evaluate(el=>getComputedStyle(el).scale),"1.2");
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.evaluate(()=>card.setConfig(JSON.parse(card.configJson)));
  await setState(page,"light.test","off");
  assert.ok(await layer.evaluate(el=>el.getAnimations().every(a=>a instanceof CSSTransition && a.effect.getTiming().duration <= 1)));
  await page.close();
});

test("studio adds and edits a keyframe and pressed state", async () => {
  const page = await mount({layers:[{shape:{type:"rectangle"}}]},[]);
  const {ws,panel} = await studio(page);
  await panel.getByText("Timeline",{exact:true}).click();
  await panel.getByText("Add timeline").click();
  await panel.getByLabel("Timeline position").fill("50");
  await panel.getByText("Add keyframe").click();
  await panel.getByLabel("Move X").fill("42");
  await panel.getByLabel("Move X").blur();
  await panel.getByText("Play sample").click();
  await panel.getByRole("combobox",{name:"State",exact:true}).selectOption("pressed");
  await panel.getByText("Add state").click();
  const l = (await wsConfig(ws)).layers[0];
  assert.equal(l.timeline.frames[1].x,42);
  assert.equal(l.interactions.pressed.opacity,0.7);
  assert.deepEqual(await page.evaluate(()=>errors),[]);
  await page.close();
});

test("studio snapshots survive reopening and preserve a restore checkpoint", async () => {
  const page = await mount({layers:[{name:"Initial", shape:{type:"rectangle"}}]},[]);
  const {ws,panel} = await studio(page);
  await panel.getByText("Snapshots",{exact:true}).click();
  await panel.getByLabel("Snapshot name").fill("First");
  await panel.getByText("Save snapshot").click();
  const ed = ws.locator("layer-card-editor");
  await ed.evaluate(e => e._patchLayer(0,{name:"Later"}));
  await panel.getByText("Review restore").click();
  await panel.getByText("Restore snapshot").click();
  assert.equal((await wsConfig(ws)).layers[0].name,"Initial");
  await panel.getByText("Before restoring First").waitFor();
  await ed.evaluate(e=>e.undo());
  assert.equal((await wsConfig(ws)).layers[0].name,"Later");
  await page.reload();
  const stored = await page.evaluate(()=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith("layer-card-versions:")))));
  assert.deepEqual(stored.map(s=>s.name),["Before restoring First","First"]);
  await page.close();
});

test("performance inspector samples frames and offers optional timeline optimisation", async () => {
  const page = await mount({layers:[{name:"Pulse",shape:{type:"ellipse"},timeline:{loop:true,frames:[{at:0,opacity:0},{at:100,opacity:1}]}}]},[]);
  page.setDefaultTimeout(5000);
  const ws = await openWorkspace(page);
  await ws.locator("button.perf").click();
  await ws.getByText("Measure frame rate").click();
  await ws.getByText(/frames\/s · longest gap/).waitFor();
  await ws.locator(".opt-open").click();
  await ws.getByText("Play Pulse once").first().waitFor();
  await page.close();
});

test("community catalog supports pack filters, favourites, download and entity mapping", async () => {
  const page = await mount({layers:[{name:"First",shape:{type:"rectangle"}}]},[]);
  page.setDefaultTimeout(5000);
  await page.route(/https:.*templates/,route=>{
    const file = new URL(route.request().url()).pathname.split("/").pop();
    if (file==="index.json") return route.fulfill({headers:{"access-control-allow-origin":"*"},json:{templates:["studio-pulse.json","studio-grid.json"]}});
    if (["studio-grid.json","studio-pulse.json"].includes(file)) return route.fulfill({headers:{"access-control-allow-origin":"*"},path:path.join(root,"templates",file)});
    return route.abort();
  });
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  await ed.evaluate(el=>el._openGallery());
  const gallery = ed.locator(".gallery");
  await gallery.getByText(/2 designs from the community/).waitFor();
  await gallery.getByText("Community",{exact:true}).first().click();
  await gallery.getByLabel("Design pack").selectOption("Studio essentials");
  assert.equal(await gallery.locator(".design-tile").count(),2);
  await gallery.getByLabel("Favourite Stereo pulse").click();
  await gallery.getByText("Favourites",{exact:true}).click();
  assert.equal(await gallery.locator(".design-tile").count(),1);
  const download = page.waitForEvent("download");
  await gallery.getByLabel("Download Stereo pulse").click();
  const file = await download;
  assert.equal(JSON.parse(fs.readFileSync(await file.path(),"utf8")).id,"studio-pulse");
  await gallery.getByText("Stereo pulse",{exact:true}).click();
  await ed.locator(".design-form").waitFor();
  assert.deepEqual(await page.evaluate(()=>errors),[]);
  await page.close();
});

test("workspace theme persists independently of the dashboard and Studio opens from the toolbar", async () => {
  const page = await mount({layers:[{shape:{type:"rectangle"}}]},[]);
  page.setDefaultTimeout(5000);
  const ws = await openWorkspace(page);
  const original = await wsConfig(ws);
  await ws.locator(".theme-link").click();
  assert.equal(await ws.evaluate(el=>el.classList.contains("day")),true);
  assert.equal(await page.evaluate(()=>localStorage.getItem("layer-card-workspace-theme")),"light");
  await ws.locator(".studio-link").click();
  await ws.locator(".modal.studio").waitFor();
  assert.deepEqual(await wsConfig(ws),original);
  await page.close();
});

test("a YAML instance inherits its shape before validation and keeps compact source JSON", async () => {
  const page = await mount({ layers: [
    { id: "lamp", shape: { type: "ellipse" }, entity: "light.hall" },
    { x: 60, instance: { source: "lamp", entities: { "light.hall": "light.landing" } } },
  ] }, [["light.hall", "on", {}], ["light.landing", "off", {}]]);
  const [copy, saved] = await page.evaluate(() => [
    window.card._config.layers[1], JSON.parse(window.card.configJson).layers[1],
  ]);
  assert.equal(copy.shape.type, "ellipse");
  assert.equal(copy.entity, "light.landing");
  assert.equal(saved.shape, undefined);
  await page.close();
});

test("nested folders allow touch toggles and slider drags on the dashboard", async () => {
  const page = await mount({ layers: [
    { id: "room", folder: {} },
    { id: "panel", parent: "room", folder: { collapsed: true } },
    { parent: "panel", control: { type: "toggle", entity: "switch.fan" }, x: 10, y: 10, width: 30, height: 20 },
    { parent: "panel", control: { type: "slider", entity: "light.a" }, x: 10, y: 40, width: 80, height: 20 },
    { id: "decor", folder: {} },
    { parent: "decor", picture: { url: "/cover.png" }, height: 100, rotation: 10 },
    { parent: "decor", text: { content: "Room" }, height: 100, tap_action: { action: "none" } },
  ] }, [["switch.fan", "off", {}], ["light.a", "on", { brightness: 128 }]], { hasTouch: true });
  page.setDefaultTimeout(2500);
  await page.locator('layer-card [role="switch"]').tap();
  await page.waitForFunction(() => window.calls.length > 0);
  const box = await page.locator('layer-card [role="slider"]').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
  await page.mouse.up();
  await page.waitForFunction(() => window.calls.some(c => c.domain === "light"));
  await page.close();
});

test("a transparent cover can pass taps through to a folder button", async () => {
  const config = { layers: [
    { id: "room", folder: {} },
    { parent: "room", shape: { type: "rectangle" }, height: 100, entity: "light.a", tap_action: { action: "toggle" } },
    { shape: { type: "rectangle", fill: "transparent" }, height: 100, interactive: true },
  ] };
  const page = await mount(config, [["light.a", "off", {}]]);
  const tap = page.locator('layer-card [data-layer="1"] > .tap');
  const box = await tap.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  assert.equal(await page.evaluate(() => window.actions.length), 0);
  delete config.layers[2].interactive;
  await page.evaluate(c => window.card.setConfig({ ...c, type: "custom:layer-card" }), config);
  await tap.click({ timeout: 2500 });
  await page.waitForFunction(() => window.actions.length === 1, null, { timeout: 2500 });
  assert.equal(await page.evaluate(() => window.actions[0].config.entity), "light.a");
  await page.close();
});

test("automatic tap handling preserves assigned gestures, scrolling and manual overrides", async () => {
  const shape = { type: "rectangle" };
  const action = { action: "more-info" };
  const page = await mount({ layers: [
    { shape, tap_action: action },
    { shape, double_tap_action: action },
    { shape, hold_action: action },
    { shape, timeline: { trigger: "tap", frames: [{ at: 0 }, { at: 100 }] } },
    { text: { content: "Lyrics", scroll: "vertical" } },
    { shape, interactive: false, tap_action: action },
    { shape, tap_action: { action: "none" } },
  ] }, []);
  const events = await page.locator("layer-card .layer").evaluateAll(
    layers => layers.map(layer => getComputedStyle(layer).pointerEvents),
  );
  assert.deepEqual(events, ["auto", "auto", "auto", "auto", "auto", "none", "none"]);
  await page.close();
});

test("AI Studio reviews and refines an isolated proposal before a single undoable commit", async () => {
  const page = await mount({ layers: [
    { id:"deck", name:"Deck", folder:{} },
    { name:"Vinyl", parent:"deck", shape:{type:"ellipse",fill:"#123456"}, width:40, height:40 },
  ] }, [["ai_task.design","ready",{}]]);
  page.setDefaultTimeout(4500);
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  const original = await wsConfig(ws);
  await ed.evaluate(e => {
    window.prompts = [];
    e._hass.connection = { sendMessagePromise: async msg => {
      window.prompts.push(msg.service_data.instructions);
      const set = window.prompts.length === 1 ? {width:32} : {opacity:0.7};
      return {response:{data:window.prompts.length === 1 ? {summary:"Updated vinyl", edits:[{index:1,set}]} : [{index:1,...set}]}};
    }};
    e._openModal({kind:"ai",index:-1});
  });
  const panel = ed.locator(".ai-studio");
  await panel.locator("textarea").fill("Shrink the vinyl by 20%");
  await panel.getByText("Preview changes", {exact:true}).click();
  await panel.getByText("Updated vinyl").waitFor();
  assert.equal(await panel.locator(".design-preview layer-card").count(),2);
  assert.deepEqual(await wsConfig(ws),original);
  await panel.locator("textarea").fill("Now reduce opacity");
  await panel.getByText("Update preview").click();
  await panel.getByText(/Vinyl · opacity/).waitFor();
  assert.match(await page.evaluate(()=>window.prompts[1]),/"width":32/);
  assert.deepEqual(await wsConfig(ws),original);
  await panel.getByText("Apply changes").click();
  assert.deepEqual((await wsConfig(ws)).layers[1], {...original.layers[1],width:32,opacity:0.7});
  await page.keyboard.press("Control+z");
  await waitConfig(page,ws,c=>c.layers[1].width===40);
  assert.deepEqual(await wsConfig(ws),original);
  assert.deepEqual(await page.evaluate(()=>errors),[]);
  await page.close();
});

test("AI Studio ignores cancelled results and never applies a malformed reply", async () => {
  const page = await mount({ layers:[{name:"Lamp",shape:{type:"ellipse"},width:20}] }, [["ai_task.demo","ready",{}]]);
  page.setDefaultTimeout(4000);
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  const original = await wsConfig(ws);
  await ed.evaluate(e=>{
    e._hass.connection = {sendMessagePromise: () => new Promise(resolve => { window.answerStudio = resolve; })};
    e._openModal({kind:"ai",index:-1});
  });
  const panel = ed.locator(".ai-studio");
  await panel.locator("textarea").fill("Change the lamp");
  await panel.getByText("Preview changes", {exact:true}).click();
  await panel.getByText("Stop waiting").click();
  await page.evaluate(()=>window.answerStudio({response:{data:{edits:[{index:0,set:{width:15}}]}}}));
  await panel.getByText("Preview changes", {exact:true}).click();
  await page.evaluate(()=>window.answerStudio({response:{data:"{invalid}"}}));
  await panel.getByRole("alert").waitFor();
  assert.equal(await panel.getByText("Apply changes").count(),0);
  assert.deepEqual(await wsConfig(ws),original);
  await page.close();
});

test("AI Studio Enhance accepts a list of spacing and contrast edits without replacing layers", async () => {
  const page = await mount({ layers:[
    { name:"Board", shape:{type:"rectangle",fill:"#121212"}, height:100 },
    { name:"Label", text:{content:"Music",color:"#aaaaaa"}, x:2 },
  ] }, [["ai_task.gemini","ready",{}]]);
  page.setDefaultTimeout(4000);
  const ws = await openWorkspace(page);
  const ed = ws.locator("layer-card-editor");
  const before = await wsConfig(ws);
  await ed.evaluate(e=>{
    e._hass.connection = { sendMessagePromise: async msg => {
      window.lastPrompt = msg.service_data.instructions;
      return {response:{data:JSON.stringify([{index:1,changes:{x:5,text:{color:"#ffffff"}}}])}};
    }};
    e._openModal({kind:"ai",index:-1});
  });
  const panel = ed.locator(".ai-studio");
  await panel.getByText("Enhance",{exact:true}).click();
  await panel.getByText("Use example").click();
  await panel.getByText("Preview changes",{exact:true}).click();
  await panel.getByText("Apply changes").waitFor();
  assert.match(await page.evaluate(()=>window.lastPrompt),/Improve spacing and contrast while keeping my colour palette/);
  assert.deepEqual(await wsConfig(ws),before);
  await panel.getByText("Apply changes").click();
  const after = await wsConfig(ws);
  assert.equal(after.layers.length,2);
  assert.deepEqual(after.layers[0],before.layers[0]);
  assert.equal(after.layers[1].text.content,"Music");
  assert.equal(after.layers[1].text.color,"#ffffff");
  assert.equal(after.layers[1].x,5);
  await page.close();
});

test("SceneSmith has one picker entry and renders alongside existing Layer Card dashboards", async () => {
  const page = await mount({layers:[{height:50,text:{content:"Legacy dashboard"}}]}, []);
  const entries = await page.evaluate(() => {
    const next = document.createElement("scene-smith");
    next.setConfig({type:"custom:scene-smith", layers:[{height:50,text:{content:"New dashboard"}}]});
    next.hass = window.card._hass;
    document.getElementById("host").appendChild(next);
    return window.customCards.filter(c=>["layer-card","scene-smith"].includes(c.type)).map(c=>[c.name,c.type]);
  });
  assert.deepEqual(entries,[["SceneSmith","scene-smith"]]);
  await page.locator("scene-smith").getByText("New dashboard").waitFor({timeout:4000});
  await page.locator("layer-card").getByText("Legacy dashboard").waitFor({timeout:4000});
  await page.close();
});

test("SceneSmith registers when the legacy card element is already defined", async () => {
  const page = await browser.newPage();
  await page.addInitScript(() => {
    customElements.define("layer-card", class extends HTMLElement {});
    window.customCards = [{ type: "layer-card", name: "Layer Card" }];
    window.cardPickerCards = window.customCards;
    window.__layerCardVersion = "1.0.1";
  });
  await page.goto(base);
  await page.waitForFunction(() => customElements.get("scene-smith") && window.customCards.some((c) => c.type === "scene-smith"));
  const entries = await page.evaluate(() => window.customCards.filter((c) => ["layer-card", "scene-smith"].includes(c.type)).map((c) => c.type));
  assert.deepEqual(entries, ["scene-smith"]);
  assert.equal(await page.evaluate(() => window.customCards === window.cardPickerCards), true);
  assert.equal(await page.evaluate(() => window.cardPickerCards.some((c) => c.type === "scene-smith")), true);
  await page.close();
});

test("workspace menus accept clicks above a selected canvas layer", async () => {
  const page = await mount({aspect_ratio:"1:1", layers:[
    {shape:{type:"rectangle"}, x:0, y:0, width:100, height:100},
  ]}, []);
  try {
    page.setDefaultTimeout(3000);
    const ws = await openWorkspace(page);
    await page.mouse.click(...await boxCentre(ws, 0));
    // Simulate a raised card in the canvas, above the dropdown's own z-index.
    await ws.locator(".view > layer-card").evaluate(el => el.style.zIndex = "10000");
    const menu = ws.locator('[data-menu="view"]');
    await menu.locator(":scope > button").click();
    const grid = menu.locator('[data-a="grid"]');
    const box = await ws.locator('layer-card-overlay .box[data-i="0"]').boundingBox();
    const b = await grid.boundingBox();
    const x = b.x + b.width / 2, y = b.y + b.height / 2;
    assert.ok(x > box.x && x < box.x + box.width && y > box.y && y < box.y + box.height);
    const before = await page.evaluate(() => window.__layerCardBus.grid);
    await grid.click();
    assert.notEqual(await page.evaluate(() => window.__layerCardBus.grid), before);
    assert.equal(await grid.isVisible(), false);
  } finally {
    await page.close();
  }
});

test("3.0.0: text pill sizes itself, draws its background and follows temperature steps", async () => {
  const steps = [{ below: 20, value: "#3b82c4" }, { below: 26, value: "#2f9e6e" }, { value: "#d64545" }];
  const page = await mount(
    {
      design: { width: 400, height: 200 },
      layers: [
        { name: "Pill", text: { content: "{{ sensor.t }} °C", size: 16, padding_x: 12, padding_y: 4, valign: "middle" }, x: 10, y: 10, width: "auto", height: "32px", radius: 16,
          background: { entity: "sensor.t", thresholds: steps } },
        { name: "Box", shape: { type: "rectangle", fill: "#ffffff" }, x: 10, y: 50, width: 20, height: 20,
          tint: { entity: "sensor.t", thresholds: steps }, effects: [{ type: "drop_shadow", x: 0, y: 2, blur: 4, color: "#000" }],
          overrides: [{ conditions: [{ condition: "numeric_state", entity: "sensor.t", above: 25 }], set: { shape: { type: "ellipse" } } }] },
      ],
    },
    [["sensor.t", "21"]],
  );
  const read = () => page.evaluate(() => {
    const r = window.card.shadowRoot;
    const pill = r.querySelector('.layer[data-layer="0"]');
    const box = r.querySelector('.layer[data-layer="1"]');
    return { w: pill.getBoundingClientRect().width, bg: getComputedStyle(pill).backgroundColor, filter: box.style.filter, radius: getComputedStyle(box.querySelector(".shape")).borderRadius };
  });
  const a = await read();
  assert.equal(a.bg, "rgb(47, 158, 110)");
  assert.match(a.filter, /url\("?#.+-1-0"?\) drop-shadow/, "tint stays in the filter with the drop shadow");
  await setState(page, "sensor.t", "-10.5");
  await page.waitForTimeout(100);
  const b = await read();
  assert.ok(b.w > a.w + 5, `pill grows with longer text (${a.w} → ${b.w})`);
  assert.equal(b.bg, "rgb(59, 130, 196)");
  await setState(page, "sensor.t", "27");
  await page.waitForTimeout(100);
  const c = await read();
  assert.equal(c.radius, "50%", "a state changed the shape to an ellipse");
  assert.equal(c.bg, "rgb(214, 69, 69)");
  await page.close();
});

test("3.0.0: flip, path shapes and pictures in Home Assistant media", async () => {
  const page = await mount(
    {
      design: { width: 400, height: 200 },
      layers: [
        { name: "Door", shape: { type: "path", d: "M0 0 H100 V40 H40 V100 H0 Z", fill: "#888" }, x: 0, y: 0, width: 50, height: 50, flip_x: true, rotation: 90 },
      ],
    },
    [],
  );
  await page.evaluate(() => {
    const h = window.card.hass;
    window.card.hass = { ...h, callWS: async (m) => (m.type === "media_source/resolve_media" ? { url: "/media/local/plan.svg?authSig=x" } : {}) };
    const c = JSON.parse(window.card.configJson ?? "null") ?? window.card._config;
    window.card.setConfig({ ...c, layers: [...c.layers, { name: "Plan", picture: { url: "media-source://media_source/local/plan.svg" }, x: 50, y: 0, width: 50, height: 100 }] });
  });
  await page.waitForFunction(() => window.card.shadowRoot.querySelector('.layer[data-layer="1"] img')?.getAttribute("src")?.includes("authSig"));
  const r = await page.evaluate(() => {
    const d = window.card.shadowRoot.querySelector('.layer[data-layer="0"]');
    return { t: d.style.transform, path: d.querySelector("path")?.getAttribute("d") };
  });
  assert.equal(r.t, "rotate(90deg) scale(-1, 1)");
  assert.equal(r.path, "M0 0 H100 V40 H40 V100 H0 Z");
  await page.close();
});
