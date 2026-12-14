// Emits ports/emacs/kurotake-theme.el. The elisp is kept declarative: all
// blending happens here at build time, and the faces below are grouped
// per package, doom-themes style.
export function emacsTheme(palette) {
  const c = palette.roles;

  const blend = (over, base, alpha) => {
    const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const channel = (a, b) =>
      Math.round(a * alpha + b * (1 - alpha)).toString(16).padStart(2, "0");
    const [r1, g1, b1] = rgb(over);
    const [r2, g2, b2] = rgb(base);
    return `#${channel(r1, r2)}${channel(g1, g2)}${channel(b1, b2)}`;
  };

  // Colors the faces below refer to by their elisp names.
  const vars = [
    ["bg", c.bg],
    ["surface", c.surface],
    ["raised", c.raised],
    ["border", c.border],
    ["dim", c.dim],
    ["muted", c.muted],
    ["fg-dim", c.fgDim],
    ["fg", c.fg],
    ["selection", blend(c.accent, c.bg, 0.3)],
    ["accent", c.accent],
    ["accent-light", c.accentLight],
    ["accent-dim", blend(c.accent, c.bg, 0.65)],
    ["accent-soft", blend(c.accent, c.bg, 0.15)],
    ["sage", c.sage],
    ["sand", c.sand],
    ["comment", c.comment],
    ["warning", c.warning],
    ["error", c.error],
    ["error-soft", blend(c.error, c.bg, 0.15)],
    ["warning-soft", blend(c.warning, c.bg, 0.12)],
    ["sand-soft", blend(c.sand, c.bg, 0.12)],
    ["subtle", c.subtle],
    ["success-bg", palette.extra.successBg],
    ["error-bg", palette.extra.errorBg],
    ["warning-bg", palette.extra.warningBg],
    ["orange", c.orange],
    ["mint", c.mint],
    ["aqua", c.aqua],
    ["red", palette.ramps.red["400"]],
    ...["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"].flatMap((name) => [
      [`ansi-${name}`, palette.ansi.normal[name]],
      [`ansi-bright-${name}`, palette.ansi.bright[name]]
    ])
  ];

  const faces = [];
  const group = (title) => faces.push(`   ;; ${title}`);
  const face = (name, spec) => faces.push(`   \`(${name} ((,class ${spec})))`);

  group("Base");
  face("default", "(:background ,bg :foreground ,fg)");
  face("cursor", "(:background ,accent)");
  face("region", "(:background ,selection)");
  face("secondary-selection", "(:background ,raised)");
  face("highlight", "(:background ,raised)");
  face("hl-line", "(:background ,surface)");
  face("shadow", "(:foreground ,muted)");
  face("fringe", "(:background ,bg :foreground ,border)");
  face("vertical-border", "(:foreground ,border)");
  face("window-divider", "(:foreground ,border)");
  face("window-divider-first-pixel", "(:foreground ,border)");
  face("window-divider-last-pixel", "(:foreground ,border)");
  face("scroll-bar", "(:background ,surface)");
  face("tooltip", "(:background ,surface :foreground ,fg)");
  face("button", "(:foreground ,accent :underline t)");
  face("link", "(:foreground ,accent :underline t)");
  face("link-visited", "(:foreground ,accent-dim :underline t)");
  face("error", "(:foreground ,error)");
  face("warning", "(:foreground ,warning)");
  face("success", "(:foreground ,accent)");

  group("Chrome");
  face("mode-line", "(:background ,surface :foreground ,accent :box nil)");
  face("mode-line-inactive", "(:background ,surface :foreground ,dim :box nil)");
  face("mode-line-buffer-id", "(:foreground ,accent :weight bold)");
  face("mode-line-emphasis", "(:foreground ,fg)");
  face("mode-line-highlight", "(:foreground ,accent)");
  face("header-line", "(:background ,surface :foreground ,fg :box nil)");
  face("minibuffer-prompt", "(:foreground ,accent :weight bold)");
  face("line-number", "(:background ,bg :foreground ,dim)");
  face("line-number-current-line", "(:background ,bg :foreground ,accent)");
  face("tab-bar", "(:background ,surface :foreground ,dim)");
  face("tab-bar-tab", "(:background ,bg :foreground ,fg)");
  face("tab-bar-tab-inactive", "(:background ,surface :foreground ,dim)");

  group("Mode line — doom-modeline and envrc");
  face("mode-line-active", "(:background ,surface :foreground ,accent :box nil)");
  face("doom-modeline", "(:foreground ,fg)");
  face("doom-modeline-bar", "(:background ,accent)");
  face("doom-modeline-bar-inactive", "(:background ,border)");
  face("doom-modeline-buffer-path", "(:foreground ,accent)");
  face("doom-modeline-buffer-file", "(:foreground ,fg)");
  face("doom-modeline-buffer-major-mode", "(:foreground ,sage)");
  face("doom-modeline-buffer-minor-mode", "(:foreground ,dim)");
  face("doom-modeline-buffer-modified", "(:foreground ,error)");
  face("doom-modeline-project-dir", "(:foreground ,sand)");
  face("doom-modeline-project-parent-dir", "(:foreground ,dim)");
  face("doom-modeline-project-name", "(:foreground ,fg-dim)");
  face("doom-modeline-project-root-dir", "(:foreground ,fg)");
  face("doom-modeline-workspace-name", "(:foreground ,accent)");
  face("doom-modeline-persp-name", "(:foreground ,fg-dim)");
  face("doom-modeline-persp-buffer-not-in-persp", "(:foreground ,warning)");
  face("doom-modeline-vcs-default", "(:foreground ,accent)");
  face("doom-modeline-error", "(:foreground ,error)");
  face("doom-modeline-warning", "(:foreground ,warning)");
  face("doom-modeline-info", "(:foreground ,sage)");
  face("doom-modeline-success", "(:foreground ,accent)");
  face("doom-modeline-debug", "(:foreground ,warning)");
  face("doom-modeline-host", "(:foreground ,fg-dim)");
  face("doom-modeline-input-method", "(:foreground ,fg-dim)");
  face("doom-modeline-notification", "(:foreground ,warning)");
  face("doom-modeline-urgent", "(:foreground ,error)");
  face("doom-modeline-unread-number", "(:foreground ,warning)");
  face("doom-modeline-emphasis", "(:foreground ,fg :weight bold)");
  face("doom-modeline-highlight", "(:foreground ,accent-light)");
  face("doom-modeline-time", "(:foreground ,fg-dim)");
  face("doom-modeline-compilation", "(:foreground ,fg)");
  face("envrc-mode-line-on-face", "(:foreground ,accent)");
  face("envrc-mode-line-error-face", "(:foreground ,error)");
  face("envrc-mode-line-none-face", "(:foreground ,dim)");

  group("Search and matching");
  face("isearch", "(:background ,accent :foreground ,bg)");
  face("isearch-fail", "(:background ,error :foreground ,bg)");
  face("lazy-highlight", "(:background ,raised :foreground ,fg)");
  face("match", "(:background ,raised :foreground ,accent)");
  face("show-paren-match", "(:foreground ,accent :weight bold)");
  face("show-paren-mismatch", "(:background ,error :foreground ,bg)");
  face("trailing-whitespace", "(:background ,error)");
  face("whitespace-space", "(:foreground ,border)");
  face("whitespace-tab", "(:foreground ,border)");
  face("whitespace-newline", "(:foreground ,border)");

  group("Font lock");
  face("font-lock-comment-face", "(:foreground ,comment :slant italic)");
  face("font-lock-comment-delimiter-face", "(:foreground ,comment :slant italic)");
  face("font-lock-string-face", "(:foreground ,accent-light)");
  face("font-lock-doc-face", "(:foreground ,accent-light :slant italic)");
  face("font-lock-keyword-face", "(:foreground ,sage)");
  face("font-lock-builtin-face", "(:foreground ,sand)");
  face("font-lock-function-name-face", "(:foreground ,accent)");
  face("font-lock-variable-name-face", "(:foreground ,fg)");
  face("font-lock-type-face", "(:foreground ,sage)");
  face("font-lock-constant-face", "(:foreground ,warning)");
  face("font-lock-number-face", "(:foreground ,warning)");
  face("font-lock-operator-face", "(:foreground ,orange)");
  face("font-lock-preprocessor-face", "(:foreground ,orange)");
  face("font-lock-negation-char-face", "(:foreground ,error)");
  face("font-lock-warning-face", "(:foreground ,error :weight bold)");
  face("font-lock-regexp-grouping-backslash", "(:foreground ,orange)");
  face("font-lock-regexp-grouping-construct", "(:foreground ,sand)");

  group("Completion");
  face("completions-common-part", "(:foreground ,accent :weight bold)");
  face("completions-first-difference", "(:foreground ,sand)");
  face("vertico-current", "(:background ,raised :foreground ,accent)");
  face("vertico-group-title", "(:foreground ,accent :weight bold)");
  face("vertico-group-separator", "(:foreground ,border)");
  face("marginalia-documentation", "(:foreground ,muted)");
  face("marginalia-file-name", "(:foreground ,fg)");
  face("marginalia-size", "(:foreground ,muted)");
  face("marginalia-date", "(:foreground ,muted)");
  face("marginalia-mode", "(:foreground ,sand)");
  face("marginalia-type", "(:foreground ,accent-dim)");

  group("Completion extensions — corfu, orderless, consult, marginalia");
  face("corfu-default", "(:background ,bg :foreground ,fg)");
  face("corfu-current", "(:background ,raised :foreground ,fg)");
  face("corfu-bar", "(:background ,border)");
  face("corfu-border", "(:background ,border)");
  face("corfu-echo", "(:foreground ,fg)");
  face("corfu-annotations", "(:foreground ,muted)");
  face("corfu-deprecated", "(:foreground ,error :strike-through t)");
  face("corfu-popupinfo", "(:background ,bg :foreground ,fg)");
  face("orderless-match-face-0", "(:foreground ,accent)");
  face("orderless-match-face-1", "(:foreground ,warning)");
  face("orderless-match-face-2", "(:foreground ,orange)");
  face("orderless-match-face-3", "(:foreground ,aqua)");
  face("consult-preview-line", "(:background ,selection :foreground ,fg)");
  face("consult-preview-match", "(:background ,raised :foreground ,accent-light)");
  face("consult-preview-insertion", "(:background ,selection)");
  face("consult-highlight-match", "(:background ,raised :foreground ,mint)");
  face("consult-highlight-mark", "(:background ,raised)");
  face("consult-line-number", "(:foreground ,dim)");
  face("consult-line-number-prefix", "(:foreground ,dim)");
  face("consult-line-number-wrapped", "(:foreground ,warning)");
  face("consult-imenu-prefix", "(:foreground ,dim)");
  face("consult-narrow-indicator", "(:foreground ,warning)");
  face("consult-help", "(:foreground ,muted)");
  face("consult-key", "(:foreground ,accent)");
  face("consult-async-split", "(:foreground ,error)");
  face("consult-async-running", "(:foreground ,warning)");
  face("consult-async-finished", "(:foreground ,accent)");
  face("consult-async-failed", "(:foreground ,error)");
  face("consult-async-option", "(:foreground ,sand)");
  face("consult-bookmark", "(:foreground ,fg)");
  face("consult-buffer", "(:foreground ,fg)");
  face("consult-file", "(:foreground ,fg)");
  face("consult-grep-context", "(:foreground ,muted)");
  face("marginalia-key", "(:foreground ,accent)");
  face("marginalia-value", "(:foreground ,fg-dim)");
  face("marginalia-function", "(:foreground ,accent-light)");
  face("marginalia-variable", "(:foreground ,sand)");
  face("marginalia-symbol", "(:foreground ,sage)");
  face("marginalia-number", "(:foreground ,warning)");
  face("marginalia-string", "(:foreground ,accent-light)");
  face("marginalia-list", "(:foreground ,fg-dim)");
  face("marginalia-char", "(:foreground ,fg-dim)");
  face("marginalia-version", "(:foreground ,fg-dim)");
  face("marginalia-true", "(:foreground ,accent)");
  face("marginalia-null", "(:foreground ,dim)");
  face("marginalia-on", "(:foreground ,accent)");
  face("marginalia-off", "(:foreground ,dim)");
  face("marginalia-installed", "(:foreground ,accent)");
  face("marginalia-modified", "(:foreground ,warning)");
  face("marginalia-archive", "(:foreground ,muted)");
  face("marginalia-lighter", "(:foreground ,dim)");
  face("marginalia-file-owner", "(:foreground ,dim)");
  face("marginalia-file-priv-dir", "(:foreground ,accent)");
  face("marginalia-file-priv-read", "(:foreground ,muted)");
  face("marginalia-file-priv-write", "(:foreground ,warning)");
  face("marginalia-file-priv-exec", "(:foreground ,orange)");
  face("marginalia-file-priv-link", "(:foreground ,sand)");
  face("marginalia-file-priv-no", "(:foreground ,dim)");
  face("marginalia-file-priv-other", "(:foreground ,muted)");
  face("marginalia-file-priv-rare", "(:foreground ,warning)");

  group("Org");
  face("org-level-1", "(:foreground ,accent :weight bold)");
  face("org-level-2", "(:foreground ,sage :weight bold)");
  face("org-level-3", "(:foreground ,accent-light :weight bold)");
  face("org-level-4", "(:foreground ,sand :weight bold)");
  face("org-level-5", "(:foreground ,orange :weight bold)");
  face("org-level-6", "(:foreground ,warning :weight bold)");
  face("org-level-7", "(:foreground ,mint :weight bold)");
  face("org-level-8", "(:foreground ,muted :weight bold)");
  face("org-document-title", "(:foreground ,fg :weight bold :height 1.2)");
  face("org-document-info", "(:foreground ,muted)");
  face("org-todo", "(:foreground ,error :weight bold)");
  face("org-done", "(:foreground ,accent :weight bold)");
  face("org-headline-done", "(:foreground ,dim)");
  face("org-block", "(:background ,surface :extend t)");
  face("org-block-begin-line", "(:background ,surface :foreground ,dim :slant italic :extend t)");
  face("org-block-end-line", "(:background ,surface :foreground ,dim :slant italic :extend t)");
  face("org-code", "(:background ,surface :foreground ,warning)");
  face("org-verbatim", "(:background ,surface :foreground ,accent-light)");
  face("org-link", "(:foreground ,accent :underline t)");
  face("org-date", "(:foreground ,sand :underline t)");
  face("org-special-keyword", "(:foreground ,orange)");
  face("org-property-value", "(:foreground ,fg)");
  face("org-tag", "(:foreground ,sage)");
  face("org-priority", "(:foreground ,error)");
  face("org-checkbox", "(:foreground ,accent)");
  face("org-table", "(:foreground ,fg)");
  face("org-formula", "(:foreground ,warning)");
  face("org-agenda-date", "(:foreground ,accent :weight bold)");
  face("org-agenda-date-today", "(:foreground ,mint :weight bold :underline t)");
  face("org-agenda-date-weekend", "(:foreground ,muted)");
  face("org-agenda-structure", "(:foreground ,sage :weight bold)");
  face("org-agenda-done", "(:foreground ,dim)");
  face("org-scheduled", "(:foreground ,accent)");
  face("org-scheduled-today", "(:foreground ,mint)");
  face("org-deadline-warning", "(:foreground ,error :weight bold)");
  face("org-upcoming-deadline", "(:foreground ,warning)");

  group("Org extensions — org-modern, agenda, drawers");
  face("org-modern-label", "(:foreground ,fg)");
  face("org-modern-symbol", "(:foreground ,fg)");
  face("org-modern-todo", "(:foreground ,error :weight bold)");
  face("org-modern-done", "(:foreground ,accent :weight bold)");
  face("org-modern-priority", "(:foreground ,warning)");
  face("org-modern-tag", "(:foreground ,sage)");
  face("org-modern-date-active", "(:foreground ,sand)");
  face("org-modern-date-inactive", "(:foreground ,dim)");
  face("org-modern-time-active", "(:foreground ,sand)");
  face("org-modern-time-inactive", "(:foreground ,dim)");
  face("org-modern-block-name", "(:foreground ,sage :slant italic)");
  face("org-modern-horizontal-rule", "(:foreground ,border)");
  face("org-modern-progress-complete", "(:foreground ,accent)");
  face("org-modern-progress-incomplete", "(:foreground ,dim)");
  face("org-modern-internal-target", "(:foreground ,accent :underline t)");
  face("org-modern-radio-target", "(:foreground ,accent :underline t)");
  face("org-modern-habit", "(:foreground ,warning)");
  face("org-drawer", "(:foreground ,dim)");
  face("org-ellipsis", "(:foreground ,dim)");
  face("org-deadline", "(:foreground ,error)");
  face("org-agenda-current-time", "(:foreground ,warning)");
  face("org-time-grid", "(:foreground ,dim)");

  group("Denote");
  face("denote-faces-link", "(:foreground ,accent :underline t)");
  face("denote-faces-query-link", "(:foreground ,accent-dim :underline t)");
  face("denote-faces-title", "(:foreground ,fg)");
  face("denote-faces-keywords", "(:foreground ,sage)");
  face("denote-faces-date", "(:foreground ,sand)");
  face("denote-faces-time", "(:foreground ,sand)");
  face("denote-faces-day", "(:foreground ,sand)");
  face("denote-faces-month", "(:foreground ,sand)");
  face("denote-faces-year", "(:foreground ,sand)");
  face("denote-faces-hour", "(:foreground ,sand)");
  face("denote-faces-minute", "(:foreground ,sand)");
  face("denote-faces-second", "(:foreground ,sand)");
  face("denote-faces-time-delimiter", "(:foreground ,dim)");
  face("denote-faces-delimiter", "(:foreground ,dim)");
  face("denote-faces-extension", "(:foreground ,dim)");
  face("denote-faces-subdirectory", "(:foreground ,accent-dim)");
  face("denote-faces-signature", "(:foreground ,fg-dim)");
  face("denote-faces-prompt-current-name", "(:foreground ,fg)");
  face("denote-faces-prompt-new-name", "(:foreground ,accent)");
  face("denote-faces-prompt-old-name", "(:foreground ,muted)");

  group("Markdown");
  face("markdown-header-face", "(:foreground ,fg :weight bold)");
  face("markdown-header-face-1", "(:foreground ,accent :weight bold)");
  face("markdown-header-face-2", "(:foreground ,sage :weight bold)");
  face("markdown-header-face-3", "(:foreground ,accent-light :weight bold)");
  face("markdown-header-face-4", "(:foreground ,sand :weight bold)");
  face("markdown-header-face-5", "(:foreground ,warning :weight bold)");
  face("markdown-header-face-6", "(:foreground ,orange :weight bold)");
  face("markdown-header-delimiter-face", "(:foreground ,dim)");
  face("markdown-header-rule-face", "(:foreground ,border)");
  face("markdown-bold-face", "(:foreground ,accent :weight bold)");
  face("markdown-italic-face", "(:foreground ,sand :slant italic)");
  face("markdown-strike-through-face", "(:foreground ,dim :strike-through t)");
  face("markdown-inline-code-face", "(:background ,surface :foreground ,accent-light)");
  face("markdown-code-face", "(:background ,surface :extend t)");
  face("markdown-pre-face", "(:foreground ,fg)");
  face("markdown-language-keyword-face", "(:foreground ,warning)");
  face("markdown-language-info-face", "(:foreground ,muted)");
  face("markdown-blockquote-face", "(:foreground ,muted :slant italic)");
  face("markdown-list-face", "(:foreground ,accent)");
  face("markdown-hr-face", "(:foreground ,border)");
  face("markdown-link-face", "(:foreground ,accent)");
  face("markdown-url-face", "(:foreground ,accent-dim)");
  face("markdown-link-title-face", "(:foreground ,fg)");
  face("markdown-reference-face", "(:foreground ,dim)");
  face("markdown-plain-url-face", "(:foreground ,accent-dim)");
  face("markdown-missing-link-face", "(:foreground ,error)");
  face("markdown-markup-face", "(:foreground ,dim)");
  face("markdown-gfm-checkbox-face", "(:foreground ,accent)");
  face("markdown-comment-face", "(:foreground ,comment :slant italic)");
  face("markdown-math-face", "(:foreground ,warning)");
  face("markdown-footnote-marker-face", "(:foreground ,warning)");
  face("markdown-footnote-text-face", "(:foreground ,fg)");
  face("markdown-metadata-key-face", "(:foreground ,sage)");
  face("markdown-metadata-value-face", "(:foreground ,fg)");
  face("markdown-table-face", "(:foreground ,fg)");
  face("markdown-html-tag-name-face", "(:foreground ,accent)");
  face("markdown-html-tag-delimiter-face", "(:foreground ,muted)");
  face("markdown-html-attr-name-face", "(:foreground ,sand)");
  face("markdown-html-attr-value-face", "(:foreground ,accent-light)");
  face("markdown-html-entity-face", "(:foreground ,warning)");
  face("markdown-highlight-face", "(:background ,selection)");
  face("markdown-highlighting-face", "(:background ,selection)");

  group("Dashboard");
  face("dashboard-banner-logo-title", "(:foreground ,fg :weight bold)");
  face("dashboard-text-banner", "(:foreground ,sage)");
  face("dashboard-heading", "(:foreground ,accent :weight bold)");
  face("dashboard-items-face", "(:foreground ,fg)");
  face("dashboard-no-items-face", "(:foreground ,dim)");
  face("dashboard-footer-face", "(:foreground ,dim)");
  face("dashboard-footer-icon-face", "(:foreground ,accent)");
  face("dashboard-navigator", "(:foreground ,dim)");

  group("Magit");
  face("magit-section-heading", "(:foreground ,accent :weight bold)");
  face("magit-section-highlight", "(:background ,surface)");
  face("magit-branch-local", "(:foreground ,accent)");
  face("magit-branch-remote", "(:foreground ,accent-dim)");
  face("magit-tag", "(:foreground ,warning)");
  face("magit-hash", "(:foreground ,dim)");
  face("magit-log-author", "(:foreground ,sand)");
  face("magit-log-date", "(:foreground ,dim)");
  face("magit-diff-file-heading", "(:foreground ,fg :weight bold)");
  face("magit-diff-hunk-heading", "(:background ,raised :foreground ,accent)");
  face("magit-diff-hunk-heading-highlight", "(:background ,border :foreground ,mint)");
  face("magit-diff-added", "(:foreground ,accent)");
  face("magit-diff-added-highlight", "(:background ,accent-soft :foreground ,mint)");
  face("magit-diff-removed", "(:foreground ,error)");
  face("magit-diff-removed-highlight", "(:background ,error-soft :foreground ,red)");
  face("magit-diff-context", "(:foreground ,muted)");
  face("magit-diff-context-highlight", "(:background ,surface :foreground ,fg)");
  face("magit-process-ok", "(:foreground ,accent)");
  face("magit-process-ng", "(:foreground ,error)");
  face("magit-signature-good", "(:foreground ,accent)");
  face("magit-signature-bad", "(:foreground ,error)");
  face("magit-signature-untrusted", "(:foreground ,warning)");

  group("Magit extensions — branches, sequences, blame, rebase");
  face("magit-branch-current", "(:foreground ,mint :weight bold)");
  face("magit-branch-upstream", "(:foreground ,accent-dim)");
  face("magit-branch-remote-head", "(:foreground ,sand)");
  face("magit-branch-warning", "(:foreground ,error :weight bold)");
  face("magit-dimmed", "(:foreground ,dim)");
  face("magit-filename", "(:foreground ,fg)");
  face("magit-header-line", "(:background ,surface :foreground ,fg)");
  face("magit-header-line-key", "(:foreground ,accent-light :weight bold)");
  face("magit-log-graph", "(:foreground ,muted)");
  face("magit-mode-line-process", "(:foreground ,warning)");
  face("magit-mode-line-process-error", "(:foreground ,error)");
  face("magit-refname", "(:foreground ,dim)");
  face("magit-refname-pullreq", "(:foreground ,dim)");
  face("magit-refname-stash", "(:foreground ,dim)");
  face("magit-refname-wip", "(:foreground ,dim)");
  face("magit-keyword", "(:foreground ,sand)");
  face("magit-keyword-squash", "(:foreground ,warning)");
  face("magit-bisect-good", "(:foreground ,accent)");
  face("magit-bisect-bad", "(:foreground ,error)");
  face("magit-bisect-skip", "(:foreground ,warning)");
  face("magit-cherry-equivalent", "(:foreground ,dim)");
  face("magit-cherry-unmatched", "(:foreground ,mint)");
  face("magit-sequence-done", "(:foreground ,dim)");
  face("magit-sequence-drop", "(:foreground ,error)");
  face("magit-sequence-exec", "(:foreground ,sand)");
  face("magit-sequence-head", "(:foreground ,accent)");
  face("magit-sequence-onto", "(:foreground ,accent-dim)");
  face("magit-sequence-part", "(:foreground ,warning)");
  face("magit-sequence-pick", "(:foreground ,mint)");
  face("magit-sequence-stop", "(:foreground ,dim)");
  face("magit-blame-heading", "(:background ,raised :foreground ,fg)");
  face("magit-blame-highlight", "(:background ,raised :foreground ,mint)");
  face("magit-blame-dimmed", "(:foreground ,dim)");
  face("magit-blame-date", "(:foreground ,dim)");
  face("magit-blame-hash", "(:foreground ,dim)");
  face("magit-blame-margin", "(:foreground ,dim)");
  face("magit-blame-name", "(:foreground ,sand)");
  face("magit-blame-summary", "(:foreground ,fg)");
  face("magit-diff-file-heading-highlight", "(:background ,surface :foreground ,fg)");
  face("magit-diff-file-heading-selection", "(:background ,surface :foreground ,accent-light)");
  face("magit-diff-hunk-heading-selection", "(:background ,surface :foreground ,accent-light)");
  face("magit-diff-base", "(:foreground ,warning)");
  face("magit-diff-base-highlight", "(:background ,warning-soft :foreground ,warning)");
  face("magit-diff-our", "(:foreground ,mint)");
  face("magit-diff-our-highlight", "(:background ,accent-soft :foreground ,mint)");
  face("magit-diff-their", "(:foreground ,sand)");
  face("magit-diff-their-highlight", "(:background ,sand-soft :foreground ,sand)");
  face("magit-diff-conflict-heading", "(:background ,surface :foreground ,warning)");
  face("magit-diff-conflict-heading-highlight", "(:background ,raised :foreground ,warning)");
  face("magit-diff-revision-summary", "(:foreground ,muted)");
  face("magit-diff-revision-summary-highlight", "(:background ,raised :foreground ,fg)");
  face("magit-diffstat-added", "(:foreground ,accent)");
  face("magit-diffstat-removed", "(:foreground ,error)");
  face("magit-diff-whitespace-warning", "(:background ,error)");
  face("git-rebase-hash", "(:foreground ,dim)");
  face("git-rebase-description", "(:foreground ,fg)");
  face("git-rebase-action", "(:foreground ,warning)");
  face("git-rebase-label", "(:foreground ,sand)");
  face("git-rebase-comment-heading", "(:foreground ,accent)");
  face("git-rebase-comment-hash", "(:foreground ,dim)");
  face("git-rebase-killed-action", "(:foreground ,dim)");

  group("Transient — magit popups");
  face("transient-heading", "(:foreground ,accent :weight bold)");
  face("transient-key", "(:foreground ,accent-light :weight bold)");
  face("transient-key-exit", "(:foreground ,error)");
  face("transient-key-return", "(:foreground ,sand)");
  face("transient-key-stay", "(:foreground ,accent)");
  face("transient-key-recurse", "(:foreground ,warning)");
  face("transient-key-stack", "(:foreground ,warning)");
  face("transient-key-noop", "(:foreground ,dim)");
  face("transient-argument", "(:foreground ,mint)");
  face("transient-value", "(:foreground ,sand)");
  face("transient-inactive-argument", "(:foreground ,dim)");
  face("transient-inactive-value", "(:foreground ,dim)");
  face("transient-inapt-argument", "(:foreground ,dim)");
  face("transient-active-infix", "(:background ,raised :foreground ,mint)");
  face("transient-enabled-suffix", "(:foreground ,accent :weight bold)");
  face("transient-disabled-suffix", "(:foreground ,dim)");
  face("transient-inapt-suffix", "(:foreground ,dim :slant italic)");
  face("transient-higher-level", "(:foreground ,warning)");
  face("transient-nonstandard-key", "(:foreground ,warning)");
  face("transient-mismatched-key", "(:foreground ,error)");
  face("transient-unreachable", "(:foreground ,dim)");
  face("transient-unreachable-key", "(:foreground ,dim)");
  face("transient-delimiter", "(:foreground ,dim)");

  group("Diff — used by magit and vc");
  face("diff-added", "(:foreground ,accent)");
  face("diff-removed", "(:foreground ,error)");
  face("diff-changed", "(:foreground ,warning)");
  face("diff-header", "(:foreground ,muted)");
  face("diff-file-header", "(:foreground ,fg :weight bold)");

  group("diff-hl and smerge");
  face("diff-hl-insert", "(:foreground ,accent)");
  face("diff-hl-delete", "(:foreground ,error)");
  face("diff-hl-change", "(:foreground ,warning)");
  face("diff-hl-margin-insert", "(:background ,success-bg :foreground ,accent)");
  face("diff-hl-margin-delete", "(:background ,error-bg :foreground ,error)");
  face("diff-hl-margin-change", "(:background ,warning-bg :foreground ,warning)");
  face("diff-hl-margin-ignored", "(:background ,subtle :foreground ,dim)");
  face("diff-hl-margin-unknown", "(:background ,subtle :foreground ,dim)");
  face("diff-hl-dired-insert", "(:foreground ,accent)");
  face("diff-hl-dired-delete", "(:foreground ,error)");
  face("diff-hl-dired-change", "(:foreground ,warning)");
  face("diff-hl-dired-ignored", "(:foreground ,dim)");
  face("diff-hl-dired-unknown", "(:foreground ,dim)");
  face("smerge-lower", "(:foreground ,accent)");
  face("smerge-upper", "(:foreground ,error)");
  face("smerge-base", "(:foreground ,warning)");
  face("smerge-markers", "(:foreground ,dim)");
  face("smerge-refined-added", "(:foreground ,mint)");
  face("smerge-refined-removed", "(:foreground ,red)");
  face("smerge-refined-changed", "(:foreground ,warning)");

  group("Dired");
  face("dired-directory", "(:foreground ,accent)");
  face("dired-marked", "(:foreground ,warning)");
  face("dired-symlink", "(:foreground ,accent-light :slant italic)");
  face("dired-ignored", "(:foreground ,dim)");

  group("Diagnostics");
  face("flymake-error", "(:underline (:style wave :color ,error))");
  face("flymake-warning", "(:underline (:style wave :color ,warning))");
  face("flymake-note", "(:underline (:style wave :color ,sage))");
  face("flyspell-incorrect", "(:underline (:style wave :color ,error))");
  face("flyspell-duplicate", "(:underline (:style wave :color ,warning))");

  group("Dev stack — which-key, hl-todo, rainbow-delimiters");
  face("which-key-command-description-face", "(:foreground ,fg)");
  face("which-key-group-description-face", "(:foreground ,sand)");
  face("which-key-key-face", "(:foreground ,accent-light :weight bold)");
  face("which-key-local-map-description-face", "(:foreground ,fg)");
  face("which-key-highlighted-command-face", "(:foreground ,accent-light)");
  face("which-key-special-key-face", "(:foreground ,warning)");
  face("which-key-note-face", "(:foreground ,muted)");
  face("which-key-docstring-face", "(:foreground ,muted)");
  face("which-key-separator-face", "(:foreground ,dim)");
  face("hl-todo", "(:foreground ,warning :weight bold)");
  face("rainbow-delimiters-depth-1-face", "(:foreground ,fg-dim)");
  face("rainbow-delimiters-depth-2-face", "(:foreground ,accent)");
  face("rainbow-delimiters-depth-3-face", "(:foreground ,warning)");
  face("rainbow-delimiters-depth-4-face", "(:foreground ,orange)");
  face("rainbow-delimiters-depth-5-face", "(:foreground ,aqua)");
  face("rainbow-delimiters-depth-6-face", "(:foreground ,accent)");
  face("rainbow-delimiters-depth-7-face", "(:foreground ,warning)");
  face("rainbow-delimiters-depth-8-face", "(:foreground ,orange)");
  face("rainbow-delimiters-depth-9-face", "(:foreground ,aqua)");
  face("rainbow-delimiters-mismatched-face", "(:foreground ,error :weight bold)");
  face("rainbow-delimiters-unmatched-face", "(:foreground ,error :weight bold)");
  face("rainbow-delimiters-base-error-face", "(:foreground ,error)");

  group("Eglot, eldoc and help");
  face("eglot-mode-line", "(:foreground ,sage)");
  face("eglot-inlay-hint-face", "(:foreground ,dim)");
  face("eglot-type-hint-face", "(:foreground ,sage)");
  face("eglot-parameter-hint-face", "(:foreground ,sand)");
  face("eglot-highlight-symbol-face", "(:background ,selection)");
  face("eglot-diagnostic-tag-unnecessary-face", "(:foreground ,dim)");
  face("eglot-diagnostic-tag-deprecated-face", "(:foreground ,error :strike-through t)");
  face("eldoc-highlight-function-argument", "(:foreground ,accent :weight bold)");
  face("help-key-binding", "(:foreground ,accent-light)");
  face("help-argument-name", "(:foreground ,sand)");

  group("web-mode");
  face("web-mode-html-tag-face", "(:foreground ,accent)");
  face("web-mode-html-tag-custom-face", "(:foreground ,accent)");
  face("web-mode-html-tag-namespaced-face", "(:foreground ,sage)");
  face("web-mode-html-tag-unclosed-face", "(:foreground ,error)");
  face("web-mode-html-tag-bracket-face", "(:foreground ,muted)");
  face("web-mode-html-attr-name-face", "(:foreground ,sand)");
  face("web-mode-html-attr-custom-face", "(:foreground ,sand)");
  face("web-mode-html-attr-engine-face", "(:foreground ,sage)");
  face("web-mode-html-attr-value-face", "(:foreground ,accent-light)");
  face("web-mode-html-attr-equal-face", "(:foreground ,muted)");
  face("web-mode-html-entity-face", "(:foreground ,warning)");
  face("web-mode-doctype-face", "(:foreground ,comment :slant italic)");
  face("web-mode-string-face", "(:foreground ,accent-light)");
  face("web-mode-keyword-face", "(:foreground ,sage)");
  face("web-mode-type-face", "(:foreground ,sage)");
  face("web-mode-variable-name-face", "(:foreground ,fg)");
  face("web-mode-constant-face", "(:foreground ,warning)");
  face("web-mode-function-name-face", "(:foreground ,accent)");
  face("web-mode-function-call-face", "(:foreground ,accent-light)");
  face("web-mode-builtin-face", "(:foreground ,sand)");
  face("web-mode-block-face", "(:background ,surface)");
  face("web-mode-block-string-face", "(:foreground ,accent-light)");
  face("web-mode-block-comment-face", "(:foreground ,comment :slant italic)");
  face("web-mode-comment-face", "(:foreground ,comment :slant italic)");
  face("web-mode-comment-keyword-face", "(:foreground ,warning)");
  face("web-mode-part-face", "(:background ,surface)");
  face("web-mode-part-string-face", "(:foreground ,accent-light)");
  face("web-mode-part-comment-face", "(:foreground ,comment :slant italic)");
  face("web-mode-css-selector-face", "(:foreground ,accent)");
  face("web-mode-css-selector-tag-face", "(:foreground ,sage)");
  face("web-mode-css-selector-class-face", "(:foreground ,sand)");
  face("web-mode-css-property-name-face", "(:foreground ,accent-light)");
  face("web-mode-css-variable-face", "(:foreground ,fg)");
  face("web-mode-css-function-face", "(:foreground ,mint)");
  face("web-mode-css-at-rule-face", "(:foreground ,warning)");
  face("web-mode-css-pseudo-class-face", "(:foreground ,sand)");
  face("web-mode-css-priority-face", "(:foreground ,warning)");
  face("web-mode-css-color-face", "(:foreground ,warning)");
  face("web-mode-css-comment-face", "(:foreground ,comment :slant italic)");
  face("web-mode-css-string-face", "(:foreground ,accent-light)");
  face("web-mode-json-key-face", "(:foreground ,sand)");
  face("web-mode-json-string-face", "(:foreground ,accent-light)");
  face("web-mode-json-context-face", "(:foreground ,fg)");
  face("web-mode-json-comment-face", "(:foreground ,comment :slant italic)");
  face("web-mode-preprocessor-face", "(:foreground ,orange)");
  face("web-mode-error-face", "(:foreground ,error)");
  face("web-mode-warning-face", "(:foreground ,warning)");
  face("web-mode-current-element-highlight-face", "(:background ,raised)");
  face("web-mode-param-name-face", "(:foreground ,fg)");
  face("web-mode-sql-keyword-face", "(:foreground ,sage)");

  group("Compilation and comint");
  face("compilation-error", "(:foreground ,error)");
  face("compilation-warning", "(:foreground ,warning)");
  face("compilation-info", "(:foreground ,sage)");
  face("compilation-line-number", "(:foreground ,sand)");
  face("compilation-column-number", "(:foreground ,dim)");
  face("compilation-mode-line-fail", "(:foreground ,error)");
  face("compilation-mode-line-exit", "(:foreground ,accent)");
  face("compilation-mode-line-run", "(:foreground ,warning)");
  face("comint-highlight-prompt", "(:foreground ,accent :weight bold)");
  face("comint-highlight-input", "(:foreground ,fg)");

  group("Commit messages");
  face("git-commit-summary", "(:foreground ,mint)");
  face("git-commit-overlong-summary", "(:foreground ,error)");
  face("git-commit-nonempty-second-line", "(:foreground ,warning)");

  group("Shell");
  face("eshell-prompt", "(:foreground ,accent :weight bold)");

  group("Term — ansi colors");
  for (const name of ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]) {
    face(`term-color-${name}`, `(:background ,ansi-${name} :foreground ,ansi-${name})`);
    face(`term-color-bright-${name}`, `(:background ,ansi-bright-${name} :foreground ,ansi-bright-${name})`);
  }

  const ansiVector = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]
    .map((name) => `"${palette.ansi.normal[name]}"`)
    .join(" ");

  const varLines = vars.map(([name, value]) => `        (${name} "${value}")`).join("\n");

  return `;;; kurotake-theme.el --- Kurotake theme for Emacs -*- lexical-binding: t; -*-

;; Generated from palette.json by src/targets/emacs.mjs — run \`npm run
;; build\` in the kurotake-theme repo to refresh this file. Do not edit
;; it by hand: change the palette or the target and rebuild.

;; Kurotake: charcoal and bamboo green. Faces are grouped per package,
;; doom-themes style, and every color comes from the same palette as the
;; VS Code, herdr, OpenCode, cosmic-term and COSMIC ports.

(deftheme kurotake "Kurotake — charcoal and bamboo green, from the shared palette.")

(let* ((class '((class color) (min-colors 89)))
${varLines})
  (custom-theme-set-faces
   'kurotake
${faces.join("\n")}))

(custom-theme-set-variables
 'kurotake
 '(ansi-color-names-vector [${ansiVector}]))

(provide-theme 'kurotake)

;;; kurotake-theme.el ends here
`;
}
