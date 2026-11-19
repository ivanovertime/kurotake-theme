import { readFileSync } from "node:fs";
import { join } from "node:path";

const SEGMENTS = ["top", "upperRight", "middle", "base", "bottomRight"];

function readPaths(root) {
  const source = readFileSync(join(root, "assets/logo.svg"), "utf8");
  const paths = {};

  for (const match of source.matchAll(/<path\b[^>]*\bid="([^"]+)"[^>]*\bd="([^"]+)"/g)) {
    paths[match[1]] = match[2];
  }

  for (const id of SEGMENTS) {
    if (!paths[id]) throw new Error(`logo: missing path id "${id}" in assets/logo.svg`);
  }

  return paths;
}

function render(paths, colors) {
  const body = SEGMENTS.map(
    (id) => `  <path id="${id}" d="${paths[id]}" fill="${colors[id]}"/>`
  ).join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Kurotake bamboo shoot">
  <title>Kurotake bamboo shoot</title>
${body}
</svg>
`;
}

function renderIcon(paths, colors, surface) {
  const body = SEGMENTS.map(
    (id) => `      <path id="${id}" d="${paths[id]}" fill="${colors[id]}"/>`
  ).join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Kurotake">
  <title>Kurotake</title>
  <rect width="64" height="64" rx="12" fill="${surface}"/>
  <g transform="translate(8 8) scale(0.75)">
${body}
  </g>
</svg>
`;
}

export function brandAssets(root, palette) {
  const c = palette.roles;
  const paths = readPaths(root);
  const primary = {
    top: c.accentLighter,
    upperRight: c.leaf,
    middle: c.accent,
    base: c.olive,
    bottomRight: c.accentDeep
  };

  return {
    "ports/brand/kurotake-mark.svg": render(paths, primary),
    "ports/brand/kurotake-icon.svg": renderIcon(paths, primary, c.surface),
    "ports/brand/kurotake-mark-on-light.svg": render(paths, {
      top: c.accent,
      upperRight: c.leafOnLight,
      middle: c.accentDeep,
      base: c.accentDarkest,
      bottomRight: c.olive
    }),
    "ports/brand/kurotake-mark-mono.svg": render(paths, {
      top: "currentColor",
      upperRight: "currentColor",
      middle: "currentColor",
      base: "currentColor",
      bottomRight: "currentColor"
    })
  };
}
