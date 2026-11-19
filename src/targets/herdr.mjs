export function herdrTheme(palette) {
  const c = palette.roles;
  const ansi = palette.ansi;
  const normal = Object.values(ansi.normal);
  const bright = Object.values(ansi.bright);

  return {
    background: c.bg,
    foreground: c.fg,
    selection: c.border,
    cursor: c.accent,
    ansi: [...normal, ...bright],
    colors: {
      canvas: c.bg,
      surface: c.surface,
      chrome: c.surface,
      popover: c.raised,
      raised: c.raised,
      hover: c.border,
      selected: c.border,
      border: c.border,
      input: c.raised,
      accent: c.accent,
      accent_foreground: c.bg,
      solid: c.olive,
      solid_foreground: c.white,
      muted: c.muted,
      dim: c.dim,
      selection: c.border,
      working: c.warning,
      blocked: c.error,
      done: c.accent,
      idle: c.dim,
      unknown: c.borderStrong
    }
  };
}
