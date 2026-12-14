import { jsx, jsxs } from "react/jsx-runtime";
import { useMemo, useState, useEffect, useCallback, useRef } from "react";
import { method, extension, Extension, useExtensionContext } from "@avg-studio/sdk";
const manifest = {
  id: "avg.official.image-overlay",
  name: "图片浮层",
  description: "在游戏画面显示图片，适合展示插图、CG、道具特写和提示图等内容。",
  author: "LetsGal Studio",
  version: "1.0.8",
  entry: "dist/index.mjs",
  // 参数联动与条件显隐依赖 1.12.0 的扩展方法检查器能力。
  sdkVersion: ">=1.12.0",
  riskTier: "safe",
  permissions: []
};
const IMAGE_OVERLAY_EFFECTS = [
  "fade",
  "scale",
  "from-top",
  "from-bottom",
  "from-left",
  "from-right",
  "blur",
  "none"
];
const IMAGE_OVERLAY_ANCHORS = [
  "top-left",
  "top-center",
  "top-right",
  "center-left",
  "center",
  "center-right",
  "bottom-left",
  "bottom-center",
  "bottom-right"
];
const IMAGE_OVERLAY_GALLERY_FIELDS = [
  "image2",
  "image3",
  "image4",
  "image5",
  "image6",
  "image7",
  "image8",
  "image9",
  "image10",
  "image11",
  "image12",
  "image13",
  "image14",
  "image15",
  "image16",
  "image17",
  "image18",
  "image19",
  "image20"
];
IMAGE_OVERLAY_GALLERY_FIELDS.length + 1;
function asTrimmedText(value) {
  return typeof value === "string" ? value.trim() : "";
}
function clampNumber(value, fallback, min, max) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}
function enumValue(value, values, fallback) {
  return typeof value === "string" && values.includes(value) ? value : fallback;
}
const LEGACY_POSITIONS = {
  center: [50, 50],
  top: [50, 10],
  bottom: [50, 90],
  left: [10, 50],
  right: [90, 50]
};
function normalizeCoordinate(value, axis) {
  const trimmed = value.trim().toLowerCase();
  const keywordMatch = trimmed.match(
    /^(left|top|center|right|bottom)([+-]\d+(?:\.\d+)?(?:px|%)?)?$/
  );
  if (keywordMatch) {
    const keyword = keywordMatch[1];
    const base = keyword === "center" ? 50 : keyword === "right" || keyword === "bottom" ? 100 : 0;
    const offset = keywordMatch[2];
    if (!offset) return base;
    const amount2 = Number.parseFloat(offset);
    if (!Number.isFinite(amount2)) return null;
    if (offset.endsWith("%")) return base + amount2;
    return base + amount2 / (axis === "x" ? 1280 : 720) * 100;
  }
  const numericMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)(px|%)?$/);
  if (!numericMatch) return null;
  const amount = Number.parseFloat(numericMatch[1]);
  if (!Number.isFinite(amount)) return null;
  return numericMatch[2] === "%" ? amount : amount / (axis === "x" ? 1280 : 720) * 100;
}
function formatPercent(value) {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded}%`;
}
function normalizeImageOverlayPosition(value) {
  if (typeof value === "string") {
    const legacy = LEGACY_POSITIONS[value.trim().toLowerCase()];
    if (legacy) {
      return {
        position: `(${formatPercent(legacy[0])},${formatPercent(legacy[1])})`,
        positionX: legacy[0],
        positionY: legacy[1]
      };
    }
    const pair = value.match(/^\s*\(\s*(.+?)\s*,\s*(.+?)\s*\)\s*$/);
    if (pair) {
      const x = normalizeCoordinate(pair[1], "x");
      const y = normalizeCoordinate(pair[2], "y");
      if (x !== null && y !== null) {
        const positionX = Math.min(100, Math.max(0, x));
        const positionY = Math.min(100, Math.max(0, y));
        return {
          position: `(${formatPercent(positionX)},${formatPercent(positionY)})`,
          positionX,
          positionY
        };
      }
    }
  }
  return { position: "(50%,50%)", positionX: 50, positionY: 50 };
}
function normalizeImageOverlayOptions(params) {
  const position = normalizeImageOverlayPosition(params.position);
  const gallery = params.gallery === true;
  const images = [
    params.image,
    ...gallery ? IMAGE_OVERLAY_GALLERY_FIELDS.map((field) => params[field]) : []
  ].map(asTrimmedText).filter(Boolean);
  const scale = clampNumber(params.scale, 100, 5, 1e3);
  const configuredWidth = clampNumber(params.maxWidth, 100, 5, 1e3);
  const configuredHeight = clampNumber(params.maxHeight, 100, 5, 1e3);
  const legacySeparateSize = params.separateSize === void 0 && scale === 100 && (configuredWidth !== 100 || configuredHeight !== 100);
  const separateSize = params.separateSize === true || legacySeparateSize;
  const maxWidth = !separateSize ? scale : configuredWidth;
  const maxHeight = !separateSize ? scale : configuredHeight;
  return {
    image: images[0] ?? "",
    gallery,
    images,
    altText: asTrimmedText(params.altText) || "剧情图片",
    enterEffect: enumValue(
      params.enterEffect,
      IMAGE_OVERLAY_EFFECTS,
      "scale"
    ),
    exitEffect: enumValue(
      params.exitEffect,
      IMAGE_OVERLAY_EFFECTS,
      "scale"
    ),
    ...position,
    anchor: enumValue(params.anchor, IMAGE_OVERLAY_ANCHORS, "center"),
    // 时长类字段允许 Studio 手输超过滑杆上限，这里只拦截明显异常的变量值。
    delayMs: Math.round(clampNumber(params.delay, 0, 0, 600) * 1e3),
    enterMs: Math.round(
      clampNumber(params.enterDuration, 0.35, 0, 60) * 1e3
    ),
    holdMs: Math.round(
      clampNumber(params.holdDuration, 3, 0, 3600) * 1e3
    ),
    exitMs: Math.round(
      clampNumber(params.exitDuration, 0.25, 0, 60) * 1e3
    ),
    scale,
    separateSize,
    maxWidth,
    maxHeight,
    // CSS 圆角超过图片一半会自动饱和，超大值无害，只挡非法数字。
    borderRadius: clampNumber(params.borderRadius, 4, 0, 9999),
    closeOnClick: params.closeOnClick !== false,
    modal: params.modal === true,
    backdropOpacity: clampNumber(params.backdropOpacity, 0.58, 0, 0.9)
  };
}
function effectiveEnterMs(options) {
  return options.enterEffect === "none" ? 0 : options.enterMs;
}
function effectiveExitMs(options) {
  return options.exitEffect === "none" ? 0 : options.exitMs;
}
function isPersistentImageOverlay(options) {
  return !options.modal && options.holdMs === 0;
}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = decorator(result) || result;
  return result;
};
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const IMAGE_OVERLAY_UI_ID = "image-overlay";
const GALLERY_IMAGE_SCHEMA = Object.fromEntries(
  IMAGE_OVERLAY_GALLERY_FIELDS.map((field, index) => [
    field,
    {
      type: "asset",
      label: `第 ${index + 2} 张`,
      assetType: "image",
      visibleWhen: { field: "gallery", equals: true }
    }
  ])
);
const STYLE_ID = "avg-image-overlay-style";
const EASE = "cubic-bezier(.22, 1, .36, 1)";
const FONT = '"Avenir Next", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
const ENTER_ANIMATIONS = {
  fade: "avg-io-enter-fade",
  scale: "avg-io-enter-scale",
  "from-top": "avg-io-enter-top",
  "from-bottom": "avg-io-enter-bottom",
  "from-left": "avg-io-enter-left",
  "from-right": "avg-io-enter-right",
  blur: "avg-io-enter-blur",
  none: "avg-io-still"
};
const EXIT_ANIMATIONS = {
  fade: "avg-io-exit-fade",
  scale: "avg-io-exit-scale",
  "from-top": "avg-io-exit-top",
  "from-bottom": "avg-io-exit-bottom",
  "from-left": "avg-io-exit-left",
  "from-right": "avg-io-exit-right",
  blur: "avg-io-exit-blur",
  none: "avg-io-still"
};
const ANCHOR_TRANSLATIONS = {
  "top-left": "translate(0, 0)",
  "top-center": "translate(-50%, 0)",
  "top-right": "translate(-100%, 0)",
  "center-left": "translate(0, -50%)",
  center: "translate(-50%, -50%)",
  "center-right": "translate(-100%, -50%)",
  "bottom-left": "translate(0, -100%)",
  "bottom-center": "translate(-50%, -100%)",
  "bottom-right": "translate(-100%, -100%)"
};
const ANCHOR_ALIGNMENT = {
  "top-left": { alignItems: "flex-start", justifyContent: "flex-start" },
  "top-center": { alignItems: "flex-start", justifyContent: "center" },
  "top-right": { alignItems: "flex-start", justifyContent: "flex-end" },
  "center-left": { alignItems: "center", justifyContent: "flex-start" },
  center: { alignItems: "center", justifyContent: "center" },
  "center-right": { alignItems: "center", justifyContent: "flex-end" },
  "bottom-left": { alignItems: "flex-end", justifyContent: "flex-start" },
  "bottom-center": { alignItems: "flex-end", justifyContent: "center" },
  "bottom-right": { alignItems: "flex-end", justifyContent: "flex-end" }
};
function ensureOverlayStyle() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes avg-io-still { from { opacity: 1; } to { opacity: 1; } }
    @keyframes avg-io-backdrop-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes avg-io-backdrop-out { from { opacity: 1; } to { opacity: 0; } }
    @keyframes avg-io-enter-fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes avg-io-exit-fade { from { opacity: 1; } to { opacity: 0; } }
    @keyframes avg-io-enter-scale {
      from { opacity: 0; transform: scale(.86); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes avg-io-exit-scale {
      from { opacity: 1; transform: scale(1); }
      to { opacity: 0; transform: scale(.9); }
    }
    @keyframes avg-io-enter-top {
      from { opacity: 0; transform: translate3d(0, -12vh, 0); }
      to { opacity: 1; transform: translate3d(0, 0, 0); }
    }
    @keyframes avg-io-exit-top {
      from { opacity: 1; transform: translate3d(0, 0, 0); }
      to { opacity: 0; transform: translate3d(0, -10vh, 0); }
    }
    @keyframes avg-io-enter-bottom {
      from { opacity: 0; transform: translate3d(0, 12vh, 0); }
      to { opacity: 1; transform: translate3d(0, 0, 0); }
    }
    @keyframes avg-io-exit-bottom {
      from { opacity: 1; transform: translate3d(0, 0, 0); }
      to { opacity: 0; transform: translate3d(0, 10vh, 0); }
    }
    @keyframes avg-io-enter-left {
      from { opacity: 0; transform: translate3d(-12vw, 0, 0); }
      to { opacity: 1; transform: translate3d(0, 0, 0); }
    }
    @keyframes avg-io-exit-left {
      from { opacity: 1; transform: translate3d(0, 0, 0); }
      to { opacity: 0; transform: translate3d(-10vw, 0, 0); }
    }
    @keyframes avg-io-enter-right {
      from { opacity: 0; transform: translate3d(12vw, 0, 0); }
      to { opacity: 1; transform: translate3d(0, 0, 0); }
    }
    @keyframes avg-io-exit-right {
      from { opacity: 1; transform: translate3d(0, 0, 0); }
      to { opacity: 0; transform: translate3d(10vw, 0, 0); }
    }
    @keyframes avg-io-enter-blur {
      from { opacity: 0; filter: blur(18px); transform: scale(1.025); }
      to { opacity: 1; filter: blur(0); transform: scale(1); }
    }
    @keyframes avg-io-exit-blur {
      from { opacity: 1; filter: blur(0); transform: scale(1); }
      to { opacity: 0; filter: blur(16px); transform: scale(1.018); }
    }
    @media (prefers-reduced-motion: reduce) {
      .avg-io-backdrop, .avg-io-image-shell {
        animation-duration: 1ms !important;
        animation-delay: 0ms !important;
      }
    }
  `;
  document.head.appendChild(style);
}
ensureOverlayStyle();
const overlayStores = /* @__PURE__ */ new WeakMap();
let overlaySequence = 0;
function overlayStoreKey(ctx) {
  var _a;
  try {
    const host = (_a = ctx.getHost) == null ? void 0 : _a.call(ctx);
    if (host && typeof host === "object") {
      const application = host.application;
      if (typeof application === "object" && application !== null || typeof application === "function") {
        return application;
      }
      return host;
    }
  } catch {
  }
  return ctx;
}
function getOverlayStore(ctx) {
  const key = overlayStoreKey(ctx);
  let store = overlayStores.get(key);
  if (!store) {
    store = { entries: [], listeners: /* @__PURE__ */ new Set() };
    overlayStores.set(key, store);
  }
  return store;
}
function notifyOverlayStore(store) {
  for (const listener of store.listeners) listener();
}
function appendOverlay(ctx, options) {
  const store = getOverlayStore(ctx);
  const entry = {
    ...options,
    overlayId: `image-overlay-${++overlaySequence}`
  };
  store.entries = [...store.entries, entry];
  notifyOverlayStore(store);
  return entry;
}
function removeOverlay(ctx, overlayId) {
  const store = getOverlayStore(ctx);
  store.entries = store.entries.filter((entry) => entry.overlayId !== overlayId);
  notifyOverlayStore(store);
  return store.entries.length;
}
function clearOverlays(ctx) {
  const store = getOverlayStore(ctx);
  if (store.entries.length === 0) return;
  store.entries = [];
  notifyOverlayStore(store);
}
function resolveImageUrl(ctx, image) {
  try {
    return ctx.asset.resolve(image).url;
  } catch (error) {
    console.warn(`[image-overlay] 无法解析图片资源 "${image}"`, error);
    return "";
  }
}
function stopGameInput(event) {
  event.stopPropagation();
}
function preventImageFocus(event) {
  event.preventDefault();
  event.stopPropagation();
}
const ImageOverlayFrame = (props) => {
  const [loadFailed, setLoadFailed] = useState(false);
  const hitTest = props.clickable && props.active ? "auto" : "none";
  const imageStyle = {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: "contain",
    pointerEvents: hitTest,
    borderRadius: props.borderRadius
    // 不加投影：box-shadow 画在整个尺寸框上，透明底或比例不符的图片会被套上一圈
    // 作者没要求的暗边；需要阴影请直接画进图片。
  };
  const content = loadFailed || !props.imageUrl ? /* @__PURE__ */ jsx(
    "div",
    {
      role: "img",
      "aria-label": `${props.altText}（加载失败）`,
      style: {
        width: "min(420px, 72vw)",
        minHeight: 180,
        display: "grid",
        placeItems: "center",
        boxSizing: "border-box",
        padding: 28,
        color: "rgba(255, 255, 255, .78)",
        background: "linear-gradient(145deg, rgba(28, 32, 40, .94), rgba(12, 15, 21, .94))",
        border: "1px solid rgba(255, 255, 255, .12)",
        borderRadius: props.borderRadius,
        boxShadow: "0 22px 70px rgba(0, 0, 0, .45)",
        fontFamily: FONT,
        fontSize: 15,
        letterSpacing: ".04em",
        textAlign: "center",
        pointerEvents: hitTest
      },
      children: "图片加载失败"
    }
  ) : /* @__PURE__ */ jsx(
    "img",
    {
      src: props.imageUrl,
      alt: props.altText,
      draggable: false,
      onError: () => setLoadFailed(true),
      style: imageStyle
    }
  );
  const imageShellStyle = {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: ANCHOR_ALIGNMENT[props.anchor].alignItems,
    justifyContent: ANCHOR_ALIGNMENT[props.anchor].justifyContent,
    pointerEvents: "none",
    animation: props.animation,
    willChange: "opacity, transform, filter"
  };
  if (!props.clickable) {
    return /* @__PURE__ */ jsx("div", { className: "avg-io-image-shell", style: imageShellStyle, children: content });
  }
  return /* @__PURE__ */ jsx(
    "button",
    {
      className: "avg-io-image-shell",
      type: "button",
      tabIndex: -1,
      "aria-label": props.clickLabel,
      onPointerDown: stopGameInput,
      onMouseDown: preventImageFocus,
      onFocus: (event) => event.currentTarget.blur(),
      onClick: (event) => {
        stopGameInput(event);
        if (props.active) props.onActivate();
      },
      onKeyDown: stopGameInput,
      onKeyUp: stopGameInput,
      style: {
        ...imageShellStyle,
        appearance: "none",
        margin: 0,
        padding: 0,
        color: "inherit",
        background: "transparent",
        border: 0,
        borderRadius: props.borderRadius,
        outline: "none",
        cursor: "default"
      },
      children: content
    }
  );
};
const ImageOverlayView = (props) => {
  const ctx = useExtensionContext();
  const [index, setIndex] = useState(0);
  const [outgoing, setOutgoing] = useState(null);
  const [leaving, setLeaving] = useState(false);
  const closingRef = useRef(false);
  const exitTimerRef = useRef(null);
  const outgoingTimerRef = useRef(null);
  const images = useMemo(
    () => {
      var _a;
      return ((_a = props.images) == null ? void 0 : _a.length) ? props.images : [props.image];
    },
    [props.image, props.images]
  );
  const imageUrls = useMemo(
    () => images.map((image) => resolveImageUrl(ctx, image)),
    [ctx, images]
  );
  const gallery = imageUrls.length > 1;
  const isLast = index >= imageUrls.length - 1;
  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setLeaving(true);
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      if (props.onClosed) {
        props.onClosed();
      } else {
        void ctx.ui.hide(IMAGE_OVERLAY_UI_ID);
      }
    }, effectiveExitMs(props));
  }, [ctx, props]);
  const advance = useCallback(() => {
    if (closingRef.current) return;
    if (index >= imageUrls.length - 1) {
      close();
      return;
    }
    if (outgoingTimerRef.current !== null) {
      window.clearTimeout(outgoingTimerRef.current);
      outgoingTimerRef.current = null;
    }
    const exitMs = effectiveExitMs(props);
    if (exitMs > 0) {
      setOutgoing(index);
      outgoingTimerRef.current = window.setTimeout(() => {
        outgoingTimerRef.current = null;
        setOutgoing(null);
      }, exitMs);
    } else {
      setOutgoing(null);
    }
    setIndex(index + 1);
  }, [close, imageUrls.length, index, props]);
  const captureScreenInput = props.modal || props.closeOnClick && !gallery;
  const keyboardAdvance = props.modal && props.closeOnClick && gallery;
  const handleScreenClick = useCallback(
    (event) => {
      stopGameInput(event);
      if (props.closeOnClick) advance();
    },
    [advance, props.closeOnClick]
  );
  const handleScreenKeyDown = useCallback(
    (event) => {
      stopGameInput(event);
      if (!keyboardAdvance || event.repeat) return;
      if (event.key !== " " && event.key !== "Enter") return;
      event.preventDefault();
      advance();
    },
    [advance, keyboardAdvance]
  );
  useEffect(() => {
    if (props.holdMs === 0 || leaving) return;
    const firstDelay = index === 0 ? props.delayMs : 0;
    const autoAdvanceTimer = window.setTimeout(
      advance,
      firstDelay + effectiveEnterMs(props) + props.holdMs
    );
    return () => window.clearTimeout(autoAdvanceTimer);
  }, [advance, index, leaving, props]);
  useEffect(() => {
    const next = imageUrls[index + 1];
    if (!next) return;
    const preload = new Image();
    preload.src = next;
  }, [imageUrls, index]);
  useEffect(
    () => () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
      }
    },
    []
  );
  const exitAnimation = `${EXIT_ANIMATIONS[props.exitEffect]} ${effectiveExitMs(props)}ms ${EASE} both`;
  const enterAnimation = (frameIndex) => frameIndex === 0 && props.restored ? `${ENTER_ANIMATIONS.none} 0ms ${EASE} 0ms both` : `${ENTER_ANIMATIONS[props.enterEffect]} ${effectiveEnterMs(props)}ms ${EASE} ${frameIndex === 0 ? props.delayMs : 0}ms both`;
  const frames = outgoing === null ? [index] : [outgoing, index];
  const imageAnchorStyle = {
    position: "absolute",
    left: `${props.positionX}%`,
    top: `${props.positionY}%`,
    width: `${props.maxWidth}%`,
    height: `${props.maxHeight}%`,
    transform: ANCHOR_TRANSLATIONS[props.anchor],
    boxSizing: "border-box",
    pointerEvents: "none"
  };
  const imageAlignmentStyle = {
    position: "relative",
    width: "100%",
    height: "100%",
    pointerEvents: "none"
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: props.modal ? "dialog" : "region",
      "aria-modal": props.modal || void 0,
      "aria-label": props.altText,
      tabIndex: keyboardAdvance ? 0 : void 0,
      onPointerDown: captureScreenInput ? stopGameInput : void 0,
      onMouseDown: captureScreenInput ? stopGameInput : void 0,
      onClick: captureScreenInput ? handleScreenClick : void 0,
      onKeyDown: captureScreenInput ? handleScreenKeyDown : void 0,
      onKeyUp: captureScreenInput ? stopGameInput : void 0,
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 100,
        boxSizing: "border-box",
        overflow: "hidden",
        outline: "none",
        pointerEvents: captureScreenInput ? "auto" : "none",
        cursor: "default"
      },
      children: [
        props.modal && /* @__PURE__ */ jsx(
          "div",
          {
            className: "avg-io-backdrop",
            "aria-hidden": true,
            style: {
              position: "absolute",
              inset: 0,
              background: `radial-gradient(circle at 50% 42%, rgba(13, 17, 24, ${Math.max(0, props.backdropOpacity - 0.14)}), rgba(2, 4, 8, ${props.backdropOpacity}))`,
              animation: leaving ? `avg-io-backdrop-out ${effectiveExitMs(props)}ms ease both` : `avg-io-backdrop-in ${effectiveEnterMs(props)}ms ease ${props.delayMs}ms both`
            }
          }
        ),
        /* @__PURE__ */ jsx("div", { "data-image-overlay-anchor": true, style: imageAnchorStyle, children: /* @__PURE__ */ jsx("div", { "data-image-overlay-alignment": true, style: imageAlignmentStyle, children: frames.map((frameIndex) => {
          const current = frameIndex === index;
          return /* @__PURE__ */ jsx(
            ImageOverlayFrame,
            {
              imageUrl: imageUrls[frameIndex],
              altText: props.altText,
              borderRadius: props.borderRadius,
              anchor: props.anchor,
              animation: !current || leaving ? exitAnimation : enterAnimation(frameIndex),
              clickable: props.closeOnClick,
              active: current && !leaving,
              clickLabel: gallery && !isLast ? `下一张图片：${props.altText}` : `关闭图片：${props.altText}`,
              onActivate: advance
            },
            frameIndex
          );
        }) }) })
      ]
    }
  );
};
const ImageOverlayStackView = () => {
  const ctx = useExtensionContext();
  const store = useMemo(() => getOverlayStore(ctx), [ctx]);
  const [entries, setEntries] = useState(() => [
    ...store.entries
  ]);
  useEffect(() => {
    const sync = () => setEntries([...store.entries]);
    store.listeners.add(sync);
    sync();
    return () => {
      store.listeners.delete(sync);
    };
  }, [store]);
  const handleClosed = useCallback(
    (overlayId) => {
      if (removeOverlay(ctx, overlayId) === 0) {
        void ctx.ui.hide(IMAGE_OVERLAY_UI_ID);
      }
    },
    [ctx]
  );
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-image-overlay-stack": true,
      style: {
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none"
      },
      children: entries.map(({ overlayId, ...options }) => /* @__PURE__ */ jsx(
        ImageOverlayView,
        {
          ...options,
          onClosed: () => handleClosed(overlayId)
        },
        overlayId
      ))
    }
  );
};
function ensureClickPath(props) {
  if (props.holdMs !== 0 || props.closeOnClick) return props;
  if (props.modal) {
    console.warn(
      "[image-overlay] 模态图片的停留时间为 0 时必须保留关闭入口，已自动允许点击画面关闭"
    );
  } else if (props.images.length > 1) {
    console.warn(
      "[image-overlay] 图集的停留时间为 0 时必须保留翻页入口，已自动允许点击切换"
    );
  } else {
    return props;
  }
  return { ...props, closeOnClick: true };
}
async function showImageOverlay(ctx, params) {
  const normalized = normalizeImageOverlayOptions(params);
  if (!normalized.image) {
    console.warn("[image-overlay] 「显示图片」没有选择图片，指令已跳过");
    return;
  }
  const props = ensureClickPath(normalized);
  const store = getOverlayStore(ctx);
  let visible = ctx.ui.isVisible(IMAGE_OVERLAY_UI_ID);
  if (props.modal) {
    clearOverlays(ctx);
    if (visible) {
      await ctx.ui.hide(IMAGE_OVERLAY_UI_ID);
      visible = false;
    }
  } else if (visible && store.entries.length === 0) {
    await ctx.ui.hide(IMAGE_OVERLAY_UI_ID);
    visible = false;
  }
  if (!visible) clearOverlays(ctx);
  const entry = appendOverlay(ctx, props);
  if (visible) return;
  try {
    await ctx.ui.show(
      IMAGE_OVERLAY_UI_ID,
      {},
      {
        size: "(100%, 100%)",
        position: "(0, 0)",
        // 非模态容器始终保持可交互，具体命中区域仍由图片自己控制。
        interactable: true,
        modal: props.modal,
        pointerEventsPassthrough: !props.modal
      }
    );
  } catch (error) {
    removeOverlay(ctx, entry.overlayId);
    throw error;
  }
}
async function restoreImageOverlay(ctx, params) {
  const props = normalizeImageOverlayOptions(params);
  if (!props.image || !isPersistentImageOverlay(props)) return;
  const restoredProps = {
    ...ensureClickPath(props),
    delayMs: 0,
    restored: true
  };
  const store = getOverlayStore(ctx);
  let visible = ctx.ui.isVisible(IMAGE_OVERLAY_UI_ID);
  if (visible && store.entries.length === 0) {
    await ctx.ui.hide(IMAGE_OVERLAY_UI_ID);
    visible = false;
  }
  if (!visible) clearOverlays(ctx);
  const entry = appendOverlay(ctx, restoredProps);
  if (visible) return;
  try {
    await ctx.ui.show(IMAGE_OVERLAY_UI_ID, {}, {
      size: "(100%, 100%)",
      position: "(0, 0)",
      interactable: true,
      modal: false,
      pointerEventsPassthrough: true
    });
  } catch (error) {
    removeOverlay(ctx, entry.overlayId);
    throw error;
  }
}
async function hideImageOverlay(ctx) {
  clearOverlays(ctx);
  if (!ctx.ui.isVisible(IMAGE_OVERLAY_UI_ID)) return;
  await ctx.ui.hide(IMAGE_OVERLAY_UI_ID);
}
let ImageOverlay = class extends Extension {
  render() {
    return {
      component: ImageOverlayStackView,
      props: this.data ?? {}
    };
  }
};
__publicField(ImageOverlay, "showImage", method({
  id: "show-image",
  title: "显示图片",
  description: "在游戏画面叠加一张图片。非模态图片可以同时显示多张；停留时间设为 0 时会随剧情持续显示并在读档时恢复，直到点击关闭或执行「隐藏图片」。模态图片会独占浮层并阻塞剧情和底层操作。开启图集模式后最多依次展示 20 张：点击切到下一张（非模态只认点在图片上的点击），停留时间表示每张停多久，最后一张结束后才关闭。",
  schema: {
    image: {
      type: "asset",
      label: "图片",
      assetType: "image",
      required: true
    },
    gallery: {
      type: "boolean",
      label: "图集模式",
      default: false
    },
    ...GALLERY_IMAGE_SCHEMA,
    enterEffect: {
      type: "enum",
      label: "入场效果",
      options: [
        { value: "fade", label: "淡入" },
        { value: "scale", label: "缩放出现" },
        { value: "from-top", label: "从上方滑入" },
        { value: "from-bottom", label: "从下方滑入" },
        { value: "from-left", label: "从左侧滑入" },
        { value: "from-right", label: "从右侧滑入" },
        { value: "blur", label: "柔焦显现" },
        { value: "none", label: "无动效" }
      ],
      default: "scale"
    },
    exitEffect: {
      type: "enum",
      label: "退场效果",
      options: [
        { value: "fade", label: "淡出" },
        { value: "scale", label: "缩放退出" },
        { value: "from-top", label: "向上方滑出" },
        { value: "from-bottom", label: "向下方滑出" },
        { value: "from-left", label: "向左侧滑出" },
        { value: "from-right", label: "向右侧滑出" },
        { value: "blur", label: "柔焦消失" },
        { value: "none", label: "无动效" }
      ],
      default: "scale"
    },
    position: {
      type: "position",
      label: "画面位置",
      default: "(50%,50%)",
      previewKind: "image",
      anchorField: "anchor"
    },
    anchor: {
      type: "enum",
      label: "位置锚点",
      options: [
        { value: "top-left", label: "左上" },
        { value: "top-center", label: "上方" },
        { value: "top-right", label: "右上" },
        { value: "center-left", label: "左侧" },
        { value: "center", label: "居中" },
        { value: "center-right", label: "右侧" },
        { value: "bottom-left", label: "左下" },
        { value: "bottom-center", label: "下方" },
        { value: "bottom-right", label: "右下" }
      ],
      default: "center"
    },
    delay: {
      type: "number",
      label: "延迟出现",
      default: 0,
      min: 0,
      max: 60,
      step: 0.1,
      unit: "秒",
      allowOverflowInput: true
    },
    enterDuration: {
      type: "number",
      label: "入场时间",
      default: 0.35,
      min: 0,
      max: 10,
      step: 0.05,
      unit: "秒",
      allowOverflowInput: true
    },
    holdDuration: {
      type: "number",
      label: "停留时间（0=持续显示）",
      default: 3,
      min: 0,
      max: 60,
      step: 0.1,
      unit: "秒",
      allowOverflowInput: true
    },
    exitDuration: {
      type: "number",
      label: "退场时间",
      default: 0.25,
      min: 0,
      max: 10,
      step: 0.05,
      unit: "秒",
      allowOverflowInput: true
    },
    scale: {
      type: "number",
      label: "缩放",
      default: 100,
      min: 5,
      max: 1e3,
      step: 1,
      unit: "%",
      visibleWhen: { field: "separateSize", equals: false },
      mirrorFields: ["maxWidth", "maxHeight"]
    },
    separateSize: {
      type: "boolean",
      label: "单独设置宽高"
    },
    maxWidth: {
      type: "number",
      label: "宽度",
      default: 100,
      min: 5,
      max: 1e3,
      step: 1,
      unit: "%",
      visibleWhen: { field: "separateSize", equals: true }
    },
    maxHeight: {
      type: "number",
      label: "高度",
      default: 100,
      min: 5,
      max: 1e3,
      step: 1,
      unit: "%",
      visibleWhen: { field: "separateSize", equals: true }
    },
    borderRadius: {
      type: "number",
      label: "图片圆角",
      default: 4,
      min: 0,
      max: 360,
      step: 1,
      unit: "px",
      allowOverflowInput: true
    },
    closeOnClick: {
      type: "boolean",
      label: "允许点击画面关闭",
      default: true
    },
    modal: {
      type: "boolean",
      label: "模态显示（阻塞剧情和底层操作）",
      default: false
    },
    backdropOpacity: {
      type: "number",
      label: "模态暗场强度（0-0.9）",
      default: 0.58,
      min: 0,
      max: 0.9,
      step: 0.05
    }
  },
  inspectorLayout: {
    groups: [
      { id: "image", label: "图片", fields: ["image", "gallery"] },
      {
        id: "gallery",
        label: "图集图片",
        fields: IMAGE_OVERLAY_GALLERY_FIELDS,
        collapsible: true
      },
      {
        id: "display",
        label: "显示设置",
        fields: [
          "enterEffect",
          "exitEffect",
          "position",
          "anchor",
          "delay",
          "enterDuration",
          "holdDuration",
          "exitDuration",
          "scale",
          "separateSize",
          "maxWidth",
          "maxHeight",
          "borderRadius",
          "closeOnClick",
          "modal",
          "backdropOpacity"
        ]
      }
    ]
  },
  async run(ctx, params) {
    await showImageOverlay(ctx, params);
  },
  async runImmediately(ctx, params) {
    await restoreImageOverlay(ctx, params);
  },
  async skip(ctx, params) {
    await restoreImageOverlay(ctx, params);
  }
}));
__publicField(ImageOverlay, "hideImage", method({
  id: "hide-image",
  title: "隐藏图片",
  description: "隐藏当前全部图片浮层，并清除持续显示状态；读档或快进重放到这里时同样保持隐藏。",
  schema: {},
  async run(ctx) {
    await hideImageOverlay(ctx);
  },
  async runImmediately(ctx) {
    await hideImageOverlay(ctx);
  },
  async skip(ctx) {
    await hideImageOverlay(ctx);
  }
}));
ImageOverlay = __decorateClass([
  extension({
    id: IMAGE_OVERLAY_UI_ID,
    label: "图片浮层"
  })
], ImageOverlay);
export {
  ImageOverlay,
  manifest
};
//# sourceMappingURL=index.mjs.map
