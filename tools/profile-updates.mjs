// Run after npm run build. Measures unrelated HA updates with stable user identity.
import { chromium } from "playwright";
import { strict as assert } from "node:assert";

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  const page = await browser.newPage();
  await page.route("http://fixture/**", route => route.fulfill({
    path: route.request().url().endsWith(".js") ? (process.argv[2] ?? "dist/layer-card.js") : "test/e2e/fixture.html",
  }));
  await page.goto("http://fixture/");
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  for (const size of [50, 100]) {
    const result = await page.evaluate(async size => {
      const cards = Array.from({ length: 3 }, () => document.createElement("layer-card"));
      const hass = makeHass({});
      for (const card of cards) {
        card.setConfig({
          type: "custom:layer-card",
          layers: Array.from({ length: size }, () => ({ shape: { type: "rectangle" } })),
        });
        card.hass = hass;
        document.querySelector("#host").append(card);
        await card.updateComplete;
      }
      const count = cards.reduce((n, c) => n + c.shadowRoot.querySelectorAll(".layer").length, 0);
      const samples = [];
      for (let i = -2; i < 9; i++) {
        const start = performance.now();
        for (let j = 0; j < 10000; j++) {
          const next = { ...hass, states: { "sensor.other": ent("sensor.other", String(j)) } };
          for (const card of cards) card.hass = next;
        }
        if (i >= 0) samples.push(performance.now() - start);
      }
      cards.forEach(c => c.remove());
      return { count, medianMs: samples.sort((a, b) => a - b)[4], errors: window.errors };
    }, size);
    assert.equal(result.count, 3 * size);
    assert.deepEqual(result.errors, []);
    console.log(result);
  }
} finally {
  await browser.close();
}
