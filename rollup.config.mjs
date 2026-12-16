import { readFileSync } from "node:fs";
import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

export default {
  input: "src/layer-card.ts",
  output: { file: "dist/layer-card.js", format: "es", sourcemap: false },
  plugins: [{
    name: "inline-logo",
    load(id) {
      if (!id.endsWith(".svg")) return null;
      return `export default "data:image/svg+xml;base64,${readFileSync(id).toString("base64")}";`;
    },
  }, resolve(), typescript(), terser({ format: { comments: false } })],
};
