var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : Symbol.for("Symbol." + name);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __decoratorStart = (base) => [, , , __create((base == null ? void 0 : base[__knownSymbol("metadata")]) ?? null)];
var __decoratorStrings = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"];
var __expectFn = (fn) => fn !== void 0 && typeof fn !== "function" ? __typeError("Function expected") : fn;
var __decoratorContext = (kind, name, done, metadata, fns) => ({ kind: __decoratorStrings[kind], name, metadata, addInitializer: (fn) => done._ ? __typeError("Already initialized") : fns.push(__expectFn(fn || null)) });
var __decoratorMetadata = (array, target) => __defNormalProp(target, __knownSymbol("metadata"), array[3]);
var __runInitializers = (array, flags, self, value) => {
  for (var i = 0, fns = array[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value);
  return value;
};
var __decorateElement = (array, flags, name, decorators, target, extra) => {
  var fn, it, done, ctx, access, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16);
  var j = k > 3 ? array.length + 1 : k ? s ? 1 : 2 : 0, key = __decoratorStrings[k + 5];
  var initializers = k > 3 && (array[j - 1] = []), extraInitializers = array[j] || (array[j] = []);
  var desc = k && (!p && !s && (target = target.prototype), k < 5 && (k > 3 || !p) && __getOwnPropDesc(k < 4 ? target : { get [name]() {
    return __privateGet(this, extra);
  }, set [name](x) {
    return __privateSet(this, extra, x);
  } }, name));
  k ? p && k < 4 && __name(extra, (k > 2 ? "set " : k > 1 ? "get " : "") + name) : __name(target, name);
  for (var i = decorators.length - 1; i >= 0; i--) {
    ctx = __decoratorContext(k, name, done = {}, array[3], extraInitializers);
    if (k) {
      ctx.static = s, ctx.private = p, access = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name in x };
      if (k ^ 3) access.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra : desc.get) : (x) => x[name];
      if (k > 2) access.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name] = y;
    }
    it = (0, decorators[i])(k ? k < 4 ? p ? extra : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1;
    if (k ^ 4 || it === void 0) __expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra = it : desc[key] = it : target = it);
    else if (typeof it !== "object" || it === null) __typeError("Object expected");
    else __expectFn(fn = it.get) && (desc.get = fn), __expectFn(fn = it.set) && (desc.set = fn), __expectFn(fn = it.init) && initializers.unshift(fn);
  }
  return k || __decoratorMetadata(array, target), desc && __defProp(target, name, desc), p ? k ^ 4 ? extra : desc : target;
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method2) => (__accessCheck(obj, member, "access private method"), method2);
var _CharacterStickerExtension_decorators, _init, _a;
import { parseCharacterStageTarget, serializeCharacterStageTarget, useExtensionContext, Extension, settings, method, extension } from "@avg-studio/sdk";
import { jsx } from "react/jsx-runtime";
import { useMemo, useState, useRef, useEffect } from "react";
const builtinStickers = {
  angry: { label: "生气", path: "assets/emotions/angry.png" },
  question: { label: "问号", path: "assets/emotions/question.png" },
  exclamation: { label: "感叹号", path: "assets/emotions/exclamation.png" },
  sweat: { label: "汗滴", path: "assets/emotions/sweat.png" },
  heart: { label: "爱心", path: "assets/emotions/heart.png" },
  sparkle: { label: "闪光", path: "assets/emotions/sparkle.png" }
};
const showSchema = {
  character: { type: "stageCharacter", label: "目标立绘", required: true },
  imagePreset: { type: "enum", label: "预设表情", default: "custom", options: [
    ...Object.entries(builtinStickers).map(([value, preset]) => ({ value, label: preset.label })),
    { value: "custom", label: "自选素材" }
  ] },
  image: { type: "asset", label: "表情图片", assetType: "image", visibleWhen: { field: "imagePreset", equals: "custom" } },
  placement: { type: "enum", label: "附着位置", default: "top-right", options: [
    { value: "top-left", label: "左上" },
    { value: "top-center", label: "顶部中央" },
    { value: "top-right", label: "右上" },
    { value: "center-left", label: "左侧中央" },
    { value: "center", label: "中央" },
    { value: "center-right", label: "右侧中央" },
    { value: "bottom-left", label: "左下" },
    { value: "bottom-center", label: "底部中央" },
    { value: "bottom-right", label: "右下" },
    { value: "custom", label: "自定义" }
  ] },
  offset: { type: "position", label: "位置微调", default: "(50%,50%)", previewKind: "point", coordinateSpaceLabel: "立绘范围", presets: {
    field: "placement",
    customValue: "custom",
    settingsKey: "character-stickers.position-presets",
    positions: {
      "top-left": "(20%,10%)",
      "top-center": "(50%,5%)",
      "top-right": "(80%,10%)",
      "center-left": "(10%,45%)",
      center: "(50%,45%)",
      "center-right": "(90%,45%)",
      "bottom-left": "(20%,90%)",
      "bottom-center": "(50%,95%)",
      "bottom-right": "(80%,90%)"
    }
  } },
  sound: { type: "asset", label: "出现音效", assetType: "audio" },
  soundVolume: { type: "number", label: "音效音量", default: 100, min: 0, max: 100, step: 1, unit: "%" },
  size: { type: "number", label: "大小（相对立绘宽度）", default: 20, min: 1, max: 100, step: 1, unit: "%", allowOverflowInput: true },
  rotation: { type: "number", label: "旋转", default: 0, min: -180, max: 180, step: 1, unit: "°", allowOverflowInput: true },
  opacity: { type: "number", label: "不透明度", default: 100, min: 0, max: 100, step: 1, unit: "%" },
  effect: { type: "enum", label: "显示效果", default: "none", options: [
    { value: "none", label: "静止" },
    { value: "pulse", label: "呼吸缩放" },
    { value: "shake", label: "摇晃" },
    { value: "float", label: "上下浮动" },
    { value: "blink", label: "闪烁" },
    { value: "spin", label: "持续旋转" }
  ] },
  effectPeriod: { type: "number", label: "效果周期", default: 1, min: 0.1, max: 10, step: 0.1, unit: "秒", allowOverflowInput: true },
  delay: { type: "number", label: "延迟出现", default: 0, min: 0, max: 10, step: 0.1, unit: "秒", allowOverflowInput: true },
  duration: { type: "number", label: "持续时间（0=持续显示）", default: 2, min: 0, max: 60, step: 0.1, unit: "秒", allowOverflowInput: true },
  enterEffect: { type: "enum", label: "显示动效", default: "pop", options: [
    { value: "none", label: "无动效" },
    { value: "fade", label: "淡入" },
    { value: "pop", label: "弹出" },
    { value: "slide-up", label: "从下方滑入" },
    { value: "slide-down", label: "从上方滑入" },
    { value: "slide-left", label: "从右侧滑入" },
    { value: "slide-right", label: "从左侧滑入" },
    { value: "spin", label: "旋转出现" },
    { value: "blur", label: "柔焦显现" }
  ] },
  enterDuration: { type: "number", label: "显示动效时长", default: 0.25, min: 0, max: 5, step: 0.05, unit: "秒", allowOverflowInput: true },
  exitEffect: { type: "enum", label: "消失动效", default: "fade", options: [
    { value: "none", label: "无动效" },
    { value: "fade", label: "淡出" },
    { value: "pop", label: "缩小消失" },
    { value: "slide-up", label: "向下方滑出" },
    { value: "slide-down", label: "向上方滑出" },
    { value: "slide-left", label: "向右侧滑出" },
    { value: "slide-right", label: "向左侧滑出" },
    { value: "spin", label: "旋转消失" },
    { value: "blur", label: "柔焦消失" }
  ] },
  exitDuration: { type: "number", label: "消失动效时长", default: 0.2, min: 0, max: 5, step: 0.05, unit: "秒", allowOverflowInput: true }
};
const showInspectorLayout = {
  presets: { settingsKey: "character-stickers.parameter-presets", label: "表情预设", preserveFields: ["character"] },
  defaultTab: "assets",
  tabs: [
    { id: "assets", label: "素材", fields: ["character", "imagePreset", "image"] },
    { id: "position", label: "位置", fields: ["placement", "offset"], groups: [
      { id: "appearance", label: "外观", fields: ["size", "rotation", "opacity"], collapsible: true }
    ] },
    { id: "animation", label: "动效", fields: ["effect", "effectPeriod", "delay", "duration"], groups: [
      { id: "enter", label: "显示动效", fields: ["enterEffect", "enterDuration"], summaryFields: ["enterEffect", "enterDuration"], collapsible: true, defaultCollapsed: true },
      { id: "exit", label: "消失动效", fields: ["exitEffect", "exitDuration"], summaryFields: ["exitEffect", "exitDuration"], collapsible: true, defaultCollapsed: true }
    ] },
    { id: "sound", label: "音效", fields: ["sound", "soundVolume"] }
  ]
};
const placements = {
  "top-left": [0.2, 0.1],
  "top-center": [0.5, 0.05],
  "top-right": [0.8, 0.1],
  "center-left": [0.1, 0.45],
  center: [0.5, 0.45],
  "center-right": [0.9, 0.45],
  "bottom-left": [0.2, 0.9],
  "bottom-center": [0.5, 0.95],
  "bottom-right": [0.8, 0.9],
  custom: [0.5, 0.5]
};
const number = (value, fallback, min, max) => {
  const parsed = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : NaN;
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
};
function parseOffset(value) {
  const match = String(value ?? "").match(/^\s*\(\s*(.+?)\s*,\s*(.+?)\s*\)\s*$/);
  if (!match) return [0, 0];
  const axis = (raw, reference) => {
    const unit = (text2) => {
      const parsed = text2.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(%|px)?$/i);
      if (!parsed) return null;
      const value2 = Number(parsed[1]) / (parsed[2] === "%" ? 100 : reference);
      return Number.isFinite(value2) ? value2 : null;
    };
    const text = raw.trim();
    const anchor = text.match(/^(left|top|center|right|bottom)([+-].+)?$/i);
    if (!anchor) return unit(text);
    const base = anchor[1].toLowerCase() === "center" ? 0.5 : /^(right|bottom)$/i.test(anchor[1]) ? 1 : 0;
    const offset = anchor[2] ? unit(anchor[2]) : 0;
    return offset === null ? null : base + offset;
  };
  const x = axis(match[1], 1280);
  const y = axis(match[2], 720);
  return x === null || y === null ? [0, 0] : [number(x, 0.5, -10, 10) - 0.5, number(y, 0.5, -10, 10) - 0.5];
}
const choice = (value, allowed, fallback) => allowed.includes(value) ? value : fallback;
const transitions = ["none", "fade", "pop", "slide-up", "slide-down", "slide-left", "slide-right", "spin", "blur"];
function normalizeOptions(params) {
  const [offsetX, offsetY] = parseOffset(params.offset);
  const presetKey = String(params.imagePreset ?? "custom");
  const preset = Object.prototype.hasOwnProperty.call(builtinStickers, presetKey) ? builtinStickers[presetKey] : void 0;
  return {
    character: String(params.character ?? "").trim(),
    image: preset ? preset.path : String(params.image ?? "").trim(),
    imageSource: preset ? "extension" : "project",
    sound: String(params.sound ?? "").trim(),
    soundVolume: number(params.soundVolume, 100, 0, 100) / 100,
    placement: choice(params.placement, Object.keys(placements), params.placement ? "custom" : "top-right"),
    offsetX,
    offsetY,
    size: number(params.size, 20, 1, 300) / 100,
    rotation: number(params.rotation, 0, -3600, 3600),
    opacity: number(params.opacity, 100, 0, 100) / 100,
    effect: choice(params.effect, ["none", "pulse", "shake", "float", "blink", "spin"], "none"),
    effectPeriod: number(params.effectPeriod, 1, 0.1, 60),
    delay: number(params.delay, 0, 0, 3600),
    duration: number(params.duration, 2, 0, 86400),
    enterEffect: choice(params.enterEffect, transitions, "pop"),
    enterDuration: number(params.enterDuration, 0.25, 0, 60),
    exitEffect: choice(params.exitEffect, transitions, "fade"),
    exitDuration: number(params.exitDuration, 0.2, 0, 60)
  };
}
function stickerGeometry(options, bounds, world, viewport, rootSize) {
  if (Math.min(bounds.width, bounds.height, viewport.width, viewport.height, rootSize.width, rootSize.height) <= 0) return null;
  const [x, y] = placements[options.placement];
  const localX = bounds.x + bounds.width * (x + options.offsetX);
  const localY = bounds.y + bounds.height * (y + options.offsetY);
  const sx = rootSize.width / viewport.width;
  const sy = rootSize.height / viewport.height;
  return {
    width: bounds.width * options.size,
    matrix: [
      world.a * sx,
      world.b * sy,
      world.c * sx,
      world.d * sy,
      sx * (world.a * localX + world.c * localY + world.tx),
      sy * (world.b * localX + world.d * localY + world.ty)
    ]
  };
}
function transitionFrames(effect, exiting) {
  const end = { opacity: 1, transform: "translate(0,0) scale(1) rotate(0deg)", filter: "blur(0px)" };
  const start = { opacity: 0, transform: "translate(0,0) scale(1) rotate(0deg)", filter: "blur(0px)" };
  if (effect === "pop") start.transform = "scale(.35)";
  if (effect === "spin") start.transform = "scale(.5) rotate(-90deg)";
  if (effect === "slide-up") start.transform = "translateY(28px)";
  if (effect === "slide-down") start.transform = "translateY(-28px)";
  if (effect === "slide-left") start.transform = "translateX(28px)";
  if (effect === "slide-right") start.transform = "translateX(-28px)";
  if (effect === "blur") start.filter = "blur(8px)";
  return effect === "none" ? [end, end] : exiting ? [end, start] : [start, end];
}
function idleFrames(effect) {
  if (effect === "pulse") return [{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }];
  if (effect === "shake") return [{ transform: "rotate(0deg)" }, { transform: "rotate(-8deg)" }, { transform: "rotate(8deg)" }, { transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }, { transform: "rotate(0deg)" }];
  if (effect === "float") return [{ transform: "translateY(0)" }, { transform: "translateY(-8%)" }, { transform: "translateY(0)" }];
  if (effect === "blink") return [{ opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }];
  if (effect === "spin") return [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }];
  return [];
}
const UI_ID = "character-stickers";
const stores = /* @__PURE__ */ new WeakMap();
let sequence = 0;
function getStickerStore(ctx) {
  const key = ctx.character;
  let store = stores.get(key);
  const signal = ctx.flow.signal;
  if (!store) {
    store = { entries: [], listeners: /* @__PURE__ */ new Set(), signal: ctx.flow.signal };
    stores.set(key, store);
  } else if (store.signal !== signal) {
    store.signal = signal;
    store.entries = [];
    publish(store);
  }
  bindAbort(store, signal);
  return store;
}
const boundSignals = /* @__PURE__ */ new WeakMap();
function bindAbort(store, signal) {
  if (boundSignals.get(store) === signal) return;
  boundSignals.set(store, signal);
  signal.addEventListener("abort", () => {
    if (store.signal === signal) {
      store.entries = [];
      publish(store);
    }
  }, { once: true });
}
function publish(store) {
  for (const listener of store.listeners) listener();
}
function removeSticker(store, key) {
  store.entries = store.entries.filter((entry) => entry.key !== key);
  publish(store);
}
function closeStickers(store, character, immediate = false) {
  const selected = (entry) => {
    var _a2;
    return !character || entry.character === character || !parseCharacterStageTarget(character) && ((_a2 = parseCharacterStageTarget(entry.character)) == null ? void 0 : _a2.characterId) === character;
  };
  store.entries = immediate ? store.entries.filter((entry) => !selected(entry)) : store.entries.map((entry) => selected(entry) ? { ...entry, leaving: true } : entry);
  publish(store);
}
async function showSticker(ctx, params, restored = false) {
  const options = normalizeOptions(params);
  ctx.flow.signal.throwIfAborted();
  if (!options.character || !options.image) throw new Error("请选择目标角色和表情图片。");
  if (typeof ctx.character.getStagePlacement !== "function" || typeof ctx.character.useStagePlacement !== "function") {
    throw new Error("当前 Studio / Player 尚未提供立绘位置 SDK 接口，请使用包含该接口的新版本。");
  }
  const target = parseCharacterStageTarget(options.character);
  if (!ctx.character.get((target == null ? void 0 : target.characterId) ?? options.character)) throw new Error("目标角色不存在，请重新选择角色。");
  if (!target) {
    const placement = ctx.character.getStagePlacement(options.character);
    if (placement) options.character = serializeCharacterStageTarget({ characterId: placement.characterId, layer: placement.layer });
  }
  const store = getStickerStore(ctx);
  closeStickers(store, options.character, true);
  if (restored && options.duration > 0) return;
  if (options.imageSource === "extension") ctx.extensionResource.url(options.image);
  else ctx.asset.resolve(options.image);
  const entry = { ...options, key: ++sequence, leaving: false, restored };
  store.entries = [...store.entries, entry];
  publish(store);
  if (ctx.ui.isVisible(UI_ID)) return;
  try {
    await ctx.ui.show(UI_ID, {}, { size: "(100%, 100%)", position: "(0, 0)", modal: false, interactable: false, pointerEventsPassthrough: true });
  } catch (error) {
    removeSticker(store, entry.key);
    throw error;
  }
}
const absolute = { position: "absolute", left: 0, top: 0, pointerEvents: "none" };
function Sticker({ entry, store, size }) {
  const ctx = useExtensionContext();
  const placement = ctx.character.useStagePlacement(entry.character);
  const transition = useRef(null);
  const idle = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [started, setStarted] = useState(false);
  const [broken, setBroken] = useState(false);
  const soundPlayed = useRef(false);
  const url = useMemo(() => entry.imageSource === "extension" ? ctx.extensionResource.url(entry.image) : ctx.asset.resolve(entry.image).url, [ctx, entry.image, entry.imageSource]);
  const geometry = placement && stickerGeometry(entry, placement.localBounds, placement.transform, placement.viewport, size);
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const available = loaded && !!(placement == null ? void 0 : placement.visible);
  useEffect(() => {
    if (!available || started || entry.leaving) return;
    const timer = setTimeout(() => setStarted(true), entry.restored ? 0 : entry.delay * 1e3);
    return () => clearTimeout(timer);
  }, [available, started, entry.delay, entry.restored, entry.leaving]);
  useEffect(() => {
    if (!started || !available || broken || entry.leaving || entry.restored || !entry.sound || soundPlayed.current) return;
    soundPlayed.current = true;
    try {
      Promise.resolve(ctx.sound.play(entry.sound, { id: `character-sticker:${entry.key}`, volume: entry.soundVolume, loop: false })).catch((error) => console.warn(`[character-stickers] 音效播放失败：${entry.sound}`, error));
    } catch (error) {
      console.warn(`[character-stickers] 音效播放失败：${entry.sound}`, error);
    }
  }, [ctx, started, available, broken, entry.leaving, entry.restored, entry.sound, entry.soundVolume, entry.key]);
  useEffect(() => {
    if (!started || !transition.current) return;
    const exiting = entry.leaving;
    const effect = exiting ? entry.exitEffect : entry.enterEffect;
    const duration = reduced || entry.restored && !exiting || effect === "none" ? 0 : (exiting ? entry.exitDuration : entry.enterDuration) * 1e3;
    const animation = transition.current.animate(transitionFrames(effect, exiting), { duration, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
    let timer;
    if (exiting) timer = setTimeout(() => removeSticker(store, entry.key), duration);
    else if (entry.duration > 0) timer = setTimeout(() => {
      store.entries = store.entries.map((item) => item.key === entry.key ? { ...item, leaving: true } : item);
      publish(store);
    }, duration + entry.duration * 1e3);
    return () => {
      animation.cancel();
      if (timer !== void 0) clearTimeout(timer);
    };
  }, [started, entry.leaving, entry.enterEffect, entry.exitEffect, entry.enterDuration, entry.exitDuration, entry.duration, entry.key, entry.restored, reduced, store]);
  useEffect(() => {
    if (!started || !(placement == null ? void 0 : placement.visible) || reduced || entry.leaving || entry.effect === "none" || !idle.current) return;
    const animation = idle.current.animate(idleFrames(entry.effect), { duration: entry.effectPeriod * 1e3, iterations: Infinity, easing: entry.effect === "spin" ? "linear" : "ease-in-out" });
    return () => animation.cancel();
  }, [started, placement == null ? void 0 : placement.visible, entry.effect, entry.effectPeriod, entry.leaving, reduced]);
  useEffect(() => {
    if (entry.leaving && !started || broken) removeSticker(store, entry.key);
  }, [entry.leaving, started, broken, store, entry.key]);
  return /* @__PURE__ */ jsx("div", { "data-character-sticker": entry.character, "data-sticker-started": started, style: {
    ...absolute,
    width: (geometry == null ? void 0 : geometry.width) ?? 0,
    transformOrigin: "0 0",
    transform: geometry ? `matrix(${geometry.matrix.join(",")})` : void 0,
    visibility: started && (placement == null ? void 0 : placement.visible) && geometry && !broken ? "visible" : "hidden",
    opacity: ((placement == null ? void 0 : placement.opacity) ?? 0) * entry.opacity
  }, children: /* @__PURE__ */ jsx("div", { style: { transform: "translate(-50%,-50%)" }, children: /* @__PURE__ */ jsx("div", { style: { transform: `rotate(${entry.rotation}deg)` }, children: /* @__PURE__ */ jsx("div", { ref: transition, children: /* @__PURE__ */ jsx("div", { ref: idle, children: /* @__PURE__ */ jsx("img", { src: url, alt: "", "aria-hidden": true, draggable: false, onLoad: () => setLoaded(true), onError: () => {
    console.error(`[character-stickers] 图片加载失败：${entry.image}`);
    setBroken(true);
  }, style: { display: "block", width: "100%", height: "auto", pointerEvents: "none", userSelect: "none" } }) }) }) }) }) });
}
function StickerView() {
  const ctx = useExtensionContext();
  const store = useMemo(() => getStickerStore(ctx), [ctx]);
  const [entries, setEntries] = useState(() => [...store.entries]);
  const root = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const update = () => setEntries([...store.entries]);
    store.listeners.add(update);
    update();
    return () => {
      store.listeners.delete(update);
    };
  }, [store]);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const update = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsx("div", { ref: root, "data-character-stickers": true, style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }, children: entries.map((entry) => /* @__PURE__ */ jsx(Sticker, { entry, store, size }, entry.key)) });
}
_CharacterStickerExtension_decorators = [extension({ id: UI_ID, label: "立绘表情贴图" })];
let _CharacterStickerExtension = class _CharacterStickerExtension extends (_a = Extension) {
  render() {
    return { component: StickerView, props: {} };
  }
};
_init = __decoratorStart(_a);
_CharacterStickerExtension = __decorateElement(_init, 0, "CharacterStickerExtension", _CharacterStickerExtension_decorators, _CharacterStickerExtension);
_CharacterStickerExtension.settings = settings((s) => ({
  "parameter-presets": s.array("表情预设", (item) => ({
    id: item.string("预设标识"),
    name: item.string("名称"),
    paramsJson: item.string("参数快照")
  })).maxItems(50).table({ titleField: "name", columns: [] }),
  "position-presets": s.array("附着位置预设", (item) => ({
    id: item.string("预设标识"),
    name: item.string("名称"),
    position: item.string("位置")
  })).maxItems(50)
}));
_CharacterStickerExtension.show = method({
  id: "show-sticker",
  title: "显示表情",
  schema: showSchema,
  inspectorLayout: showInspectorLayout,
  description: "选择内置预设表情或资源库图片，附着到舞台上选中的立绘，可选出现音效。同一目标再次调用会替换原表情。",
  async run(ctx, params) {
    await showSticker(ctx, params);
  },
  async runImmediately(ctx, params) {
    await showSticker(ctx, params, true);
  },
  async skip(ctx, params) {
    await showSticker(ctx, params, true);
  }
});
_CharacterStickerExtension.hide = method({
  id: "hide-sticker",
  title: "隐藏表情",
  description: "隐藏所选立绘的表情，使用显示时设置的消失动效。",
  schema: { character: { type: "stageCharacter", label: "目标立绘", required: true } },
  run(ctx, params) {
    if (params.character) closeStickers(getStickerStore(ctx), String(params.character));
  },
  runImmediately(ctx, params) {
    if (params.character) closeStickers(getStickerStore(ctx), String(params.character), true);
  },
  skip(ctx, params) {
    if (params.character) closeStickers(getStickerStore(ctx), String(params.character), true);
  }
});
_CharacterStickerExtension.hideAll = method({
  id: "hide-all-stickers",
  title: "隐藏全部表情",
  schema: {},
  description: "隐藏所有角色的表情，各自播放设置的消失动效。",
  run(ctx) {
    closeStickers(getStickerStore(ctx));
  },
  runImmediately(ctx) {
    closeStickers(getStickerStore(ctx), void 0, true);
  },
  skip(ctx) {
    closeStickers(getStickerStore(ctx), void 0, true);
  }
});
__runInitializers(_init, 1, _CharacterStickerExtension);
let CharacterStickerExtension = _CharacterStickerExtension;
export {
  CharacterStickerExtension as default
};
//# sourceMappingURL=index.mjs.map
