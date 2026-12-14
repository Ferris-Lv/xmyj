import { jsxs as k, jsx as l, Fragment as ae } from "react/jsx-runtime";
import { useState as O, useRef as N, useCallback as me, useEffect as B, useMemo as Ee } from "react";
import { extension as ee, INTERNAL_SYSTEM_SLOT as z, Extension as te, useExtensionContext as re, defineSave as Zt, settings as Be, method as H, gallerySceneSnapshots as ne, assetParamPaths as er, arrangeGallerySlots as tr } from "@avg-studio/sdk";
const We = 2, De = "剧情选项", Ge = {
  width: 1920,
  height: 1080
}, je = [
  {
    id: "choice-dialog-list",
    refId: "choice-list",
    type: "choice-list",
    name: "选项列表_故事分支",
    rect: {
      x: 500,
      y: 335,
      w: 920,
      h: 410
    },
    anchor: "c",
    style: {
      fontSize: 26,
      fontWeight: 500,
      letterSpacing: 0.4,
      color: "#e8f1f0",
      fill: "transparent",
      borderColor: "transparent",
      borderWidth: 0,
      radius: 14,
      opacity: 100,
      customCss: 'font-family: "Plus Jakarta Sans", "M PLUS Rounded 1c", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif;'
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 90
      },
      exit: {
        preset: "fade",
        durationMs: 190,
        delayMs: 0
      }
    },
    props: {
      choiceTemplateSchema: "avg.visual-ui.choice/v1",
      direction: "vertical",
      gap: 14,
      bgImage: "",
      previewChoices: [
        "继续追问她",
        "保持沉默",
        "转身离开"
      ],
      previewDisabledIndex: 2
    }
  },
  {
    id: "choice-dialog-item",
    type: "choice-item",
    name: "选项按钮框体_模板",
    rect: {
      x: 504,
      y: 412,
      w: 912,
      h: 76
    },
    anchor: "c",
    style: {
      fill: "rgba(7, 16, 24, 0.86)",
      borderColor: "rgba(127, 212, 200, 0.36)",
      borderWidth: 1,
      radius: 14,
      opacity: 100
    },
    props: {
      choiceListId: "choice-dialog-list",
      hoverSound: "",
      clickSound: "",
      itemImage: "",
      itemHoverImage: "",
      itemPressedImage: "",
      itemDisabledImage: "",
      hoverFill: "rgba(20, 48, 54, 0.94)",
      pressedFill: "rgba(82, 184, 168, 0.24)",
      disabledFill: "rgba(6, 12, 18, 0.58)",
      focusColor: "#7fd4c8"
    }
  },
  {
    id: "choice-dialog-indicator",
    type: "choice-indicator",
    name: "选项强调线_模板",
    rect: {
      x: 505,
      y: 424,
      w: 3,
      h: 52
    },
    anchor: "c",
    style: {
      fill: "#7fd4c8",
      radius: 999,
      opacity: 46,
      customCss: "border-radius: 0 999px 999px 0 !important;"
    },
    props: {
      choiceListId: "choice-dialog-list",
      hoverOpacity: 100,
      pressedOpacity: 100,
      disabledOpacity: 20,
      glow: 14
    }
  },
  {
    id: "choice-dialog-number",
    type: "choice-number",
    name: "选项序号_模板",
    rect: {
      x: 535,
      y: 413,
      w: 34,
      h: 74
    },
    anchor: "c",
    style: {
      fontFamily: '"SFMono-Regular", Consolas, monospace',
      fontSize: 15.08,
      fontWeight: 700,
      letterSpacing: 1.8,
      color: "#7fd4c8",
      opacity: 62,
      textAlign: "left"
    },
    props: {
      choiceListId: "choice-dialog-list",
      numberFormat: "leading-zero",
      numberStart: 1,
      numberPrefix: "",
      numberSuffix: "",
      hoverColor: "#7fd4c8",
      pressedColor: "#7fd4c8",
      disabledColor: "#7fd4c8",
      hoverOpacity: 100,
      pressedOpacity: 100,
      disabledOpacity: 20
    }
  },
  {
    id: "choice-dialog-text",
    type: "choice-text",
    name: "选项正文_模板",
    rect: {
      x: 587,
      y: 413,
      w: 800,
      h: 74
    },
    anchor: "c",
    style: {
      fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif',
      fontSize: 26,
      fontWeight: 500,
      letterSpacing: 0.4,
      color: "#e8f1f0",
      opacity: 100,
      textAlign: "left"
    },
    props: {
      choiceListId: "choice-dialog-list",
      hoverColor: "#f5fffd",
      pressedColor: "#ffffff",
      disabledColor: "rgba(190, 205, 203, 0.38)",
      lineHeight: 1.45
    }
  }
], rr = {
  version: We,
  name: De,
  canvas: Ge,
  elements: je
}, ar = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Ge,
  default: rr,
  elements: je,
  name: De,
  version: We
}, Symbol.toStringTag, { value: "Module" })), Ve = 2, He = "对话框", Ye = {
  width: 1920,
  height: 1080
}, Ne = [
  {
    id: "dialogue-backdrop",
    refId: "dialogue-backdrop",
    type: "dialogue-backdrop",
    name: "舞台遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "#000000",
      opacity: 0
    },
    props: {}
  },
  {
    id: "dialogue-frame",
    refId: "dialogue-frame",
    type: "dialogue-frame",
    name: "框体背景",
    rect: {
      x: 0,
      y: 880,
      w: 1920,
      h: 200
    },
    anchor: "tl",
    style: {
      fill: "transparent",
      borderColor: "transparent",
      borderWidth: 0,
      radius: 0,
      opacity: 100
    },
    props: {
      runtimeOverride: !0,
      backgroundImage: "",
      backgroundImageFit: "stretch",
      backgroundImagePosition: "center",
      backgroundImageRepeat: "no-repeat",
      linearGradient: {
        enabled: !0,
        angle: 0,
        startColor: "rgba(0,0,0,0.75)",
        endColor: "rgba(0,0,0,0.3)"
      },
      frameDecoration: {
        borderTop: "1px solid rgba(255,255,255,0.12)",
        borderRight: "",
        borderBottom: "",
        borderLeft: "",
        borderRadius: "",
        boxShadow: ""
      }
    }
  },
  {
    id: "dialogue-text",
    refId: "dialogue-text",
    type: "dialogue-text",
    name: "对白文本",
    rect: {
      x: 200,
      y: 900,
      w: 1520,
      h: 180
    },
    anchor: "tl",
    style: {
      fontFamily: "'Source Han Sans', 'PingFang SC', sans-serif",
      fontSize: 30,
      fontWeight: 500,
      color: "#f3ede2",
      letterSpacing: 1.2,
      textAlign: "left",
      opacity: 100
    },
    props: {
      lineHeight: 1.75,
      textShadows: [
        {
          offsetX: 0,
          offsetY: 0,
          blur: 1.5,
          color: "rgba(0,0,0,0.95)"
        },
        {
          offsetX: 0,
          offsetY: 0,
          blur: 3,
          color: "rgba(0,0,0,0.7)"
        },
        {
          offsetX: 1,
          offsetY: 2,
          blur: 4,
          color: "rgba(0,0,0,0.6)"
        }
      ],
      previewText: `有些故事，会从一个看似普通的夜晚开始。
而我们，刚好站在它的入口。`
    }
  },
  {
    id: "dialogue-name",
    refId: "dialogue-name",
    type: "dialogue-name",
    name: "角色名",
    rect: {
      x: 200,
      y: 840,
      w: 384,
      h: 40
    },
    anchor: "tl",
    style: {
      fontFamily: "'Source Han Sans', 'PingFang SC', sans-serif",
      fontSize: 34,
      fontWeight: 600,
      color: "#ffd88a",
      fill: "transparent",
      borderColor: "transparent",
      borderWidth: 0,
      radius: 0,
      letterSpacing: 1.36,
      textAlign: "left",
      opacity: 100
    },
    props: {
      backgroundImage: "",
      backgroundImageFit: "stretch",
      backgroundImagePosition: "center",
      backgroundImageRepeat: "no-repeat",
      linearGradient: {
        enabled: !1,
        angle: 180,
        startColor: "transparent",
        endColor: "transparent"
      },
      frameDecoration: {
        borderTop: "",
        borderRight: "",
        borderBottom: "",
        borderLeft: "",
        borderRadius: "",
        boxShadow: ""
      },
      lineHeight: 1.5,
      textShadows: [
        {
          offsetX: 0,
          offsetY: 0,
          blur: 1.5,
          color: "rgba(0,0,0,0.95)"
        },
        {
          offsetX: 0,
          offsetY: 0,
          blur: 3,
          color: "rgba(0,0,0,0.7)"
        },
        {
          offsetX: 1,
          offsetY: 2,
          blur: 4,
          color: "rgba(0,0,0,0.6)"
        }
      ],
      previewName: "小满"
    }
  },
  {
    id: "dialogue-wait-cursor",
    refId: "dialogue-wait-cursor",
    type: "dialogue-wait-cursor",
    name: "等待提示",
    rect: {
      x: 1546.4,
      y: 965.6,
      w: 28,
      h: 28
    },
    anchor: "tl",
    style: {
      color: "#ffffff",
      opacity: 100
    },
    props: {
      fixedDefaultRect: {
        x: 1546.4,
        y: 965.6,
        w: 28,
        h: 28
      },
      source: "legacy",
      imageAsset: "",
      shape: "diamond",
      accentColor: "#ff3d00",
      animation: "rotate",
      durationMs: 1e3
    }
  }
], Ue = {
  text_speed: 30
}, or = {
  version: Ve,
  name: He,
  canvas: Ye,
  elements: Ne,
  dialogueBehavior: Ue
}, nr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Ye,
  default: or,
  dialogueBehavior: Ue,
  elements: Ne,
  name: He,
  version: Ve
}, Symbol.toStringTag, { value: "Module" })), Je = 2, qe = "鉴赏界面", Xe = {
  width: 1920,
  height: 1080
}, Ke = {
  enter: {
    preset: "fade",
    durationMs: 320,
    delayMs: 0
  },
  exit: {
    preset: "fade",
    durationMs: 240,
    delayMs: 0
  }
}, Qe = [
  {
    id: "mask",
    type: "rect",
    name: "遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "rgba(7, 10, 8, 0.94)",
      radius: 0,
      backdropBlur: 28,
      opacity: 100,
      customCss: "background-image: radial-gradient(ellipse 70% 65% at 72% -5%, rgba(171,111,36,0.19), transparent 60%), radial-gradient(ellipse 55% 50% at 0% 100%, rgba(70,88,58,0.2), transparent 68%), repeating-linear-gradient(0deg, rgba(226,221,191,0.018) 0 1px, transparent 1px 5px), linear-gradient(135deg, rgba(21,28,21,0.98), rgba(5,8,6,0.98));"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 420,
        delayMs: 0
      },
      exit: {
        preset: "fade",
        durationMs: 220,
        delayMs: 80
      }
    }
  },
  {
    id: "grid-overlay",
    type: "rect",
    name: "装饰_坐标网格",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "transparent",
      radius: 0,
      opacity: 100,
      customCss: "background-image: linear-gradient(rgba(227,166,75,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(227,166,75,0.025) 1px, transparent 1px); background-size: 64px 64px; mask-image: linear-gradient(to bottom, black, transparent 78%);"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 520,
        delayMs: 40
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 40
      }
    }
  },
  {
    id: "eyebrow",
    type: "text",
    name: "文字_档案编号",
    rect: {
      x: 104,
      y: 72,
      w: 680,
      h: 24
    },
    anchor: "tl",
    style: {
      fontSize: 13,
      color: "#e3a64b",
      letterSpacing: 5,
      fontWeight: 700,
      fontFamily: '"JetBrains Mono", "SF Mono", "Menlo", monospace',
      opacity: 100,
      customCss: "text-transform: uppercase; text-shadow: 0 0 14px rgba(227,166,75,0.25);"
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 360,
        delayMs: 70
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 40
      }
    },
    props: {
      text: "ARCHIVE 03 / RECOVERED MATERIALS"
    }
  },
  {
    id: "title",
    type: "text",
    name: "文字_鉴赏档案库",
    rect: {
      x: 100,
      y: 102,
      w: 820,
      h: 72
    },
    anchor: "tl",
    style: {
      fontSize: 50,
      color: "#e7e7da",
      letterSpacing: 2,
      fontWeight: 760,
      fontFamily: '"M PLUS Rounded 1c", "PingFang SC", "Microsoft YaHei", sans-serif',
      opacity: 100,
      customCss: "text-shadow: 0 4px 26px rgba(0,0,0,0.6);"
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 440,
        delayMs: 105
      },
      exit: {
        preset: "sink",
        durationMs: 200,
        delayMs: 20
      }
    },
    props: {
      text: "鉴赏档案库"
    }
  },
  {
    id: "status",
    type: "text",
    name: "文字_终端状态",
    rect: {
      x: 1270,
      y: 86,
      w: 470,
      h: 56
    },
    anchor: "tr",
    style: {
      fontSize: 11,
      color: "rgba(215,218,202,0.52)",
      letterSpacing: 3,
      textAlign: "right",
      fontFamily: '"JetBrains Mono", "SF Mono", monospace',
      opacity: 100,
      customCss: "line-height: 1.8;"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 380,
        delayMs: 170
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 0
      }
    },
    props: {
      text: `TERMINAL ONLINE  ●
CLEARANCE / SURVIVOR`
    }
  },
  {
    id: "close-btn",
    type: "button",
    name: "按钮_关闭当前界面",
    rect: {
      x: 1760,
      y: 84,
      w: 52,
      h: 52
    },
    anchor: "tr",
    style: {
      fontSize: 21,
      color: "#e3a64b",
      fill: "rgba(227,166,75,0.055)",
      borderColor: "rgba(227,166,75,0.32)",
      borderWidth: 1,
      radius: 4,
      opacity: 100,
      customCss: "box-shadow: inset 0 0 0 3px rgba(7,10,8,0.8), 0 8px 24px rgba(0,0,0,0.4); transition: background .16s, border-color .16s, transform .16s; &:hover { background: rgba(227,166,75,0.14); border-color: rgba(227,166,75,0.75); transform: rotate(90deg); }"
    },
    animation: {
      enter: {
        preset: "scale",
        durationMs: 300,
        delayMs: 190
      },
      exit: {
        preset: "shrink",
        durationMs: 160,
        delayMs: 0
      }
    },
    props: {
      text: "×"
    },
    events: {
      onClick: {
        type: "ui.close"
      }
    }
  },
  {
    id: "gallery-tabs",
    type: "tabs",
    name: "页签_CG音乐片段",
    rect: {
      x: 100,
      y: 190,
      w: 1040,
      h: 64
    },
    anchor: "t",
    style: {
      fontSize: 17,
      color: "#f0eadb",
      borderColor: "#e3a64b",
      letterSpacing: 3,
      radius: 0,
      opacity: 100,
      customCss: "& [data-visual-ui-tabs-bar] { border-bottom-color: rgba(227,166,75,0.18) !important; }"
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 180
      },
      exit: {
        preset: "fade",
        durationMs: 180,
        delayMs: 20
      }
    },
    props: {
      tabs: [
        "影像档案",
        "音频信号",
        "剧情记录"
      ],
      activeIndex: 0,
      inactiveColor: "rgba(240,234,219,0.55)",
      gap: 6
    }
  },
  {
    id: "tab-hint",
    type: "text",
    name: "文字_页签提示",
    rect: {
      x: 1260,
      y: 211,
      w: 550,
      h: 28
    },
    anchor: "tr",
    style: {
      fontSize: 10,
      color: "rgba(209,213,197,0.4)",
      letterSpacing: 3,
      textAlign: "right",
      fontFamily: '"JetBrains Mono", monospace',
      opacity: 100
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 240
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 0
      }
    },
    props: {
      text: "SELECT ARCHIVE TYPE / 点击页签切换鉴赏模式"
    }
  },
  {
    id: "cg-gallery",
    type: "cg-gallery",
    name: "智能组件_CG鉴赏",
    rect: {
      x: 100,
      y: 286,
      w: 1712,
      h: 680
    },
    anchor: "c",
    style: {
      radius: 6,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 520,
        delayMs: 240
      },
      exit: {
        preset: "sink",
        durationMs: 240,
        delayMs: 0
      }
    },
    props: {
      sharedSource: "ext:avg.internal.default-shell.unlockedShared",
      slotSource: "ext:avg.internal.default-shell.unlockedSlot",
      cols: 4,
      rows: 2,
      gap: 20,
      emptyText: "尚未回收任何影像档案",
      accentColor: "#e3a64b"
    },
    tab: {
      of: "gallery-tabs",
      index: 0
    }
  },
  {
    id: "music-gallery",
    type: "music-gallery",
    name: "智能组件_音乐鉴赏",
    rect: {
      x: 100,
      y: 286,
      w: 1712,
      h: 680
    },
    anchor: "c",
    style: {
      radius: 6,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 520,
        delayMs: 240
      },
      exit: {
        preset: "sink",
        durationMs: 240,
        delayMs: 0
      }
    },
    props: {
      sharedSource: "ext:avg.internal.default-shell.unlockedMusicShared",
      slotSource: "ext:avg.internal.default-shell.unlockedMusicSlot",
      emptyText: "尚未截获任何音频信号",
      accentColor: "#e3a64b",
      showArtist: !0,
      showDescription: !0
    },
    tab: {
      of: "gallery-tabs",
      index: 1
    }
  },
  {
    id: "fragment-gallery",
    type: "fragment-gallery",
    name: "智能组件_片段鉴赏",
    rect: {
      x: 100,
      y: 286,
      w: 1712,
      h: 680
    },
    anchor: "c",
    style: {
      radius: 6,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 520,
        delayMs: 240
      },
      exit: {
        preset: "sink",
        durationMs: 240,
        delayMs: 0
      }
    },
    props: {
      sharedSource: "ext:avg.internal.default-shell.unlockedFragmentsShared",
      slotSource: "ext:avg.internal.default-shell.unlockedFragmentsSlot",
      cols: 3,
      rows: 2,
      gap: 20,
      emptyText: "尚未解密任何剧情记录",
      accentColor: "#e3a64b",
      showDescription: !0
    },
    tab: {
      of: "gallery-tabs",
      index: 2
    }
  },
  {
    id: "footer-left",
    type: "text",
    name: "文字_底部操作提示",
    rect: {
      x: 102,
      y: 1006,
      w: 680,
      h: 22
    },
    anchor: "bl",
    style: {
      fontSize: 10,
      color: "rgba(211,215,200,0.38)",
      letterSpacing: 2,
      fontFamily: '"JetBrains Mono", monospace',
      opacity: 100
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 360
      },
      exit: {
        preset: "fade",
        durationMs: 120,
        delayMs: 0
      }
    },
    props: {
      text: "ESC / MIDDLE CLICK  返回上一级"
    }
  },
  {
    id: "footer-right",
    type: "text",
    name: "文字_档案权限",
    rect: {
      x: 1230,
      y: 1006,
      w: 580,
      h: 22
    },
    anchor: "br",
    style: {
      fontSize: 10,
      color: "rgba(227,166,75,0.46)",
      letterSpacing: 3,
      textAlign: "right",
      fontFamily: '"JetBrains Mono", monospace',
      opacity: 100
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 390
      },
      exit: {
        preset: "fade",
        durationMs: 120,
        delayMs: 0
      }
    },
    props: {
      text: "PROPERTY OF SHELTER NETWORK / LEVEL 03"
    }
  }
], sr = {
  version: Je,
  name: qe,
  canvas: Xe,
  transition: Ke,
  elements: Qe
}, ir = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Xe,
  default: sr,
  elements: Qe,
  name: qe,
  transition: Ke,
  version: Je
}, Symbol.toStringTag, { value: "Module" })), Ze = 1, et = "历史记录", tt = {
  width: 1920,
  height: 1080
}, rt = {
  exit: {
    preset: "fade",
    durationMs: 280,
    delayMs: 0
  }
}, at = [
  {
    id: "mask",
    type: "rect",
    name: "遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "rgba(8, 13, 20, 0.88)",
      radius: 0,
      backdropBlur: 28,
      opacity: 100,
      customCss: "background-image: radial-gradient(ellipse 110% 85% at 18% 0%, rgba(40,70,100,0.36), transparent 58%), linear-gradient(115deg, rgba(127,212,200,0.025), transparent 45%);"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 420,
        delayMs: 0
      },
      exit: {
        preset: "fade",
        durationMs: 260,
        delayMs: 80
      }
    }
  },
  {
    id: "eyebrow",
    type: "text",
    name: "文字_Narrative_Log",
    rect: {
      x: 120,
      y: 96,
      w: 560,
      h: 24
    },
    anchor: "tl",
    style: {
      fontSize: 15,
      color: "#7fd4c8",
      letterSpacing: 5,
      fontFamily: '"JetBrains Mono", "SF Mono", "Menlo", monospace',
      opacity: 100,
      customCss: "text-transform: uppercase; text-shadow: 0 0 12px rgba(127,212,200,0.4);"
    },
    props: {
      text: "Narrative Log"
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 360,
        delayMs: 80
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 60
      }
    }
  },
  {
    id: "title",
    type: "text",
    name: "文字_历史记录",
    rect: {
      x: 118,
      y: 122,
      w: 800,
      h: 80
    },
    anchor: "tl",
    style: {
      fontSize: 56,
      color: "#e8edf2",
      letterSpacing: 2,
      fontFamily: '"M PLUS Rounded 1c", "Plus Jakarta Sans", "PingFang SC", "Microsoft YaHei", sans-serif',
      opacity: 100
    },
    props: {
      text: "历史记录"
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 460,
        delayMs: 120
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 40
      }
    }
  },
  {
    id: "title-accent",
    type: "rect",
    name: "玉青短横线",
    rect: {
      x: 120,
      y: 212,
      w: 72,
      h: 4
    },
    anchor: "tl",
    style: {
      fill: "#7fd4c8",
      radius: 999,
      opacity: 100,
      customCss: "background-image: linear-gradient(90deg, #7fd4c8, #5eb8d4); box-shadow: 0 0 14px rgba(94,184,212,0.5);"
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 190
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 20
      }
    }
  },
  {
    id: "hint",
    type: "text",
    name: "文字_回看说明",
    rect: {
      x: 1320,
      y: 172,
      w: 360,
      h: 28
    },
    anchor: "tr",
    style: {
      fontSize: 14,
      color: "rgba(232,237,242,0.46)",
      letterSpacing: 2,
      textAlign: "right",
      fontFamily: '"JetBrains Mono", "SF Mono", monospace',
      opacity: 100
    },
    props: {
      text: "SCROLL TO REVIEW  ·  ▶ REPLAY"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 360,
        delayMs: 220
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 0
      }
    }
  },
  {
    id: "close-btn",
    type: "button",
    name: "按钮_关闭当前界面",
    rect: {
      x: 1748,
      y: 118,
      w: 52,
      h: 52
    },
    anchor: "tr",
    style: {
      fontSize: 22,
      color: "#dce8f2",
      fill: "rgba(120, 150, 180, 0.06)",
      borderColor: "rgba(150, 180, 210, 0.14)",
      borderWidth: 1,
      radius: 12,
      backdropBlur: 10,
      opacity: 100,
      customCss: "box-shadow: inset 0 1px 0 rgba(200,225,245,0.06), 0 4px 14px rgba(4,10,18,0.4); transition: transform 180ms cubic-bezier(0.22,1,0.36,1), background 180ms, border-color 180ms, box-shadow 180ms; &:hover { background: rgba(127,212,200,0.12); border-color: rgba(127,212,200,0.55); box-shadow: 0 0 22px rgba(94,184,212,0.3); transform: rotate(90deg); }"
    },
    props: {
      text: "✕"
    },
    events: {
      onClick: {
        type: "ui.close"
      }
    },
    animation: {
      enter: {
        preset: "scale",
        durationMs: 320,
        delayMs: 200
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 0
      }
    }
  },
  {
    id: "history-list",
    type: "history-list",
    name: "历史记录_对话",
    rect: {
      x: 300,
      y: 264,
      w: 1320,
      h: 718
    },
    anchor: "c",
    style: {
      fontSize: 22,
      color: "#e8edf2",
      fill: "rgba(9, 16, 24, 0.58)",
      borderColor: "rgba(127, 212, 200, 0.22)",
      borderWidth: 1,
      radius: 18,
      letterSpacing: 0.6,
      opacity: 100,
      customCss: "filter: drop-shadow(0 26px 68px rgba(0,0,0,0.26));"
    },
    props: {
      maxEntries: 200,
      gap: 12,
      showSpeaker: !0,
      showVoiceButton: !0,
      showTimeline: !0,
      emptyText: "还没有可以回看的对话",
      accentColor: "#7fd4c8"
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 540,
        delayMs: 230
      },
      exit: {
        preset: "sink",
        durationMs: 260,
        delayMs: 0
      }
    }
  }
], lr = {
  version: Ze,
  name: et,
  canvas: tt,
  transition: rt,
  elements: at
}, cr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: tt,
  default: lr,
  elements: at,
  name: et,
  transition: rt,
  version: Ze
}, Symbol.toStringTag, { value: "Module" })), ot = 1, nt = "变量输入对话框", st = {
  width: 1920,
  height: 1080
}, it = [
  {
    id: "input-dialog-mask",
    type: "rect",
    name: "遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "rgba(3, 8, 13, 0.66)",
      radius: 0,
      backdropBlur: 16,
      opacity: 100,
      customCss: "background-image: radial-gradient(ellipse 70% 70% at 50% 42%, rgba(46,90,96,0.18), transparent 68%);"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 300,
        delayMs: 0
      },
      exit: {
        preset: "fade",
        durationMs: 220,
        delayMs: 60
      }
    }
  },
  {
    id: "input-dialog-standard",
    refId: "input-dialog",
    type: "input-dialog",
    name: "输入对话框_玩家姓名",
    rect: {
      x: 530,
      y: 300,
      w: 860,
      h: 480
    },
    anchor: "c",
    style: {
      fontSize: 24,
      color: "#f4f8f7",
      fill: "rgba(9, 18, 27, 0.96)",
      borderColor: "#7fd4c8",
      borderWidth: 1,
      radius: 18,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "scale",
        durationMs: 380,
        delayMs: 70
      },
      exit: {
        preset: "shrink",
        durationMs: 220,
        delayMs: 0
      }
    },
    props: {
      variable: "playerName",
      valueType: "string",
      title: "请告诉我你的名字",
      description: "这个名字会在接下来的故事中使用。",
      label: "玩家姓名",
      showLabel: !0,
      placeholder: "输入名字",
      defaultValue: "",
      confirmText: "确认",
      requiredText: "请输入名字后再继续",
      required: !0,
      minLength: 0,
      maxLength: 20,
      step: 1,
      dismissible: !1
    }
  }
], dr = {
  version: ot,
  name: nt,
  canvas: st,
  elements: it
}, pr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: st,
  default: dr,
  elements: it,
  name: nt,
  version: ot
}, Symbol.toStringTag, { value: "Module" })), lt = 2, ct = "加载界面", dt = {
  width: 1920,
  height: 1080
}, pt = [
  {
    id: "loading-background",
    type: "rect",
    name: "加载背景",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "tl",
    style: {
      fill: "rgba(7, 16, 24, 0.96)",
      opacity: 100
    },
    props: {},
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 0
      },
      exit: {
        preset: "fade",
        durationMs: 200,
        delayMs: 20
      }
    }
  },
  {
    id: "loading-title",
    type: "text",
    name: "加载提示",
    rect: {
      x: 600,
      y: 476,
      w: 720,
      h: 64
    },
    anchor: "c",
    style: {
      fontSize: 28,
      fontWeight: 500,
      color: "#e8f1f0",
      textAlign: "center",
      opacity: 100
    },
    props: {
      text: "正在加载资源…"
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 320,
        delayMs: 40,
        distancePx: 8
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    }
  },
  {
    id: "loading-progress",
    type: "loading-progress",
    name: "加载进度",
    rect: {
      x: 800,
      y: 540,
      w: 320,
      h: 48
    },
    anchor: "c",
    style: {
      color: "#e8f1f0",
      fontSize: 20,
      radius: 2
    },
    props: {
      showPercentage: !0,
      trackHeight: 4,
      trackColor: "rgba(127,212,200,0.2)",
      fillColor: "#7fd4c8",
      previewPercentage: 50
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 320,
        delayMs: 70,
        distancePx: 8
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    }
  }
], ur = {
  version: lt,
  name: ct,
  canvas: dt,
  elements: pt
}, fr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: dt,
  default: ur,
  elements: pt,
  name: ct,
  version: lt
}, Symbol.toStringTag, { value: "Module" })), ut = 1, ft = "标准消息框", gt = {
  width: 1920,
  height: 1080
}, yt = [
  {
    id: "message-box-mask",
    type: "rect",
    name: "遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "rgba(3, 8, 13, 0.66)",
      radius: 0,
      backdropBlur: 16,
      opacity: 100,
      customCss: "background-image: radial-gradient(ellipse 70% 70% at 50% 42%, rgba(46,90,96,0.18), transparent 68%);"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 300,
        delayMs: 0
      },
      exit: {
        preset: "fade",
        durationMs: 220,
        delayMs: 60
      }
    }
  },
  {
    id: "message-box-standard",
    refId: "message-box",
    type: "message-box",
    name: "消息框_提示",
    rect: {
      x: 560,
      y: 340,
      w: 800,
      h: 400
    },
    anchor: "c",
    style: {
      fontSize: 24,
      color: "#f4f8f7",
      fill: "rgba(9, 18, 27, 0.96)",
      borderColor: "#7fd4c8",
      borderWidth: 1,
      radius: 18,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 380,
        delayMs: 70
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    props: {
      mode: "alert",
      title: "提示",
      message: "这里显示需要告诉玩家的消息。",
      confirmText: "知道了",
      cancelText: "取消",
      tone: "info",
      dismissible: !0
    }
  }
], gr = {
  version: ut,
  name: ft,
  canvas: gt,
  elements: yt
}, yr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: gt,
  default: gr,
  elements: yt,
  name: ft,
  version: ut
}, Symbol.toStringTag, { value: "Module" })), mt = 2, bt = "段落 · 电影留白", ht = {
  width: 1920,
  height: 1080
}, xt = [
  {
    id: "background-mask",
    refId: "background-mask",
    type: "background-mask",
    name: "背景遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "#05070d",
      opacity: 66
    }
  },
  {
    id: "paragraph",
    refId: "paragraph",
    type: "paragraph",
    name: "整屏段落",
    rect: {
      x: 400,
      y: 94,
      w: 1120,
      h: 892
    },
    anchor: "t",
    style: {
      fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif",
      fontSize: 31,
      fontWeight: 500,
      color: "#f7f3ec",
      fill: "transparent",
      borderColor: "transparent",
      borderWidth: 0,
      radius: 0,
      backdropBlur: 0,
      letterSpacing: 1.6,
      textAlign: "left",
      opacity: 100
    },
    props: {
      gap: 32,
      lineHeight: 1.82,
      inactiveColor: "#cbc8c2",
      readBehavior: {
        mode: "dim",
        followMode: "overflow"
      },
      readStyle: {
        color: "#cbc8c2",
        opacity: 62,
        transform: {
          y: -4,
          scale: 100
        },
        transition: {
          preset: "fade-up",
          durationMs: 240,
          delayMs: 0,
          easing: "soft"
        }
      },
      textPadding: {
        top: 48,
        right: 56,
        bottom: 48,
        left: 56
      },
      backgroundImage: "",
      backgroundImageFit: "cover",
      backgroundImagePosition: "center",
      backgroundImageRepeat: "no-repeat",
      linearGradient: {
        enabled: !1,
        angle: 180,
        startColor: "transparent",
        endColor: "transparent"
      },
      frameDecoration: {
        borderTop: "",
        borderRight: "",
        borderBottom: "",
        borderLeft: "",
        borderRadius: "",
        boxShadow: ""
      },
      textShadows: [
        {
          offsetX: 0,
          offsetY: 0,
          blur: 3,
          color: "rgba(0, 0, 0, 0.95)"
        },
        {
          offsetX: 0,
          offsetY: 2,
          blur: 14,
          color: "rgba(0, 0, 0, 0.85)"
        }
      ],
      previewParagraphs: [
        "银幕暗下去以后，远处的海潮才重新有了声音。",
        "我沿着那道微光向前，仿佛正走进故事尚未写完的部分。",
        "直到她在身后叫住我，所有沉默才有了方向。"
      ]
    }
  }
], mr = {
  version: mt,
  name: bt,
  canvas: ht,
  elements: xt
}, br = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: ht,
  default: mr,
  elements: xt,
  name: bt,
  version: mt
}, Symbol.toStringTag, { value: "Module" })), vt = 2, St = "段落 · 暮色手账", Mt = {
  width: 1920,
  height: 1080
}, wt = [
  {
    id: "background-mask",
    refId: "background-mask",
    type: "background-mask",
    name: "背景遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "#241618",
      opacity: 42
    }
  },
  {
    id: "paragraph",
    refId: "paragraph",
    type: "paragraph",
    name: "整屏段落",
    rect: {
      x: 336,
      y: 72,
      w: 1248,
      h: 936
    },
    anchor: "t",
    style: {
      fontFamily: "'Kaiti SC', STKaiti, KaiTi, 'Songti SC', serif",
      fontSize: 30,
      fontWeight: 400,
      color: "#fff8ef",
      fill: "rgba(68, 43, 39, 0.88)",
      borderColor: "rgba(255, 225, 205, 0.22)",
      borderWidth: 1,
      radius: 32,
      backdropBlur: 12,
      letterSpacing: 1.2,
      textAlign: "left",
      opacity: 100
    },
    props: {
      gap: 30,
      lineHeight: 1.82,
      inactiveColor: "#dcc6b9",
      readBehavior: {
        mode: "dim",
        followMode: "overflow"
      },
      readStyle: {
        color: "#dcc6b9",
        opacity: 74,
        filter: {
          blur: 0.3,
          grayscale: 4,
          brightness: 96
        },
        transform: {
          y: -2,
          scale: 99
        },
        transition: {
          preset: "settle",
          durationMs: 260,
          delayMs: 0,
          easing: "soft"
        }
      },
      textPadding: {
        top: 64,
        right: 72,
        bottom: 64,
        left: 72
      },
      backgroundImage: "",
      backgroundImageFit: "cover",
      backgroundImagePosition: "center",
      backgroundImageRepeat: "no-repeat",
      linearGradient: {
        enabled: !0,
        angle: 150,
        startColor: "rgba(92, 57, 50, 0.92)",
        endColor: "rgba(49, 33, 39, 0.90)"
      },
      frameDecoration: {
        borderTop: "",
        borderRight: "",
        borderBottom: "",
        borderLeft: "",
        borderRadius: "",
        boxShadow: "0 24px 64px rgba(42, 20, 18, 0.32), inset 0 1px 0 rgba(255, 249, 241, 0.12)"
      },
      textShadows: [
        {
          offsetX: 0,
          offsetY: 2,
          blur: 7,
          color: "rgba(45, 24, 20, 0.55)"
        }
      ],
      previewParagraphs: [
        "傍晚的风把窗帘吹得鼓起来，也把厨房里的甜香送到了书桌边。",
        "她在便签背面画了一朵歪歪扭扭的花，然后认真地写下明天见。",
        "门铃响起时，那张便签还被晚风轻轻压在杯沿下。"
      ]
    }
  }
], hr = {
  version: vt,
  name: St,
  canvas: Mt,
  elements: wt
}, xr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Mt,
  default: hr,
  elements: wt,
  name: St,
  version: vt
}, Symbol.toStringTag, { value: "Module" })), kt = 2, _t = "段落 · 书页叙事", Ct = {
  width: 1920,
  height: 1080
}, $t = [
  {
    id: "background-mask",
    refId: "background-mask",
    type: "background-mask",
    name: "背景遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "#1a1410",
      opacity: 36
    }
  },
  {
    id: "paragraph",
    refId: "paragraph",
    type: "paragraph",
    name: "整屏段落",
    rect: {
      x: 320,
      y: 64,
      w: 1280,
      h: 952
    },
    anchor: "t",
    style: {
      fontFamily: "'Songti SC', STSong, SimSun, serif",
      fontSize: 29,
      fontWeight: 400,
      color: "#342b24",
      fill: "rgba(250, 244, 230, 0.96)",
      borderColor: "#d0b98f",
      borderWidth: 1,
      radius: 8,
      backdropBlur: 0,
      letterSpacing: 1.4,
      textAlign: "left",
      opacity: 100
    },
    props: {
      gap: 30,
      lineHeight: 1.9,
      inactiveColor: "#746659",
      readBehavior: {
        mode: "dim",
        followMode: "overflow"
      },
      readStyle: {
        color: "#746659",
        opacity: 82,
        filter: {
          grayscale: 8,
          brightness: 94
        },
        transform: {
          y: 1,
          scale: 99.5
        },
        transition: {
          preset: "settle",
          durationMs: 260,
          delayMs: 0,
          easing: "soft"
        }
      },
      textPadding: {
        top: 68,
        right: 88,
        bottom: 68,
        left: 88
      },
      backgroundImage: "",
      backgroundImageFit: "cover",
      backgroundImagePosition: "center",
      backgroundImageRepeat: "no-repeat",
      linearGradient: {
        enabled: !0,
        angle: 165,
        startColor: "rgba(255, 251, 240, 0.98)",
        endColor: "rgba(237, 224, 200, 0.96)"
      },
      frameDecoration: {
        borderTop: "",
        borderRight: "",
        borderBottom: "",
        borderLeft: "",
        borderRadius: "",
        boxShadow: "0 20px 60px rgba(20, 12, 6, 0.34), inset 0 0 42px rgba(130, 92, 48, 0.10)"
      },
      textShadows: [],
      previewParagraphs: [
        "信纸在窗边压了一夜，边角沾着一点潮湿的月色。",
        "那些没有寄出的句子，如今读来，竟比当时更接近答案。",
        "我翻到最后一页，才发现答案一直藏在落款旁。"
      ]
    }
  }
], vr = {
  version: kt,
  name: _t,
  canvas: Ct,
  elements: $t
}, Sr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Ct,
  default: vr,
  elements: $t,
  name: _t,
  version: kt
}, Symbol.toStringTag, { value: "Module" })), It = 2, Ot = "段落 · 冷光档案", Ft = {
  width: 1920,
  height: 1080
}, Tt = [
  {
    id: "background-mask",
    refId: "background-mask",
    type: "background-mask",
    name: "背景遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "#041224",
      opacity: 58
    }
  },
  {
    id: "paragraph",
    refId: "paragraph",
    type: "paragraph",
    name: "整屏段落",
    rect: {
      x: 320,
      y: 72,
      w: 1280,
      h: 936
    },
    anchor: "t",
    style: {
      fontFamily: "'PingFang SC', 'Microsoft YaHei', Arial, sans-serif",
      fontSize: 29,
      fontWeight: 500,
      color: "#eaf7ff",
      fill: "rgba(4, 12, 24, 0.90)",
      borderColor: "rgba(91, 207, 255, 0.18)",
      borderWidth: 1,
      radius: 4,
      backdropBlur: 8,
      letterSpacing: 0.6,
      textAlign: "left",
      opacity: 100
    },
    props: {
      gap: 24,
      lineHeight: 1.68,
      inactiveColor: "#9fb9c8",
      readBehavior: {
        mode: "dim",
        followMode: "overflow"
      },
      readStyle: {
        color: "#9fb9c8",
        opacity: 58,
        filter: {
          grayscale: 18,
          brightness: 84
        },
        transform: {
          x: -4,
          scale: 100
        },
        transition: {
          preset: "settle",
          durationMs: 200,
          delayMs: 0,
          easing: "ease-out"
        }
      },
      textPadding: {
        top: 52,
        right: 68,
        bottom: 52,
        left: 68
      },
      backgroundImage: "",
      backgroundImageFit: "cover",
      backgroundImagePosition: "center",
      backgroundImageRepeat: "no-repeat",
      linearGradient: {
        enabled: !0,
        angle: 180,
        startColor: "rgba(7, 26, 45, 0.95)",
        endColor: "rgba(2, 8, 18, 0.94)"
      },
      frameDecoration: {
        borderTop: "1px solid rgba(91, 207, 255, 0.18)",
        borderRight: "1px solid rgba(91, 207, 255, 0.18)",
        borderBottom: "1px solid rgba(91, 207, 255, 0.18)",
        borderLeft: "3px solid rgba(91, 207, 255, 0.85)",
        borderRadius: "4px",
        boxShadow: "0 0 30px rgba(67, 181, 255, 0.16), inset 0 0 40px rgba(0, 97, 156, 0.08)"
      },
      textShadows: [
        {
          offsetX: 0,
          offsetY: 1,
          blur: 2,
          color: "rgba(0, 0, 0, 0.85)"
        },
        {
          offsetX: 0,
          offsetY: 0,
          blur: 8,
          color: "rgba(81, 194, 255, 0.22)"
        }
      ],
      previewParagraphs: [
        "记录编号 07：城区照明在凌晨三点十七分同时熄灭。",
        "唯一仍在运转的终端，反复显示着同一句尚未解密的留言。",
        "我按下确认键，冷光里终于浮出了一个名字。"
      ]
    }
  }
], Mr = {
  version: It,
  name: Ot,
  canvas: Ft,
  elements: Tt
}, wr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Ft,
  default: Mr,
  elements: Tt,
  name: Ot,
  version: It
}, Symbol.toStringTag, { value: "Module" })), Pt = 2, Lt = "段落", Rt = {
  width: 1920,
  height: 1080
}, zt = [
  {
    id: "background-mask",
    refId: "background-mask",
    type: "background-mask",
    name: "背景遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "#000000",
      opacity: 70
    }
  },
  {
    id: "paragraph",
    refId: "paragraph",
    type: "paragraph",
    name: "整屏段落",
    rect: {
      x: 384,
      y: 80,
      w: 1152,
      h: 1e3
    },
    anchor: "t",
    style: {
      fontSize: 28,
      fontWeight: 400,
      color: "#ffffff",
      fill: "transparent",
      borderColor: "transparent",
      borderWidth: 0,
      radius: 0,
      backdropBlur: 0,
      letterSpacing: 0,
      textAlign: "left",
      opacity: 100
    },
    props: {
      layoutMode: "native-fluid",
      gap: 30,
      inactiveColor: "#808080",
      textPadding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      },
      backgroundImage: "",
      backgroundImageFit: "cover",
      backgroundImagePosition: "center",
      backgroundImageRepeat: "no-repeat",
      linearGradient: {
        enabled: !1,
        angle: 180,
        startColor: "transparent",
        endColor: "transparent"
      },
      frameDecoration: {
        borderTop: "",
        borderRight: "",
        borderBottom: "",
        borderLeft: "",
        borderRadius: "",
        boxShadow: ""
      },
      textShadows: [],
      previewParagraphs: [
        "有些故事，会从一个看似普通的夜晚开始。",
        "而我们，刚好站在它的入口。",
        "那一刻，远处的钟声正好响起。"
      ]
    }
  }
], kr = {
  version: Pt,
  name: Lt,
  canvas: Rt,
  elements: zt
}, _r = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Rt,
  default: kr,
  elements: zt,
  name: Lt,
  version: Pt
}, Symbol.toStringTag, { value: "Module" })), At = 1, Et = "存档读档", Bt = {
  width: 1920,
  height: 1080
}, Wt = [
  {
    id: "mask",
    type: "rect",
    name: "遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "rgba(8, 13, 20, 0.86)",
      radius: 0,
      backdropBlur: 28,
      opacity: 100,
      customCss: "background-image: radial-gradient(ellipse 120% 80% at 20% 0%, rgba(40,70,100,0.35), transparent 60%);"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 420,
        delayMs: 0
      },
      exit: {
        preset: "fade",
        durationMs: 260,
        delayMs: 100
      }
    }
  },
  {
    id: "eyebrow",
    type: "text",
    name: "文字_Save",
    rect: {
      x: 120,
      y: 96,
      w: 500,
      h: 24
    },
    anchor: "tl",
    style: {
      fontSize: 15,
      color: "#7fd4c8",
      letterSpacing: 5,
      fontFamily: '"JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace',
      opacity: 100,
      customCss: "text-transform: uppercase; text-shadow: 0 0 12px rgba(127,212,200,0.4);"
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 360,
        delayMs: 80
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 60
      }
    },
    props: {
      text: "Save / Load"
    }
  },
  {
    id: "title",
    type: "text",
    name: "文字_保存存档",
    rect: {
      x: 118,
      y: 122,
      w: 800,
      h: 80
    },
    anchor: "tl",
    style: {
      fontSize: 56,
      color: "#e8edf2",
      letterSpacing: 2,
      fontFamily: '"M PLUS Rounded 1c", "Plus Jakarta Sans", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif',
      opacity: 100
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 460,
        delayMs: 120
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 40
      }
    },
    props: {
      text: "存档 / 读档"
    }
  },
  {
    id: "title-accent",
    type: "rect",
    name: "玉青短横线",
    rect: {
      x: 120,
      y: 212,
      w: 72,
      h: 4
    },
    anchor: "tl",
    style: {
      fill: "#7fd4c8",
      radius: 999,
      opacity: 100,
      customCss: "background-image: linear-gradient(90deg, #7fd4c8, #5eb8d4); box-shadow: 0 0 14px rgba(94,184,212,0.5);"
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 190
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 20
      }
    }
  },
  {
    id: "close-btn",
    type: "button",
    name: "按钮_关闭当前界面",
    rect: {
      x: 1748,
      y: 118,
      w: 52,
      h: 52
    },
    anchor: "tr",
    style: {
      fontSize: 22,
      color: "#dce8f2",
      fill: "rgba(120, 150, 180, 0.06)",
      borderColor: "rgba(150, 180, 210, 0.14)",
      borderWidth: 1,
      radius: 12,
      backdropBlur: 10,
      opacity: 100,
      customCss: "box-shadow: inset 0 1px 0 rgba(200,225,245,0.06), 0 4px 14px rgba(4,10,18,0.4); transition: transform 180ms cubic-bezier(0.22,1,0.36,1), background 180ms, border-color 180ms, box-shadow 180ms; &:hover { background: rgba(127,212,200,0.12); border-color: rgba(127,212,200,0.55); box-shadow: 0 0 22px rgba(94,184,212,0.3); transform: rotate(90deg); }"
    },
    animation: {
      enter: {
        preset: "scale",
        durationMs: 320,
        delayMs: 200
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 0
      }
    },
    props: {
      text: "✕"
    },
    events: {
      onClick: {
        type: "ui.close"
      }
    }
  },
  {
    id: "save-grid",
    type: "save-grid",
    name: "存档格子",
    rect: {
      x: 120,
      y: 264,
      w: 1680,
      h: 720
    },
    anchor: "c",
    style: {
      radius: 16,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 520,
        delayMs: 240
      },
      exit: {
        preset: "sink",
        durationMs: 260,
        delayMs: 0
      }
    },
    props: {
      cols: 3,
      rows: 2,
      gap: 28,
      showTime: !0,
      showText: !0,
      mode: "auto",
      confirmOverwrite: !0,
      totalSlots: 30
    }
  }
], Cr = {
  version: At,
  name: Et,
  canvas: Bt,
  elements: Wt
}, $r = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Bt,
  default: Cr,
  elements: Wt,
  name: Et,
  version: At
}, Symbol.toStringTag, { value: "Module" })), Dt = 2, Gt = "系统设置", jt = {
  width: 1920,
  height: 1080
}, Vt = [
  {
    id: "mask",
    type: "rect",
    name: "遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "rgba(8, 13, 20, 0.86)",
      radius: 0,
      backdropBlur: 28,
      opacity: 100,
      customCss: "background-image: radial-gradient(ellipse 120% 80% at 20% 0%, rgba(40,70,100,0.35), transparent 60%);"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 420,
        delayMs: 0
      },
      exit: {
        preset: "fade",
        durationMs: 260,
        delayMs: 100
      }
    }
  },
  {
    id: "eyebrow",
    type: "text",
    name: "文字_Settings",
    rect: {
      x: 120,
      y: 96,
      w: 500,
      h: 24
    },
    anchor: "tl",
    style: {
      fontSize: 15,
      color: "#7fd4c8",
      letterSpacing: 5,
      fontFamily: '"JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace',
      opacity: 100,
      customCss: "text-transform: uppercase; text-shadow: 0 0 12px rgba(127,212,200,0.4);"
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 360,
        delayMs: 80
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 60
      }
    },
    props: {
      text: "Settings"
    }
  },
  {
    id: "title",
    type: "text",
    name: "文字_系统设置",
    rect: {
      x: 118,
      y: 122,
      w: 800,
      h: 80
    },
    anchor: "tl",
    style: {
      fontSize: 56,
      color: "#e8edf2",
      letterSpacing: 2,
      fontFamily: '"M PLUS Rounded 1c", "Plus Jakarta Sans", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif',
      opacity: 100
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 460,
        delayMs: 120
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 40
      }
    },
    props: {
      text: "系统设置"
    }
  },
  {
    id: "title-accent",
    type: "rect",
    name: "玉青短横线",
    rect: {
      x: 120,
      y: 212,
      w: 72,
      h: 4
    },
    anchor: "t",
    style: {
      fill: "#7fd4c8",
      radius: 999,
      opacity: 100,
      customCss: "background-image: linear-gradient(90deg, #7fd4c8, #5eb8d4); box-shadow: 0 0 14px rgba(94,184,212,0.5);"
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 190
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 20
      }
    }
  },
  {
    id: "close-btn",
    type: "button",
    name: "按钮_关闭当前界面",
    rect: {
      x: 1748,
      y: 118,
      w: 52,
      h: 52
    },
    anchor: "tr",
    style: {
      fontSize: 22,
      color: "#dce8f2",
      fill: "rgba(120, 150, 180, 0.06)",
      borderColor: "rgba(150, 180, 210, 0.14)",
      borderWidth: 1,
      radius: 10,
      backdropBlur: 10,
      opacity: 100,
      customCss: "box-shadow: inset 0 1px 0 rgba(200,225,245,0.06), 0 4px 14px rgba(4,10,18,0.4); transition: transform 180ms cubic-bezier(0.22,1,0.36,1), background 180ms, border-color 180ms, box-shadow 180ms; &:hover { background: rgba(127,212,200,0.12); border-color: rgba(127,212,200,0.55); box-shadow: 0 0 22px rgba(94,184,212,0.3); transform: rotate(90deg); }"
    },
    animation: {
      enter: {
        preset: "scale",
        durationMs: 320,
        delayMs: 200
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 0
      }
    },
    props: {
      text: "✕"
    },
    events: {
      onClick: {
        type: "ui.close"
      }
    }
  },
  {
    id: "settings-tabs",
    type: "tabs",
    name: "页签_设置分组",
    rect: {
      x: 210,
      y: 264,
      w: 1500,
      h: 40
    },
    anchor: "tl",
    style: {
      fontSize: 15,
      color: "#e8edf2",
      radius: 8,
      opacity: 100,
      fontFamily: '"Plus Jakarta Sans", "Noto Sans SC", "PingFang SC", sans-serif'
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 380,
        delayMs: 220
      },
      exit: {
        preset: "sink",
        durationMs: 200,
        delayMs: 0
      }
    },
    props: {
      tabs: [
        "音量",
        "文本与播放",
        "显示"
      ],
      activeIndex: 0,
      inactiveColor: "rgba(220,232,242,0.55)",
      gap: 8
    }
  },
  {
    id: "vol-card",
    type: "rect",
    name: "矩形_音量卡片",
    rect: {
      x: 210,
      y: 314,
      w: 1500,
      h: 316
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 340,
        delayMs: 80
      },
      exit: {
        preset: "sink",
        durationMs: 200,
        delayMs: 0
      }
    },
    style: {
      fill: "rgba(120,150,180,0.06)",
      radius: 12,
      opacity: 100
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-title",
    type: "text",
    name: "文字_音量",
    rect: {
      x: 250,
      y: 334,
      w: 200,
      h: 32
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 280,
        delayMs: 130
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 20,
      color: "#e8edf2",
      letterSpacing: 4,
      opacity: 100
    },
    props: {
      text: "音量"
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-master-label",
    type: "text",
    name: "文字_主音量",
    rect: {
      x: 250,
      y: 382,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 180
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "主音量"
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-master-slider",
    type: "slider",
    name: "滑块_主音量",
    rect: {
      x: 630,
      y: 382,
      w: 1040,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 200
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      opacity: 100
    },
    props: {
      bind: "masterVolume",
      value: 80,
      showValue: !0
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-bgm-label",
    type: "text",
    name: "文字_背景音乐",
    rect: {
      x: 250,
      y: 444,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 230
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "背景音乐"
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-bgm-slider",
    type: "slider",
    name: "滑块_背景音乐音量",
    rect: {
      x: 630,
      y: 444,
      w: 1040,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 250
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      opacity: 100
    },
    props: {
      bind: "bgmVolume",
      value: 80,
      showValue: !0
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-se-label",
    type: "text",
    name: "文字_音效",
    rect: {
      x: 250,
      y: 506,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 280
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "音效"
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-se-slider",
    type: "slider",
    name: "滑块_音效音量",
    rect: {
      x: 630,
      y: 506,
      w: 1040,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 300
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      opacity: 100
    },
    props: {
      bind: "seVolume",
      value: 80,
      showValue: !0
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-voice-label",
    type: "text",
    name: "文字_语音",
    rect: {
      x: 250,
      y: 568,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 330
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "语音"
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "vol-voice-slider",
    type: "slider",
    name: "滑块_语音音量",
    rect: {
      x: 630,
      y: 568,
      w: 1040,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 350
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      opacity: 100
    },
    props: {
      bind: "voiceVolume",
      value: 80,
      showValue: !0
    },
    tab: {
      of: "settings-tabs",
      index: 0
    }
  },
  {
    id: "text-card",
    type: "rect",
    name: "矩形_文本与播放卡片",
    rect: {
      x: 210,
      y: 314,
      w: 1500,
      h: 310
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 340,
        delayMs: 80
      },
      exit: {
        preset: "sink",
        durationMs: 200,
        delayMs: 0
      }
    },
    style: {
      fill: "rgba(120,150,180,0.06)",
      radius: 12,
      opacity: 100
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "text-title",
    type: "text",
    name: "文字_文本与播放",
    rect: {
      x: 250,
      y: 334,
      w: 240,
      h: 32
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 280,
        delayMs: 130
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 20,
      color: "#e8edf2",
      letterSpacing: 4,
      opacity: 100
    },
    props: {
      text: "文本与播放"
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "speed-label",
    type: "text",
    name: "文字_文字速度",
    rect: {
      x: 250,
      y: 380,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 180
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "文字速度"
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "speed-slider",
    type: "slider",
    name: "滑块_文字速度",
    rect: {
      x: 630,
      y: 380,
      w: 1040,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 200
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      opacity: 100
    },
    props: {
      bind: "textSpeed",
      value: 50,
      showValue: !0
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "auto-speed-label",
    type: "text",
    name: "文字_自动模式速度",
    rect: {
      x: 250,
      y: 442,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 230
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "自动模式速度"
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "auto-speed-slider",
    type: "slider",
    name: "滑块_自动模式速度",
    rect: {
      x: 630,
      y: 442,
      w: 1040,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 250
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      opacity: 100
    },
    props: {
      bind: "autoModeTextSpeed",
      value: 50,
      showValue: !0
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "skip-label",
    type: "text",
    name: "文字_跳过模式",
    rect: {
      x: 250,
      y: 504,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 280
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "跳过模式"
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "skip-select",
    type: "select",
    name: "下拉_跳过模式",
    rect: {
      x: 630,
      y: 502,
      w: 320,
      h: 48
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 300
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "#e8edf2",
      radius: 6,
      opacity: 100
    },
    props: {
      options: [
        "仅跳过已读",
        "跳过全部"
      ],
      value: 0,
      bind: "skipMode"
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "stopvoice-label",
    type: "text",
    name: "文字_下句中断语音",
    rect: {
      x: 250,
      y: 562,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 330
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "下句中断语音"
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "stopvoice-switch",
    type: "switch",
    name: "开关_下句中断语音",
    rect: {
      x: 630,
      y: 560,
      w: 96,
      h: 48
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "scale",
        durationMs: 280,
        delayMs: 350
      },
      exit: {
        preset: "shrink",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    },
    props: {
      bind: "stopVoiceOnNextDialogue",
      value: !0
    },
    tab: {
      of: "settings-tabs",
      index: 1
    }
  },
  {
    id: "display-card",
    type: "rect",
    name: "矩形_显示卡片",
    refId: "display-card",
    rect: {
      x: 210,
      y: 314,
      w: 1500,
      h: 120
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 340,
        delayMs: 80
      },
      exit: {
        preset: "sink",
        durationMs: 200,
        delayMs: 0
      }
    },
    style: {
      fill: "rgba(120,150,180,0.06)",
      radius: 12,
      opacity: 100
    },
    tab: {
      of: "settings-tabs",
      index: 2
    }
  },
  {
    id: "display-title",
    type: "text",
    name: "文字_显示",
    refId: "display-title",
    rect: {
      x: 250,
      y: 332,
      w: 200,
      h: 30
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 280,
        delayMs: 130
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 20,
      color: "#e8edf2",
      letterSpacing: 4,
      opacity: 100
    },
    props: {
      text: "显示"
    },
    tab: {
      of: "settings-tabs",
      index: 2
    }
  },
  {
    id: "display-label",
    type: "text",
    name: "文字_全屏",
    refId: "display-label",
    rect: {
      x: 250,
      y: 376,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 180
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "全屏"
    },
    tab: {
      of: "settings-tabs",
      index: 2
    }
  },
  {
    id: "display-switch",
    type: "switch",
    name: "开关_全屏",
    refId: "display-switch",
    rect: {
      x: 630,
      y: 374,
      w: 96,
      h: 48
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "scale",
        durationMs: 280,
        delayMs: 200
      },
      exit: {
        preset: "shrink",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    },
    props: {
      bind: "fullscreen",
      value: !1
    },
    tab: {
      of: "settings-tabs",
      index: 2
    }
  },
  {
    id: "language-card",
    type: "rect",
    name: "矩形_语言卡片",
    refId: "language-card",
    rect: {
      x: 210,
      y: 446,
      w: 1500,
      h: 80
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 340,
        delayMs: 120
      },
      exit: {
        preset: "sink",
        durationMs: 200,
        delayMs: 0
      }
    },
    style: {
      fill: "rgba(120,150,180,0.06)",
      radius: 12,
      opacity: 100
    },
    tab: {
      of: "settings-tabs",
      index: 2
    },
    visibleIf: {
      logic: "all",
      conditions: [
        {
          source: "game",
          target: "可选语言数",
          valueType: "number",
          operator: "gt",
          value: 1
        }
      ]
    }
  },
  {
    id: "language-label",
    type: "text",
    name: "文字_语言",
    refId: "language-label",
    rect: {
      x: 250,
      y: 464,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 220
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "语言 Language"
    },
    tab: {
      of: "settings-tabs",
      index: 2
    },
    visibleIf: {
      logic: "all",
      conditions: [
        {
          source: "game",
          target: "可选语言数",
          valueType: "number",
          operator: "gt",
          value: 1
        }
      ]
    }
  },
  {
    id: "language-select",
    type: "select",
    name: "下拉_游戏显示语言",
    refId: "language-select",
    rect: {
      x: 630,
      y: 462,
      w: 320,
      h: 48
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 240
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "#e8edf2",
      radius: 6,
      opacity: 100
    },
    props: {
      bind: "gameLanguage"
    },
    tab: {
      of: "settings-tabs",
      index: 2
    },
    visibleIf: {
      logic: "all",
      conditions: [
        {
          source: "game",
          target: "可选语言数",
          valueType: "number",
          operator: "gt",
          value: 1
        }
      ]
    }
  },
  {
    id: "voice-card",
    type: "rect",
    name: "矩形_配音卡片",
    refId: "voice-card",
    rect: {
      x: 210,
      y: 538,
      w: 1500,
      h: 80
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 340,
        delayMs: 160
      },
      exit: {
        preset: "sink",
        durationMs: 200,
        delayMs: 0
      }
    },
    style: {
      fill: "rgba(120,150,180,0.06)",
      radius: 12,
      opacity: 100
    },
    tab: {
      of: "settings-tabs",
      index: 2
    },
    visibleIf: {
      logic: "all",
      conditions: [
        {
          source: "game",
          target: "可选配音语言数",
          valueType: "number",
          operator: "gt",
          value: 1
        }
      ]
    }
  },
  {
    id: "voice-label",
    type: "text",
    name: "文字_配音",
    refId: "voice-label",
    rect: {
      x: 250,
      y: 556,
      w: 320,
      h: 44
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 300,
        delayMs: 260
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.82)",
      opacity: 100
    },
    props: {
      text: "配音 Voice"
    },
    tab: {
      of: "settings-tabs",
      index: 2
    },
    visibleIf: {
      logic: "all",
      conditions: [
        {
          source: "game",
          target: "可选配音语言数",
          valueType: "number",
          operator: "gt",
          value: 1
        }
      ]
    }
  },
  {
    id: "voice-select",
    type: "select",
    name: "下拉_配音语言",
    refId: "voice-select",
    rect: {
      x: 630,
      y: 554,
      w: 320,
      h: 48
    },
    anchor: "t",
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 280
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "#e8edf2",
      radius: 6,
      opacity: 100
    },
    props: {
      bind: "voiceLanguage"
    },
    tab: {
      of: "settings-tabs",
      index: 2
    },
    visibleIf: {
      logic: "all",
      conditions: [
        {
          source: "game",
          target: "可选配音语言数",
          valueType: "number",
          operator: "gt",
          value: 1
        }
      ]
    }
  },
  {
    id: "reset-btn",
    type: "button",
    name: "按钮_恢复默认",
    refId: "reset-btn",
    rect: {
      x: 210,
      y: 1014,
      w: 168,
      h: 52
    },
    anchor: "b",
    animation: {
      enter: {
        preset: "scale",
        durationMs: 300,
        delayMs: 300
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 0
      }
    },
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.85)",
      fill: "rgba(120,150,180,0.06)",
      borderColor: "rgba(220,232,242,0.25)",
      borderWidth: 1,
      radius: 6,
      letterSpacing: 4,
      opacity: 100
    },
    props: {
      text: "恢复默认"
    },
    events: {
      onClick: {
        type: "config.reset"
      }
    }
  },
  {
    id: "button-mrvvgpma-1",
    type: "button",
    name: "按钮_退出游戏",
    rect: {
      x: 1350,
      y: 1014,
      w: 168,
      h: 52
    },
    anchor: "b",
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.85)",
      fill: "rgba(120,150,180,0.06)",
      borderColor: "rgba(220,232,242,0.25)",
      borderWidth: 1,
      radius: 6,
      letterSpacing: 4,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "scale",
        durationMs: 300,
        delayMs: 300
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 0
      }
    },
    props: {
      text: "退出游戏"
    },
    events: {
      onClick: {
        type: "system.exit"
      }
    }
  },
  {
    id: "button-mrvvhi2h-2",
    type: "button",
    name: "按钮_返回标题",
    rect: {
      x: 1542,
      y: 1014,
      w: 168,
      h: 52
    },
    anchor: "b",
    style: {
      fontSize: 18,
      color: "rgba(220,232,242,0.85)",
      fill: "rgba(120,150,180,0.06)",
      borderColor: "rgba(220,232,242,0.25)",
      borderWidth: 1,
      radius: 6,
      letterSpacing: 4,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "scale",
        durationMs: 300,
        delayMs: 300
      },
      exit: {
        preset: "shrink",
        durationMs: 180,
        delayMs: 0
      }
    },
    props: {
      text: "返回标题画面"
    },
    events: {
      onClick: {
        type: "system.openSlot",
        slot: "title"
      }
    }
  }
], Ir = {
  version: Dt,
  name: Gt,
  canvas: jt,
  elements: Vt
}, Or = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: jt,
  default: Ir,
  elements: Vt,
  name: Gt,
  version: Dt
}, Symbol.toStringTag, { value: "Module" })), Ht = 1, Yt = "标题画面", Nt = {
  width: 1920,
  height: 1080
}, Ut = [
  {
    id: "vignette",
    type: "rect",
    name: "矩形_暗角遮罩",
    rect: {
      x: 0,
      y: 0,
      w: 1920,
      h: 1080
    },
    anchor: "c",
    style: {
      fill: "transparent",
      radius: 0,
      opacity: 100,
      customCss: "background: radial-gradient(ellipse 70% 80% at 0% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 55%), radial-gradient(ellipse 80% 60% at 100% 100%, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0) 60%), linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.22) 100%); pointer-events: none;"
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 600,
        delayMs: 0
      },
      exit: {
        preset: "fade",
        durationMs: 260,
        delayMs: 160
      }
    }
  },
  {
    id: "top-line",
    type: "line",
    name: "线条_顶部细线",
    rect: {
      x: 48,
      y: 40,
      w: 1824,
      h: 12
    },
    anchor: "t",
    style: {
      color: "rgba(255,255,255,0.14)",
      opacity: 60
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 500,
        delayMs: 60
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 100
      }
    },
    props: {
      thickness: 1,
      lineStyle: "solid"
    }
  },
  {
    id: "version-tag",
    type: "text",
    name: "文字_版本号",
    rect: {
      x: 1536,
      y: 56,
      w: 320,
      h: 24
    },
    anchor: "tr",
    style: {
      fontSize: 10,
      color: "rgba(245,245,247,0.38)",
      letterSpacing: 6,
      textAlign: "right",
      opacity: 100,
      customCss: 'text-transform: uppercase; font-family: "JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace;'
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 320,
        delayMs: 140
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 100
      }
    },
    props: {
      text: "AVG · ENGINE"
    }
  },
  {
    id: "studio-tag",
    type: "text",
    name: "文字_工作室标签",
    rect: {
      x: 80,
      y: 984,
      w: 400,
      h: 24
    },
    anchor: "bl",
    style: {
      fontSize: 10,
      color: "#d4a574",
      letterSpacing: 7,
      opacity: 100,
      customCss: 'text-transform: uppercase; font-family: "JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace;'
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 360,
        delayMs: 220
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 80
      }
    },
    props: {
      text: "— LetsGal Studio"
    }
  },
  {
    id: "copyright",
    type: "text",
    name: "文字_版权",
    rect: {
      x: 1536,
      y: 984,
      w: 320,
      h: 24
    },
    anchor: "br",
    style: {
      fontSize: 10,
      color: "rgba(245,245,247,0.38)",
      letterSpacing: 4,
      textAlign: "right",
      opacity: 70,
      customCss: 'text-transform: uppercase; font-family: "JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace;'
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 360,
        delayMs: 260
      },
      exit: {
        preset: "fade",
        durationMs: 160,
        delayMs: 80
      }
    },
    props: {
      text: "© 2026"
    }
  },
  {
    id: "menu-num-1",
    type: "text",
    name: "文字_编号01",
    rect: {
      x: 96,
      y: 424,
      w: 32,
      h: 32
    },
    anchor: "l",
    style: {
      fontSize: 14,
      color: "rgba(245,245,247,0.38)",
      letterSpacing: 3,
      fontWeight: 600,
      opacity: 100,
      customCss: 'font-family: "JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace;'
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 260,
        delayMs: 180
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 80
      }
    },
    props: {
      text: "01"
    }
  },
  {
    id: "menu-start",
    type: "button",
    name: "按钮_开始游戏",
    rect: {
      x: 144,
      y: 400,
      w: 520,
      h: 80
    },
    anchor: "l",
    style: {
      fontSize: 56,
      color: "#f5f5f7",
      fill: "transparent",
      borderWidth: 0,
      fontWeight: 600,
      letterSpacing: 1,
      textAlign: "left",
      opacity: 100,
      customCss: 'font-family: "Plus Jakarta Sans", "M PLUS Rounded 1c", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif; justify-content: flex-start; text-shadow: 0 2px 24px rgba(0,0,0,0.8); transition: color .18s cubic-bezier(0.22,1,0.36,1), transform .18s cubic-bezier(0.22,1,0.36,1); &:hover { color: #d4a574; transform: translateX(10px); }'
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 200
      },
      exit: {
        preset: "slide-left",
        durationMs: 200,
        delayMs: 80
      }
    },
    props: {
      text: "开始游戏"
    },
    events: {
      onClick: {
        type: "system.newGame"
      }
    }
  },
  {
    id: "menu-num-2",
    type: "text",
    name: "文字_编号02",
    rect: {
      x: 96,
      y: 520,
      w: 32,
      h: 32
    },
    anchor: "l",
    style: {
      fontSize: 14,
      color: "rgba(245,245,247,0.38)",
      letterSpacing: 3,
      fontWeight: 600,
      opacity: 100,
      customCss: 'font-family: "JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace;'
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 260,
        delayMs: 250
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 60
      }
    },
    props: {
      text: "02"
    }
  },
  {
    id: "menu-load",
    type: "button",
    name: "按钮_读取存档",
    rect: {
      x: 144,
      y: 496,
      w: 520,
      h: 80
    },
    anchor: "l",
    style: {
      fontSize: 56,
      color: "#f5f5f7",
      fill: "transparent",
      borderWidth: 0,
      fontWeight: 600,
      letterSpacing: 1,
      textAlign: "left",
      opacity: 100,
      customCss: 'font-family: "Plus Jakarta Sans", "M PLUS Rounded 1c", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif; justify-content: flex-start; text-shadow: 0 2px 24px rgba(0,0,0,0.8); transition: color .18s cubic-bezier(0.22,1,0.36,1), transform .18s cubic-bezier(0.22,1,0.36,1); &:hover { color: #d4a574; transform: translateX(10px); }'
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 270
      },
      exit: {
        preset: "slide-left",
        durationMs: 200,
        delayMs: 60
      }
    },
    props: {
      text: "读取存档"
    },
    events: {
      onClick: {
        type: "system.openSlot",
        slot: "load"
      }
    }
  },
  {
    id: "menu-num-3",
    type: "text",
    name: "文字_编号03",
    rect: {
      x: 96,
      y: 616,
      w: 32,
      h: 32
    },
    anchor: "l",
    style: {
      fontSize: 14,
      color: "rgba(245,245,247,0.38)",
      letterSpacing: 3,
      fontWeight: 600,
      opacity: 100,
      customCss: 'font-family: "JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace;'
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 260,
        delayMs: 320
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 40
      }
    },
    props: {
      text: "03"
    }
  },
  {
    id: "menu-gallery",
    type: "button",
    name: "按钮_鉴赏",
    rect: {
      x: 144,
      y: 592,
      w: 520,
      h: 80
    },
    anchor: "l",
    style: {
      fontSize: 56,
      color: "#f5f5f7",
      fill: "transparent",
      borderWidth: 0,
      fontWeight: 600,
      letterSpacing: 1,
      textAlign: "left",
      opacity: 100,
      customCss: 'font-family: "Plus Jakarta Sans", "M PLUS Rounded 1c", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif; justify-content: flex-start; text-shadow: 0 2px 24px rgba(0,0,0,0.8); transition: color .18s cubic-bezier(0.22,1,0.36,1), transform .18s cubic-bezier(0.22,1,0.36,1); &:hover { color: #d4a574; transform: translateX(10px); }'
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 340
      },
      exit: {
        preset: "slide-left",
        durationMs: 200,
        delayMs: 40
      }
    },
    props: {
      text: "鉴赏"
    },
    events: {
      onClick: {
        type: "system.openSlot",
        slot: "gallery"
      }
    }
  },
  {
    id: "menu-num-4",
    type: "text",
    name: "文字_编号04",
    rect: {
      x: 96,
      y: 712,
      w: 32,
      h: 32
    },
    anchor: "l",
    style: {
      fontSize: 14,
      color: "rgba(245,245,247,0.38)",
      letterSpacing: 3,
      fontWeight: 600,
      opacity: 100,
      customCss: 'font-family: "JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace;'
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 260,
        delayMs: 390
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 20
      }
    },
    props: {
      text: "04"
    }
  },
  {
    id: "menu-settings",
    type: "button",
    name: "按钮_设置",
    rect: {
      x: 144,
      y: 688,
      w: 520,
      h: 80
    },
    anchor: "l",
    style: {
      fontSize: 56,
      color: "#f5f5f7",
      fill: "transparent",
      borderWidth: 0,
      fontWeight: 600,
      letterSpacing: 1,
      textAlign: "left",
      opacity: 100,
      customCss: 'font-family: "Plus Jakarta Sans", "M PLUS Rounded 1c", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif; justify-content: flex-start; text-shadow: 0 2px 24px rgba(0,0,0,0.8); transition: color .18s cubic-bezier(0.22,1,0.36,1), transform .18s cubic-bezier(0.22,1,0.36,1); &:hover { color: #d4a574; transform: translateX(10px); }'
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 410
      },
      exit: {
        preset: "slide-left",
        durationMs: 200,
        delayMs: 20
      }
    },
    props: {
      text: "设置"
    },
    events: {
      onClick: {
        type: "system.openSlot",
        slot: "settings"
      }
    }
  },
  {
    id: "menu-num-5",
    type: "text",
    name: "文字_编号05",
    rect: {
      x: 96,
      y: 808,
      w: 32,
      h: 32
    },
    anchor: "l",
    style: {
      fontSize: 14,
      color: "rgba(245,245,247,0.38)",
      letterSpacing: 3,
      fontWeight: 600,
      opacity: 100,
      customCss: 'font-family: "JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace;'
    },
    animation: {
      enter: {
        preset: "fade",
        durationMs: 260,
        delayMs: 460
      },
      exit: {
        preset: "fade",
        durationMs: 140,
        delayMs: 0
      }
    },
    props: {
      text: "05"
    }
  },
  {
    id: "menu-exit",
    type: "button",
    name: "按钮_退出",
    rect: {
      x: 144,
      y: 784,
      w: 520,
      h: 80
    },
    anchor: "l",
    style: {
      fontSize: 56,
      color: "#f5f5f7",
      fill: "transparent",
      borderWidth: 0,
      fontWeight: 600,
      letterSpacing: 1,
      textAlign: "left",
      opacity: 100,
      customCss: 'font-family: "Plus Jakarta Sans", "M PLUS Rounded 1c", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif; justify-content: flex-start; text-shadow: 0 2px 24px rgba(0,0,0,0.8); transition: color .18s cubic-bezier(0.22,1,0.36,1), transform .18s cubic-bezier(0.22,1,0.36,1); &:hover { color: #d4a574; transform: translateX(10px); }'
    },
    animation: {
      enter: {
        preset: "slide-left",
        durationMs: 420,
        delayMs: 480
      },
      exit: {
        preset: "slide-left",
        durationMs: 200,
        delayMs: 0
      }
    },
    props: {
      text: "退出"
    },
    events: {
      onClick: {
        type: "system.exit"
      }
    }
  }
], Fr = {
  version: Ht,
  name: Yt,
  canvas: Nt,
  elements: Ut
}, Tr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: Nt,
  default: Fr,
  elements: Ut,
  name: Yt,
  version: Ht
}, Symbol.toStringTag, { value: "Module" })), Jt = 1, qt = {
  width: 1920,
  height: 1080
}, Xt = [
  {
    id: "toolbar",
    type: "rect",
    rect: {
      x: 210,
      y: 1027,
      w: 1500,
      h: 48
    },
    anchor: "b",
    name: "工具栏底图",
    style: {
      fontSize: 18,
      color: "#e8edf2",
      fill: "transparent",
      borderColor: "rgba(127, 212, 200, 0.28)",
      borderWidth: 0,
      radius: 27,
      letterSpacing: 1,
      opacity: 100
    },
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    props: {
      toolbarBackdrop: !0,
      toolbarOriginId: "toolbar"
    }
  },
  {
    id: "toolbar-part-0",
    type: "rect",
    name: "顶部强调线",
    rect: {
      x: 771.2582781456954,
      y: 1027,
      w: 377.4834437086093,
      h: 1.170731707317073
    },
    anchor: "b",
    style: {
      fill: "rgba(127,212,200,.7)",
      opacity: 100
    },
    props: {
      __smartTemplateRole: "toolbar-accent",
      toolbarOriginId: "toolbar"
    },
    events: {},
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    }
  },
  {
    id: "toolbar-part-1",
    type: "button",
    name: "跳过按钮",
    rect: {
      x: 237.81456953642385,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "skip",
      toolbarLabel: "跳过",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-1-0",
        type: "rect",
        name: "跳过按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "skip",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-1-1",
        type: "text",
        name: "跳过图标",
        rect: {
          x: 28.587196467991163,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "»",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-1-2",
        type: "text",
        name: "跳过文字",
        rect: {
          x: 62.362030905077255,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "跳过",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-1-3",
        type: "rect",
        name: "跳过分隔线",
        rect: {
          x: 159.4922737306843,
          y: 8.780487804878048,
          w: 0.9933774834437086,
          h: 18.73170731707317
        },
        anchor: "c",
        style: {
          fill: "rgba(170,210,204,.28)",
          opacity: 100
        },
        props: {
          __smartTemplateRole: "toolbar-separator"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  },
  {
    id: "toolbar-part-2",
    type: "button",
    name: "自动按钮",
    rect: {
      x: 398.30022075055183,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "auto",
      toolbarLabel: "自动",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-2-0",
        type: "rect",
        name: "自动按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "auto",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-2-1",
        type: "text",
        name: "自动图标",
        rect: {
          x: 28.587196467991163,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "A",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-2-2",
        type: "text",
        name: "自动文字",
        rect: {
          x: 62.362030905077255,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "自动",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-2-3",
        type: "rect",
        name: "自动分隔线",
        rect: {
          x: 159.4922737306843,
          y: 8.780487804878048,
          w: 0.9933774834437086,
          h: 18.73170731707317
        },
        anchor: "c",
        style: {
          fill: "rgba(170,210,204,.28)",
          opacity: 100
        },
        props: {
          __smartTemplateRole: "toolbar-separator"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  },
  {
    id: "toolbar-part-3",
    type: "button",
    name: "存档按钮",
    rect: {
      x: 558.7858719646799,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "save",
      toolbarLabel: "存档",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-3-0",
        type: "rect",
        name: "存档按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "save",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-3-1",
        type: "text",
        name: "存档图标",
        rect: {
          x: 28.587196467991163,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "S",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-3-2",
        type: "text",
        name: "存档文字",
        rect: {
          x: 62.362030905077255,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "存档",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-3-3",
        type: "rect",
        name: "存档分隔线",
        rect: {
          x: 159.4922737306843,
          y: 8.780487804878048,
          w: 0.9933774834437086,
          h: 18.73170731707317
        },
        anchor: "c",
        style: {
          fill: "rgba(170,210,204,.28)",
          opacity: 100
        },
        props: {
          __smartTemplateRole: "toolbar-separator"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  },
  {
    id: "toolbar-part-4",
    type: "button",
    name: "读档按钮",
    rect: {
      x: 719.2715231788079,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "load",
      toolbarLabel: "读档",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-4-0",
        type: "rect",
        name: "读档按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "load",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-4-1",
        type: "text",
        name: "读档图标",
        rect: {
          x: 28.587196467991106,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "L",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-4-2",
        type: "text",
        name: "读档文字",
        rect: {
          x: 62.3620309050772,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "读档",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-4-3",
        type: "rect",
        name: "读档分隔线",
        rect: {
          x: 159.4922737306843,
          y: 8.780487804878048,
          w: 0.9933774834437086,
          h: 18.73170731707317
        },
        anchor: "c",
        style: {
          fill: "rgba(170,210,204,.28)",
          opacity: 100
        },
        props: {
          __smartTemplateRole: "toolbar-separator"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  },
  {
    id: "toolbar-part-5",
    type: "button",
    name: "快存按钮",
    rect: {
      x: 879.7571743929359,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "quickSave",
      toolbarLabel: "快存",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-5-0",
        type: "rect",
        name: "快存按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "quickSave",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-5-1",
        type: "text",
        name: "快存图标",
        rect: {
          x: 28.58719646799122,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "QS",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-5-2",
        type: "text",
        name: "快存文字",
        rect: {
          x: 62.36203090507731,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "快存",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-5-3",
        type: "rect",
        name: "快存分隔线",
        rect: {
          x: 159.4922737306843,
          y: 8.780487804878048,
          w: 0.9933774834437086,
          h: 18.73170731707317
        },
        anchor: "c",
        style: {
          fill: "rgba(170,210,204,.28)",
          opacity: 100
        },
        props: {
          __smartTemplateRole: "toolbar-separator"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  },
  {
    id: "toolbar-part-6",
    type: "button",
    name: "快读按钮",
    rect: {
      x: 1040.2428256070639,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "quickLoad",
      toolbarLabel: "快读",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-6-0",
        type: "rect",
        name: "快读按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "quickLoad",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-6-1",
        type: "text",
        name: "快读图标",
        rect: {
          x: 28.587196467991106,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "QL",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-6-2",
        type: "text",
        name: "快读文字",
        rect: {
          x: 62.3620309050772,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "快读",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-6-3",
        type: "rect",
        name: "快读分隔线",
        rect: {
          x: 159.4922737306843,
          y: 8.780487804878048,
          w: 0.9933774834437086,
          h: 18.73170731707317
        },
        anchor: "c",
        style: {
          fill: "rgba(170,210,204,.28)",
          opacity: 100
        },
        props: {
          __smartTemplateRole: "toolbar-separator"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  },
  {
    id: "toolbar-part-7",
    type: "button",
    name: "历史按钮",
    rect: {
      x: 1200.728476821192,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "history",
      toolbarLabel: "历史",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-7-0",
        type: "rect",
        name: "历史按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "history",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-7-1",
        type: "text",
        name: "历史图标",
        rect: {
          x: 28.58719646799122,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "↺",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-7-2",
        type: "text",
        name: "历史文字",
        rect: {
          x: 62.36203090507731,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "历史",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-7-3",
        type: "rect",
        name: "历史分隔线",
        rect: {
          x: 159.4922737306842,
          y: 8.780487804878048,
          w: 0.9933774834437086,
          h: 18.73170731707317
        },
        anchor: "c",
        style: {
          fill: "rgba(170,210,204,.28)",
          opacity: 100
        },
        props: {
          __smartTemplateRole: "toolbar-separator"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  },
  {
    id: "toolbar-part-8",
    type: "button",
    name: "设置按钮",
    rect: {
      x: 1361.2141280353198,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "settings",
      toolbarLabel: "设置",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-8-0",
        type: "rect",
        name: "设置按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "settings",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-8-1",
        type: "text",
        name: "设置图标",
        rect: {
          x: 28.58719646799122,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "◇",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-8-2",
        type: "text",
        name: "设置文字",
        rect: {
          x: 62.36203090507731,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "设置",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-8-3",
        type: "rect",
        name: "设置分隔线",
        rect: {
          x: 159.49227373068442,
          y: 8.780487804878048,
          w: 0.9933774834437086,
          h: 18.73170731707317
        },
        anchor: "c",
        style: {
          fill: "rgba(170,210,204,.28)",
          opacity: 100
        },
        props: {
          __smartTemplateRole: "toolbar-separator"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  },
  {
    id: "toolbar-part-9",
    type: "button",
    name: "隐藏按钮",
    rect: {
      x: 1521.699779249448,
      y: 1032.8536585365853,
      w: 160.485651214128,
      h: 37.46341463414634
    },
    hidden: !1,
    props: {
      __smartTemplateRole: "toolbar-button",
      toolbarAction: "hide",
      toolbarLabel: "隐藏",
      toolbarOriginId: "toolbar",
      toolbarStandalone: !0,
      accentColor: "#7fd4c8"
    },
    children: [
      {
        id: "toolbar-part-9-0",
        type: "rect",
        name: "隐藏按钮",
        rect: {
          x: 0,
          y: 0,
          w: 160.485651214128,
          h: 37.46341463414634
        },
        anchor: "c",
        style: {
          fill: "transparent",
          borderColor: "transparent",
          borderWidth: 1,
          radius: 17,
          color: "#e8edf2",
          opacity: 100
        },
        props: {
          text: "",
          __smartTemplateAction: "hide",
          __smartTemplateRole: "toolbar-surface"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-9-1",
        type: "text",
        name: "隐藏图标",
        rect: {
          x: 28.58719646799122,
          y: 10.536585365853657,
          w: 27.81456953642384,
          h: 16.390243902439025
        },
        anchor: "c",
        style: {
          fontSize: 24,
          color: "#e8edf2",
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "—",
          __smartTemplateRole: "toolbar-icon"
        },
        events: {},
        hidden: !1
      },
      {
        id: "toolbar-part-9-2",
        type: "text",
        name: "隐藏文字",
        rect: {
          x: 62.36203090507731,
          y: 9.951219512195122,
          w: 69.5364238410596,
          h: 17.560975609756095
        },
        anchor: "c",
        style: {
          fontSize: 18,
          fontWeight: 400,
          color: "#e8edf2",
          letterSpacing: 2,
          textAlign: "center",
          opacity: 100
        },
        props: {
          text: "隐藏",
          __smartTemplateRole: "toolbar-label"
        },
        events: {},
        hidden: !1
      }
    ],
    anchor: "b",
    animation: {
      enter: {
        preset: "rise",
        durationMs: 420,
        delayMs: 30
      },
      exit: {
        preset: "sink",
        durationMs: 220,
        delayMs: 0
      }
    },
    style: {
      opacity: 100
    }
  }
], Kt = "对话工具栏", Pr = {
  version: Jt,
  canvas: qt,
  elements: Xt,
  name: Kt
}, Lr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  canvas: qt,
  default: Pr,
  elements: Xt,
  name: Kt,
  version: Jt
}, Symbol.toStringTag, { value: "Module" })), Se = {
  id: "avg.internal.default-shell",
  name: "默认游戏壳",
  description: "标题/存档/历史/设置/工具栏及剧情选项、标准输入、消息弹层一体的默认游戏 UI。每个 UI 子模块都可单独替换。",
  author: "LetsGal Studio",
  version: "1.0.0",
  // 跟用户扩展同形态:vite build 出 dist/index.mjs,加载方按 manifest.entry 找。
  // 历史上(2026-05 前)这里写的是 "<internal>",当时 default-shell 走 TS
  // 源码直接 import 进 Studio renderer bundle 的路径;2026-05-15 全栈统一后
  // 走真正的 ESM bundle 加载链路,entry 也跟着规范化。
  entry: "dist/index.mjs",
  studioEntry: "dist/studio.mjs",
  // SDK 契约当前停在 1.x(src/sdk/constants.ts 的 SDK_VERSION = "1.0.0");
  // 历史上这里误写成 ">=2.0.0",2026-06 加载时兼容校验落地前理顺为 1.x 声明。
  sdkVersion: ">=1.0.0",
  // 2026-05 Internal Extension Points:DefaultShell 是引擎内置兜底扩展,
  // 不可禁用、不可卸载。仅 avg.internal.* namespace 可声明 builtin: true。
  // 详见 /docs/plans/2026-05-14-internal-extension-points-design.md §5.1
  builtin: !0,
  contributes: {
    dialogueBoxStyles: [
      {
        id: "landing",
        name: "默认对话框",
        description: "LetsGal 的唯一系统对话框基线。项目未选择其它扩展样式时使用。",
        visualUI: "dialogue-box",
        dialogueBox: {}
      }
    ]
  }
  // 静态 manifest.actions 字段已在 2026-05 设计中废弃,扩展贡献的 action
  // 通过 onRegister 阶段调 ctx.input.registerAction(...) 注册即可。
}, t = {
  // ---- color ----
  bgOverlay: "rgba(11, 13, 16, 0.82)",
  bgOverlayStrong: "rgba(11, 13, 16, 0.92)",
  bgSurface: "rgba(255, 255, 255, 0.04)",
  bgElevated: "rgba(255, 255, 255, 0.07)",
  bgSunken: "rgba(0, 0, 0, 0.28)",
  borderSubtle: "rgba(255, 255, 255, 0.08)",
  borderRegular: "rgba(255, 255, 255, 0.14)",
  borderStrong: "rgba(255, 255, 255, 0.24)",
  borderAccent: "rgba(212, 165, 116, 0.55)",
  textPrimary: "#f5f5f7",
  textMuted: "rgba(245, 245, 247, 0.62)",
  textFaint: "rgba(245, 245, 247, 0.38)",
  textOnAccent: "#1a1410",
  accent: "#d4a574",
  accentSoft: "rgba(212, 165, 116, 0.16)",
  accentGlow: "rgba(212, 165, 116, 0.32)",
  danger: "#e0635a",
  // ---- typography ----
  // 风格:现代圆润黑体(geometric rounded sans),不要衬线/宋体
  // - fontDisplay  : 大字标题用,粗+圆润,系统圆润字体优先
  // - fontUI       : 正文/按钮用,中粗黑体
  // - fontMono     : 数字/timestamp,等宽
  fontDisplay: '"Plus Jakarta Sans", "M PLUS Rounded 1c", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif',
  fontUI: '"Plus Jakarta Sans", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "HarmonyOS Sans", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  fontMono: '"JetBrains Mono", "SF Mono", "Menlo", "Monaco", "Consolas", monospace',
  // ---- motion ----
  // quint-out 是公认最 silky 的 UI 缓动之一
  easeOut: "cubic-bezier(0.22, 1, 0.36, 1)",
  easeIn: "cubic-bezier(0.64, 0, 0.78, 0)",
  // 2026-05 提速:从 180/280/420 收紧到 140/220/320。
  // 原值整体偏慢一档,玩家反馈"重、迟钝"。新值与 Vercel/Linear 这类
  // 现代 UI 的节奏对齐,同时保留 quint-out 的丝滑感。
  durFast: 140,
  durBase: 220,
  durSlow: 320,
  // ---- spacing & radius ----
  radiusSm: 6,
  radiusMd: 10,
  radiusLg: 16,
  radiusPill: 999
}, we = "avg-default-shell-shared-style";
function Rr() {
  if (typeof document > "u" || document.getElementById(we)) return;
  const e = document.createElement("style");
  e.id = we, e.textContent = `
    /* overlay:只动 opacity,backdrop-filter 用 inline 写死避免合成层重建闪烁 */
    @keyframes avg-overlay-in {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes avg-overlay-out {
      from { opacity: 1; }
      to   { opacity: 0; }
    }
    @keyframes avg-content-rise {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes avg-content-fall {
      from { opacity: 1; transform: translateY(0); }
      to   { opacity: 0; transform: translateY(8px); }
    }
    @keyframes avg-stagger-rise {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes avg-title-reveal {
      from {
        opacity: 0;
        transform: translateY(18px);
        letter-spacing: 0.04em;
        filter: blur(6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
        letter-spacing: 0.02em;
        filter: blur(0);
      }
    }
    @keyframes avg-page-slide-in-right {
      from { opacity: 0; transform: translateX(24px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes avg-page-slide-in-left {
      from { opacity: 0; transform: translateX(-24px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes avg-pulse-glow {
      0%, 100% { box-shadow: 0 0 0 0 rgba(212, 165, 116, 0); }
      50%      { box-shadow: 0 0 0 6px rgba(212, 165, 116, 0.06); }
    }
    @keyframes avg-row-rise {
      from { opacity: 0; transform: translateY(12px) scale(0.98); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes avg-card-rise {
      from { opacity: 0; transform: translateY(20px) scale(0.96); filter: blur(4px); }
      to   { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
    }
    @keyframes avg-header-slide {
      from { opacity: 0; transform: translateX(-16px); filter: blur(4px); }
      to   { opacity: 1; transform: translateX(0); filter: blur(0); }
    }
    @keyframes avg-line-expand {
      from { transform: scaleX(0); opacity: 0; }
      to   { transform: scaleX(1); opacity: 1; }
    }
    /* 工具栏按钮 active 态呼吸:用于标注当前处于 auto/skip 模式。
       双 keyframe 周期 2.4s,opacity + box-shadow 同步呼吸,
       动效柔和不抢戏。 */
    @keyframes avg-toolbar-active-breath {
      0%, 100% {
        opacity: 0.85;
        box-shadow: 0 0 0 0 rgba(212, 165, 116, 0.0);
      }
      50% {
        opacity: 1;
        box-shadow: 0 0 18px 2px rgba(212, 165, 116, 0.35);
      }
    }

    .avg-shell-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
    .avg-shell-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .avg-shell-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.08);
      border-radius: 999px;
      transition: background 220ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .avg-shell-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.18);
    }

    @media (prefers-reduced-motion: reduce) {
      [class*="avg-anim"] { animation: none !important; }
    }
  `, document.head.appendChild(e);
}
Rr();
async function J(e) {
  try {
    await e;
  } catch (r) {
    if (!zr(r)) throw r;
  }
}
function zr(e) {
  if (!e || typeof e != "object") return !1;
  const r = e;
  return r.name === "AbortError" && typeof r.message == "string" && (r.message === "Engine 已销毁" || r.message.startsWith("Engine 已销毁，"));
}
function Y() {
  const [e, r] = O(!1), a = N(0), n = N(null), o = me(() => {
    if (n.current !== null) return;
    const i = Date.now() - a.current, p = 80;
    i >= p ? r(!1) : n.current = window.setTimeout(() => {
      n.current = null, r(!1);
    }, p - i);
  }, []), s = me(() => {
    n.current !== null && (window.clearTimeout(n.current), n.current = null), a.current = Date.now(), r(!0);
  }, []);
  return B(() => {
    if (!e) return;
    const i = () => o();
    return window.addEventListener("pointerup", i), window.addEventListener("pointercancel", i), () => {
      window.removeEventListener("pointerup", i), window.removeEventListener("pointercancel", i);
    };
  }, [e, o]), {
    pressed: e,
    handlers: {
      onPointerDown: s,
      onPointerLeave: o
    }
  };
}
var Ar = Object.getOwnPropertyDescriptor, Er = (e, r, a, n) => {
  for (var o = n > 1 ? void 0 : n ? Ar(r, a) : r, s = e.length - 1, i; s >= 0; s--)
    (i = e[s]) && (o = i(o) || o);
  return o;
};
const Br = [
  { key: "start", settingKey: "startLabel", defaultLabel: "开始游戏" },
  { key: "load", settingKey: "loadLabel", defaultLabel: "读取存档" },
  { key: "gallery", settingKey: "galleryLabel", defaultLabel: "鉴赏" },
  { key: "settings", settingKey: "settingsLabel", defaultLabel: "设置" },
  { key: "exit", settingKey: "exitLabel", defaultLabel: "退出" }
], Wr = () => {
  const e = re(), r = e.settings.get("showGallery") ?? !0, a = Br.filter(
    (d) => d.key !== "gallery" || r
  ).map((d) => {
    const x = (e.settings.get(d.settingKey) ?? "").trim();
    return { key: d.key, label: x || d.defaultLabel };
  }), [n, o] = O(!1), [s, i] = O(null), p = (d) => {
    o(!0), window.setTimeout(d, t.durBase);
  }, c = (d) => {
    d === "start" ? p(() => e.ui.hide("title-screen")) : d === "load" ? J(
      e.system.invoke(z.Load, {
        mode: "load",
        source: "title"
      })
    ) : d === "gallery" ? J(
      e.system.invoke(z.Gallery)
    ) : d === "settings" ? J(
      e.system.invoke(z.Settings)
    ) : d === "exit" && p(() => e.game.exit());
  }, [h, y] = O(!1);
  B(() => {
    const d = requestAnimationFrame(() => y(!0));
    return () => cancelAnimationFrame(d);
  }, []);
  const f = h && !n;
  return /* @__PURE__ */ k(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        backgroundColor: "transparent",
        color: t.textPrimary,
        fontFamily: t.fontUI,
        overflow: "hidden",
        opacity: f ? 1 : 0,
        transition: `opacity ${t.durBase}ms ${t.easeOut}`
      },
      children: [
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              inset: 0,
              background: `
            radial-gradient(ellipse 70% 80% at 0% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 55%),
            radial-gradient(ellipse 80% 60% at 100% 100%, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0) 60%),
            linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.22) 100%)
          `,
              pointerEvents: "none",
              opacity: f ? 1 : 0,
              transition: `opacity ${t.durSlow}ms ${t.easeOut}`
            }
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              top: 40,
              left: "50%",
              height: 1,
              background: `linear-gradient(90deg, transparent 0%, ${t.borderRegular} 30%, ${t.borderRegular} 70%, transparent 100%)`,
              width: f ? "calc(100% - 96px)" : 0,
              transform: "translateX(-50%)",
              transition: `width ${t.durSlow}ms ${t.easeOut} 50ms`,
              opacity: 0.6
            }
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              top: 56,
              right: 64,
              fontFamily: t.fontMono,
              fontSize: 10,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: t.textFaint,
              opacity: f ? 1 : 0,
              transition: `opacity ${t.durSlow}ms ${t.easeOut} 140ms`
            },
            children: "AVG · ENGINE"
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              bottom: 48,
              left: 80,
              fontFamily: t.fontMono,
              fontSize: 10,
              letterSpacing: "0.40em",
              textTransform: "uppercase",
              color: t.accent,
              opacity: f ? 1 : 0,
              transform: f ? "translateY(0)" : "translateY(6px)",
              transition: `all ${t.durSlow}ms ${t.easeOut} 130ms`
            },
            children: "— LetsGal Studio"
          }
        ),
        /* @__PURE__ */ k(
          "div",
          {
            style: {
              position: "absolute",
              bottom: 48,
              right: 64,
              fontFamily: t.fontMono,
              fontSize: 10,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: t.textFaint,
              opacity: f ? 0.7 : 0,
              transition: `opacity ${t.durSlow}ms ${t.easeOut} 160ms`
            },
            children: [
              "© ",
              (/* @__PURE__ */ new Date()).getFullYear()
            ]
          }
        ),
        /* @__PURE__ */ l(
          "nav",
          {
            "aria-label": "主菜单",
            style: {
              position: "absolute",
              left: 96,
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              flexDirection: "column",
              gap: 8
            },
            children: a.map((d, x) => /* @__PURE__ */ l(
              Dr,
              {
                index: x,
                label: d.label,
                isHover: s === d.key,
                isOtherHover: s !== null && s !== d.key,
                visible: f,
                onMouseEnter: () => i(d.key),
                onMouseLeave: () => i(null),
                onClick: () => c(d.key)
              },
              d.key
            ))
          }
        )
      ]
    }
  );
}, Dr = ({
  index: e,
  label: r,
  isHover: a,
  isOtherHover: n,
  visible: o,
  onMouseEnter: s,
  onMouseLeave: i,
  onClick: p
}) => {
  const c = Y(), h = o ? c.pressed ? 4 : a ? 10 : 0 : -16;
  return /* @__PURE__ */ k(
    "button",
    {
      onMouseEnter: s,
      onMouseLeave: (y) => {
        i(), c.handlers.onPointerLeave(y);
      },
      onPointerDown: c.handlers.onPointerDown,
      onClick: p,
      style: {
        position: "relative",
        appearance: "none",
        background: "transparent",
        border: "none",
        color: c.pressed || a ? t.accent : t.textPrimary,
        fontFamily: t.fontDisplay,
        fontSize: "clamp(36px, 4.2vw, 56px)",
        fontWeight: 600,
        lineHeight: 1.15,
        letterSpacing: "0.01em",
        padding: "12px 0 12px 96px",
        textAlign: "left",
        cursor: "default",
        textShadow: "0 2px 24px rgba(0,0,0,0.8)",
        opacity: o ? n ? 0.4 : 1 : 0,
        transform: `translateX(${h}px) scale(${c.pressed ? 0.985 : 1})`,
        transformOrigin: "left center",
        filter: c.pressed ? "brightness(1.1)" : "brightness(1)",
        transition: `color ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}, opacity ${t.durBase}ms ${t.easeOut}, filter ${t.durFast}ms ${t.easeOut}`,
        animation: o ? `avg-stagger-rise ${t.durSlow}ms ${t.easeOut} ${360 + e * 55}ms both` : "none",
        whiteSpace: "nowrap",
        userSelect: "none"
      },
      children: [
        /* @__PURE__ */ l(
          "span",
          {
            "aria-hidden": !0,
            style: {
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              fontFamily: t.fontMono,
              fontSize: 14,
              letterSpacing: "0.18em",
              color: a ? t.accent : t.textFaint,
              fontWeight: 600,
              transition: `color ${t.durBase}ms ${t.easeOut}`,
              fontVariantNumeric: "tabular-nums"
            },
            children: String(e + 1).padStart(2, "0")
          }
        ),
        /* @__PURE__ */ l(
          "span",
          {
            "aria-hidden": !0,
            style: {
              position: "absolute",
              left: 36,
              top: "50%",
              height: 2,
              background: t.accent,
              width: a ? 52 : 0,
              transform: "translateY(-50%)",
              transition: `width ${t.durBase}ms ${t.easeOut}`,
              boxShadow: a ? `0 0 12px ${t.accentGlow}` : "none",
              borderRadius: 999
            }
          }
        ),
        r
      ]
    }
  );
};
let ke = class extends te {
  // 2026-05 Internal Extension Points:删除 slotUI 字段,改由项目级
  // systemBindings 控制(在 Studio 项目设置 → 系统 面板配置)。
  // 作品名由 build title 决定;背景由先执行的 scene OP 提供;BGM 走 op-play-sound。
  // 2026-10 删除了菜单文案与鉴赏显隐设置(可视化标题画面不读),本模块不再声明
  // 项目设置;老工程里存过的值保留不清理。
  render() {
    return { component: Wr, props: {} };
  }
};
ke = Er([
  ee({
    id: "title-screen",
    label: "标题画面",
    exposeUI: !1,
    // 1.6.0 起只导出 ui/title-screen.json,React 版不再进入 UI 列表
    // 2026-05 Internal Extension Points §6.1:声明本 UI 实现哪些系统槽位。
    supportsSlot: z.Title
  })
], ke);
function W(e) {
  const [r, a] = O(!1), n = e.delay ?? 0, o = e.duration ?? t.durSlow;
  return B(() => {
    const i = window.setTimeout(() => a(!0), n);
    return () => window.clearTimeout(i);
  }, [n]), r ? {
    opacity: 1,
    transform: "none",
    filter: "none",
    transition: `opacity ${o}ms ${t.easeOut}, transform ${o}ms ${t.easeOut}, filter ${o}ms ${t.easeOut}`
  } : {
    ...e.hidden,
    transition: "none"
  };
}
function le(e) {
  const [r, a] = O(!1);
  return B(() => {
    const n = window.setTimeout(() => a(!0), 0);
    return () => window.clearTimeout(n);
  }, []), e === "exit" ? {
    opacity: 0,
    transition: `opacity ${t.durFast}ms ${t.easeIn}`
  } : r ? {
    opacity: 1,
    transition: `opacity ${t.durBase}ms ${t.easeOut}`
  } : { opacity: 0, transition: "none" };
}
function ce(e, r, a = t.durFast) {
  const [n, o] = O("shown"), s = me(() => {
    o((i) => i === "exit" ? i : "exit"), window.setTimeout(() => {
      e.ui.hide(r);
    }, a);
  }, [e, r, a]);
  return { phase: n, requestClose: s };
}
const de = ({ eyebrow: e, title: r, rightSlot: a }) => {
  const n = W({
    hidden: { opacity: 0, transform: "translateX(-16px)" },
    delay: 40
  }), o = W({
    hidden: { opacity: 0, transform: "scaleX(0)" },
    delay: 180
  }), s = W({
    hidden: { opacity: 0, transform: "translateY(10px)" },
    delay: 120
  });
  return /* @__PURE__ */ k(
    "header",
    {
      style: {
        padding: "48px 80px 32px",
        display: "flex",
        alignItems: "flex-end",
        gap: 24
      },
      children: [
        /* @__PURE__ */ k("div", { style: n, children: [
          /* @__PURE__ */ l(
            "div",
            {
              style: {
                fontFamily: t.fontMono,
                fontSize: 11,
                letterSpacing: "0.36em",
                textTransform: "uppercase",
                color: t.accent,
                marginBottom: 12,
                fontWeight: 600
              },
              children: e
            }
          ),
          /* @__PURE__ */ l(
            "h2",
            {
              style: {
                fontFamily: t.fontDisplay,
                fontSize: "clamp(40px, 4.4vw, 60px)",
                fontWeight: 700,
                margin: 0,
                letterSpacing: "0.005em",
                lineHeight: 1.05
              },
              children: r
            }
          ),
          /* @__PURE__ */ l(
            "div",
            {
              style: {
                marginTop: 16,
                width: 64,
                height: 3,
                background: t.accent,
                borderRadius: 999,
                transformOrigin: "left center",
                boxShadow: `0 0 12px ${t.accentGlow}`,
                ...o
              }
            }
          )
        ] }),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 12,
              ...s
            },
            children: a
          }
        )
      ]
    }
  );
}, Gr = ({ onClick: e, children: r }) => {
  const [a, n] = O(!1), o = Y();
  return /* @__PURE__ */ l(
    "button",
    {
      onClick: e,
      onMouseEnter: () => n(!0),
      onMouseLeave: (s) => {
        n(!1), o.handlers.onPointerLeave(s);
      },
      onPointerDown: o.handlers.onPointerDown,
      style: {
        appearance: "none",
        background: a ? t.bgElevated : t.bgSurface,
        border: `1px solid ${a ? t.borderRegular : t.borderSubtle}`,
        borderRadius: t.radiusSm,
        height: 44,
        padding: "0 22px",
        color: t.textPrimary,
        fontFamily: t.fontUI,
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: "0.04em",
        cursor: "default",
        transform: o.pressed ? "scale(0.96)" : a ? "translateY(-1px)" : "translateY(0)",
        transition: `background ${t.durFast}ms ${t.easeOut}, border-color ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}`
      },
      children: r
    }
  );
}, oe = ({ onClick: e }) => {
  const [r, a] = O(!1), n = Y();
  return /* @__PURE__ */ l(
    "button",
    {
      onClick: e,
      onMouseEnter: () => a(!0),
      onMouseLeave: (o) => {
        a(!1), n.handlers.onPointerLeave(o);
      },
      onPointerDown: n.handlers.onPointerDown,
      "aria-label": "关闭",
      style: {
        appearance: "none",
        background: r ? t.bgElevated : t.bgSurface,
        border: `1px solid ${r ? t.borderRegular : t.borderSubtle}`,
        borderRadius: t.radiusSm,
        width: 44,
        height: 44,
        color: t.textPrimary,
        cursor: "default",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: n.pressed ? "scale(0.92) rotate(90deg)" : r ? "rotate(90deg)" : "rotate(0)",
        transition: `background ${t.durFast}ms ${t.easeOut}, border-color ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}`
      },
      children: /* @__PURE__ */ l("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": !0, children: /* @__PURE__ */ l(
        "path",
        {
          d: "M3 3l10 10M13 3L3 13",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round"
        }
      ) })
    }
  );
};
function U(e) {
  if (!e || typeof e != "object") return e;
  if (Array.isArray(e)) {
    const n = e.map(U);
    return n.every((o, s) => o === e[s]) ? e : n;
  }
  const r = Object.entries(e), a = r.filter(([, n]) => n !== void 0).map(([n, o]) => [n, U(o)]);
  return a.length === r.length && a.every(([n, o], s) => n === r[s][0] && o === r[s][1]) ? e : Object.fromEntries(a);
}
function _e(e) {
  if (typeof e != "string" || !e.trim()) return [];
  let r;
  try {
    r = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(r)) return [];
  const a = [];
  for (const n of r) {
    if (!n || typeof n != "object") continue;
    const o = n;
    if (typeof o.assetPath != "string" || !o.assetPath.trim())
      continue;
    const s = o.particle && typeof o.particle == "object" ? o.particle : void 0;
    a.push(U({
      assetPath: o.assetPath,
      ...o.kind === "particle" ? {
        kind: "particle",
        particle: {
          preset: typeof (s == null ? void 0 : s.preset) == "string" ? s.preset : "LIGHT_SNOW",
          optionsJson: typeof (s == null ? void 0 : s.optionsJson) == "string" ? s.optionsJson : ""
        }
      } : {},
      distance: typeof o.distance == "number" ? o.distance : void 0,
      offset: typeof o.offset == "string" ? o.offset : void 0,
      name: typeof o.name == "string" ? o.name : void 0,
      depthMapPath: typeof o.depthMapPath == "string" && o.depthMapPath.trim() ? o.depthMapPath.trim() : void 0,
      normalMapPath: typeof o.normalMapPath == "string" && o.normalMapPath.trim() ? o.normalMapPath.trim() : void 0,
      normalStrength: typeof o.normalStrength == "number" && Number.isFinite(o.normalStrength) ? Math.min(2, Math.max(0, o.normalStrength)) : void 0,
      depthStrength: typeof o.depthStrength == "number" && Number.isFinite(o.depthStrength) ? Math.min(2, Math.max(0, o.depthStrength)) : void 0,
      invertDepth: typeof o.invertDepth == "boolean" ? o.invertDepth : void 0,
      flipNormalY: typeof o.flipNormalY == "boolean" ? o.flipNormalY : void 0
    }));
  }
  return a;
}
function Ce(e) {
  if (typeof e != "string" || !e.trim()) return;
  let r;
  try {
    r = JSON.parse(e);
  } catch {
    return;
  }
  if (!r || typeof r != "object" || Array.isArray(r))
    return;
  const a = r, n = Array.isArray(a.position) ? a.position : [], o = (p, c) => {
    const h = Number(p);
    return Number.isFinite(h) ? h : c;
  }, s = (p, c, h) => Math.min(h, Math.max(c, p)), i = typeof a.color == "string" && /^#[0-9a-f]{6}$/i.test(a.color) ? a.color.toLowerCase() : "#ffd6a0";
  return {
    enabled: a.enabled !== !1,
    ambient: s(o(a.ambient, 0.35), 0, 1),
    intensity: s(o(a.intensity, 1.2), 0, 4),
    color: i,
    position: [
      s(o(n[0], 0.7), 0, 1),
      s(o(n[1], 0.25), 0, 1),
      s(o(n[2], 0.8), 0.05, 2)
    ]
  };
}
function Z(e) {
  if (!e || typeof e.entryId != "string" || !e.entryId || typeof e.sceneId != "string" || !e.sceneId || !Array.isArray(e.layers) || e.layers.length === 0) return !1;
  for (const r of e.layers)
    if (!r || typeof r.assetPath != "string" || !r.assetPath) return !1;
  return !0;
}
function be(e) {
  return !e || typeof e.entryId != "string" || !e.entryId.trim() || typeof e.title != "string" || !e.title.trim() ? !1 : typeof e.audioUri == "string" && e.audioUri.trim().length > 0;
}
function he(e) {
  return !e || typeof e.entryId != "string" || !e.entryId.trim() || typeof e.title != "string" || !e.title.trim() ? !1 : typeof e.fragmentId == "string" && e.fragmentId.trim().length > 0;
}
function L(e) {
  return typeof e != "string" ? void 0 : e.trim() || void 0;
}
function jr(e) {
  const r = typeof e.customTitle == "string" ? e.customTitle.trim() : "", a = typeof e.sceneName == "string" ? e.sceneName.trim() : "";
  return r || a || e.sceneId;
}
function $e(e) {
  for (const r of e)
    if (r && r.kind !== "particle" && typeof r.assetPath == "string" && r.assetPath.trim())
      return r.assetPath;
  return "";
}
var Vr = Object.defineProperty, Hr = Object.getOwnPropertyDescriptor, Yr = (e, r, a) => r in e ? Vr(e, r, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[r] = a, Nr = (e, r, a, n) => {
  for (var o = n > 1 ? void 0 : n ? Hr(r, a) : r, s = e.length - 1, i; s >= 0; s--)
    (i = e[s]) && (o = i(o) || o);
  return o;
}, V = (e, r, a) => Yr(e, typeof r != "symbol" ? r + "" : r, a);
const Ur = [
  "unlockedShared",
  "unlockedSlot",
  "unlockedMusicShared",
  "unlockedMusicSlot",
  "unlockedFragmentsShared",
  "unlockedFragmentsSlot"
], Jr = "gallery-screen", Me = {
  type: "string",
  label: "角色（留空为其他）",
  suggestions: { key: "cg-character", includeCharacterNames: !0 }
};
function xe(e) {
  return typeof e == "string" ? [...new Set(e.split(/[,，\n]/).map((r) => r.trim()).filter(Boolean))] : void 0;
}
const qr = `${Se.id}.unlockedShared`, Xr = `${Se.id}.unlockedSlot`;
function Kr(e) {
  const [r] = e.settings.useValue("cgOrder"), [a] = e.variables.useValue(qr), [n] = e.variables.useValue(Xr), o = a ?? [], s = n ?? [], i = /* @__PURE__ */ new Set(), p = [];
  for (const c of [...o, ...s])
    Z(c) && (i.has(c.entryId) || (i.add(c.entryId), p.push(c)));
  return tr(p, r, (c) => e.asset.resolve(c).url);
}
const Qr = () => {
  const e = re(), r = Kr(e), { phase: a, requestClose: n } = ce(e, Jr), [o, s] = O(null);
  B(() => {
    if (o) return;
    const y = (d) => {
      d.key === "Escape" && n();
    }, f = (d) => {
      d.button === 1 && (d.preventDefault(), n());
    };
    return window.addEventListener("keydown", y), window.addEventListener("auxclick", f), () => {
      window.removeEventListener("keydown", y), window.removeEventListener("auxclick", f);
    };
  }, [o, n]);
  const i = (y) => {
    y.preventDefault(), !o && n();
  }, p = le(a), c = W({
    hidden: { opacity: 0, transform: "translateY(14px)" },
    delay: 180
  }), h = 12;
  return /* @__PURE__ */ k(
    "div",
    {
      onContextMenu: i,
      style: {
        position: "absolute",
        inset: 0,
        background: t.bgOverlayStrong,
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        color: t.textPrimary,
        fontFamily: t.fontUI,
        display: "flex",
        flexDirection: "column",
        willChange: "opacity",
        ...p
      },
      children: [
        /* @__PURE__ */ l(
          de,
          {
            eyebrow: "Gallery",
            title: "鉴赏室",
            phase: a,
            rightSlot: /* @__PURE__ */ k(ae, { children: [
              /* @__PURE__ */ k(
                "span",
                {
                  style: {
                    fontFamily: t.fontMono,
                    fontSize: 14,
                    color: t.textMuted,
                    fontWeight: 600,
                    fontVariantNumeric: "tabular-nums",
                    marginRight: 4
                  },
                  children: [
                    r.length,
                    " 张"
                  ]
                }
              ),
              /* @__PURE__ */ l(oe, { onClick: n })
            ] })
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            className: "avg-shell-scrollbar",
            style: {
              flex: 1,
              overflowY: "auto",
              padding: "24px 80px 80px"
            },
            children: /* @__PURE__ */ l("div", { style: { maxWidth: 1160, margin: "0 auto" }, children: r.length === 0 ? /* @__PURE__ */ l(
              "div",
              {
                style: {
                  textAlign: "center",
                  marginTop: 100,
                  fontFamily: t.fontDisplay,
                  fontSize: 22,
                  color: t.textFaint,
                  fontWeight: 500,
                  ...c
                },
                children: "还没有解锁任何鉴赏内容"
              }
            ) : /* @__PURE__ */ l(
              "div",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                  gap: 20
                },
                children: r.map((y, f) => "__visualUILocked" in y ? /* @__PURE__ */ l(
                  "div",
                  {
                    "aria-label": "???",
                    "aria-disabled": "true",
                    style: { aspectRatio: "16 / 9", display: "grid", placeItems: "center", background: t.bgSunken, color: t.textMuted, borderRadius: t.radiusMd, border: `1px solid ${t.borderSubtle}` },
                    children: "🔒"
                  },
                  y.entryId
                ) : /* @__PURE__ */ l(
                  Zr,
                  {
                    entry: y,
                    ctx: e,
                    animationDelay: 140 + Math.min(f, h) * 36,
                    onOpen: () => s(y)
                  },
                  y.entryId
                ))
              }
            ) })
          }
        ),
        o && /* @__PURE__ */ l(
          ta,
          {
            entry: o,
            ctx: e,
            onClose: () => s(null)
          }
        )
      ]
    }
  );
}, Zr = ({ entry: e, ctx: r, animationDelay: a, onOpen: n }) => {
  const [o, s] = O(!1), i = Y(), p = W({
    hidden: { opacity: 0, transform: "translateY(16px) scale(0.97)" },
    delay: a
  });
  return /* @__PURE__ */ l("div", { style: p, children: /* @__PURE__ */ k(
    "div",
    {
      onClick: n,
      onMouseEnter: () => s(!0),
      onMouseLeave: () => {
        s(!1), i.handlers.onPointerLeave();
      },
      onPointerDown: i.handlers.onPointerDown,
      role: "button",
      "aria-label": e.title,
      style: {
        position: "relative",
        aspectRatio: "16 / 9",
        borderRadius: t.radiusMd,
        overflow: "hidden",
        background: t.bgSunken,
        border: `1px solid ${o ? t.borderAccent : t.borderSubtle}`,
        cursor: "default",
        transform: i.pressed ? "scale(0.97)" : o ? "translateY(-2px)" : "translateY(0)",
        boxShadow: o ? `0 8px 28px rgba(0, 0, 0, 0.4), 0 0 16px ${t.accentGlow}` : "0 2px 10px rgba(0, 0, 0, 0.25)",
        transition: `border-color ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}, box-shadow ${t.durBase}ms ${t.easeOut}`
      },
      children: [
        /* @__PURE__ */ l(
          ea,
          {
            layers: e.layers,
            ctx: r,
            hover: o,
            alt: e.title
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              padding: "26px 12px 10px",
              background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 100%)",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.02em",
              color: o ? t.accent : t.textPrimary,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              transition: `color ${t.durFast}ms ${t.easeOut}`
            },
            children: e.title
          }
        )
      ]
    }
  ) });
}, ea = ({ layers: e, ctx: r, hover: a, alt: n }) => /* @__PURE__ */ l(
  "div",
  {
    style: {
      position: "absolute",
      inset: 0,
      transform: a ? "scale(1.05)" : "scale(1)",
      transition: `transform ${t.durSlow}ms ${t.easeOut}`
    },
    children: e.map((o, s) => {
      const i = r.asset.resolve(o.assetPath).url;
      return /* @__PURE__ */ l(
        "img",
        {
          src: i,
          alt: s === 0 ? n : "",
          draggable: !1,
          style: {
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block"
          }
        },
        `${s}-${o.assetPath}`
      );
    })
  }
), ta = ({ entry: e, ctx: r, onClose: a }) => {
  const n = W({
    hidden: { opacity: 0 },
    duration: t.durBase
  }), o = W({
    hidden: { opacity: 0, transform: "scale(0.96) translateY(10px)" },
    delay: 40
  }), s = N(null), [i, p] = O(null), [c, h] = O(!1), y = N(null), f = t.durBase, d = () => {
    c || (h(!0), y.current = window.setTimeout(() => {
      a();
    }, f));
  };
  return B(() => () => {
    y.current != null && clearTimeout(y.current);
  }, []), B(() => {
    const x = (M) => {
      M.key === "Escape" && d();
    }, g = (M) => {
      M.button === 1 && (M.preventDefault(), d());
    };
    return window.addEventListener("keydown", x), window.addEventListener("auxclick", g), () => {
      window.removeEventListener("keydown", x), window.removeEventListener("auxclick", g);
    };
  }, []), B(() => {
    if (!s.current) return;
    const x = s.current;
    let g = null, M = !1;
    const _ = new AbortController();
    return (async () => {
      try {
        const C = await r.sceneRender.mount(x, e.layers, {
          // 场景图按 AVG 常规呈现 = 铺满容器、超出裁掉(cover),
          // contain 会留黑边导致用户看到"显示不全"
          displayType: "cover",
          ...e.lighting ? { lighting: e.lighting } : {},
          signal: _.signal
        });
        if (M) {
          C.dispose();
          return;
        }
        g = C;
      } catch (C) {
        if (M || C instanceof Error && C.name === "AbortError")
          return;
        console.error("[gallery] 大图临时引擎渲染失败:", C), p(
          C instanceof Error ? C.message : "场景渲染失败"
        );
      }
    })(), () => {
      M = !0, _.abort(), g == null || g.dispose();
    };
  }, [r.sceneRender, e.layers, e.lighting]), /* @__PURE__ */ k(
    "div",
    {
      onClick: d,
      onContextMenu: (x) => {
        x.preventDefault(), x.stopPropagation(), d();
      },
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 20,
        background: "rgba(0, 0, 0, 0.88)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // 关闭态:整层 fade out,覆盖引擎 destroy 的中间态白闪
        ...c ? {
          opacity: 0,
          transition: `opacity ${f}ms ${t.easeOut}`,
          pointerEvents: "none"
        } : n
      },
      children: [
        /* @__PURE__ */ k(
          "div",
          {
            onClick: (x) => x.stopPropagation(),
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              maxWidth: "88%",
              ...c ? {
                // 关闭态:figure 一并下沉淡出,跟 enter 动画对称
                opacity: 0,
                transform: "scale(0.96) translateY(10px)",
                transition: `opacity ${f}ms ${t.easeOut}, transform ${f}ms ${t.easeOut}`
              } : o
            },
            children: [
              /* @__PURE__ */ l(
                "div",
                {
                  ref: s,
                  style: {
                    position: "relative",
                    width: "min(88vw, 1280px)",
                    aspectRatio: "16 / 9",
                    maxHeight: "72vh",
                    borderRadius: t.radiusLg,
                    border: `1px solid ${t.borderSubtle}`,
                    boxShadow: "0 24px 80px rgba(0, 0, 0, 0.6)",
                    background: "#000",
                    overflow: "hidden"
                  },
                  children: i && /* @__PURE__ */ k(
                    "div",
                    {
                      style: {
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: t.textMuted,
                        fontSize: 14,
                        padding: 24,
                        textAlign: "center"
                      },
                      children: [
                        "场景渲染失败:",
                        i
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ l(
                "div",
                {
                  style: {
                    marginTop: 20,
                    fontFamily: t.fontDisplay,
                    fontSize: 20,
                    fontWeight: 600,
                    letterSpacing: "0.01em",
                    textAlign: "center"
                  },
                  children: e.title
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            onClick: (x) => x.stopPropagation(),
            style: { position: "absolute", top: 28, right: 32 },
            children: /* @__PURE__ */ l(oe, { onClick: d })
          }
        )
      ]
    }
  );
};
let D = class extends te {
  static onRegister(e) {
    const r = e.variables, a = () => {
      for (const n of Ur) {
        const o = `${Se.id}.${n}`, s = r.get(o);
        if (!Array.isArray(s)) continue;
        const i = U(s);
        i !== s && r.set(o, i);
      }
    };
    a(), e.subscribe("runtime:started", a), e.subscribe("archive:changed", a);
  }
  render() {
    return { component: Qr, props: {} };
  }
};
V(D, "saveSchema", Zt({
  cgCharacterFilter: { type: "string", persistence: "session", default: "" },
  unlockedShared: {
    type: "list",
    persistence: "shared",
    default: []
  },
  unlockedSlot: {
    type: "list",
    persistence: "slot",
    default: []
  },
  unlockedMusicShared: {
    type: "list",
    persistence: "shared",
    default: []
  },
  unlockedMusicSlot: {
    type: "list",
    persistence: "slot",
    default: []
  },
  unlockedFragmentsShared: {
    type: "list",
    persistence: "shared",
    default: []
  },
  unlockedFragmentsSlot: {
    type: "list",
    persistence: "slot",
    default: []
  }
}));
V(D, "settings", Be((e) => ({
  cgOrder: e.array("CG 顺序", (r) => ({ entryId: r.string("鉴赏标识"), asset: r.string("资源路径").default("") })),
  musicOrder: e.array("音乐顺序", (r) => ({ entryId: r.string("鉴赏标识"), asset: r.string("资源路径").default("") })),
  fragmentOrder: e.array("片段顺序", (r) => ({ entryId: r.string("鉴赏标识"), asset: r.string("资源路径").default("") })),
  sourceOrders: e.array("数据源鉴赏顺序", (r) => ({ scope: r.string("数据源组合"), entryId: r.string("鉴赏标识"), asset: r.string("资源路径").default("") })),
  unlockScope: e.enum("解锁记录范围", ["shared", "slot"]).labels({ shared: "全局共享(跨存档)", slot: "跟随存档" }).default("shared").describe(
    "新解锁的鉴赏条目记到哪里:全局共享 = 任意周目解锁全局可见;跟随存档 = 只在当前存档可见。已解锁条目不受切换影响。"
  )
})));
V(D, "addToGallery", H({
  id: "add-to-gallery",
  title: "加入鉴赏",
  description: "将一个场景或多个场景组成的图集加入 CG 鉴赏",
  schema: {
    // scene 字段值是 sceneId 字符串;Inspector 选场景时同步把 layers 快照
    // 写进兄弟字段 _sceneLayers、场景名写进 _sceneName(都是内部兄弟字段)。
    scene: { type: "scene", label: "鉴赏场景", required: !0, additionalScenesField: "_cgScenes" },
    album: { type: "string", label: "图集标识（留空使用首场景）" },
    title: { type: "string", label: "CG 标题（选填）" },
    characters: Me
  },
  run(e, r) {
    const a = typeof r.scene == "string" ? r.scene.trim() : "";
    if (!a) {
      console.warn("[gallery] 「加入鉴赏」缺少场景,已跳过:", r);
      return;
    }
    const n = a, o = this.save, s = e.settings.get("unlockScope") ?? "shared", i = o.get("unlockedShared") ?? [], p = o.get("unlockedSlot") ?? [], c = r, h = ne(c._cgScenes), y = L(r.album);
    if (y || h.length) {
      const v = _e(typeof c._sceneLayers == "string" ? c._sceneLayers : void 0);
      if (!v.length) return;
      const F = Ce(typeof c._sceneLighting == "string" ? c._sceneLighting : void 0), w = ne([{ sceneId: a, title: L(c._sceneName) ?? a, layers: v, ...F ? { lighting: F } : {} }, ...h]), P = `cg-scene-album:${y ?? a}`, m = s === "slot" ? "unlockedSlot" : "unlockedShared", T = m === "unlockedSlot" ? p : i, b = T.find((G) => G.entryId === P), $ = b ?? [...i, ...p].find((G) => G.entryId === P), I = ne([...ne(b == null ? void 0 : b.scenes), ...w]), A = xe(r.characters), E = U({
        ...b,
        entryId: P,
        sceneId: I[0].sceneId,
        title: L(r.title) ?? ($ == null ? void 0 : $.title) ?? y ?? I[0].title,
        // 存档校验禁止同一对象被引用两次；封面快照与列表首项分别保存。
        layers: JSON.parse(JSON.stringify(I[0].layers)),
        lighting: I[0].lighting ? JSON.parse(JSON.stringify(I[0].lighting)) : void 0,
        coverImage: $e(I[0].layers),
        scenes: I,
        characters: A ?? ($ == null ? void 0 : $.characters)
      });
      if ((!b || JSON.stringify(b) !== JSON.stringify(E)) && o.set(m, b ? T.map((G) => G.entryId === P ? E : G) : [...T.filter(Z), E]), A !== void 0) {
        const G = m === "unlockedShared" ? "unlockedSlot" : "unlockedShared", q = m === "unlockedShared" ? p : i, S = q.map((u) => u.entryId === P ? { ...u, characters: A } : u);
        JSON.stringify(S) !== JSON.stringify(q) && o.set(G, S);
      }
      return;
    }
    const f = [...i, ...p].some((v) => (v == null ? void 0 : v.entryId) === n), d = xe(r.characters);
    if (f) {
      if (d !== void 0)
        for (const v of ["unlockedShared", "unlockedSlot"]) {
          const F = v === "unlockedShared" ? i : p;
          let w = !1;
          const P = F.map((m) => (m == null ? void 0 : m.entryId) !== n || JSON.stringify(m.characters) === JSON.stringify(d) ? m : (w = !0, { ...m, characters: d }));
          w && o.set(v, P);
        }
      return;
    }
    const x = r._sceneLayers, g = _e(
      typeof x == "string" ? x : void 0
    );
    if (g.length === 0) {
      console.warn(
        "[gallery] 「加入鉴赏」layers 快照缺失或为空,已跳过:",
        { sceneId: a }
      );
      return;
    }
    const M = Ce(
      typeof c._sceneLighting == "string" ? c._sceneLighting : void 0
    ), _ = jr({
      customTitle: c.title,
      sceneName: c._sceneName,
      sceneId: a
    }), C = {
      entryId: n,
      title: _,
      sceneId: a,
      layers: g,
      ...M ? { lighting: M } : {},
      // 拍平一张顶层封面,供可视化「数据列表」版鉴赏墙绑图(它取不到嵌套 layers)
      coverImage: $e(g),
      ...d !== void 0 ? { characters: d } : {}
    };
    s === "slot" ? o.set("unlockedSlot", [...p.filter(Z), C]) : o.set("unlockedShared", [...i.filter(Z), C]);
  }
}));
V(D, "addCGToGallery", H({
  id: "add-cg-to-gallery",
  selectable: !1,
  title: "加入 CG 图集",
  description: "解锁一张或多张图片；相同图集标识合并为一组，点击大图淡化切换",
  schema: {
    image: { type: "asset", assetType: "image", label: "CG 图片", required: !0, additionalAssetsPrefix: "_cgImage" },
    album: { type: "string", label: "图集标识（留空使用首图）" },
    title: { type: "string", label: "图集标题（选填）" },
    characters: Me
  },
  run(e, r) {
    var C;
    const a = er(r, "image", "_cgImage"), n = a[0];
    if (!n) return;
    const o = `cg-album:${L(r.album) ?? n}`, s = this.save, i = s.get("unlockedShared") ?? [], p = s.get("unlockedSlot") ?? [], c = e.settings.get("unlockScope") === "slot" ? "unlockedSlot" : "unlockedShared", h = c === "unlockedSlot" ? p : i, y = h.find((v) => v.entryId === o), f = y ?? [...i, ...p].find((v) => v.entryId === o), d = Array.isArray(y == null ? void 0 : y.images) ? y.images.filter((v) => typeof v == "string" && v.trim()) : [], x = [.../* @__PURE__ */ new Set([...d, ...a])], g = xe(r.characters), M = g ?? (f == null ? void 0 : f.characters), _ = U({
      ...y,
      entryId: o,
      sceneId: o,
      title: L(r.title) ?? (f == null ? void 0 : f.title) ?? L(r.album) ?? ((C = n.split(/[\\/]/).pop()) == null ? void 0 : C.replace(/\.[^.]+$/, "")) ?? n,
      images: x,
      characters: M,
      layers: [{ assetPath: x[0] }],
      coverImage: x[0]
    });
    if ((!y || JSON.stringify(y) !== JSON.stringify(_)) && s.set(c, y ? h.map((v) => v.entryId === o ? _ : v) : [...h.filter(Z), _]), g !== void 0) {
      const v = c === "unlockedShared" ? "unlockedSlot" : "unlockedShared", F = c === "unlockedShared" ? p : i;
      let w = !1;
      const P = F.map((m) => (m == null ? void 0 : m.entryId) !== o || JSON.stringify(m.characters) === JSON.stringify(g) ? m : (w = !0, { ...m, characters: g }));
      w && s.set(v, P);
    }
  }
}));
V(D, "addSingleCGToGallery", H({
  id: "add-single-cg-to-gallery",
  selectable: !1,
  title: "加入单张 CG",
  description: "将一张图片作为独立条目加入鉴赏；未选择角色时归入其他",
  schema: {
    image: { type: "asset", assetType: "image", label: "CG 图片", required: !0 },
    title: { type: "string", label: "图集标题（选填）" },
    characters: Me
  },
  run(e, r) {
    return D.addCGToGallery.run.call(this, e, {
      image: r.image,
      title: r.title,
      characters: r.characters
    });
  }
}));
V(D, "filterCGCharacter", H({
  id: "filter-cg-character",
  title: "筛选 CG 角色",
  description: "按解锁记录中的角色名称筛选；留空显示全部，其他显示未分类内容",
  schema: { character: { type: "string", label: "角色名称（留空显示全部）", suggestions: { key: "cg-character", includeCharacterNames: !0 } } },
  run(e, r) {
    this.save.set("cgCharacterFilter", L(r.character) ?? "");
  }
}));
V(D, "removeCGAlbum", H({
  id: "remove-cg-album",
  title: "移除 CG 图集",
  description: "移除指定场景图集；未填写标识时使用首场景 ID",
  schema: { album: { type: "string", label: "图集标识或首场景 ID", required: !0 } },
  run(e, r) {
    const a = L(r.album);
    if (!a) return;
    const n = this.save;
    for (const o of ["unlockedShared", "unlockedSlot"])
      n.set(o, (n.get(o) ?? []).filter((s) => s.entryId !== `cg-album:${a}` && s.entryId !== `cg-scene-album:${a}`));
  }
}));
V(D, "removeFromGallery", H({
  id: "remove-from-gallery",
  title: "移除鉴赏",
  description: "从鉴赏室移除指定场景对应的条目(两个记录桶都会找)",
  schema: {
    scene: { type: "scene", label: "鉴赏场景", required: !0 }
  },
  run(e, r) {
    const a = typeof r.scene == "string" ? r.scene.trim() : "";
    if (!a) {
      console.warn("[gallery] 「移除鉴赏」缺少场景,已跳过");
      return;
    }
    const n = this.save, o = (s) => Z(s) && s.sceneId !== a;
    n.set(
      "unlockedShared",
      (n.get("unlockedShared") ?? []).filter(o)
    ), n.set(
      "unlockedSlot",
      (n.get("unlockedSlot") ?? []).filter(o)
    );
  }
}));
V(D, "addMusicToGallery", H({
  id: "add-music-to-gallery",
  title: "加入音乐鉴赏",
  description: "解锁一首音乐，玩家可在鉴赏界面试听",
  schema: {
    audio: {
      type: "asset",
      assetType: "audio",
      label: "音乐资源",
      required: !0
    },
    title: { type: "string", label: "曲名（选填）" },
    artist: { type: "string", label: "作者（选填）" },
    description: {
      type: "string",
      label: "曲目说明（选填）",
      multiline: !0
    }
  },
  run(e, r) {
    var f;
    const a = L(r.audio);
    if (!a) {
      console.warn("[gallery] 「加入音乐鉴赏」缺少音乐资源，已跳过");
      return;
    }
    const n = L(r.title) ?? ((f = a.split(/[\\/]/).pop()) == null ? void 0 : f.replace(/\.[^.]+$/, "")) ?? a, o = U({
      entryId: a,
      title: n,
      audioUri: a,
      artist: L(r.artist),
      description: L(r.description)
    }), s = this.save, i = s.get("unlockedMusicShared") ?? [], p = s.get("unlockedMusicSlot") ?? [], c = i.some(
      (d) => (d == null ? void 0 : d.entryId) === o.entryId
    ), h = p.some((d) => (d == null ? void 0 : d.entryId) === o.entryId);
    if (c || h) {
      c && s.set(
        "unlockedMusicShared",
        i.map(
          (d) => (d == null ? void 0 : d.entryId) === o.entryId ? o : d
        )
      ), h && s.set(
        "unlockedMusicSlot",
        p.map(
          (d) => (d == null ? void 0 : d.entryId) === o.entryId ? o : d
        )
      );
      return;
    }
    (e.settings.get("unlockScope") ?? "shared") === "slot" ? s.set("unlockedMusicSlot", [
      ...p.filter(be),
      o
    ]) : s.set("unlockedMusicShared", [
      ...i.filter(be),
      o
    ]);
  }
}));
V(D, "removeMusicFromGallery", H({
  id: "remove-music-from-gallery",
  title: "移除音乐鉴赏",
  description: "从音乐鉴赏中移除指定音乐（全局与当前存档都会移除）",
  schema: {
    audio: {
      type: "asset",
      assetType: "audio",
      label: "音乐资源",
      required: !0
    }
  },
  run(e, r) {
    const a = L(r.audio);
    if (!a) return;
    const n = this.save, o = (s) => be(s) && s.audioUri !== a;
    n.set(
      "unlockedMusicShared",
      (n.get("unlockedMusicShared") ?? []).filter(o)
    ), n.set(
      "unlockedMusicSlot",
      (n.get("unlockedMusicSlot") ?? []).filter(o)
    );
  }
}));
V(D, "addFragmentToGallery", H({
  id: "add-fragment-to-gallery",
  title: "加入片段鉴赏",
  description: "解锁一个剧情片段，玩家可在鉴赏界面重新播放",
  schema: {
    fragment: {
      type: "fragment",
      label: "剧情片段",
      required: !0,
      chapterField: "chapterId"
    },
    chapterId: { type: "string", label: "章节 ID（跨章节时填写）" },
    title: { type: "string", label: "标题（选填，默认用片段名）" },
    description: {
      type: "string",
      label: "片段说明（选填）",
      multiline: !0
    },
    cover: {
      type: "asset",
      assetType: "image",
      label: "封面图（选填）"
    }
  },
  async run(e, r) {
    const a = L(r.fragment);
    if (!a) {
      console.warn("[gallery] 「加入片段鉴赏」缺少剧情片段，已跳过");
      return;
    }
    let n = L(r.chapterId);
    const o = L(r.title);
    let s, i;
    const p = () => i ?? (i = e.story.getAllChapters());
    try {
      if (n && o)
        s = void 0;
      else {
        let m = n && typeof e.story.getChapter == "function" ? await e.story.getChapter(n) : null;
        if (!m) {
          const b = await p();
          m = (n ? b.find(($) => $.id === n) : b.find(
            ($) => $.fragments.some((I) => I.id === a)
          )) ?? null;
        }
        const T = m == null ? void 0 : m.fragments.find(
          (b) => b.id === a
        );
        n = (m == null ? void 0 : m.id) ?? n, s = L(T == null ? void 0 : T.name);
      }
    } catch (m) {
      console.warn("[gallery] 读取片段标题失败，将使用片段 ID", m);
    }
    const c = U({
      entryId: `${n ?? "current"}:${a}`,
      title: o ?? s ?? a,
      fragmentId: a,
      chapterId: n,
      description: L(r.description),
      coverImage: L(r.cover)
    }), h = this.save, y = h.get("unlockedFragmentsShared") ?? [], f = h.get("unlockedFragmentsSlot") ?? [], d = `current:${c.fragmentId}`, x = [...y, ...f].some(
      (m) => (m == null ? void 0 : m.entryId) === d && m.fragmentId === c.fragmentId && !m.chapterId
    );
    let g = !1;
    if (c.chapterId && x)
      try {
        const m = (await p()).filter(
          (T) => T.fragments.some(
            (b) => b.id === c.fragmentId
          )
        );
        g = m.length === 1 && m[0].id === c.chapterId;
      } catch (m) {
        console.warn(
          "[gallery] 无法确认历史 current 条目所属章节，将保留原记录",
          m
        );
      }
    const M = Object.prototype.hasOwnProperty.call(r, "title") && r.title !== void 0, _ = Object.prototype.hasOwnProperty.call(r, "description") && r.description !== void 0, C = Object.prototype.hasOwnProperty.call(r, "cover") && r.cover !== void 0, v = (m) => {
      const T = [];
      let b = -1;
      if (m.forEach((u, R) => {
        if ((u == null ? void 0 : u.entryId) === c.entryId) {
          b = b < 0 ? R : b, T.push(R);
          return;
        }
        g && (u == null ? void 0 : u.entryId) === d && u.fragmentId === c.fragmentId && !u.chapterId && T.push(R);
      }), T.length === 0)
        return { entries: m, matched: !1, changed: !1 };
      const $ = b >= 0 ? b : T[0];
      let I = {};
      for (const u of T)
        u !== $ && (I = { ...I, ...m[u] });
      const A = m[$];
      I = { ...I, ...A };
      const E = U({
        ...I,
        entryId: c.entryId,
        title: M ? c.title : I.title,
        fragmentId: c.fragmentId,
        chapterId: c.chapterId,
        description: _ ? c.description : I.description,
        coverImage: C ? c.coverImage : I.coverImage
      });
      if (!(T.length > 1 || E.entryId !== A.entryId || E.title !== A.title || E.fragmentId !== A.fragmentId || E.chapterId !== A.chapterId || E.description !== A.description || E.coverImage !== A.coverImage || Object.keys(E).length !== Object.keys(A).length))
        return { entries: m, matched: !0, changed: !1 };
      const q = new Set(T), S = [];
      return m.forEach((u, R) => {
        R === $ ? S.push(E) : q.has(R) || S.push(u);
      }), { entries: S, matched: !0, changed: !0 };
    }, F = v(y), w = v(f);
    if (F.changed && h.set("unlockedFragmentsShared", F.entries), w.changed && h.set("unlockedFragmentsSlot", w.entries), F.matched || w.matched)
      return;
    (e.settings.get("unlockScope") ?? "shared") === "slot" ? h.set("unlockedFragmentsSlot", [
      ...f.filter(he),
      c
    ]) : h.set("unlockedFragmentsShared", [
      ...y.filter(he),
      c
    ]);
  }
}));
V(D, "removeFragmentFromGallery", H({
  id: "remove-fragment-from-gallery",
  title: "移除片段鉴赏",
  description: "从片段鉴赏中移除指定剧情片段（全局与当前存档都会移除）",
  schema: {
    fragment: {
      type: "fragment",
      label: "剧情片段",
      required: !0,
      chapterField: "chapterId"
    },
    chapterId: { type: "string", label: "章节 ID（选填）" }
  },
  run(e, r) {
    const a = L(r.fragment), n = L(r.chapterId);
    if (!a) return;
    const o = this.save, s = (i) => he(i) && (i.fragmentId !== a || n !== void 0 && i.chapterId !== n);
    o.set(
      "unlockedFragmentsShared",
      (o.get("unlockedFragmentsShared") ?? []).filter(s)
    ), o.set(
      "unlockedFragmentsSlot",
      (o.get("unlockedFragmentsSlot") ?? []).filter(s)
    );
  }
}));
V(D, "clearGallery", H({
  id: "clear-gallery",
  title: "清空鉴赏",
  description: "清空 CG、音乐与片段鉴赏的全部解锁记录（慎用）",
  run() {
    const e = this.save;
    e.set("unlockedShared", []), e.set("unlockedSlot", []), e.set("unlockedMusicShared", []), e.set("unlockedMusicSlot", []), e.set("unlockedFragmentsShared", []), e.set("unlockedFragmentsSlot", []);
  }
}));
D = Nr([
  ee({
    id: "gallery-screen",
    autonomous: !0,
    label: "鉴赏管理",
    exposeUI: !1,
    // 保留鉴赏方法和存档数据,React 版不再进入 UI 列表
    /** 声明本 UI 实现"鉴赏"槽位,Studio 系统槽位面板据此列为候选。 */
    supportsSlot: z.Gallery
  })
], D);
const Ie = "avg-default-shell-toast-container", ra = 2400, ue = 220;
function fe(e) {
  const r = document.getElementById("game-view");
  if (!r) {
    e.style.left = "50%", e.style.bottom = "32px", e.style.top = "auto", e.style.right = "auto", e.style.width = "auto";
    return;
  }
  const a = r.getBoundingClientRect();
  e.style.left = `${a.left}px`, e.style.top = `${a.bottom - 32 - 64}px`, e.style.width = `${a.width}px`, e.style.bottom = "auto", e.style.right = "auto";
}
function aa() {
  if (typeof document > "u") return null;
  let e = document.getElementById(Ie);
  if (e)
    return fe(e), e;
  e = document.createElement("div"), e.id = Ie, e.style.cssText = [
    "position: fixed",
    // 跟引擎 engine-mask 同款 max int 层级,确保压在 SaveScreen overlay 之上。
    // SaveScreen 自己用 position:absolute 没设 z-index,但被引擎 UISystem
    // 装进 topmost 容器后实际有高层级,普通 99999 可能被盖。
    "z-index: 2147483647",
    "display: flex",
    "flex-direction: column",
    "align-items: center",
    "justify-content: flex-end",
    "gap: 8px",
    "pointer-events: none"
  ].join(";"), document.body.appendChild(e), fe(e);
  const r = document.getElementById("game-view");
  return r && typeof ResizeObserver < "u" && new ResizeObserver(() => fe(e)).observe(r), e;
}
const oa = {
  info: "·",
  success: "✓",
  warn: "!",
  error: "×"
}, na = {
  info: t.textMuted,
  success: t.accent,
  warn: t.accent,
  error: t.danger
};
function j(e, r = {}) {
  const a = aa();
  if (!a) return;
  const n = r.type ?? "info", o = r.durationMs ?? ra, s = document.createElement("div");
  s.style.cssText = [
    `font-family: ${t.fontUI}`,
    "font-size: 13px",
    "font-weight: 500",
    "letter-spacing: 0.04em",
    `color: ${t.textPrimary}`,
    "background: rgba(11, 13, 16, 0.88)",
    `border: 1px solid ${t.borderRegular}`,
    "border-radius: 8px",
    "padding: 10px 16px",
    "backdrop-filter: blur(12px)",
    "-webkit-backdrop-filter: blur(12px)",
    "box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4)",
    "display: flex",
    "align-items: center",
    "gap: 10px",
    "opacity: 0",
    "transform: translateY(8px)",
    `transition: opacity ${ue}ms ${t.easeOut}, transform ${ue}ms ${t.easeOut}`,
    "max-width: 480px",
    "pointer-events: none"
  ].join(";");
  const i = document.createElement("span");
  i.textContent = oa[n], i.style.cssText = [
    `color: ${na[n]}`,
    "font-weight: 700",
    "font-size: 14px",
    "line-height: 1",
    "flex-shrink: 0"
  ].join(";"), s.appendChild(i);
  const p = document.createElement("span");
  p.textContent = e, s.appendChild(p), a.appendChild(s), s.offsetHeight, s.style.opacity = "1", s.style.transform = "translateY(0)", setTimeout(() => {
    s.style.opacity = "0", s.style.transform = "translateY(8px)", setTimeout(() => {
      s.remove(), a.childElementCount === 0 && a.remove();
    }, ue);
  }, o);
}
var sa = Object.getOwnPropertyDescriptor, ia = (e, r, a, n) => {
  for (var o = n > 1 ? void 0 : n ? sa(r, a) : r, s = e.length - 1, i; s >= 0; s--)
    (i = e[s]) && (o = i(o) || o);
  return o;
};
const ge = 6, Oe = "@avg.internal.default-shell/save-screen", la = ({ mode: e = "save", source: r = "game" }) => {
  const a = re(), n = a.archive.useSlots(), o = a.settings.get("slotCount") ?? 30, s = a.settings.get("allowDelete") ?? !0, { phase: i, requestClose: p } = ce(a, "save-screen"), [c, h] = O(0), [y, f] = O("right"), [d, x] = O(!1), g = N(!1), M = N(!1), _ = N(!0);
  B(() => (_.current = !0, () => {
    _.current = !1;
  }), []);
  const C = Math.max(1, Math.ceil(o / ge)), v = Ee(() => {
    const S = c * ge, u = [];
    for (let R = 0; R < ge; R++) {
      const K = S + R + 1;
      if (K > o) break;
      const pe = n.find((X) => X.id === K) ?? null;
      u.push({ id: K, slot: pe });
    }
    return u;
  }, [c, n, o]);
  B(() => {
    const S = (u) => {
      if (u.key === "Escape") {
        p();
        return;
      }
      u.key === "ArrowLeft" && F(), u.key === "ArrowRight" && w();
    };
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, [c, C]);
  const F = () => {
    c > 0 && (f("left"), h((S) => S - 1));
  }, w = () => {
    c < C - 1 && (f("right"), h((S) => S + 1));
  }, P = (S) => {
    g.current || (g.current = !0, x(!0), a.archive.save(S).then((u) => {
      u && j(`已保存到 #${String(S).padStart(2, "0")}`, { type: "success" });
    }).catch((u) => {
      console.error("[save-screen] save failed", u), j("保存失败", { type: "error" });
    }).finally(() => {
      g.current = !1, _.current && x(!1);
    }));
  }, m = (S) => {
    g.current || (g.current = !0, x(!0), a.archive.load(S).catch((u) => {
      console.error("[save-screen] load failed", u), j("读取失败", { type: "error" });
    }).finally(() => {
      g.current = !1, _.current && x(!1);
    }));
  }, T = (S) => {
    a.archive.delete(S).then(() => j(`已删除 #${String(S).padStart(2, "0")}`, { type: "info" })).catch((u) => {
      console.error("[save-screen] delete failed", u), j("删除失败", { type: "error" });
    });
  }, b = (S, u) => P(S), $ = async (S, u) => {
    if (M.current) return;
    M.current = !0;
    let R = !1;
    const K = String(u).padStart(2, "0"), pe = S === "delete" ? {
      mode: "confirm",
      copyKey: "archive.delete",
      copyValues: { slot: K },
      title: `删除存档 #${K}`,
      message: "删除后无法恢复，是否继续？",
      confirmText: "删除",
      cancelText: "取消",
      tone: "danger",
      onResolve(X) {
        R = X === !0;
      }
    } : {
      mode: "confirm",
      copyKey: "archive.load",
      title: "提示",
      message: "是否要读取当前存档？",
      description: "读档后，正在进行的进度可能会丢失。",
      confirmText: "是",
      cancelText: "否",
      tone: "warning",
      onResolve(X) {
        R = X === !0;
      }
    };
    try {
      await a.system.invoke(z.Message, pe, {
        modal: !0
      });
    } catch (X) {
      console.error("[save-screen] standard confirmation failed", X);
    } finally {
      M.current = !1;
    }
    !R || !_.current || (S === "load" ? m(u) : T(u));
  }, I = (S) => {
    if (r === "title") {
      m(S);
      return;
    }
    $("load", S);
  }, A = (S) => {
    $("delete", S);
  }, E = le(i), G = W({
    hidden: { opacity: 0, transform: "translateY(14px)" },
    delay: 280
  });
  return /* @__PURE__ */ k(
    "div",
    {
      onContextMenu: (S) => {
        S.preventDefault(), p();
      },
      style: {
        position: "absolute",
        inset: 0,
        background: t.bgOverlay,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        color: t.textPrimary,
        fontFamily: t.fontUI,
        display: "flex",
        flexDirection: "column",
        willChange: "opacity",
        ...E
      },
      children: [
        /* @__PURE__ */ l(
          de,
          {
            eyebrow: e === "load" ? "Load" : "Save",
            title: e === "load" ? "读取存档" : "保存存档",
            phase: i,
            rightSlot: /* @__PURE__ */ k(ae, { children: [
              /* @__PURE__ */ k(
                "span",
                {
                  style: {
                    fontFamily: t.fontMono,
                    fontSize: 14,
                    color: t.textMuted,
                    fontWeight: 600,
                    fontVariantNumeric: "tabular-nums",
                    marginRight: 4
                  },
                  children: [
                    String(c + 1).padStart(2, "0"),
                    " /",
                    " ",
                    String(C).padStart(2, "0")
                  ]
                }
              ),
              /* @__PURE__ */ l(oe, { onClick: p })
            ] })
          }
        ),
        /* @__PURE__ */ k(
          "div",
          {
            style: {
              flex: 1,
              display: "grid",
              gridTemplateColumns: "88px 1fr 88px",
              gap: 16,
              padding: "0 56px 24px",
              minHeight: 0,
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ l(
                Fe,
                {
                  dir: "left",
                  disabled: c === 0,
                  onClick: F,
                  delay: 160,
                  phase: i
                }
              ),
              /* @__PURE__ */ l(
                "div",
                {
                  "aria-busy": d || void 0,
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gridTemplateRows: "repeat(2, 1fr)",
                    gap: 24,
                    height: "100%",
                    animation: `${y === "right" ? "avg-page-slide-in-right" : "avg-page-slide-in-left"} ${t.durBase}ms ${t.easeOut}`
                  },
                  children: v.map(({ id: S, slot: u }, R) => /* @__PURE__ */ l(
                    da,
                    {
                      id: S,
                      slot: u,
                      snapshotUrl: (u == null ? void 0 : u.snapshotDataUri) ?? null,
                      allowDelete: s,
                      mode: e,
                      busy: d,
                      onSave: () => b(S),
                      onLoad: () => I(S),
                      onDelete: () => A(S),
                      animationDelay: 120 + R * 40,
                      phase: i
                    },
                    S
                  ))
                },
                c
              ),
              /* @__PURE__ */ l(
                Fe,
                {
                  dir: "right",
                  disabled: c >= C - 1,
                  onClick: w,
                  delay: 160,
                  phase: i
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ l(
          "footer",
          {
            style: {
              padding: "16px 0 40px",
              display: "flex",
              justifyContent: "center",
              gap: 10,
              ...G
            },
            children: Array.from({ length: C }).map((S, u) => /* @__PURE__ */ l(
              ca,
              {
                active: u === c,
                onClick: () => {
                  f(u > c ? "right" : "left"), h(u);
                },
                label: `第 ${u + 1} 页`
              },
              u
            ))
          }
        )
      ]
    }
  );
}, ca = ({ active: e, onClick: r, label: a }) => {
  const n = Y();
  return /* @__PURE__ */ l(
    "button",
    {
      ...n.handlers,
      onClick: r,
      "aria-label": a,
      style: {
        appearance: "none",
        width: e ? 32 : 8,
        height: 8,
        borderRadius: 999,
        border: "none",
        padding: 0,
        background: e ? t.accent : t.borderRegular,
        cursor: "default",
        boxShadow: e ? `0 0 12px ${t.accentGlow}` : "none",
        transform: n.pressed ? "scale(0.85)" : "scale(1)",
        transition: `width ${t.durBase}ms ${t.easeOut}, background ${t.durBase}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}, box-shadow ${t.durBase}ms ${t.easeOut}`
      }
    }
  );
}, da = ({
  id: e,
  slot: r,
  snapshotUrl: a,
  allowDelete: n,
  mode: o,
  busy: s,
  onSave: i,
  onLoad: p,
  onDelete: c,
  animationDelay: h,
  phase: y
}) => {
  const [f, d] = O(!1), [x, g] = O(!1), M = Y(), _ = r === null, C = o === "load" && _, v = !C && !s, F = String(e).padStart(2, "0"), w = _ ? o === "save" ? `保存到空槽位 #${F}` : `空槽位 #${F}` : o === "save" ? `覆盖存档 #${F}` : `读取存档 #${F}`, P = () => {
    v && (o === "save" ? i() : p());
  }, m = Ee(() => {
    const b = e * 37 % 360;
    return `linear-gradient(135deg,
      hsl(${b}, 12%, 22%) 0%,
      hsl(${(b + 50) % 360}, 10%, 16%) 100%)`;
  }, [e]), T = W({
    hidden: {
      opacity: 0,
      transform: "translateY(18px) scale(0.97)"
    },
    delay: h,
    duration: t.durSlow
  });
  return /* @__PURE__ */ l(
    "div",
    {
      style: { display: "flex", ...T },
      children: /* @__PURE__ */ k(
        "article",
        {
          onMouseEnter: () => {
            v && d(!0);
          },
          onMouseLeave: (b) => {
            d(!1), g(!1), M.handlers.onPointerLeave(b);
          },
          onPointerDown: (b) => {
            v && M.handlers.onPointerDown(b);
          },
          style: {
            flex: 1,
            position: "relative",
            background: t.bgSurface,
            border: `1.5px solid ${f && v ? t.borderAccent : t.borderSubtle}`,
            borderRadius: t.radiusLg,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            transform: M.pressed ? "translateY(-2px) scale(0.98)" : f && v ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)",
            boxShadow: f && v ? "0 28px 56px rgba(0,0,0,0.55), 0 0 0 1px rgba(212,165,116,0.22), 0 0 32px rgba(212,165,116,0.10)" : "0 4px 16px rgba(0,0,0,0.25)",
            transition: `transform ${t.durFast}ms ${t.easeOut}, border-color ${t.durFast}ms ${t.easeOut}, box-shadow ${t.durBase}ms ${t.easeOut}`,
            cursor: v ? "default" : "not-allowed",
            // load 模式空槽位:整张卡灰化 + 不响应
            opacity: C ? 0.45 : 1
          },
          children: [
            /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                "aria-label": w,
                disabled: !v,
                onClick: P,
                style: {
                  position: "absolute",
                  inset: 0,
                  zIndex: 1,
                  appearance: "none",
                  border: "none",
                  padding: 0,
                  background: "transparent",
                  color: "transparent",
                  cursor: v ? "default" : "not-allowed"
                }
              }
            ),
            /* @__PURE__ */ k(
              "div",
              {
                style: {
                  position: "relative",
                  flex: "1 1 0",
                  minHeight: 0,
                  background: m,
                  overflow: "hidden"
                },
                children: [
                  a && /* @__PURE__ */ l(
                    "img",
                    {
                      src: a,
                      alt: "",
                      decoding: "async",
                      loading: "lazy",
                      draggable: !1,
                      style: {
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        pointerEvents: "none",
                        userSelect: "none"
                      }
                    }
                  ),
                  /* @__PURE__ */ k(
                    "div",
                    {
                      style: {
                        position: "absolute",
                        top: 14,
                        left: 16,
                        fontFamily: t.fontMono,
                        fontSize: 13,
                        letterSpacing: "0.24em",
                        color: t.textPrimary,
                        textShadow: "0 1px 6px rgba(0,0,0,0.9)",
                        background: "rgba(0,0,0,0.45)",
                        padding: "5px 11px",
                        borderRadius: 6,
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        fontWeight: 600
                      },
                      children: [
                        "#",
                        String(e).padStart(2, "0")
                      ]
                    }
                  ),
                  (r == null ? void 0 : r.isQuickSave) && /* @__PURE__ */ l(
                    "div",
                    {
                      style: {
                        position: "absolute",
                        top: 14,
                        right: 16,
                        fontFamily: t.fontMono,
                        fontSize: 11,
                        letterSpacing: "0.24em",
                        color: t.accent,
                        background: "rgba(0,0,0,0.45)",
                        padding: "5px 11px",
                        borderRadius: 6,
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        fontWeight: 700
                      },
                      children: "QUICK"
                    }
                  ),
                  !_ && n && !s && /* @__PURE__ */ l(
                    "button",
                    {
                      type: "button",
                      "aria-label": `删除存档 #${F}`,
                      "aria-hidden": !f,
                      tabIndex: f ? 0 : -1,
                      onClick: (b) => {
                        b.stopPropagation(), c();
                      },
                      onPointerDown: (b) => b.stopPropagation(),
                      onMouseEnter: (b) => {
                        b.stopPropagation(), g(!0);
                      },
                      onMouseLeave: (b) => {
                        b.stopPropagation(), g(!1);
                      },
                      onFocus: () => {
                        d(!0), g(!0);
                      },
                      onBlur: () => {
                        d(!1), g(!1);
                      },
                      style: {
                        position: "absolute",
                        top: 14,
                        right: r != null && r.isQuickSave ? 98 : 16,
                        zIndex: 3,
                        width: 42,
                        height: 42,
                        borderRadius: "50%",
                        border: `1.5px solid ${x ? "rgba(255,154,146,0.96)" : "rgba(255,126,116,0.82)"}`,
                        background: x ? "rgba(255,232,230,0.96)" : "rgba(255,246,245,0.88)",
                        color: t.danger,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: f ? 1 : 0,
                        visibility: f ? "visible" : "hidden",
                        transform: f ? `translateY(0) scale(${x ? 1.1 : 1}) rotate(${x ? 4 : 0}deg)` : "translateY(-4px) scale(0.92) rotate(0deg)",
                        pointerEvents: f ? "auto" : "none",
                        boxShadow: x ? "0 16px 34px rgba(0,0,0,0.38), 0 0 0 2px rgba(224,99,90,0.22), 0 0 30px rgba(224,99,90,0.38)" : "0 12px 26px rgba(0,0,0,0.30), 0 0 0 2px rgba(255,255,255,0.30), 0 0 22px rgba(224,99,90,0.22)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        transition: `opacity ${t.durFast}ms ${t.easeOut}, visibility ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}, background ${t.durFast}ms ${t.easeOut}, box-shadow ${t.durFast}ms ${t.easeOut}`,
                        cursor: "default"
                      },
                      children: /* @__PURE__ */ k("svg", { width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": "true", children: [
                        /* @__PURE__ */ l(
                          "path",
                          {
                            d: "M5 5l10 10M15 5 5 15",
                            fill: "none",
                            stroke: "rgba(255,255,255,0.98)",
                            strokeWidth: "4.8",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        ),
                        /* @__PURE__ */ l(
                          "path",
                          {
                            d: "M5 5l10 10M15 5 5 15",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.6",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        )
                      ] })
                    }
                  ),
                  _ && /* @__PURE__ */ l(
                    "div",
                    {
                      style: {
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: t.textFaint,
                        fontFamily: t.fontDisplay,
                        fontSize: 24,
                        fontWeight: 500,
                        letterSpacing: "0.08em"
                      },
                      children: "EMPTY"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ l(
              "div",
              {
                style: {
                  padding: "14px 18px 16px",
                  background: t.bgSunken,
                  borderTop: `1px solid ${t.borderSubtle}`,
                  minHeight: 72
                },
                children: r ? /* @__PURE__ */ k(ae, { children: [
                  r.currentSpeaker && /* @__PURE__ */ l(
                    "div",
                    {
                      style: {
                        fontFamily: t.fontUI,
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.04em",
                        color: t.accent,
                        marginBottom: 6
                      },
                      children: r.currentSpeaker
                    }
                  ),
                  /* @__PURE__ */ l(
                    "div",
                    {
                      style: {
                        fontSize: 14,
                        lineHeight: 1.55,
                        color: t.textPrimary,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        textWrap: "pretty",
                        fontWeight: 400
                      },
                      children: r.currentDialogueText || "—"
                    }
                  ),
                  /* @__PURE__ */ l(
                    "div",
                    {
                      style: {
                        marginTop: 8,
                        fontFamily: t.fontMono,
                        fontSize: 11,
                        letterSpacing: "0.06em",
                        color: t.textFaint,
                        fontWeight: 500
                      },
                      children: pa(r.modifiedTime)
                    }
                  )
                ] }) : /* @__PURE__ */ l(
                  "div",
                  {
                    style: {
                      fontFamily: t.fontMono,
                      fontSize: 12,
                      letterSpacing: "0.20em",
                      color: t.textFaint,
                      textTransform: "uppercase",
                      fontWeight: 600
                    },
                    children: "no data"
                  }
                )
              }
            )
          ]
        }
      )
    }
  );
}, Fe = ({ dir: e, disabled: r, onClick: a, delay: n }) => {
  const [o, s] = O(!1), i = Y(), p = W({
    hidden: { opacity: 0, transform: "translateY(14px)" },
    delay: n
  });
  return /* @__PURE__ */ l(
    "div",
    {
      style: { display: "flex", ...p },
      children: /* @__PURE__ */ l(
        "button",
        {
          onClick: a,
          disabled: r,
          onMouseEnter: () => s(!0),
          onMouseLeave: (c) => {
            s(!1), i.handlers.onPointerLeave(c);
          },
          onPointerDown: i.handlers.onPointerDown,
          "aria-label": e === "left" ? "上一页" : "下一页",
          style: {
            appearance: "none",
            background: o && !r ? t.accentSoft : "transparent",
            border: `1.5px solid ${o && !r ? t.borderAccent : t.borderSubtle}`,
            borderRadius: "50%",
            width: 64,
            height: 64,
            color: r ? t.textFaint : t.textPrimary,
            cursor: r ? "not-allowed" : "default",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: r ? 0.25 : 1,
            boxShadow: o && !r ? `0 8px 24px rgba(0,0,0,0.4), 0 0 24px ${t.accentGlow}` : "0 2px 8px rgba(0,0,0,0.2)",
            transform: i.pressed ? "scale(0.92)" : o && !r ? e === "left" ? "translateX(-6px) scale(1.05)" : "translateX(6px) scale(1.05)" : "translateX(0) scale(1)",
            transition: `border-color ${t.durFast}ms ${t.easeOut}, opacity ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}, background ${t.durFast}ms ${t.easeOut}, box-shadow ${t.durBase}ms ${t.easeOut}`
          },
          children: /* @__PURE__ */ l("svg", { width: "20", height: "20", viewBox: "0 0 20 20", "aria-hidden": !0, children: e === "left" ? /* @__PURE__ */ l(
            "path",
            {
              d: "M13 3L6 10l7 7",
              stroke: "currentColor",
              strokeWidth: "2",
              fill: "none",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ) : /* @__PURE__ */ l(
            "path",
            {
              d: "M7 3l7 7-7 7",
              stroke: "currentColor",
              strokeWidth: "2",
              fill: "none",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ) })
        }
      )
    }
  );
};
function pa(e) {
  const r = new Date(e), a = (Date.now() - e) / 6e4;
  return a < 1 ? "刚刚" : a < 60 ? `${Math.floor(a)} 分钟前` : a < 60 * 24 ? `${Math.floor(a / 60)} 小时前` : r.toLocaleString("zh-CN", {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}
let Te = class extends te {
  // 2026-05 Internal Extension Points:删除 slotUI 字段,改由项目级
  // systemBindings 控制(在 Studio 项目设置 → 系统 面板配置)。
  // 2026-10 删除了 slotCount / allowDelete 设置:可视化存档界面用存档格子自己的
  // 「槽位总数」「允许管理」属性。老工程里存过的值保留不清理。
  // 注:F5 / F9 快捷键由 ctx.input.registerAction (走 KeyBindingSystem) 注册,
  // 玩家在个性化 → 输入按键 tab 改键。
  /**
   * 注册快存/快读语义动作,然后订阅触发。键位由 KeyBindingSystem 管理:
   *   - default_keys: F5 / F9 (跟之前 settings 默认一致)
   *   - 玩家在"输入按键"tab 改键 → 自动生效,不需要 settings.subscribe
   *   - 跨存档持久化(走 GAME_SETTINGS_TABLE.userKeyBindings)
   */
  static onRegister(e) {
    e.archive.preloadSlots();
    let r = !0;
    e.visualUI.onBeforeOpen(Oe, async (a = {}) => {
      r = a.reuseSnapshot !== !0, !(a.mode === "load" || !r) && await e.archive.cacheGameSnapshot();
    }), e.visualUI.onOpen(Oe, (a) => {
      const n = r;
      r = !0, n && a.onClose(() => e.archive.clearGameSnapshot());
    }), e.input.registerAction({
      id: "avg.internal.default-shell.quick-save",
      label: "快速存档",
      defaultKeys: ["F5"]
    }), e.input.registerAction({
      id: "avg.internal.default-shell.quick-load",
      label: "快速读档",
      defaultKeys: ["F9"]
    }), e.input.onAction("avg.internal.default-shell.quick-save", () => {
      e.archive.quickSave().then(() => j("已快速存档 (F5)", { type: "success" })).catch((a) => {
        console.error("[save-screen] quickSave failed", a), j("快速存档失败", { type: "error" });
      });
    }), e.input.onAction("avg.internal.default-shell.quick-load", async () => {
      try {
        await e.archive.quickLoad() || j("没有可读取的快速存档 (F5 创建)", { type: "warn" });
      } catch (a) {
        console.error("[save-screen] quickLoad failed", a), j("快速读档失败", { type: "error" });
      }
    });
  }
  /**
   * onInit 在 React 把 SaveScreen 渲染进 DOM **之前**触发。
   * 此时画面上还没有 SaveScreen 自身覆盖,触发引擎截图正好拿到"打开存档画面
   * 之前"的纯游戏画面。缓存到 ArchiveSystem,后续点保存复用,完全不闪。
   *
   * 见 archive-system.ts cachedGameSnapshot 字段说明。
   */
  onInit() {
    var e, r;
    ((e = this.data) == null ? void 0 : e.mode) === "load" || ((r = this.data) == null ? void 0 : r.reuseSnapshot) === !0 || this.context.archive.cacheGameSnapshot();
  }
  /** onClose 清缓存,避免下次打开 SaveScreen 时还用着上次的旧画面。 */
  onClose() {
    var e;
    ((e = this.data) == null ? void 0 : e.reuseSnapshot) !== !0 && this.context.archive.clearGameSnapshot();
  }
  render() {
    const e = this.data, r = (e == null ? void 0 : e.mode) === "save" || (e == null ? void 0 : e.mode) === "load" ? e.mode : void 0, a = (e == null ? void 0 : e.source) === "title" || (e == null ? void 0 : e.source) === "game" ? e.source : void 0, n = (e == null ? void 0 : e.reuseSnapshot) === !0;
    return {
      component: la,
      props: { mode: r, source: a, reuseSnapshot: n }
    };
  }
};
Te = ia([
  ee({
    id: "save-screen",
    label: "存档画面",
    exposeUI: !1,
    // 保留快存/快读和截图控制器,React 版不再进入 UI 列表
    autonomous: !0,
    // F5/F9 全局键由 onRegister 绑定
    /**
     * 2026-05 Internal Extension Points §11.2:SaveScreen 同时支持 save / load 两个 slot,
     * 通过 mode payload 区分(由 ctx.system.invoke 透传)。
     *
     * 2026-05-19 实装:ctx.system.invoke(Save) → payload 默认填 { mode: "save" };
     * ctx.system.invoke(Load) → 调用方应该传 { mode: "load" }。
     * 兼容:payload 为空时按 "save" 模式渲染(toolbar 现有调用没传 payload)。
     */
    supportsSlot: [z.Save, z.Load]
  })
], Te);
var ua = Object.getOwnPropertyDescriptor, fa = (e, r, a, n) => {
  for (var o = n > 1 ? void 0 : n ? ua(r, a) : r, s = e.length - 1, i; s >= 0; s--)
    (i = e[s]) && (o = i(o) || o);
  return o;
};
const ga = () => {
  const e = re(), r = e.history.useSnapshot(), a = e.settings.get("allowVoiceReplay") ?? !0, n = e.settings.get("maxEntries") ?? 200, { phase: o, requestClose: s } = ce(e, "history-screen"), i = r.entries.slice(-n), p = N(null);
  B(() => {
    const g = p.current;
    if (!g) return;
    const M = window.setTimeout(() => {
      g.scrollTop = g.scrollHeight;
    }, 100);
    return () => window.clearTimeout(M);
  }, [i.length]), B(() => {
    const g = (_) => {
      _.key === "Escape" && s();
    }, M = (_) => {
      _.button === 1 && (_.preventDefault(), s());
    };
    return window.addEventListener("keydown", g), window.addEventListener("auxclick", M), () => {
      window.removeEventListener("keydown", g), window.removeEventListener("auxclick", M);
    };
  }, [s]);
  const h = Math.max(0, i.length - 12), y = le(o), f = W({
    hidden: { opacity: 0, transform: "scaleY(0)" },
    delay: 120,
    duration: t.durSlow + 80
  }), d = W({
    hidden: { opacity: 0, transform: "translateY(14px)" },
    delay: 180
  });
  return /* @__PURE__ */ k(
    "div",
    {
      onContextMenu: (g) => {
        g.preventDefault(), s();
      },
      style: {
        position: "absolute",
        inset: 0,
        background: t.bgOverlayStrong,
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        color: t.textPrimary,
        fontFamily: t.fontUI,
        display: "flex",
        flexDirection: "column",
        willChange: "opacity",
        ...y
      },
      children: [
        /* @__PURE__ */ l(
          de,
          {
            eyebrow: "History",
            title: "历史回顾",
            phase: o,
            rightSlot: /* @__PURE__ */ k(ae, { children: [
              /* @__PURE__ */ k(
                "span",
                {
                  style: {
                    fontFamily: t.fontMono,
                    fontSize: 14,
                    color: t.textMuted,
                    fontWeight: 600,
                    fontVariantNumeric: "tabular-nums",
                    marginRight: 4
                  },
                  children: [
                    i.length,
                    " 条"
                  ]
                }
              ),
              /* @__PURE__ */ l(oe, { onClick: s })
            ] })
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            ref: p,
            className: "avg-shell-scrollbar",
            style: {
              flex: 1,
              overflowY: "auto",
              padding: "24px 80px 80px"
            },
            children: /* @__PURE__ */ k(
              "div",
              {
                style: {
                  maxWidth: 880,
                  margin: "0 auto",
                  position: "relative"
                },
                children: [
                  /* @__PURE__ */ l(
                    "div",
                    {
                      style: {
                        position: "absolute",
                        left: 156,
                        top: 8,
                        bottom: 8,
                        width: 1.5,
                        background: `linear-gradient(180deg, transparent 0%, ${t.borderRegular} 8%, ${t.borderRegular} 92%, transparent 100%)`,
                        transformOrigin: "top",
                        ...f
                      }
                    }
                  ),
                  i.length === 0 && /* @__PURE__ */ l(
                    "div",
                    {
                      style: {
                        textAlign: "center",
                        marginTop: 100,
                        fontFamily: t.fontDisplay,
                        fontSize: 22,
                        color: t.textFaint,
                        fontWeight: 500,
                        ...d
                      },
                      children: "暂无历史记录"
                    }
                  ),
                  i.map((g, M) => {
                    const _ = M >= h, C = _ ? 140 + (M - h) * 30 : 0;
                    return /* @__PURE__ */ l(
                      ya,
                      {
                        speaker: g.name,
                        text: g.text,
                        voiceUri: a ? g.voiceUri : void 0,
                        isChoice: !!g.isChoice,
                        onReplay: (v) => void e.history.replayVoice(v),
                        animationDelay: C,
                        shouldAnimate: _
                      },
                      g.uuid ?? M
                    );
                  })
                ]
              }
            )
          }
        )
      ]
    }
  );
}, ya = ({
  speaker: e,
  text: r,
  voiceUri: a,
  isChoice: n,
  onReplay: o,
  animationDelay: s,
  shouldAnimate: i
}) => {
  const [p, c] = O(!1), h = W({
    hidden: i ? { opacity: 0, transform: "translateY(12px) scale(0.98)" } : {},
    delay: s
  });
  return /* @__PURE__ */ l("div", { style: i ? h : void 0, children: /* @__PURE__ */ k(
    "div",
    {
      onMouseEnter: () => c(!0),
      onMouseLeave: () => c(!1),
      style: {
        display: "grid",
        gridTemplateColumns: "144px 24px 1fr auto",
        gap: 16,
        padding: "18px 16px",
        position: "relative",
        alignItems: "start",
        borderRadius: t.radiusMd,
        background: p ? t.accentSoft : "transparent",
        marginLeft: -16,
        marginRight: -16,
        transition: `background ${t.durBase}ms ${t.easeOut}`
      },
      children: [
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              fontFamily: t.fontUI,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: n ? t.accent : t.textPrimary,
              textAlign: "right",
              paddingTop: 2,
              paddingRight: 8
            },
            children: n ? "▸ 选择" : e || ""
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "relative",
              height: "100%",
              display: "flex",
              justifyContent: "center"
            },
            children: /* @__PURE__ */ l(
              "div",
              {
                style: {
                  width: 10,
                  height: 10,
                  marginTop: 8,
                  borderRadius: "50%",
                  background: p || n ? t.accent : t.borderStrong,
                  border: `2.5px solid ${t.bgOverlayStrong}`,
                  transition: `background ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}`,
                  transform: p ? "scale(1.4)" : "scale(1)",
                  boxShadow: p ? `0 0 0 6px ${t.accentSoft}, 0 0 16px ${t.accentGlow}` : "none"
                }
              }
            )
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              fontSize: 16,
              lineHeight: 1.7,
              color: n ? t.accent : t.textPrimary,
              fontStyle: "normal",
              fontWeight: n ? 600 : 400,
              paddingTop: 0,
              textWrap: "pretty"
            },
            children: r
          }
        ),
        /* @__PURE__ */ l("div", { style: { paddingTop: 0 }, children: a && /* @__PURE__ */ l(
          ma,
          {
            onClick: () => o(a),
            highlight: p
          }
        ) })
      ]
    }
  ) });
}, ma = ({ onClick: e, highlight: r }) => {
  const a = Y();
  return /* @__PURE__ */ l(
    "button",
    {
      onClick: e,
      onPointerDown: a.handlers.onPointerDown,
      onPointerLeave: a.handlers.onPointerLeave,
      "aria-label": "重播语音",
      title: "重播语音",
      style: {
        appearance: "none",
        width: 36,
        height: 36,
        borderRadius: "50%",
        border: `1.5px solid ${r ? t.borderAccent : t.borderSubtle}`,
        background: r ? t.accentSoft : "transparent",
        color: r ? t.accent : t.textMuted,
        cursor: "default",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: a.pressed ? "scale(0.92)" : "scale(1)",
        transition: `all ${t.durFast}ms ${t.easeOut}`,
        boxShadow: r ? `0 0 12px ${t.accentGlow}` : "none"
      },
      children: /* @__PURE__ */ l("svg", { width: "13", height: "13", viewBox: "0 0 13 13", "aria-hidden": !0, children: /* @__PURE__ */ l(
        "path",
        {
          d: "M3 2.5v8l7-4z",
          fill: "currentColor",
          stroke: "currentColor",
          strokeWidth: "0.5",
          strokeLinejoin: "round"
        }
      ) })
    }
  );
};
let Pe = class extends te {
  // 2026-05 Internal Extension Points:删除 slotUI 字段,改由项目级
  // systemBindings 控制(在 Studio 项目设置 → 系统 面板配置)。
  // 2026-10 删除了 maxEntries / allowVoiceReplay 设置:可视化历史界面用历史列表
  // 自己的「最大条数」「语音重播」属性。老工程里存过的值保留不清理。
  // 注:呼出快捷键由 ctx.input.registerAction (走 KeyBindingSystem) 注册,
  // 玩家在个性化 → 输入按键 tab 改键。
  /**
   * 注册"打开历史画面"语义动作 + 订阅触发。键位由 KeyBindingSystem 管理:
   *   - default_keys: middleclick (鼠标中键,跟之前 settings 默认一致)
   *   - 玩家在"输入按键"tab 改键 → 自动生效
   */
  static onRegister(e) {
    e.input.registerAction({
      id: "avg.internal.default-shell.open-history",
      label: "呼出历史画面",
      defaultKeys: ["middleclick"]
    }), e.input.onAction("avg.internal.default-shell.open-history", () => {
      J(
        e.system.invoke(z.History, void 0, {
          modal: !0
        })
      );
    });
  }
  render() {
    return { component: ga, props: {} };
  }
};
Pe = fa([
  ee({
    id: "history-screen",
    label: "历史画面",
    exposeUI: !1,
    // 保留呼出快捷键,React 版不再进入 UI 列表
    autonomous: !0,
    // 全局打开历史快捷键由 onRegister 绑定
    /** 2026-05 Internal Extension Points §6.1:声明本 UI 实现"历史"槽位。 */
    supportsSlot: z.History
  })
], Pe);
const Qt = 50, ba = 100;
function ha(e) {
  if (typeof e == "number")
    return Number.isFinite(e) ? e : null;
  if (typeof e != "string" || e.trim() === "") return null;
  const r = Number(e);
  return Number.isFinite(r) ? r : null;
}
function xa(e) {
  const r = ha(e);
  return r === null ? Qt : Math.round(Math.max(0, Math.min(ba, r)));
}
const Le = Qt;
function se(e) {
  return xa(e);
}
var va = Object.getOwnPropertyDescriptor, Sa = (e, r, a, n) => {
  for (var o = n > 1 ? void 0 : n ? va(r, a) : r, s = e.length - 1, i; s >= 0; s--)
    (i = e[s]) && (o = i(o) || o);
  return o;
};
const Ma = () => {
  const e = re(), r = e.settings.get("allowReset") ?? !0, { phase: a, requestClose: n } = ce(e, "settings-screen"), [o, s] = e.config.useValue("masterVolume"), [i, p] = e.config.useValue("bgmVolume"), [c, h] = e.config.useValue("seVolume"), [y, f] = e.config.useValue("voiceVolume"), [d, x] = e.config.useValue("textSpeed"), [g, M] = e.config.useValue("autoModeTextSpeed"), [_, C] = e.config.useValue("skipMode"), [v, F] = e.config.useValue(
    "stopVoiceOnNextDialogue"
  ), w = e.game.window.canFullscreen(), [P, m] = e.game.window.useFullscreen(), T = () => {
    e.config.reset();
  };
  B(() => {
    const u = (R) => {
      R.key === "Escape" && n();
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [n]);
  const b = 120, $ = 35, I = 80, A = b + I * 2, E = le(a), [G, q] = O(!1);
  return B(() => {
    const u = window.setTimeout(() => q(!0), 100);
    return () => window.clearTimeout(u);
  }, []), /* @__PURE__ */ k(
    "div",
    {
      onContextMenu: (u) => {
        u.preventDefault(), n();
      },
      style: {
        position: "absolute",
        inset: 0,
        background: t.bgOverlay,
        backdropFilter: G ? "blur(24px)" : "none",
        WebkitBackdropFilter: G ? "blur(24px)" : "none",
        color: t.textPrimary,
        fontFamily: t.fontUI,
        display: "flex",
        flexDirection: "column",
        ...E
      },
      children: [
        /* @__PURE__ */ l(
          de,
          {
            eyebrow: "Preferences",
            title: "设置",
            phase: a,
            rightSlot: /* @__PURE__ */ k(ae, { children: [
              r && /* @__PURE__ */ l(Gr, { onClick: T, children: "恢复默认" }),
              /* @__PURE__ */ l(oe, { onClick: n })
            ] })
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            className: "avg-shell-scrollbar",
            style: {
              flex: 1,
              overflowY: "auto",
              padding: "32px 80px 80px"
            },
            children: /* @__PURE__ */ k(
              "div",
              {
                style: {
                  maxWidth: 880,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 40
                },
                children: [
                  /* @__PURE__ */ k(ye, { title: "音量", sectionDelay: b - 40, phase: a, children: [
                    /* @__PURE__ */ l(
                      Q,
                      {
                        label: "主音量",
                        value: o ?? 100,
                        onChange: (u) => s(u),
                        delay: b + $ * 0,
                        phase: a
                      }
                    ),
                    /* @__PURE__ */ l(
                      Q,
                      {
                        label: "背景音乐",
                        value: i ?? 100,
                        onChange: (u) => p(u),
                        delay: b + $ * 1,
                        phase: a
                      }
                    ),
                    /* @__PURE__ */ l(
                      Q,
                      {
                        label: "音效",
                        value: c ?? 100,
                        onChange: (u) => h(u),
                        delay: b + $ * 2,
                        phase: a
                      }
                    ),
                    /* @__PURE__ */ l(
                      Q,
                      {
                        label: "语音",
                        value: y ?? 100,
                        onChange: (u) => f(u),
                        delay: b + $ * 3,
                        phase: a,
                        isLast: !0
                      }
                    )
                  ] }),
                  /* @__PURE__ */ k(ye, { title: "文本与播放", sectionDelay: b + I, phase: a, children: [
                    /* @__PURE__ */ l(
                      Q,
                      {
                        label: "文本速度",
                        value: se(
                          d ?? Le
                        ),
                        onChange: (u) => x(se(u)),
                        delay: b + I + $ * 1,
                        phase: a
                      }
                    ),
                    /* @__PURE__ */ l(
                      Q,
                      {
                        label: "自动播放速度",
                        value: se(
                          g ?? Le
                        ),
                        onChange: (u) => M(se(u)),
                        delay: b + I + $ * 2,
                        phase: a
                      }
                    ),
                    /* @__PURE__ */ l(ie, { label: "跳过模式", delay: b + I + $ * 3, phase: a, children: /* @__PURE__ */ l(
                      Re,
                      {
                        options: [
                          { value: "read", label: "只跳已读" },
                          { value: "all", label: "全部跳过" }
                        ],
                        value: _ ?? "read",
                        onChange: (u) => C(u)
                      }
                    ) }),
                    /* @__PURE__ */ l(ie, { label: "切换对话停止上句语音", delay: b + I + $ * 4, phase: a, isLast: !0, children: /* @__PURE__ */ l(
                      _a,
                      {
                        checked: !!v,
                        onChange: (u) => F(u)
                      }
                    ) })
                  ] }),
                  w && /* @__PURE__ */ l(
                    ye,
                    {
                      title: "显示",
                      sectionDelay: A,
                      phase: a,
                      children: /* @__PURE__ */ l(
                        ie,
                        {
                          label: "屏幕模式",
                          delay: A + $,
                          phase: a,
                          isLast: !0,
                          children: /* @__PURE__ */ l(
                            Re,
                            {
                              options: [
                                { value: "windowed", label: "窗口" },
                                { value: "fullscreen", label: "全屏" }
                              ],
                              value: P ? "fullscreen" : "windowed",
                              onChange: (u) => m(u === "fullscreen")
                            }
                          )
                        }
                      )
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
}, ye = ({ title: e, sectionDelay: r, children: a }) => {
  const n = W({
    hidden: { opacity: 0, transform: "translateX(-16px)" },
    delay: r
  }), o = W({
    hidden: { opacity: 0, transform: "scaleX(0)" },
    delay: r + 60
  });
  return /* @__PURE__ */ k("section", { children: [
    /* @__PURE__ */ k(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "baseline",
          gap: 16,
          marginBottom: 20,
          ...n
        },
        children: [
          /* @__PURE__ */ l(
            "h3",
            {
              style: {
                fontFamily: t.fontDisplay,
                fontSize: 24,
                fontWeight: 700,
                margin: 0,
                letterSpacing: "0.005em"
              },
              children: e
            }
          ),
          /* @__PURE__ */ l(
            "div",
            {
              style: {
                flex: 1,
                height: 1,
                background: `linear-gradient(90deg, ${t.borderRegular} 0%, transparent 100%)`,
                transformOrigin: "left",
                ...o
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l(
      "div",
      {
        style: {
          background: t.bgSurface,
          border: `1px solid ${t.borderSubtle}`,
          borderRadius: t.radiusLg,
          padding: "8px 32px",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)"
        },
        children: a
      }
    )
  ] });
}, ie = ({ label: e, delay: r, isLast: a, children: n }) => {
  const o = W({
    hidden: { opacity: 0, transform: "translateY(12px) scale(0.98)" },
    delay: r
  });
  return /* @__PURE__ */ k(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "20px 0",
        borderBottom: a ? "none" : `1px solid ${t.borderSubtle}`,
        ...o
      },
      children: [
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              minWidth: 200,
              fontSize: 16,
              color: t.textPrimary,
              fontWeight: 500
            },
            children: e
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              flex: 1,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center"
            },
            children: n
          }
        )
      ]
    }
  );
}, Q = ({ label: e, value: r, onChange: a, delay: n, phase: o, isLast: s }) => {
  const i = Number.isFinite(r) ? Math.max(0, Math.min(100, r)) : 0;
  return /* @__PURE__ */ k(ie, { label: e, delay: n, phase: o, isLast: s, children: [
    /* @__PURE__ */ l(wa, { value: i, onChange: a, min: 0, max: 100 }),
    /* @__PURE__ */ l(
      "div",
      {
        style: {
          fontFamily: t.fontMono,
          fontSize: 14,
          color: t.textPrimary,
          minWidth: 48,
          textAlign: "right",
          paddingLeft: 20,
          fontVariantNumeric: "tabular-nums",
          fontWeight: 600
        },
        children: Math.round(i)
      }
    )
  ] });
}, wa = ({ value: e, min: r, max: a, onChange: n }) => {
  const o = N(null), [s, i] = O(!1), [p, c] = O(!1), y = ((Number.isFinite(e) ? Math.max(r, Math.min(a, e)) : r) - r) / (a - r) * 100, f = (d) => {
    const x = o.current;
    if (!x) return;
    const g = x.getBoundingClientRect(), M = Math.max(0, Math.min(1, (d - g.left) / g.width));
    n(r + M * (a - r));
  };
  return B(() => {
    if (!s) return;
    const d = (g) => f(g.clientX), x = () => i(!1);
    return window.addEventListener("pointermove", d), window.addEventListener("pointerup", x), () => {
      window.removeEventListener("pointermove", d), window.removeEventListener("pointerup", x);
    };
  }, [s]), /* @__PURE__ */ k(
    "div",
    {
      ref: o,
      onPointerDown: (d) => {
        i(!0), f(d.clientX);
      },
      onMouseEnter: () => c(!0),
      onMouseLeave: () => c(!1),
      style: {
        position: "relative",
        flex: 1,
        height: 28,
        display: "flex",
        alignItems: "center",
        cursor: "default",
        userSelect: "none"
      },
      children: [
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              left: 0,
              right: 0,
              height: 5,
              background: t.borderSubtle,
              borderRadius: 999
            }
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              left: 0,
              width: `${y}%`,
              height: 5,
              background: `linear-gradient(90deg, ${t.accent} 0%, ${t.accent} 100%)`,
              borderRadius: 999,
              boxShadow: p || s ? `0 0 12px ${t.accentGlow}` : "none",
              transition: s ? "none" : `width ${t.durFast}ms ${t.easeOut}, box-shadow ${t.durBase}ms ${t.easeOut}`
            }
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              left: `${y}%`,
              width: 20,
              height: 20,
              marginLeft: -10,
              borderRadius: "50%",
              background: t.textPrimary,
              boxShadow: s || p ? `0 0 0 8px ${t.accentSoft}, 0 4px 12px rgba(0,0,0,0.5)` : "0 2px 8px rgba(0,0,0,0.4)",
              transform: s ? "scale(1.18)" : p ? "scale(1.08)" : "scale(1)",
              transition: s ? `box-shadow ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}` : `left ${t.durFast}ms ${t.easeOut}, box-shadow ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}`
            }
          }
        )
      ]
    }
  );
}, Re = ({ options: e, value: r, onChange: a }) => {
  const n = e.findIndex((s) => s.value === r), o = n >= 0 ? n : 0;
  return /* @__PURE__ */ k(
    "div",
    {
      style: {
        position: "relative",
        display: "inline-flex",
        background: t.bgSunken,
        border: `1px solid ${t.borderSubtle}`,
        borderRadius: t.radiusMd,
        padding: 4
      },
      children: [
        /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              top: 4,
              bottom: 4,
              left: `calc(${o} * (100% - 8px) / ${e.length} + 4px)`,
              width: `calc((100% - 8px) / ${e.length})`,
              background: t.accent,
              borderRadius: t.radiusSm,
              transition: `left ${t.durBase}ms ${t.easeOut}`,
              boxShadow: `0 2px 12px ${t.accentGlow}`
            }
          }
        ),
        e.map((s) => /* @__PURE__ */ l(
          ka,
          {
            active: s.value === r,
            onClick: () => a(s.value),
            children: s.label
          },
          s.value
        ))
      ]
    }
  );
}, ka = ({ active: e, onClick: r, children: a }) => {
  const n = Y();
  return /* @__PURE__ */ l(
    "button",
    {
      ...n.handlers,
      onClick: r,
      style: {
        position: "relative",
        zIndex: 1,
        appearance: "none",
        background: "transparent",
        border: "none",
        padding: "10px 24px",
        fontSize: 14,
        fontFamily: t.fontUI,
        fontWeight: 600,
        letterSpacing: "0.02em",
        color: e ? t.textOnAccent : t.textMuted,
        cursor: "default",
        minWidth: 116,
        transform: n.pressed ? "scale(0.96)" : "scale(1)",
        transition: `color ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}`
      },
      children: a
    }
  );
}, _a = ({ checked: e, onChange: r }) => {
  const a = Y();
  return /* @__PURE__ */ l(
    "button",
    {
      ...a.handlers,
      onClick: () => r(!e),
      role: "switch",
      "aria-checked": e,
      style: {
        appearance: "none",
        position: "relative",
        width: 52,
        height: 30,
        borderRadius: 999,
        border: `1px solid ${e ? t.borderAccent : t.borderRegular}`,
        background: e ? t.accent : t.bgSunken,
        cursor: "default",
        padding: 0,
        transform: a.pressed ? "scale(0.94)" : "scale(1)",
        transition: `background ${t.durBase}ms ${t.easeOut}, border-color ${t.durBase}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}`,
        boxShadow: e ? `0 0 16px ${t.accentGlow}` : "none"
      },
      children: /* @__PURE__ */ l(
        "div",
        {
          style: {
            position: "absolute",
            top: 3,
            left: e ? 24 : 3,
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: e ? t.textOnAccent : t.textPrimary,
            boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
            transition: `left ${t.durBase}ms ${t.easeOut}, background ${t.durBase}ms ${t.easeOut}`
          }
        }
      )
    }
  );
};
let ze = class extends te {
  // 2026-05 Internal Extension Points:删除 slotUI 字段,改由项目级
  // systemBindings 控制(在 Studio 项目设置 → 系统 面板配置)。
  // 2026-10 删除了 allowReset 设置:可视化设置界面要去掉「恢复默认」直接删按钮。
  // 老工程里存过的值保留不清理。
  /**
   * 可视化设置界面(本扩展 ui/settings-screen.json)的控制器 ——
   * 扩展复合容器(视图/控制器)的第一个 dogfooding:布局住在 JSON
   * (编辑器可看可拷可改),动态行为在这里操作控件。
   * 「设置」槽位默认绑定 "ui:@avg.internal.default-shell/settings-screen"。
   * 本类只保留控制器职责,不再向 UI host 导出 React 版画面。
   */
  static onRegister(e) {
    e.visualUI.onOpen(
      "@avg.internal.default-shell/settings-screen",
      (r) => {
        var n;
        if (!e.game.window.canFullscreen())
          for (const o of [
            "display-card",
            "display-title",
            "display-label",
            "display-switch"
          ])
            (n = r.get(o)) == null || n.setHidden(!0);
        const a = r.get("reset-btn");
        a == null || a.on("click", () => {
          e.config.reset().catch((o) => {
            console.error("[settings-screen] 恢复默认设置失败", o);
          });
        });
      }
    );
  }
  render() {
    return { component: Ma, props: {} };
  }
};
ze = Sa([
  ee({
    id: "settings-screen",
    label: "设置画面",
    exposeUI: !1,
    // 保留可视化界面控制器,React 版不再进入 UI 列表
    // 2026-05 Internal Extension Points §6.1:声明本 UI 实现"设置"槽位。
    supportsSlot: z.Settings
  })
], ze);
var Ca = Object.defineProperty, $a = Object.getOwnPropertyDescriptor, Ia = (e, r, a) => r in e ? Ca(e, r, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[r] = a, Oa = (e, r, a, n) => {
  for (var o = n > 1 ? void 0 : n ? $a(r, a) : r, s = e.length - 1, i; s >= 0; s--)
    (i = e[s]) && (o = i(o) || o);
  return o;
}, Fa = (e, r, a) => Ia(e, r + "", a);
const Ta = [
  { key: "skip", label: "跳过" },
  { key: "auto", label: "自动" },
  { key: "save", label: "存档" },
  { key: "load", label: "读档" },
  { key: "quickSave", label: "快存" },
  { key: "quickLoad", label: "快读" },
  { key: "history", label: "历史" },
  { key: "settings", label: "设置" },
  { key: "hide", label: "隐藏" }
], Pa = () => {
  const e = re(), r = e.settings.useValue("showToolbar")[0] ?? !0, a = e.settings.useValue("showSkip")[0] ?? !0, n = e.settings.useValue("showAuto")[0] ?? !0, o = e.settings.useValue("showSave")[0] ?? !0, s = e.settings.useValue("showLoad")[0] ?? !0, i = e.settings.useValue("showQuickSave")[0] ?? !0, p = e.settings.useValue("showQuickLoad")[0] ?? !0, c = e.settings.useValue("showHistory")[0] ?? !0, h = e.settings.useValue("showSettings")[0] ?? !0, y = e.settings.useValue("showHide")[0] ?? !0, f = e.dialogue.useSkipMode(), d = e.dialogue.useAutoMode(), x = {
    skip: f ? "SKIP" : void 0,
    auto: d ? "AUTO" : void 0
  }, g = {
    skip: a,
    auto: n,
    save: o,
    load: s,
    quickSave: i,
    quickLoad: p,
    history: c,
    settings: h,
    hide: y
  }, [M, _] = O(!1);
  B(() => {
    const w = requestAnimationFrame(() => _(!0));
    return () => cancelAnimationFrame(w);
  }, []);
  const [C, v] = O(null);
  if (!r) return null;
  const F = (w) => {
    w === "skip" ? e.dialogue.toggleSkipMode() : w === "auto" ? e.dialogue.toggleAutoMode() : w === "settings" ? J(
      e.system.invoke(z.Settings, void 0, {
        modal: !0
      })
    ) : w === "save" ? J(
      e.system.invoke(
        z.Save,
        { mode: "save" },
        { modal: !0 }
      )
    ) : w === "load" ? J(
      e.system.invoke(
        z.Load,
        { mode: "load", source: "game" },
        { modal: !0 }
      )
    ) : w === "history" ? J(
      e.system.invoke(z.History, void 0, {
        modal: !0
      })
    ) : w === "quickSave" ? e.archive.quickSave().then(() => j("已快速存档", { type: "success" })).catch((P) => {
      console.error("[toolbar] quickSave failed", P), j("快速存档失败", { type: "error" });
    }) : w === "quickLoad" ? (async () => {
      try {
        await e.archive.quickLoad() || j("没有可读取的快速存档", { type: "warn" });
      } catch (P) {
        console.error("[toolbar] quickLoad failed", P), j("快速读档失败", { type: "error" });
      }
    })() : w === "hide" && e.dialogue.hideBox();
  };
  return /* @__PURE__ */ l(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none"
      },
      children: /* @__PURE__ */ l(
        "div",
        {
          style: {
            pointerEvents: "auto",
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "rgba(11, 13, 16, 0.82)",
            backdropFilter: "blur(20px) saturate(160%)",
            WebkitBackdropFilter: "blur(20px) saturate(160%)",
            border: `1px solid ${t.borderSubtle}`,
            borderRadius: t.radiusPill,
            padding: "8px 12px",
            boxShadow: "0 18px 48px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.06) inset, 0 0 0 1px rgba(255,255,255,0.02)",
            transform: M ? "translateY(0)" : "translateY(20px)",
            opacity: M ? 1 : 0,
            transition: `transform ${t.durSlow}ms ${t.easeOut}, opacity ${t.durBase}ms ${t.easeOut}`
          },
          children: Ta.map((w) => g[w.key] ? /* @__PURE__ */ l(
            La,
            {
              isHover: C === w.key,
              activeBadge: x[w.key],
              onMouseEnter: () => v(w.key),
              onMouseLeave: () => v(null),
              onClick: () => F(w.key),
              children: w.label
            },
            w.key
          ) : null)
        }
      )
    }
  );
}, La = ({
  isHover: e,
  activeBadge: r,
  onMouseEnter: a,
  onMouseLeave: n,
  onClick: o,
  children: s
}) => {
  const i = Y(), p = !!r;
  return /* @__PURE__ */ k(
    "button",
    {
      onMouseEnter: a,
      onMouseLeave: (c) => {
        n(), i.handlers.onPointerLeave(c);
      },
      onPointerDown: i.handlers.onPointerDown,
      onClick: o,
      style: {
        position: "relative",
        appearance: "none",
        // active 态优先级高于 hover —— 让"自动播放中"始终以 accent 配色呈现,
        // 即便鼠标没悬停也能识别。
        background: p || e ? t.accentSoft : "transparent",
        border: "none",
        color: p || e ? t.accent : t.textPrimary,
        fontFamily: t.fontUI,
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: "0.08em",
        padding: "10px 20px",
        borderRadius: t.radiusPill,
        cursor: "default",
        transform: i.pressed ? "scale(0.94) translateY(0)" : e ? "translateY(-2px) scale(1.02)" : "translateY(0) scale(1)",
        transition: `color ${t.durFast}ms ${t.easeOut}, background ${t.durFast}ms ${t.easeOut}, transform ${t.durFast}ms ${t.easeOut}`,
        // 呼吸动画只在 active 态运行;否则 animation:none 让 transition 接管样式。
        animation: p ? "avg-toolbar-active-breath 2.4s ease-in-out infinite" : "none"
      },
      children: [
        s,
        r && /* @__PURE__ */ l(
          "span",
          {
            "aria-hidden": !0,
            style: {
              position: "absolute",
              top: -4,
              right: -4,
              padding: "2px 6px",
              background: t.accent,
              color: t.textOnAccent,
              borderRadius: 999,
              fontFamily: t.fontMono,
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.12em",
              lineHeight: 1.1,
              boxShadow: `0 0 10px ${t.accentGlow}`,
              pointerEvents: "none"
            },
            children: r
          }
        )
      ]
    }
  );
}, Ae = /* @__PURE__ */ new WeakSet();
let ve = class extends te {
  /**
   * Toolbar 与对白生命周期解耦,注册后保持挂载。
   * 总开关与运行重建决定挂载；可视化文档默认跟随对白,也可关闭同步。
   */
  static onRegister(e) {
    const r = e.getHost(), a = r == null ? void 0 : r.application;
    if (a && Ae.has(a)) return;
    a && Ae.add(a);
    let n = !1, o = null, s = !1, i = 0, p = 0;
    const c = async () => {
      if (!s) {
        s = !0;
        try {
          for (; o === null || o !== n; ) {
            const f = n, d = i, x = p;
            try {
              if (f ? await e.system.invoke(z.Toolbar) : await e.system.close(z.Toolbar), x !== p) continue;
              o = f;
            } catch (g) {
              if (f !== n || d !== i)
                continue;
              console.warn(
                f ? "[toolbar] 工具栏系统槽位打开失败" : "[toolbar] 工具栏系统槽位关闭失败",
                g
              );
              return;
            }
          }
        } finally {
          s = !1;
        }
      }
    }, h = () => {
      const f = e.system.getBinding(z.Toolbar);
      return !!(f && !f.startsWith("ui:"));
    }, y = () => {
      n = (e.settings.get("showToolbar") ?? !0) && (!h() || e.dialogue.line() !== null), i += 1, c();
    };
    e.subscribe("runtime:started", () => {
      p += 1, o = null, y();
    }), e.subscribe("dialogue:changed", () => {
      h() && y();
    }), e.settings.subscribe("showToolbar", y), y();
  }
  render() {
    return { component: Pa, props: {} };
  }
};
Fa(ve, "settings", Be((e) => ({
  // 总开关:是否启用整个工具栏；对白同步由工具栏 UI 文档单独控制。
  // 关闭后,所有按钮一并隐藏。
  showToolbar: e.boolean("显示对话工具栏").default(!0)
  // 2026-10 删除了 9 个按钮级开关(showSkip 等):可视化工具栏不读它们,
  // 按钮增删在界面编辑器里完成。老工程 project.json 里存过的值保留不清理,
  // 不再显示也没有读取方。
})));
ve = Oa([
  ee({
    id: "toolbar",
    label: "工具栏",
    exposeUI: !1,
    // 保留工具栏显隐控制器,React 版不再进入 UI 列表
    autonomous: !0
    // 工具栏独立挂载,文档决定是否跟随对白显隐
    // 本类只负责同步工具栏总开关；实际打开哪份工具栏由 Toolbar 系统槽位决定。
  })
], ve);
const Ra = /* @__PURE__ */ Object.assign({ "../ui/choice-dialog.json": ar, "../ui/dialogue-box.json": nr, "../ui/gallery-screen.json": ir, "../ui/history-screen.json": cr, "../ui/input-dialog.json": pr, "../ui/loading-screen.json": fr, "../ui/message-box.json": yr, "../ui/paragraph-cinematic-centered.json": br, "../ui/paragraph-handwritten.json": xr, "../ui/paragraph-literary.json": Sr, "../ui/paragraph-sharp.json": wr, "../ui/paragraph.json": _r, "../ui/save-screen.json": $r, "../ui/settings-screen.json": Or, "../ui/title-screen.json": Tr, "../ui/toolbar.json": Lr }), Ba = Object.fromEntries(
  Object.entries(Ra).map(([e, r]) => [
    e.replace(/^.*\/([^/]+)\.json$/, "$1"),
    r.default
  ])
);
export {
  D as GalleryScreen,
  Pe as HistoryScreen,
  Te as SaveScreen,
  ze as SettingsScreen,
  ke as TitleScreen,
  ve as Toolbar,
  Se as manifest,
  Ba as visualUI
};
