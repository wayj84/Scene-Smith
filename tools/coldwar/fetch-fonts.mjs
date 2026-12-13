// Downloads the OFL fonts the artwork's lettering is drawn from (Oswald, Google Fonts) into ./fonts.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FONT_URLS } from "./art.mjs";
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "fonts");
fs.mkdirSync(dir, { recursive: true });
for (const [k, url] of Object.entries(FONT_URLS)) {
  const p = path.join(dir, `${k}.ttf`);
  if (fs.existsSync(p)) continue;
  fs.writeFileSync(p, Buffer.from(await (await fetch(url)).arrayBuffer()));
  console.log("fetched", k);
}
