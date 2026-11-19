#!/usr/bin/env node
import { mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const jobs = [
  ["ports/brand/kurotake-icon.svg", "ports/vscode/icon.png", 128],
  ["ports/brand/kurotake-mark.svg", "ports/brand/kurotake-mark.png", 512],
  ["ports/brand/kurotake-mark-on-light.svg", "ports/brand/kurotake-mark-on-light.png", 512]
];

for (const [input, output, size] of jobs) {
  mkdirSync(dirname(join(root, output)), { recursive: true });

  const result = spawnSync(
    "inkscape",
    [
      join(root, input),
      "--export-type=png",
      `--export-filename=${join(root, output)}`,
      `--export-width=${size}`,
      `--export-height=${size}`
    ],
    { stdio: "inherit" }
  );

  if (result.error) {
    console.error(`icons: could not run inkscape: ${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);

  console.log(`rendered ${output} (${size}x${size})`);
}
