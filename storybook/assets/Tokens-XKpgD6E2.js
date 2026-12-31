import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as r}from"./react-h3OAy68V.js";import{M as t,S as l}from"./index-DitfWZGR.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-yNjzzmut.js";import"./index-BaBTCQBq.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";const c=`{
  "$description": "Jotty Design System tokens. Format: W3C Design Tokens (DTCG). Look: warm paper (cream #faf9f5), ink #25251f, one orange accent #ff6434, friendly illustrations (mascot, sun, landscape cards). Semantic layer follows shadcn/ui naming (background/foreground pairs, primary, secondary, muted, accent, destructive, border, input, ring, radius) plus Jotty extensions (brand, surface, status, project, illustration). Tier 1 = primitive, tier 2 = semantic (references primitives), tier 3 = component.",
  "primitive": {
    "color": {
      "paper": {
        "0": {
          "$type": "color",
          "$value": "#ffffff",
          "$description": "Cards, inputs"
        },
        "25": {
          "$type": "color",
          "$value": "#fffefa",
          "$description": "Header bar"
        },
        "50": {
          "$type": "color",
          "$value": "#faf9f5",
          "$description": "Page"
        },
        "75": {
          "$type": "color",
          "$value": "#f6f5f0",
          "$description": "Sunken panel"
        },
        "100": {
          "$type": "color",
          "$value": "#f0efe9",
          "$description": "Progress track"
        },
        "150": {
          "$type": "color",
          "$value": "#efeee7",
          "$description": "Selected nav / hover"
        },
        "200": {
          "$type": "color",
          "$value": "#e8e6df",
          "$description": "Hairline"
        },
        "300": {
          "$type": "color",
          "$value": "#dcdad2",
          "$description": "Input border"
        },
        "400": {
          "$type": "color",
          "$value": "#c4c2b9",
          "$description": "Connectors, decorative lines"
        },
        "500": {
          "$type": "color",
          "$value": "#939188",
          "$description": "Round checkbox ring (3.2:1 on white)"
        }
      },
      "ink": {
        "500": {
          "$type": "color",
          "$value": "#716f67",
          "$description": "Muted text"
        },
        "600": {
          "$type": "color",
          "$value": "#64645c",
          "$description": "Nav text"
        },
        "700": {
          "$type": "color",
          "$value": "#434338",
          "$description": "Primary hover"
        },
        "900": {
          "$type": "color",
          "$value": "#25251f",
          "$description": "Text, primary fill"
        }
      },
      "orange": {
        "50": {
          "$type": "color",
          "$value": "#fffcf8",
          "$description": "List inside an alert"
        },
        "100": {
          "$type": "color",
          "$value": "#ffebdc",
          "$description": "Alert panel"
        },
        "150": {
          "$type": "color",
          "$value": "#ffe6d1",
          "$description": "Work-type chip"
        },
        "200": {
          "$type": "color",
          "$value": "#ffdbbf",
          "$description": "Alert border"
        },
        "300": {
          "$type": "color",
          "$value": "#ff9776",
          "$description": "Mascot cheeks"
        },
        "400": {
          "$type": "color",
          "$value": "#ff8054",
          "$description": "Focused writing line"
        },
        "500": {
          "$type": "color",
          "$value": "#ff6434",
          "$description": "Brand"
        },
        "900": {
          "$type": "color",
          "$value": "#8a3916",
          "$description": "Text on orange tints"
        }
      },
      "red": {
        "100": {
          "$type": "color",
          "$value": "#ffdfd4"
        },
        "700": {
          "$type": "color",
          "$value": "#b43e1e"
        }
      },
      "amber": {
        "100": {
          "$type": "color",
          "$value": "#ffedc6"
        },
        "400": {
          "$type": "color",
          "$value": "#ffce65",
          "$description": "Sun in landscapes"
        },
        "500": {
          "$type": "color",
          "$value": "#ffbf30",
          "$description": "Greeting sun"
        },
        "700": {
          "$type": "color",
          "$value": "#93510b"
        }
      },
      "green": {
        "100": {
          "$type": "color",
          "$value": "#d6f2d9"
        },
        "600": {
          "$type": "color",
          "$value": "#489966"
        },
        "700": {
          "$type": "color",
          "$value": "#2a7046"
        }
      },
      "violet": {
        "300": {
          "$type": "color",
          "$value": "#a397f2",
          "$description": "Focus ring on dark"
        },
        "500": {
          "$type": "color",
          "$value": "#7565db",
          "$description": "Focus ring"
        }
      },
      "night": {
        "50": {
          "$type": "color",
          "$value": "#f6f4ee",
          "$description": "Dark: text"
        },
        "300": {
          "$type": "color",
          "$value": "#bcbcc3",
          "$description": "Dark: muted text"
        },
        "400": {
          "$type": "color",
          "$value": "#86868e",
          "$description": "Dark: checkbox ring"
        },
        "450": {
          "$type": "color",
          "$value": "#44454e",
          "$description": "Dark: progress track"
        },
        "500": {
          "$type": "color",
          "$value": "#53545c",
          "$description": "Dark: input border"
        },
        "600": {
          "$type": "color",
          "$value": "#3b3c43",
          "$description": "Dark: hairline"
        },
        "700": {
          "$type": "color",
          "$value": "#303137",
          "$description": "Dark: selected / sunken"
        },
        "800": {
          "$type": "color",
          "$value": "#232429",
          "$description": "Dark: cards"
        },
        "850": {
          "$type": "color",
          "$value": "#1c1d21",
          "$description": "Dark: header"
        },
        "950": {
          "$type": "color",
          "$value": "#16171b",
          "$description": "Dark: page"
        }
      },
      "cream": {
        "100": {
          "$type": "color",
          "$value": "#fff3e9",
          "$description": "Dark: primary pill"
        },
        "300": {
          "$type": "color",
          "$value": "#ffd1b7",
          "$description": "Dark: primary hover"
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
          "$value": "\\"Google Sans Thai\\", \\"Thonburi\\", \\"Leelawadee UI\\", system-ui, sans-serif"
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
        },
        "$description": "Major-third scale (ratio 1.25, base 16px)",
        "-1": {
          "$type": "dimension",
          "$value": "0.8rem"
        }
      },
      "leading": {
        "tight": {
          "$type": "number",
          "$value": 1.28
        },
        "body": {
          "$type": "number",
          "$value": 1.55
        },
        "relaxed": {
          "$type": "number",
          "$value": 1.75
        }
      },
      "tracking": {
        "tight": {
          "$type": "dimension",
          "$value": "-0.03em",
          "$description": "Display / h1"
        },
        "snug": {
          "$type": "dimension",
          "$value": "-0.02em",
          "$description": "Section titles, numbers"
        }
      }
    },
    "space": {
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
      },
      "10": {
        "$type": "dimension",
        "$value": "40px"
      },
      "20": {
        "$type": "dimension",
        "$value": "80px"
      },
      "$description": "4px base grid"
    },
    "radius": {
      "sm": {
        "$type": "dimension",
        "$value": "12px"
      },
      "md": {
        "$type": "dimension",
        "$value": "16px"
      },
      "lg": {
        "$type": "dimension",
        "$value": "24px"
      },
      "pill": {
        "$type": "dimension",
        "$value": "999px"
      }
    },
    "shadow": {
      "lift": {
        "$type": "shadow",
        "$value": "0 5px 18px #37291a0c",
        "$description": "Hover lift on cards"
      },
      "toast": {
        "$type": "shadow",
        "$value": "0 10px 30px #20201926"
      }
    },
    "duration": {
      "fast": {
        "$type": "duration",
        "$value": "170ms"
      },
      "base": {
        "$type": "duration",
        "$value": "220ms"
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
        "$value": "{primitive.color.paper.50}",
        "$description": "Page background (warm paper)"
      },
      "foreground": {
        "$type": "color",
        "$value": "{primitive.color.ink.900}",
        "$description": "Default text"
      },
      "card": {
        "$type": "color",
        "$value": "{primitive.color.paper.0}",
        "$description": "Cards and lists"
      },
      "card-foreground": {
        "$type": "color",
        "$value": "{primitive.color.ink.900}"
      },
      "popover": {
        "$type": "color",
        "$value": "{primitive.color.paper.0}",
        "$description": "Dialogs, menus"
      },
      "popover-foreground": {
        "$type": "color",
        "$value": "{primitive.color.ink.900}"
      },
      "primary": {
        "$type": "color",
        "$value": "{primitive.color.ink.900}",
        "$description": "Main action: ink pill (จดโน้ต)"
      },
      "primary-foreground": {
        "$type": "color",
        "$value": "{primitive.color.white}"
      },
      "primary-hover": {
        "$type": "color",
        "$value": "{primitive.color.ink.700}"
      },
      "secondary": {
        "$type": "color",
        "$value": "{primitive.color.paper.150}",
        "$description": "Selected nav pill, soft buttons"
      },
      "secondary-foreground": {
        "$type": "color",
        "$value": "{primitive.color.ink.900}"
      },
      "muted": {
        "$type": "color",
        "$value": "{primitive.color.paper.100}",
        "$description": "Progress track, quiet fills"
      },
      "muted-foreground": {
        "$type": "color",
        "$value": "{primitive.color.ink.500}",
        "$description": "Secondary text, captions"
      },
      "accent": {
        "$type": "color",
        "$value": "{primitive.color.paper.150}",
        "$description": "Hover / highlighted item (shadcn meaning, not the brand colour)"
      },
      "accent-foreground": {
        "$type": "color",
        "$value": "{primitive.color.ink.900}"
      },
      "destructive": {
        "$type": "color",
        "$value": "{primitive.color.red.700}",
        "$description": "Delete, discard"
      },
      "destructive-foreground": {
        "$type": "color",
        "$value": "{primitive.color.white}"
      },
      "border": {
        "$type": "color",
        "$value": "{primitive.color.paper.200}",
        "$description": "Hairlines, card borders"
      },
      "input": {
        "$type": "color",
        "$value": "{primitive.color.paper.300}",
        "$description": "Input borders"
      },
      "ring": {
        "$type": "color",
        "$value": "{primitive.color.violet.500}",
        "$description": "Focus ring"
      },
      "brand": {
        "$type": "color",
        "$value": "{primitive.color.orange.500}",
        "$description": "Jotty extension: the one accent (logo, count, flags)"
      },
      "brand-foreground": {
        "$type": "color",
        "$value": "{primitive.color.ink.900}",
        "$description": "Text on brand fill: ink 5.2:1 (white is only 2.9:1)"
      },
      "brand-soft": {
        "$type": "color",
        "$value": "{primitive.color.orange.100}",
        "$description": "Jotty extension: “don’t miss” panel"
      },
      "brand-soft-border": {
        "$type": "color",
        "$value": "{primitive.color.orange.200}"
      },
      "brand-soft-foreground": {
        "$type": "color",
        "$value": "{primitive.color.orange.900}",
        "$description": "Text on orange tints"
      },
      "surface": {
        "$type": "color",
        "$value": "{primitive.color.paper.25}",
        "$description": "Jotty extension: header bar"
      },
      "surface-sunken": {
        "$type": "color",
        "$value": "{primitive.color.paper.75}",
        "$description": "Jotty extension: inset panel"
      },
      "surface-raised": {
        "$type": "color",
        "$value": "{primitive.color.orange.50}",
        "$description": "Jotty extension: list sitting on a tinted panel"
      },
      "success": {
        "$type": "color",
        "$value": "{primitive.color.green.600}",
        "$description": "Done tick, checked circle"
      },
      "success-soft": {
        "$type": "color",
        "$value": "{primitive.color.green.100}"
      },
      "control-border": {
        "$type": "color",
        "$value": "{primitive.color.paper.500}",
        "$description": "Round checkbox ring (non-text contrast 3:1)"
      },
      "connector": {
        "$type": "color",
        "$value": "{primitive.color.paper.400}",
        "$description": "Feature-map lines (decorative)"
      }
    },
    "status": {
      "$description": "Jotty extension: due-date and risk chips. Each pair passes 4.5:1.",
      "late": {
        "bg": {
          "$type": "color",
          "$value": "{primitive.color.red.100}",
          "$description": "เลยกำหนด / เสี่ยงล่าช้า"
        },
        "fg": {
          "$type": "color",
          "$value": "{primitive.color.red.700}"
        }
      },
      "soon": {
        "bg": {
          "$type": "color",
          "$value": "{primitive.color.amber.100}",
          "$description": "พรุ่งนี้ / ใกล้ถึง"
        },
        "fg": {
          "$type": "color",
          "$value": "{primitive.color.amber.700}"
        }
      },
      "done": {
        "bg": {
          "$type": "color",
          "$value": "{primitive.color.green.100}",
          "$description": "เสร็จ / ตามแผน"
        },
        "fg": {
          "$type": "color",
          "$value": "{primitive.color.green.700}"
        }
      },
      "info": {
        "bg": {
          "$type": "color",
          "$value": "{primitive.color.orange.150}",
          "$description": "ประเภทงาน (worktype)"
        },
        "fg": {
          "$type": "color",
          "$value": "{primitive.color.orange.900}"
        }
      }
    },
    "project": {
      "$description": "Jotty extension: one palette per project, cycled by index. Used for the landscape card, the dot and the progress bar.",
      "blue": {
        "$description": "Project 1",
        "sky": {
          "$type": "color",
          "$value": "#d8e7ff",
          "$description": "Landscape sky"
        },
        "hill": {
          "$type": "color",
          "$value": "#a1bdf9",
          "$description": "Back hill"
        },
        "front": {
          "$type": "color",
          "$value": "#6e92e7",
          "$description": "Front hill"
        },
        "tree": {
          "$type": "color",
          "$value": "#364b92",
          "$description": "Pine trees"
        },
        "dot": {
          "$type": "color",
          "$value": "#6289ea",
          "$description": "Project dot + progress bar"
        },
        "soft": {
          "$type": "color",
          "$value": "#dce9ff",
          "$description": "Tinted surface (feature-map branch)"
        }
      },
      "violet": {
        "$description": "Project 2",
        "sky": {
          "$type": "color",
          "$value": "#e9dffc",
          "$description": "Landscape sky"
        },
        "hill": {
          "$type": "color",
          "$value": "#c6a6ef",
          "$description": "Back hill"
        },
        "front": {
          "$type": "color",
          "$value": "#9677d9",
          "$description": "Front hill"
        },
        "tree": {
          "$type": "color",
          "$value": "#503778",
          "$description": "Pine trees"
        },
        "dot": {
          "$type": "color",
          "$value": "#9a74dc",
          "$description": "Project dot + progress bar"
        },
        "soft": {
          "$type": "color",
          "$value": "#e9dfff",
          "$description": "Tinted surface (feature-map branch)"
        }
      },
      "green": {
        "$description": "Project 3",
        "sky": {
          "$type": "color",
          "$value": "#d7f2de",
          "$description": "Landscape sky"
        },
        "hill": {
          "$type": "color",
          "$value": "#9edab0",
          "$description": "Back hill"
        },
        "front": {
          "$type": "color",
          "$value": "#4eaf8b",
          "$description": "Front hill"
        },
        "tree": {
          "$type": "color",
          "$value": "#246c5b",
          "$description": "Pine trees"
        },
        "dot": {
          "$type": "color",
          "$value": "#40a77f",
          "$description": "Project dot + progress bar"
        },
        "soft": {
          "$type": "color",
          "$value": "#d4f3e3",
          "$description": "Tinted surface (feature-map branch)"
        }
      }
    },
    "illustration": {
      "$description": "Jotty extension: fixed colours inside drawings (mascot, sun, landscape).",
      "line": {
        "$type": "color",
        "$value": "#282720",
        "$description": "Outline stroke"
      },
      "pole": {
        "$type": "color",
        "$value": "#303348",
        "$description": "Flag pole and birds in landscapes"
      },
      "sun": {
        "$type": "color",
        "$value": "{primitive.color.amber.400}"
      },
      "sun-face": {
        "$type": "color",
        "$value": "{primitive.color.amber.500}"
      },
      "cloud": {
        "$type": "color",
        "$value": "{primitive.color.paper.25}"
      },
      "path": {
        "$type": "color",
        "$value": "#fff5df",
        "$description": "Winding road"
      },
      "flag": {
        "$type": "color",
        "$value": "#ff6636",
        "$description": "Goal flag"
      },
      "mascot-paper": {
        "$type": "color",
        "$value": "#fffdf3"
      },
      "mascot-back": {
        "$type": "color",
        "$value": "#ff7442"
      },
      "cheek": {
        "$type": "color",
        "$value": "{primitive.color.orange.300}"
      }
    },
    "text": {
      "caption": {
        "$type": "dimension",
        "$value": "{primitive.font.size.-1}",
        "$description": "Meta lines, chips, table heads"
      },
      "body": {
        "$type": "dimension",
        "$value": "{primitive.font.size.0}",
        "$description": "Text, task titles, buttons"
      },
      "lead": {
        "$type": "dimension",
        "$value": "{primitive.font.size.1}",
        "$description": "Section titles (h2), card titles"
      },
      "title": {
        "$type": "dimension",
        "$value": "{primitive.font.size.2}",
        "$description": "Percent, dialog titles"
      },
      "heading": {
        "$type": "dimension",
        "$value": "{primitive.font.size.3}",
        "$description": "Page title on mobile"
      },
      "display": {
        "$type": "dimension",
        "$value": "{primitive.font.size.4}",
        "$description": "Page title (สวัสดี)"
      }
    },
    "motion": {
      "ease": {
        "$type": "cubicBezier",
        "$value": "{primitive.easing.standard}"
      },
      "lift": {
        "$type": "dimension",
        "$value": "-1px",
        "$description": "Hover nudge for buttons"
      }
    },
    "radius": {
      "control": {
        "$type": "dimension",
        "$value": "{primitive.radius.pill}"
      },
      "field": {
        "$type": "dimension",
        "$value": "{primitive.radius.sm}"
      },
      "panel": {
        "$type": "dimension",
        "$value": "{primitive.radius.md}"
      },
      "card": {
        "$type": "dimension",
        "$value": "{primitive.radius.lg}"
      }
    }
  },
  "component": {
    "button": {
      "height": {
        "$type": "dimension",
        "$value": "44px",
        "$description": "Minimum touch target"
      },
      "height-sm": {
        "$type": "dimension",
        "$value": "36px"
      },
      "height-lg": {
        "$type": "dimension",
        "$value": "52px"
      },
      "radius": {
        "$type": "dimension",
        "$value": "{semantic.radius.control}"
      }
    },
    "card": {
      "radius": {
        "$type": "dimension",
        "$value": "{semantic.radius.card}"
      },
      "padding": {
        "$type": "dimension",
        "$value": "24px"
      },
      "scene-height": {
        "$type": "dimension",
        "$value": "94px",
        "$description": "Landscape strip on a project card"
      }
    },
    "input": {
      "height": {
        "$type": "dimension",
        "$value": "44px"
      },
      "radius": {
        "$type": "dimension",
        "$value": "{semantic.radius.field}"
      }
    },
    "check": {
      "size": {
        "$type": "dimension",
        "$value": "23px",
        "$description": "Round task checkbox"
      }
    },
    "header": {
      "height": {
        "$type": "dimension",
        "$value": "80px"
      }
    },
    "page": {
      "max-width": {
        "$type": "dimension",
        "$value": "1190px"
      },
      "gutter": {
        "$type": "dimension",
        "$value": "34px"
      }
    }
  },
  "dark": {
    "$description": "Dark theme. Each token overrides the semantic token with the same path; the build writes them under :root[data-theme=\\"dark\\"]. Components need no change.",
    "color": {
      "background": {
        "$type": "color",
        "$value": "{primitive.color.night.950}"
      },
      "foreground": {
        "$type": "color",
        "$value": "{primitive.color.night.50}"
      },
      "card": {
        "$type": "color",
        "$value": "{primitive.color.night.800}"
      },
      "card-foreground": {
        "$type": "color",
        "$value": "{primitive.color.night.50}"
      },
      "popover": {
        "$type": "color",
        "$value": "{primitive.color.night.800}"
      },
      "popover-foreground": {
        "$type": "color",
        "$value": "{primitive.color.night.50}"
      },
      "primary": {
        "$type": "color",
        "$value": "{primitive.color.cream.100}",
        "$description": "Cream pill on dark"
      },
      "primary-foreground": {
        "$type": "color",
        "$value": "{primitive.color.night.850}"
      },
      "primary-hover": {
        "$type": "color",
        "$value": "{primitive.color.cream.300}"
      },
      "secondary": {
        "$type": "color",
        "$value": "{primitive.color.night.700}"
      },
      "secondary-foreground": {
        "$type": "color",
        "$value": "{primitive.color.night.50}"
      },
      "muted": {
        "$type": "color",
        "$value": "{primitive.color.night.450}"
      },
      "muted-foreground": {
        "$type": "color",
        "$value": "{primitive.color.night.300}"
      },
      "accent": {
        "$type": "color",
        "$value": "{primitive.color.night.700}"
      },
      "accent-foreground": {
        "$type": "color",
        "$value": "{primitive.color.night.50}"
      },
      "destructive": {
        "$type": "color",
        "$value": "#ff998c"
      },
      "destructive-foreground": {
        "$type": "color",
        "$value": "{primitive.color.night.950}"
      },
      "border": {
        "$type": "color",
        "$value": "{primitive.color.night.600}"
      },
      "input": {
        "$type": "color",
        "$value": "{primitive.color.night.500}"
      },
      "ring": {
        "$type": "color",
        "$value": "{primitive.color.violet.300}"
      },
      "brand": {
        "$type": "color",
        "$value": "#ff9369"
      },
      "brand-foreground": {
        "$type": "color",
        "$value": "#291d18"
      },
      "brand-soft": {
        "$type": "color",
        "$value": "#402b24"
      },
      "brand-soft-border": {
        "$type": "color",
        "$value": "#634131"
      },
      "brand-soft-foreground": {
        "$type": "color",
        "$value": "#ffc29c"
      },
      "surface": {
        "$type": "color",
        "$value": "{primitive.color.night.850}"
      },
      "surface-sunken": {
        "$type": "color",
        "$value": "{primitive.color.night.700}"
      },
      "surface-raised": {
        "$type": "color",
        "$value": "#282324"
      },
      "success": {
        "$type": "color",
        "$value": "#67ba8b"
      },
      "success-soft": {
        "$type": "color",
        "$value": "#224938"
      },
      "control-border": {
        "$type": "color",
        "$value": "{primitive.color.night.400}"
      },
      "connector": {
        "$type": "color",
        "$value": "#696a74"
      }
    },
    "status": {
      "late": {
        "bg": {
          "$type": "color",
          "$value": "#582e29"
        },
        "fg": {
          "$type": "color",
          "$value": "#ffb7a1"
        }
      },
      "soon": {
        "bg": {
          "$type": "color",
          "$value": "#503c1e"
        },
        "fg": {
          "$type": "color",
          "$value": "#ffda86"
        }
      },
      "done": {
        "bg": {
          "$type": "color",
          "$value": "#224938"
        },
        "fg": {
          "$type": "color",
          "$value": "#a3e9be"
        }
      },
      "info": {
        "bg": {
          "$type": "color",
          "$value": "#593829"
        },
        "fg": {
          "$type": "color",
          "$value": "#ffc29c"
        }
      }
    },
    "project": {
      "blue": {
        "sky": {
          "$type": "color",
          "$value": "#242b50",
          "$description": "Night sky"
        },
        "tree": {
          "$type": "color",
          "$value": "#15172b"
        },
        "soft": {
          "$type": "color",
          "$value": "#454a58"
        }
      },
      "violet": {
        "sky": {
          "$type": "color",
          "$value": "#242b50"
        },
        "tree": {
          "$type": "color",
          "$value": "#15172b"
        },
        "soft": {
          "$type": "color",
          "$value": "#484758"
        }
      },
      "green": {
        "sky": {
          "$type": "color",
          "$value": "#242b50"
        },
        "tree": {
          "$type": "color",
          "$value": "#15172b"
        },
        "soft": {
          "$type": "color",
          "$value": "#434c51"
        }
      }
    },
    "illustration": {
      "sun": {
        "$type": "color",
        "$value": "#fff0b0",
        "$description": "Moonlit sun"
      },
      "cloud": {
        "$type": "color",
        "$value": "#545f88"
      },
      "path": {
        "$type": "color",
        "$value": "#b7badb"
      },
      "pole": {
        "$type": "color",
        "$value": "#c1c4de"
      }
    }
  }
}
`;function i(o){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...r(),...o.components};return n.jsxs(n.Fragment,{children:[n.jsx(t,{title:"Foundations/Tokens"}),`
`,n.jsx(e.h1,{id:"design-tokens",children:"Design tokens"}),`
`,n.jsxs(e.p,{children:[n.jsxs(e.strong,{children:["Source of truth: ",n.jsx(e.code,{children:"tokens/tokens.json"})]}),", written in the W3C Design Tokens (DTCG) format: every token has ",n.jsx(e.code,{children:"$type"})," and ",n.jsx(e.code,{children:"$value"}),"; references use ",n.jsx(e.code,{children:"{path.to.token}"}),"."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{children:`tokens/tokens.json ──npm run tokens──▶ src/styles/tokens.css   (CSS variables, used by every component)
                                      src/tokens/tokens.ts    (typed values for JS: docs, tests)
`})}),`
`,n.jsx(e.h2,{id:"tiers",children:"Tiers"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Tier"}),n.jsx(e.th,{children:"Example"}),n.jsx(e.th,{children:"CSS variable"}),n.jsx(e.th,{children:"Rule"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"primitive"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"primitive.color.ink.900"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"--color-ink-900"})}),n.jsx(e.td,{children:"Raw values. Not used in components."})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"semantic"})}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"semantic.color.primary"})," → ",n.jsx(e.code,{children:"{primitive.color.ink.900}"})]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"--color-primary"})}),n.jsx(e.td,{children:"Meaning (shadcn/ui names). Components use these."})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"component"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"component.button.height"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"--button-height"})}),n.jsx(e.td,{children:"One component's decisions."})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.strong,{children:"dark"})}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"dark.color.background"})," → ",n.jsx(e.code,{children:"{primitive.color.night.950}"})]}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"--color-background"})," under ",n.jsx(e.code,{children:":root[data-theme='dark']"})]}),n.jsx(e.td,{children:"Overrides the semantic token with the same path. Components need no change."})]})]})]}),`
`,n.jsxs(e.p,{children:["Variable name = path without the tier, joined with ",n.jsx(e.code,{children:"-"}),". A ",n.jsx(e.code,{children:"dark.*"})," token must match an existing ",n.jsx(e.code,{children:"semantic.*"})," path, or the build fails. Changing a primitive updates every semantic token that points to it."]}),`
`,n.jsx(e.h2,{id:"full-file",children:"Full file"}),`
`,n.jsx(l,{language:"json",code:c})]})}function g(o={}){const{wrapper:e}={...r(),...o.components};return e?n.jsx(e,{...o,children:n.jsx(i,{...o})}):i(o)}export{g as default};
