export function opencodeTheme(palette) {
  const c = palette.roles;
  const e = palette.extra;

  return {
    base: {
      categorical: ["green", "yellow", "orange", "cyan"],
      text: {
        base: "$hue.neutral.200",
        muted: "$hue.neutral.400",
        faint: "$hue.neutral.500",
        action: {
          primary: {
            base: "$hue.green.400",
            $hovered: "$hue.green.300",
            $focused: "$hue.green.300",
            $pressed: "$hue.green.500",
            $selected: "$hue.green.600",
            $disabled: "$hue.neutral.500"
          },
          secondary: {
            base: "$hue.neutral.400",
            $hovered: "$hue.neutral.200",
            $focused: "$hue.neutral.200",
            $pressed: "$hue.neutral.300",
            $selected: "$hue.neutral.300",
            $disabled: "$hue.neutral.500"
          },
          destructive: {
            base: "$hue.red.400",
            $hovered: "$hue.red.300",
            $focused: "$hue.red.300",
            $pressed: "$hue.red.500",
            $selected: "$hue.red.600",
            $disabled: "$hue.neutral.500"
          }
        },
        formfield: {
          base: "$hue.neutral.200",
          $hovered: "$hue.green.300",
          $focused: "$hue.green.300",
          $pressed: "$hue.green.400",
          $selected: "$hue.green.500",
          $disabled: "$hue.neutral.500"
        },
        feedback: {
          error: {
            base: "$hue.red.400",
            muted: "$hue.red.500"
          },
          warning: {
            base: "$hue.yellow.400",
            muted: "$hue.yellow.500"
          },
          success: {
            base: "$hue.green.300",
            muted: "$hue.green.500"
          },
          info: {
            base: "$hue.cyan.300",
            muted: "$hue.cyan.500"
          }
        }
      },
      background: {
        base: "$hue.neutral.900",
        raised: {
          base: "$hue.neutral.800",
          high: c.raised,
          max: "$hue.neutral.700"
        },
        action: {
          primary: {
            base: "transparent",
            $hovered: "$background.raised.high",
            $focused: "$hue.green.600",
            $pressed: "$hue.neutral.700",
            $selected: "transparent",
            $disabled: "transparent"
          },
          secondary: {
            base: "transparent",
            $hovered: "$background.raised.high",
            $focused: "$hue.neutral.700",
            $pressed: "$hue.neutral.700",
            $selected: "transparent",
            $disabled: "transparent"
          },
          destructive: {
            base: "$hue.red.600",
            $hovered: "$hue.red.500",
            $focused: "$hue.red.500",
            $pressed: "$hue.red.700",
            $selected: "$hue.red.700",
            $disabled: "$hue.neutral.700"
          }
        },
        formfield: {
          base: c.raised,
          $hovered: "$background.raised.max",
          $focused: c.raised,
          $pressed: "$background.raised.base",
          $selected: c.raised,
          $disabled: "$background.raised.base"
        },
        feedback: {
          error: {
            base: e.errorBg
          },
          warning: {
            base: e.warningBg
          },
          success: {
            base: e.successBg
          },
          info: {
            base: e.infoBg
          }
        }
      },
      border: {
        base: "$hue.neutral.700"
      },
      scrollbar: {
        base: "$hue.neutral.500"
      },
      diff: {
        text: {
          added: "$hue.green.300",
          removed: "$hue.red.400",
          context: "$hue.neutral.400",
          hunkHeader: c.sage
        },
        background: {
          added: e.successBg,
          removed: e.errorBg,
          context: "$background.raised.base"
        },
        highlight: {
          added: e.addedHighlight,
          removed: e.removedHighlight
        },
        lineNumber: {
          text: "$hue.neutral.500",
          background: {
            added: e.addedLineBg,
            removed: e.removedLineBg
          }
        }
      },
      syntax: {
        comment: c.comment,
        keyword: c.sage,
        function: "$hue.green.400",
        variable: "$hue.neutral.200",
        string: "$hue.green.300",
        number: "$hue.yellow.400",
        type: c.olive,
        operator: "$hue.orange.400",
        punctuation: "$hue.neutral.400"
      },
      markdown: {
        text: "$hue.neutral.200",
        heading: c.white,
        link: "$hue.green.400",
        linkText: c.sage,
        code: "$hue.green.300",
        blockQuote: "$hue.neutral.400",
        emphasis: c.sand,
        strong: "$hue.green.400",
        horizontalRule: "$hue.neutral.700",
        listItem: "$hue.green.400",
        listEnumeration: "$hue.yellow.400",
        image: "$hue.cyan.300",
        imageText: "$hue.neutral.400",
        codeBlock: "$hue.green.300"
      },
      "@dialog": {
        background: {
          base: "$background.raised.base",
          action: {
            primary: {
              $hovered: "$background.raised.high"
            }
          }
        }
      }
    },
    dark: {
      hue: {
        ...palette.ramps,
        accent: "$hue.green",
        interactive: "$hue.green",
        neutral: "$hue.gray"
      }
    }
  };
}
