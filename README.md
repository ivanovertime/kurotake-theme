<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="ports/brand/kurotake-mark.svg">
    <img alt="Kurotake bamboo shoot" src="ports/brand/kurotake-mark-on-light.svg" width="112">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/ivanovertime/kurotake-theme/actions/workflows/check.yml"><img alt="check" src="https://github.com/ivanovertime/kurotake-theme/actions/workflows/check.yml/badge.svg"></a>
</p>

# Kurotake

Charcoal and bamboo-green theme, generated for every app from one palette.

## Screenshots

![Kurotake in GNU Emacs — an org task file beside the build source](assets/screenshots/emacs.png)


## Ports

| App | File | Install |
|---|---|---|
| VS Code / VSCodium | `ports/vscode/` | extension directory or `.vsix` |
| herdr | `ports/herdr/kurotake.json` | `~/.config/herdr-app/themes/` |
| OpenCode | `ports/opencode/kurotake.json` | `~/.config/opencode/themes/` |
| GNU Emacs | `ports/emacs/kurotake-theme.el` | `custom-theme-load-path`, then `M-x load-theme RET kurotake` |
| cosmic-term | `ports/cosmic-term/kurotake.ron` | View → Color schemes → Import |
| COSMIC desktop | `ports/cosmic-theme/kurotake-dark.ron` | Settings → Desktop → Appearance → Import |
| Brand | `ports/brand/` | SVG mark and PNG renders |

## Use

### VSCodium / VS Code

Until the extension is published, install the unpacked directory:

```bash
cp -r ports/vscode ~/.vscode-oss/extensions/kurotake.kurotake-theme-1.0.0
```

Then set `"workbench.colorTheme": "Kurotake"`. Build a `.vsix` with
`npx @vscode/vsce package` inside `ports/vscode`.

### herdr

```bash
mkdir -p ~/.config/herdr-app/themes
cp ports/herdr/kurotake.json ~/.config/herdr-app/themes/
```

Pick Kurotake in the theme menu or set it on a layout.

### OpenCode

```bash
mkdir -p ~/.config/opencode/themes
cp ports/opencode/kurotake.json ~/.config/opencode/themes/
```

Select it with `theme.name` in `cli.json` or the `/theme` picker.

### GNU Emacs

Copy `ports/emacs/kurotake-theme.el` into a directory on `custom-theme-load-path`
(`~/.config/emacs/themes/` if you follow the snippet below) and load it:

```elisp
(add-to-list 'custom-theme-load-path (expand-file-name "themes" user-emacs-directory))
(load-theme 'kurotake t)
```

Faces are grouped per package, doom-themes style: base chrome, font-lock, the
vertico/corfu/consult/orderless/marginalia stack, magit/transient/diff-hl,
org/org-modern, denote, markdown, dashboard, doom-modeline, which-key,
rainbow-delimiters, eglot, web-mode, and the ansi-term colors from the same
`ansi` palette as the VS Code terminal.

### cosmic-term

Open cosmic-term → **View → Color schemes…** → **Dark** → **Import** and choose
`ports/cosmic-term/kurotake.ron`, then select **Kurotake** in the scheme list.
If a profile is set as default, set the scheme on that profile too. Import is
intentional: cosmic-term writes its own color scheme map under
`~/.config/cosmic/`, so that file should not be symlinked from a package store.
The desktop appearance file (`ports/cosmic-theme/kurotake-dark.ron`) is not a
terminal scheme: cosmic-term will reject its `palette` field. Import it in
Settings → Desktop → Appearance instead.

### COSMIC desktop

Open Settings → Desktop → Appearance → **Dark** → **Import** and choose
`ports/cosmic-theme/kurotake-dark.ron`, then select **Kurotake**. Colors come
from `palette.json`; spacing, corner radii, gaps, frosted settings and hints
come from `assets/cosmic-dark-template.ron`. Re-import after a palette change.
The desktop theme is dark-only for now.

## Development

```bash
npm run build   # write ports/ from palette.json
npm run check   # fail if ports/ is stale
npm run icons   # render PNGs from the SVGs (requires Inkscape)
```

`palette.json` is the only source of colors. Roles resolve `$ramps.gray.900`,
`$extra.sage`, `$ansi.normal.white` and similar references. `src/targets/`
maps roles to each app; `ports/` is generated and should not be edited by hand.

## Mark

`assets/logo.svg` is the cleaned layered bamboo shoot: a top spear, an upper
leaf, a middle sheath, a base and a lower leaf, all separated by negative space.
The base and lower leaf share the same circular crop at the bottom; the upper
leaves are untouched. The brand target colors them from the palette; the mono
variant uses `currentColor`. The extension icon is the same mark in a charcoal
rounded tile (`ports/brand/kurotake-icon.svg`). The mark is an original design
drawn for this theme; it does not come from a third-party icon set.

## License

MIT — see [LICENSE](LICENSE).
