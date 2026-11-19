import { readFileSync } from "node:fs";
import { join } from "node:path";

export function loadPalette(root) {
  const palette = JSON.parse(readFileSync(join(root, "palette.json"), "utf8"));

  const lookup = (reference) => {
    let value = palette;
    for (const part of reference.slice(1).split(".")) value = value?.[part];
    return value;
  };

  const roles = {};
  for (const [name, reference] of Object.entries(palette.roles)) {
    const value = reference.startsWith("$") ? lookup(reference) : reference;
    if (typeof value !== "string" || !/^#[0-9a-f]{6}$/i.test(value)) {
      throw new Error(`palette: role "${name}" did not resolve to a hex color (${reference})`);
    }
    roles[name] = value;
  }

  return { ...palette, roles };
}
