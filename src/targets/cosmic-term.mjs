const DIM_WEIGHT = 0.35;

function mix(hex, base, amount) {
  const channels = (value) => [1, 3, 5].map((index) => parseInt(value.slice(index, index + 2), 16));
  const [r, g, b] = channels(hex);
  const [br, bg, bb] = channels(base);
  const blend = (from, to) =>
    Math.round(from * (1 - amount) + to * amount)
      .toString(16)
      .padStart(2, "0");

  return `#${blend(r, br)}${blend(g, bg)}${blend(b, bb)}`;
}

function block(name, colors, indent) {
  const pad = " ".repeat(indent);
  const fields = Object.entries(colors)
    .map(([key, value]) => `${pad}    ${key}: "${value}",`)
    .join("\n");

  return `${pad}${name}: (\n${fields}\n${pad}),`;
}

export function cosmicTermTheme(palette) {
  const c = palette.roles;
  const normal = palette.ansi.normal;
  const bright = palette.ansi.bright;
  const dim = Object.fromEntries(
    Object.entries(normal).map(([name, value]) => [name, mix(value, c.bg, DIM_WEIGHT)])
  );

  return `(
    name: "${palette.name}",
    foreground: "${c.fg}",
    background: "${c.bg}",
    cursor: "${c.accent}",
    bright_foreground: "${c.white}",
    dim_foreground: "${c.muted}",
${block("normal", normal, 4)}
${block("bright", bright, 4)}
${block("dim", dim, 4)}
)
`;
}
