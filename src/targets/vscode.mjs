export function theme(palette) {
  const c = palette.roles;
  const ansi = palette.ansi;

  return {
    name: "Kurotake",
    type: "dark",
    colors: {
      "activityBar.background": c.surface,
      "activityBar.foreground": c.accent,
      "activityBarBadge.background": c.sage,
      "activityBarBadge.foreground": c.black,
      "badge.background": c.sage,
      "badge.foreground": c.black,
      "button.background": c.olive,
      "button.foreground": c.white,
      "button.hoverBackground": c.accent,
      "dropdown.background": c.raised,
      "dropdown.border": c.borderStrong,
      "dropdown.foreground": c.white,
      "editor.background": c.bg,
      "editor.foreground": c.fg,
      "editorCursor.foreground": c.accent,
      "editorGroup.border": c.border,
      "editorGroupHeader.tabsBackground": c.surface,
      "editorIndentGuide.background1": c.subtle,
      "editorLineNumber.foreground": c.muted,
      "editorLineNumber.activeForeground": c.sage,
      "editorWhitespace.foreground": c.subtle,
      "focusBorder": c.accent,
      "foreground": c.fg,
      "input.background": c.raised,
      "input.border": c.borderStrong,
      "input.foreground": c.white,
      "inputOption.activeBorder": c.accent,
      "list.activeSelectionBackground": c.border,
      "list.activeSelectionForeground": c.sage,
      "list.hoverBackground": c.raised,
      "list.inactiveSelectionBackground": c.raised,
      "panel.background": c.surface,
      "panel.border": c.border,
      "panelTitle.activeForeground": c.accent,
      "panelTitle.inactiveForeground": c.dim,
      "sideBar.background": c.surface,
      "sideBar.foreground": c.fg,
      "sideBarSectionHeader.background": c.raised,
      "sideBarSectionHeader.foreground": c.sage,
      "statusBar.background": c.surface,
      "statusBar.border": c.border,
      "statusBar.debuggingBackground": c.error,
      "statusBar.debuggingBorder": c.border,
      "statusBar.debuggingForeground": c.white,
      "statusBar.foreground": c.accent,
      "statusBar.inactiveBackground": c.surface,
      "statusBar.inactiveForeground": c.dim,
      "statusBar.noFolderBackground": c.surface,
      "statusBar.noFolderBorder": c.border,
      "statusBar.noFolderForeground": c.accent,
      "statusBarItem.errorBackground": c.error,
      "statusBarItem.errorForeground": c.white,
      "statusBarItem.focusBorder": c.accent,
      "statusBarItem.hoverBackground": c.raised,
      "statusBarItem.prominentBackground": c.raised,
      "statusBarItem.prominentForeground": c.accent,
      "statusBarItem.prominentHoverBackground": c.border,
      "statusBarItem.remoteBackground": c.raised,
      "statusBarItem.remoteForeground": c.accent,
      "statusBarItem.remoteHoverBackground": c.border,
      "statusBarItem.warningBackground": c.warning,
      "statusBarItem.warningForeground": c.bg,
      "tab.activeBackground": c.bg,
      "tab.activeForeground": c.white,
      "tab.border": c.border,
      "tab.inactiveBackground": c.surface,
      "tab.inactiveForeground": c.dim,
      "titleBar.activeBackground": c.surface,
      "titleBar.activeForeground": c.fg,
      "titleBar.inactiveBackground": c.surface,
      "titleBar.inactiveForeground": c.fgDim,
      "progressBar.background": c.accent,
      "scrollbar.shadow": c.black,
      "scrollbarSlider.background": `${c.border}80`,
      "scrollbarSlider.hoverBackground": c.borderStrong,
      "terminal.background": c.bg,
      "terminal.foreground": c.terminalFg,
      "terminal.ansiBlack": ansi.normal.black,
      "terminal.ansiRed": ansi.normal.red,
      "terminal.ansiGreen": ansi.normal.green,
      "terminal.ansiYellow": ansi.normal.yellow,
      "terminal.ansiBlue": ansi.normal.blue,
      "terminal.ansiMagenta": ansi.normal.magenta,
      "terminal.ansiCyan": ansi.normal.cyan,
      "terminal.ansiWhite": ansi.normal.white,
      "terminal.ansiBrightBlack": ansi.bright.black,
      "terminal.ansiBrightRed": ansi.bright.red,
      "terminal.ansiBrightGreen": ansi.bright.green,
      "terminal.ansiBrightYellow": ansi.bright.yellow,
      "terminal.ansiBrightBlue": ansi.bright.blue,
      "terminal.ansiBrightMagenta": ansi.bright.magenta,
      "terminal.ansiBrightCyan": ansi.bright.cyan,
      "terminal.ansiBrightWhite": ansi.bright.white,
      "gitDecoration.modifiedResourceForeground": c.warning,
      "gitDecoration.deletedResourceForeground": c.error,
      "gitDecoration.untrackedResourceForeground": c.accentLight,
      "gitDecoration.conflictingResourceForeground": c.orange,
      "editorError.foreground": c.error,
      "editorWarning.foreground": c.warning,
      "editorBracketMatch.background": `${c.accent}40`,
      "editorBracketMatch.border": c.accent,
      "editor.selectionBackground": `${c.borderStrong}60`,
      "editor.selectionHighlightBackground": `${c.borderStrong}30`,
      "editor.findMatchBackground": `${c.accent}40`,
      "editor.findMatchHighlightBackground": `${c.accent}20`,
      "editor.wordHighlightBackground": `${c.accent}20`,
      "editor.wordHighlightStrongBackground": `${c.accent}30`,
      "editorIndentGuide.activeBackground1": c.accent,
      "debugToolBar.background": c.surface,
      "gitDecoration.addedResourceForeground": c.accentLight,
      "gitDecoration.ignoredResourceForeground": c.dim
    },
    tokenColors: [
      {
        scope: "comment",
        settings: {
          foreground: c.comment,
          fontStyle: "italic"
        }
      },
      {
        scope: "string",
        settings: {
          foreground: c.accentLight
        }
      },
      {
        scope: "constant.numeric",
        settings: {
          foreground: c.warning
        }
      },
      {
        scope: "constant.language",
        settings: {
          foreground: c.white
        }
      },
      {
        scope: "keyword",
        settings: {
          foreground: c.sage
        }
      },
      {
        scope: "storage.type",
        settings: {
          foreground: c.olive
        }
      },
      {
        scope: "storage.modifier",
        settings: {
          foreground: c.orange
        }
      },
      {
        scope: "entity.name.function",
        settings: {
          foreground: c.accent
        }
      },
      {
        scope: "entity.name.class",
        settings: {
          foreground: c.fg
        }
      },
      {
        scope: "entity.name.type",
        settings: {
          foreground: c.sage
        }
      },
      {
        scope: "variable",
        settings: {
          foreground: c.white
        }
      },
      {
        scope: "support.function",
        settings: {
          foreground: c.accentLight
        }
      },
      {
        scope: "support.class",
        settings: {
          foreground: c.sand
        }
      },
      {
        scope: "markup.heading",
        settings: {
          foreground: c.white,
          fontStyle: "bold"
        }
      },
      {
        scope: "markup.bold",
        settings: {
          foreground: c.accent,
          fontStyle: "bold"
        }
      },
      {
        scope: "markup.italic",
        settings: {
          foreground: c.sand,
          fontStyle: "italic"
        }
      },
      {
        scope: "meta.import, meta.export",
        settings: {
          foreground: c.orange
        }
      },
      {
        scope: "punctuation.definition.tag",
        settings: {
          foreground: c.sage
        }
      },
      {
        scope: "meta.tag, entity.name.tag",
        settings: {
          foreground: c.accent
        }
      }
    ]
  };
}

export function manifest(palette, version) {
  const c = palette.roles;

  return {
    name: "kurotake-theme",
    publisher: "kurotake",
    displayName: "Kurotake",
    description: "Charcoal and bamboo-green theme for VS Code and VSCodium",
    version,
    engines: {
      vscode: "^1.74.0"
    },
    categories: ["Themes"],
    keywords: ["theme", "dark", "bamboo", "charcoal", "green"],
    license: "MIT",
    repository: {
      type: "git",
      url: "https://github.com/ivanovertime/kurotake-theme.git",
      directory: "ports/vscode"
    },
    icon: "icon.png",
    files: ["themes", "icon.png", "README.md", "LICENSE"],
    galleryBanner: {
      color: c.bg,
      theme: "dark"
    },
    contributes: {
      themes: [
        {
          label: "Kurotake",
          uiTheme: "vs-dark",
          path: "./themes/kurotake-color-theme.json"
        }
      ]
    }
  };
}
