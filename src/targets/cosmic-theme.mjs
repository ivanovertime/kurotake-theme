import { readFileSync } from "node:fs";
import { join } from "node:path";

const TEMPLATE = "assets/cosmic-dark-template.ron";
const HEX = /^#[0-9a-f]{6}$/i;

function color(value) {
  if (!HEX.test(value)) throw new Error(`cosmic-theme: not a six-digit hex color (${value})`);
  return `${value.toUpperCase()}FF`;
}

function paletteBlock(palette) {
  const { roles: c, ramps, extra, ansi } = palette;
  const entries = [
    ["bright_red", ansi.bright.red],
    ["bright_green", ansi.bright.green],
    ["bright_orange", ramps.orange[300]],
    ["gray_1", c.surface],
    ["gray_2", c.raised],
    ["neutral_0", extra.black],
    ["neutral_1", ramps.gray[900]],
    ["neutral_2", ramps.gray[800]],
    ["neutral_3", c.raised],
    ["neutral_4", ramps.gray[700]],
    ["neutral_5", ramps.gray[600]],
    ["neutral_6", ramps.gray[500]],
    ["neutral_7", ramps.gray[400]],
    ["neutral_8", ramps.gray[300]],
    ["neutral_9", ramps.gray[200]],
    ["neutral_10", ramps.gray[100]],
    ["accent_blue", ramps.blue[400]],
    ["accent_indigo", ramps.blue[300]],
    ["accent_purple", ramps.purple[400]],
    ["accent_pink", ramps.red[300]],
    ["accent_red", ramps.red[400]],
    ["accent_orange", ramps.orange[400]],
    ["accent_yellow", ramps.yellow[400]],
    ["accent_green", c.accent],
    ["accent_warm_grey", c.sand],
    ["ext_warm_grey", ramps.orange[500]],
    ["ext_orange", ramps.orange[400]],
    ["ext_yellow", ramps.yellow[300]],
    ["ext_blue", ramps.cyan[300]],
    ["ext_purple", ramps.purple[300]],
    ["ext_pink", ramps.red[300]],
    ["ext_indigo", ramps.blue[400]]
  ];

  const fields = entries.map(([key, value]) => `        ${key}: "${color(value)}",`).join("\n");

  return `    palette: Dark((\n        name: "Kurotake",\n${fields}\n    )),`;
}

function setPalette(source, palette) {
  const pattern = /    palette: Dark\(\([\s\S]*?\n    \)\),/;
  if (!pattern.test(source)) throw new Error("cosmic-theme: palette block not found in template");
  return source.replace(pattern, paletteBlock(palette));
}

function setColor(source, key, value) {
  const pattern = new RegExp(`^(    ${key}: ).*,$`, "m");
  if (!pattern.test(source)) throw new Error(`cosmic-theme: field "${key}" not found in template`);
  return source.replace(pattern, `$1Some("${color(value)}"),`);
}

export function cosmicTheme(root, palette) {
  const c = palette.roles;
  let source = readFileSync(join(root, TEMPLATE), "utf8");

  source = setPalette(source, palette);
  source = setColor(source, "neutral_tint", c.dim);
  source = setColor(source, "bg_color", c.surface);
  source = setColor(source, "text_tint", c.fg);
  source = setColor(source, "accent", c.accent);
  source = setColor(source, "success", palette.ramps.green[300]);
  source = setColor(source, "warning", palette.ramps.yellow[400]);
  source = setColor(source, "destructive", palette.ramps.red[400]);

  return source;
}
