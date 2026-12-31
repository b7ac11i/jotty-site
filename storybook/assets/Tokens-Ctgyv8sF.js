import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as i}from"./react-h3OAy68V.js";import{M as r,S as l}from"./index-Dk_5k3pg.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-Bh3WPuyS.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";const a=`{
  "$description": "Orbit Design System tokens for Orbitrack. Format: W3C Design Tokens (DTCG). Semantic layer follows shadcn/ui naming (background/foreground pairs, primary, secondary, muted, accent, destructive, border, input, ring, radius) plus Orbit extensions (brand, success, warning, stage, project, planet). Tier 1 = primitive, tier 2 = semantic (references primitives), tier 3 = component.",
  "primitive": {
    "color": {
      "neutral": {
        "0": {
          "$type": "color",
          "$value": "#050505",
          "$description": "Deep space (stage background)"
        },
        "50": {
          "$type": "color",
          "$value": "#0b0b0b"
        },
        "100": {
          "$type": "color",
          "$value": "#111111"
        },
        "150": {
          "$type": "color",
          "$value": "#171717"
        },
        "200": {
          "$type": "color",
          "$value": "#1f1f1f"
        },
        "300": {
          "$type": "color",
          "$value": "#262626"
        },
        "400": {
          "$type": "color",
          "$value": "#2e2e2e"
        },
        "600": {
          "$type": "color",
          "$value": "#a3a3a0"
        },
        "900": {
          "$type": "color",
          "$value": "#f5f5f3"
        }
      },
      "sun": {
        "300": {
          "$type": "color",
          "$value": "#ffc08a"
        },
        "500": {
          "$type": "color",
          "$value": "#ff7a45"
        },
        "900": {
          "$type": "color",
          "$value": "#3a1a0e"
        }
      },
      "green": {
        "500": {
          "$type": "color",
          "$value": "#3ddc97"
        },
        "900": {
          "$type": "color",
          "$value": "#123d2e"
        }
      },
      "gold": {
        "500": {
          "$type": "color",
          "$value": "#f5c542"
        },
        "900": {
          "$type": "color",
          "$value": "#3a2f10"
        }
      },
      "red": {
        "500": {
          "$type": "color",
          "$value": "#f2555a"
        },
        "300": {
          "$type": "color",
          "$value": "#ff8a7a"
        }
      },
      "pink": {
        "300": {
          "$type": "color",
          "$value": "#ff8fd0"
        }
      },
      "white": {
        "$type": "color",
        "$value": "#ffffff"
      }
    },
    "font": {
      "family": {
        "sans": {
          "$type": "fontFamily",
          "$value": "\\"IBM Plex Sans Thai\\", system-ui, sans-serif"
        },
        "mono": {
          "$type": "fontFamily",
          "$value": "ui-monospace, Menlo, monospace"
        }
      },
      "weight": {
        "regular": {
          "$type": "fontWeight",
          "$value": 400
        },
        "medium": {
          "$type": "fontWeight",
          "$value": 500
        },
        "semibold": {
          "$type": "fontWeight",
          "$value": 600
        },
        "bold": {
          "$type": "fontWeight",
          "$value": 700
        }
      },
      "size": {
        "$description": "Major-third scale (ratio 1.25, base 16px)",
        "-1": {
          "$type": "dimension",
          "$value": "0.8rem"
        },
        "0": {
          "$type": "dimension",
          "$value": "1rem"
        },
        "1": {
          "$type": "dimension",
          "$value": "1.25rem"
        },
        "2": {
          "$type": "dimension",
          "$value": "1.563rem"
        },
        "3": {
          "$type": "dimension",
          "$value": "1.953rem"
        },
        "4": {
          "$type": "dimension",
          "$value": "2.441rem"
        },
        "5": {
          "$type": "dimension",
          "$value": "3.052rem"
        }
      },
      "leading": {
        "tight": {
          "$type": "number",
          "$value": 1.1
        },
        "body": {
          "$type": "number",
          "$value": 1.5
        }
      }
    },
    "space": {
      "$description": "4px base grid",
      "1": {
        "$type": "dimension",
        "$value": "4px"
      },
      "2": {
        "$type": "dimension",
        "$value": "8px"
      },
      "3": {
        "$type": "dimension",
        "$value": "12px"
      },
      "4": {
        "$type": "dimension",
        "$value": "16px"
      },
      "5": {
        "$type": "dimension",
        "$value": "20px"
      },
      "6": {
        "$type": "dimension",
        "$value": "24px"
      },
      "8": {
        "$type": "dimension",
        "$value": "32px"
      }
    },
    "radius": {
      "sm": {
        "$type": "dimension",
        "$value": "8px"
      },
      "md": {
        "$type": "dimension",
        "$value": "16px"
      },
      "lg": {
        "$type": "dimension",
        "$value": "22px"
      },
      "xl": {
        "$type": "dimension",
        "$value": "28px"
      },
      "pill": {
        "$type": "dimension",
        "$value": "999px"
      }
    },
    "duration": {
      "fast": {
        "$type": "duration",
        "$value": "150ms"
      },
      "base": {
        "$type": "duration",
        "$value": "200ms"
      },
      "slow": {
        "$type": "duration",
        "$value": "450ms"
      }
    },
    "easing": {
      "standard": {
        "$type": "cubicBezier",
        "$value": [
          0.2,
          0,
          0,
          1
        ]
      }
    }
  },
  "semantic": {
    "color": {
      "background": {
        "$type": "color",
        "$value": "{primitive.color.neutral.50}",
        "$description": "Page background"
      },
      "foreground": {
        "$type": "color",
        "$value": "{primitive.color.neutral.900}",
        "$description": "Default text"
      },
      "card": {
        "$type": "color",
        "$value": "{primitive.color.neutral.150}",
        "$description": "Cards and panels"
      },
      "card-foreground": {
        "$type": "color",
        "$value": "{primitive.color.neutral.900}"
      },
      "popover": {
        "$type": "color",
        "$value": "{primitive.color.neutral.200}",
        "$description": "Dialogs, detail panel, floating surfaces"
      },
      "popover-foreground": {
        "$type": "color",
        "$value": "{primitive.color.neutral.900}"
      },
      "primary": {
        "$type": "color",
        "$value": "{primitive.color.neutral.900}",
        "$description": "Main action fill (ink on dark)"
      },
      "primary-foreground": {
        "$type": "color",
        "$value": "{primitive.color.neutral.50}"
      },
      "secondary": {
        "$type": "color",
        "$value": "{primitive.color.neutral.300}",
        "$description": "Secondary fills, raised controls"
      },
      "secondary-foreground": {
        "$type": "color",
        "$value": "{primitive.color.neutral.900}"
      },
      "muted": {
        "$type": "color",
        "$value": "{primitive.color.neutral.300}",
        "$description": "Subtle backgrounds, empty bars"
      },
      "muted-foreground": {
        "$type": "color",
        "$value": "{primitive.color.neutral.600}",
        "$description": "Secondary text, captions"
      },
      "accent": {
        "$type": "color",
        "$value": "{primitive.color.neutral.300}",
        "$description": "Hover / highlighted item background (shadcn meaning, not the brand colour)"
      },
      "accent-foreground": {
        "$type": "color",
        "$value": "{primitive.color.neutral.900}"
      },
      "destructive": {
        "$type": "color",
        "$value": "{primitive.color.red.500}",
        "$description": "Delete, discard"
      },
      "destructive-foreground": {
        "$type": "color",
        "$value": "{primitive.color.neutral.50}",
        "$description": "Dark text on red: 5.8:1 (white was only 3.4:1)"
      },
      "border": {
        "$type": "color",
        "$value": "{primitive.color.neutral.400}",
        "$description": "Borders, dividers"
      },
      "input": {
        "$type": "color",
        "$value": "{primitive.color.neutral.400}",
        "$description": "Input borders"
      },
      "ring": {
        "$type": "color",
        "$value": "{primitive.color.neutral.900}",
        "$description": "Focus ring"
      },
      "brand": {
        "$type": "color",
        "$value": "{primitive.color.sun.500}",
        "$description": "Orbit extension: the sun = today, overdue, urgency"
      },
      "brand-soft": {
        "$type": "color",
        "$value": "{primitive.color.sun.900}",
        "$description": "Orbit extension: background of an urgent stat"
      },
      "success": {
        "$type": "color",
        "$value": "{primitive.color.green.500}",
        "$description": "Orbit extension: progress, done, healthy leaves"
      },
      "success-soft": {
        "$type": "color",
        "$value": "{primitive.color.green.900}"
      },
      "warning": {
        "$type": "color",
        "$value": "{primitive.color.gold.500}",
        "$description": "Orbit extension: blocked, wilting"
      },
      "warning-soft": {
        "$type": "color",
        "$value": "{primitive.color.gold.900}"
      },
      "stage": {
        "$type": "color",
        "$value": "{primitive.color.neutral.0}",
        "$description": "Orbit extension: orbit / garden canvas"
      }
    },
    "project": {
      "$description": "Planet & pot gradients by project type: light tint -> deep shade of the same hue, never white",
      "client": {
        "from": {
          "$type": "color",
          "$value": "#6fa8ff"
        },
        "to": {
          "$type": "color",
          "$value": "#1d4fb8"
        },
        "dot": {
          "$type": "color",
          "$value": "#2f6fd6"
        }
      },
      "internal": {
        "from": {
          "$type": "color",
          "$value": "#a58cff"
        },
        "to": {
          "$type": "color",
          "$value": "#4a2fb0"
        },
        "dot": {
          "$type": "color",
          "$value": "#6a4fd1"
        }
      },
      "personal": {
        "from": {
          "$type": "color",
          "$value": "#b3b8de"
        },
        "to": {
          "$type": "color",
          "$value": "#4b5080"
        },
        "dot": {
          "$type": "color",
          "$value": "#8a8fbf"
        }
      },
      "none": {
        "from": {
          "$type": "color",
          "$value": "#7d7ba8"
        },
        "to": {
          "$type": "color",
          "$value": "#2e2c5a"
        },
        "dot": {
          "$type": "color",
          "$value": "#6d6b9e"
        }
      }
    },
    "planet": {
      "$description": "Free per-task planet colours",
      "sky": {
        "from": {
          "$type": "color",
          "$value": "#6fa8ff"
        },
        "to": {
          "$type": "color",
          "$value": "#1d4fb8"
        }
      },
      "violet": {
        "from": {
          "$type": "color",
          "$value": "#a58cff"
        },
        "to": {
          "$type": "color",
          "$value": "#4a2fb0"
        }
      },
      "moon": {
        "from": {
          "$type": "color",
          "$value": "#b3b8de"
        },
        "to": {
          "$type": "color",
          "$value": "#4b5080"
        }
      },
      "pink": {
        "from": {
          "$type": "color",
          "$value": "#ff7fc4"
        },
        "to": {
          "$type": "color",
          "$value": "#a8236f"
        }
      },
      "mint": {
        "from": {
          "$type": "color",
          "$value": "#4fe0a8"
        },
        "to": {
          "$type": "color",
          "$value": "#0d7552"
        }
      },
      "gold": {
        "from": {
          "$type": "color",
          "$value": "#ffd54f"
        },
        "to": {
          "$type": "color",
          "$value": "#a8760a"
        }
      },
      "crimson": {
        "from": {
          "$type": "color",
          "$value": "#ff7a8a"
        },
        "to": {
          "$type": "color",
          "$value": "#9c1c33"
        }
      }
    },
    "text": {
      "caption": {
        "$type": "dimension",
        "$value": "{primitive.font.size.-1}"
      },
      "body": {
        "$type": "dimension",
        "$value": "{primitive.font.size.0}"
      },
      "lead": {
        "$type": "dimension",
        "$value": "{primitive.font.size.1}"
      },
      "title": {
        "$type": "dimension",
        "$value": "{primitive.font.size.2}"
      },
      "heading": {
        "$type": "dimension",
        "$value": "{primitive.font.size.3}"
      },
      "display": {
        "$type": "dimension",
        "$value": "{primitive.font.size.4}"
      }
    },
    "motion": {
      "ease": {
        "$type": "cubicBezier",
        "$value": "{primitive.easing.standard}"
      },
      "drift-speed": {
        "$type": "number",
        "$value": 0.25,
        "$description": "Orbit drift, degrees per second divided by orbit fraction"
      }
    },
    "radius": {
      "$description": "shadcn style: one base radius, the rest derived. Orbit uses a large base for its friendly, rounded mood.",
      "base": {
        "$type": "dimension",
        "$value": "{primitive.radius.md}"
      },
      "card": {
        "$type": "dimension",
        "$value": "{primitive.radius.xl}"
      },
      "control": {
        "$type": "dimension",
        "$value": "{primitive.radius.pill}"
      }
    }
  },
  "component": {
    "button": {
      "height": {
        "$type": "dimension",
        "$value": "44px",
        "$description": "Default size, also the minimum touch target"
      },
      "height-sm": {
        "$type": "dimension",
        "$value": "36px"
      },
      "height-lg": {
        "$type": "dimension",
        "$value": "56px"
      },
      "radius": {
        "$type": "dimension",
        "$value": "{semantic.radius.control}"
      },
      "border": {
        "$type": "dimension",
        "$value": "1.5px"
      }
    },
    "card": {
      "radius": {
        "$type": "dimension",
        "$value": "{semantic.radius.card}"
      },
      "padding": {
        "$type": "dimension",
        "$value": "18px"
      }
    },
    "input": {
      "height": {
        "$type": "dimension",
        "$value": "48px"
      },
      "radius": {
        "$type": "dimension",
        "$value": "{semantic.radius.base}"
      }
    },
    "orbit": {
      "aspect": {
        "$type": "number",
        "$value": 2,
        "$description": "Half-circle horizon, width / height"
      }
    }
  }
}`;function t(o){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...i(),...o.components};return n.jsxs(n.Fragment,{children:[n.jsx(r,{title:"Foundations/Tokens"}),`
`,n.jsx(e.h1,{id:"design-tokens",children:"Design tokens"}),`
`,n.jsxs(e.p,{children:[n.jsxs(e.strong,{children:["Source of truth: ",n.jsx(e.code,{children:"tokens/tokens.json"})]}),", written in the W3C Design Tokens (DTCG) format: every token has ",n.jsx(e.code,{children:"$type"})," and ",n.jsx(e.code,{children:"$value"}),"; references use ",n.jsx(e.code,{children:"{path.to.token}"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{children:`tokens/tokens.json ──npm run tokens──▶ src/styles/tokens.css   (CSS variables, used by every component)
                                      src/tokens/tokens.ts    (typed values for JS: SVG gradients, docs)
`})}),`
`,n.jsx(e.h2,{id:"three-tiers",children:"Three tiers"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Tier"}),n.jsx(e.th,{children:"Example"}),n.jsx(e.th,{children:"CSS variable"}),n.jsx(e.th,{children:"Rule"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"primitive"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"primitive.color.neutral.900"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"--color-neutral-900"})}),n.jsx(e.td,{children:"Raw values. Not used in components."})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"semantic"})}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"semantic.color.primary"})," → ",n.jsx(e.code,{children:"{primitive.color.neutral.900}"})]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"--color-primary"})}),n.jsx(e.td,{children:"Meaning (shadcn/ui names). Components use these."})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"component"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"component.button.height"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"--button-height"})}),n.jsx(e.td,{children:"One component's decisions."})]})]})]}),`
`,n.jsxs(e.p,{children:["Variable name = path without the tier, joined with ",n.jsx(e.code,{children:"-"}),". Changing a primitive updates every semantic token that points to it."]}),`
`,n.jsx(e.h2,{id:"full-file",children:"Full file"}),`
`,n.jsx(l,{language:"json",code:a})]})}function g(o={}){const{wrapper:e}={...i(),...o.components};return e?n.jsx(e,{...o,children:n.jsx(t,{...o})}):t(o)}export{g as default};
