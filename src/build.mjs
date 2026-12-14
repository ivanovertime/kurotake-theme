#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { loadPalette } from "./lib/palette.mjs";
import { brandAssets } from "./targets/brand.mjs";
import { cosmicTheme } from "./targets/cosmic-theme.mjs";
import { cosmicTermTheme } from "./targets/cosmic-term.mjs";
import { emacsTheme } from "./targets/emacs.mjs";
import { herdrTheme } from "./targets/herdr.mjs";
import { opencodeTheme } from "./targets/opencode.mjs";
import { manifest, theme } from "./targets/vscode.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const check = process.argv.includes("--check");
const palette = loadPalette(root);
const version = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

const outputs = new Map([
  ["ports/vscode/package.json", json(manifest(palette, version))],
  ["ports/vscode/themes/kurotake-color-theme.json", json(theme(palette))],
  ["ports/vscode/LICENSE", readFileSync(join(root, "LICENSE"), "utf8")],
  ["ports/herdr/kurotake.json", json(herdrTheme(palette))],
  ["ports/opencode/kurotake.json", json(opencodeTheme(palette))],
  ["ports/emacs/kurotake-theme.el", emacsTheme(palette)],
  ["ports/cosmic-term/kurotake.ron", cosmicTermTheme(palette)],
  ["ports/cosmic-theme/kurotake-dark.ron", cosmicTheme(root, palette)]
]);

for (const [path, content] of Object.entries(brandAssets(root, palette))) {
  outputs.set(path, content);
}

const stale = [];

for (const [path, content] of outputs) {
  const target = join(root, path);

  if (check) {
    if (!existsSync(target) || readFileSync(target, "utf8") !== content) stale.push(path);
    continue;
  }

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

if (stale.length > 0) {
  console.error(`stale ports:\n${stale.map((path) => `  ${path}`).join("\n")}`);
  console.error("run `npm run build` and commit the result");
  process.exit(1);
}

console.log(check ? `ports are current (${outputs.size} files)` : `wrote ${outputs.size} port files`);
