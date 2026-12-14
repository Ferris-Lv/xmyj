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
var _GlobalAnnouncementExtension_decorators, _init, _a;
import { useExtensionContext, Extension, settings, defineSave, method, extension } from "@avg-studio/sdk";
import { jsx, jsxs } from "react/jsx-runtime";
import { useMemo, useCallback, useState, useEffect, useRef } from "react";
const EXT_ID$1 = "ext-339041";
const K$1 = { state: `${EXT_ID$1}.stateJson` };
const DEF = { text: "", duration: 0, preset: 0, visible: false, ver: 0 };
function getPositionBase(pos) {
  switch (pos) {
    case "top":
      return { top: "6%", left: "50%" };
    case "middle":
      return { top: "50%", left: "50%" };
    case "bottom":
      return { bottom: "8%", left: "50%" };
  }
}
function animFrom(anim) {
  switch (anim) {
    case "fade":
      return "translate(0,0) scale(1)";
    case "slideUp":
      return "translate(0,30px) scale(1)";
    case "slideDown":
      return "translate(0,-30px) scale(1)";
    case "scale":
      return "translate(0,0) scale(0.92)";
  }
}
function readPresetField(p, k, fb) {
  if (!p) return fb;
  const v = p[k];
  return v !== void 0 && v !== null && v !== "" ? v : fb;
}
function cssUrl(url) {
  return `url("${url.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}")`;
}
const AnnouncementUI = ({ save }) => {
  const ctx = useExtensionContext();
  const [stateJson] = ctx.variables.useValue(K$1.state);
  const state = useMemo(() => {
    if (!stateJson) return DEF;
    try {
      return { ...DEF, ...JSON.parse(stateJson) };
    } catch {
      return DEF;
    }
  }, [stateJson]);
  const { text, duration: dur, preset, visible, ver } = state;
  const s = useCallback((k, fb) => ctx.settings.get(k) ?? fb, [ctx]);
  const gp = s("activePreset", 0);
  const ep = preset > 0 ? preset : gp;
  const raw = s("presets", []);
  const slot = ep > 0 && Array.isArray(raw) ? raw[ep - 1] : void 0;
  const us = !!slot;
  const pos = us ? readPresetField(slot, "defaultPosition", "top") : s("defaultPosition", "top");
  const ox = us ? readPresetField(slot, "offsetX", 0) : s("offsetX", 0);
  const oy = us ? readPresetField(slot, "offsetY", 0) : s("offsetY", 0);
  const anim = us ? readPresetField(slot, "animationType", "slideUp") : s("animationType", "slideUp");
  const fi = us ? readPresetField(slot, "fadeInMs", 400) : s("fadeInMs", 400);
  const fo = us ? readPresetField(slot, "fadeOutMs", 400) : s("fadeOutMs", 400);
  const defDur = us ? readPresetField(slot, "defaultDuration", 3e3) : s("defaultDuration", 3e3);
  const showBar = us ? readPresetField(slot, "showProgressBar", true) : s("showProgressBar", true);
  const barCol = us ? readPresetField(slot, "progressColor", "#fff") : s("progressColor", "#ffffff");
  const bgCol = us ? readPresetField(slot, "bgColor", "rgba(10,10,15,0.82)") : s("bgColor", "rgba(10,10,15,0.82)");
  const bgUri = us ? readPresetField(slot, "bgImage", "") : s("bgImage", "");
  const bgOp = us ? readPresetField(slot, "bgImageOpacity", 0.35) : s("bgImageOpacity", 0.35);
  const bgW = us ? readPresetField(slot, "bgImageWidth", "") : s("bgImageWidth", "");
  const bgH = us ? readPresetField(slot, "bgImageHeight", "") : s("bgImageHeight", "");
  const bgPosR = us ? readPresetField(slot, "bgImagePosition", "center") : s("bgImagePosition", "center");
  const cw = us ? readPresetField(slot, "cardWidth", 0) : s("cardWidth", 0);
  const cmw = us ? readPresetField(slot, "cardMinWidth", 260) : s("cardMinWidth", 260);
  const cMw = us ? readPresetField(slot, "cardMaxWidth", 720) : s("cardMaxWidth", 720);
  const br = us ? readPresetField(slot, "borderRadius", 12) : s("borderRadius", 12);
  const px = us ? readPresetField(slot, "paddingX", 36) : s("paddingX", 36);
  const py = us ? readPresetField(slot, "paddingY", 20) : s("paddingY", 20);
  const fUri = us ? readPresetField(slot, "fontFile", "") : s("fontFile", "");
  const ff = us ? readPresetField(slot, "fontFamily", "") : s("fontFamily", "");
  const fs = us ? readPresetField(slot, "fontSize", 30) : s("fontSize", 30);
  const fw = us ? readPresetField(slot, "fontWeight", 500) : s("fontWeight", 500);
  const tc = us ? readPresetField(slot, "textColor", "#fff") : s("textColor", "#ffffff");
  const tsh = us ? readPresetField(slot, "textShadow", true) : s("textShadow", true);
  const ls = us ? readPresetField(slot, "letterSpacing", 0.04) : s("letterSpacing", 0.04);
  const ac = us ? readPresetField(slot, "accentColor", "#fff") : s("accentColor", "#ffffff");
  const sab = us ? readPresetField(slot, "showAccentBar", true) : s("showAccentBar", true);
  const showDuration = dur > 0 ? dur : defDur;
  const bgUrl = useMemo(() => {
    if (!bgUri) return "";
    try {
      return ctx.asset.resolve(bgUri).url;
    } catch {
      return "";
    }
  }, [bgUri, ctx]);
  const [nat, setNat] = useState(null);
  useEffect(() => {
    setNat(null);
    if (!bgUrl) return;
    let alive = true;
    const im = new Image();
    im.onload = () => {
      if (alive && im.naturalWidth > 0 && im.naturalHeight > 0) setNat({ w: im.naturalWidth, h: im.naturalHeight });
    };
    im.onerror = () => {
      if (alive) setNat(null);
    };
    im.src = bgUrl;
    return () => {
      alive = false;
      im.onload = null;
      im.onerror = null;
    };
  }, [bgUrl]);
  const hasCustomSize = !!(bgW || bgH);
  const sizedByImage = !!bgUrl && !hasCustomSize && nat !== null;
  const fixedW = sizedByImage && nat ? nat.w : void 0;
  const fixedH = sizedByImage && nat ? nat.h : void 0;
  const bgSz = hasCustomSize ? [bgW || "auto", bgH || "auto"].join(" ") : sizedByImage ? "100% 100%" : "cover";
  const bgP = bgPosR.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
  const fUrl = useMemo(() => {
    if (!fUri) return "";
    try {
      return ctx.asset.resolve(fUri).url;
    } catch {
      return "";
    }
  }, [fUri, ctx]);
  useEffect(() => {
    const id = "ext-339041-custom-font";
    let el = document.getElementById(id);
    if (!fUrl) {
      if (el) el.remove();
      return;
    }
    if (!el) {
      el = document.createElement("style");
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = `@font-face{font-family:"CustomAnnouncementFont";src:${cssUrl(fUrl)};font-display:swap;}`;
    return () => {
      const e = document.getElementById(id);
      if (e) e.remove();
    };
  }, [fUrl]);
  const cx = pos === "middle" ? `translate(-50%,-50%)` : `translateX(-50%)`;
  const fromT = animFrom(anim);
  useEffect(() => {
    const id = "ext-339041-ann-kf";
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement("style");
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = `
@keyframes xAIn{0%{opacity:0;transform:${cx} ${fromT};}100%{opacity:1;transform:${cx} translate(${ox}px,${oy}px) scale(1);}}
@keyframes xAOut{0%{opacity:1;transform:${cx} translate(${ox}px,${oy}px) scale(1);}100%{opacity:0;transform:${cx} translate(${ox}px,${oy}px) scale(1);}}
@keyframes xBar{0%{width:100%;}100%{width:0%;}}
`;
  }, [cx, fromT, ox, oy]);
  const timerRef = useRef(null);
  const cleanupSave = useCallback(() => {
    save.set("stateJson", JSON.stringify({ text: "", duration: 0, preset: 0, visible: false, ver: 0 }));
  }, [save]);
  useEffect(() => {
    if (!text) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    const total = visible ? fi + showDuration + fo + 80 : fo + 80;
    timerRef.current = setTimeout(cleanupSave, total);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [ver, fi, showDuration, fo, visible, text]);
  const show = !!text;
  const sf = '-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Serif SC",sans-serif';
  const rf = [fUrl ? '"CustomAnnouncementFont"' : "", ff || "", sf].filter(Boolean).join(",");
  const tCSS = tsh ? "0 1px 4px rgba(0,0,0,0.5),0 0 2px rgba(0,0,0,0.3)" : "none";
  const animCSS = visible ? `xAIn ${fi}ms ease forwards, xAOut ${fo}ms ${fi + showDuration}ms ease forwards` : `xAOut ${fo}ms ease forwards`;
  return /* @__PURE__ */ jsx("div", { style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "hidden", zIndex: 1e3 }, children: show && /* @__PURE__ */ jsxs(
    "div",
    {
      style: {
        position: "absolute",
        ...getPositionBase(pos),
        animation: animCSS,
        // 按底图原图尺寸显示时,卡片宽高跟随原图(不再受 min/max 宽度挤压,避免图片变形)
        maxWidth: fixedW ? void 0 : cMw,
        width: fixedW ?? (cw > 0 ? cw : "fit-content"),
        minWidth: fixedW ? void 0 : cmw,
        height: fixedH,
        borderRadius: br,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 8px 40px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.06) inset"
      },
      children: [
        /* @__PURE__ */ jsx("div", { style: { position: "absolute", inset: 0, background: bgCol, zIndex: 0 } }),
        bgUrl && /* @__PURE__ */ jsx("div", { style: { position: "absolute", inset: 0, backgroundImage: cssUrl(bgUrl), backgroundSize: bgSz, backgroundPosition: bgP, backgroundRepeat: "no-repeat", opacity: bgOp, zIndex: 1 } }),
        sab && /* @__PURE__ */ jsx("div", { style: { position: "relative", zIndex: 3, flexShrink: 0, height: 3, background: ac, opacity: 0.55 } }),
        /* @__PURE__ */ jsx("div", { style: { position: "relative", zIndex: 2, flex: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: `${py}px ${px}px`, color: tc, fontSize: fs, fontWeight: fw, fontFamily: rf, letterSpacing: `${ls}em`, lineHeight: 1.55, textAlign: "center", textShadow: tCSS, wordBreak: "break-word", whiteSpace: "pre-wrap" }, children: text }),
        showBar && visible && /* @__PURE__ */ jsx("div", { style: { position: "relative", zIndex: 3, flexShrink: 0, height: 3, background: "rgba(255,255,255,0.12)" }, children: /* @__PURE__ */ jsx("div", { style: { height: "100%", animation: `xBar ${showDuration}ms ${fi}ms linear forwards`, background: barCol, opacity: 0.7 } }) })
      ]
    },
    `${visible ? "in" : "out"}-${ver}`
  ) });
};
const EXT_ID = "ext-339041";
const K = {
  state: `${EXT_ID}.stateJson`
  // 必须与 saveSchema 字段名一致，确保存档恢复后变量仍可读
};
_GlobalAnnouncementExtension_decorators = [extension({ id: "global-announcement", label: "全局播报" })];
let _GlobalAnnouncementExtension = class _GlobalAnnouncementExtension extends (_a = Extension) {
  // ── 原子写入 ──────────────────────────────────────────────────────────
  static onRegister(ctx) {
    if (ctx.variables.get(K.state) === void 0) {
      ctx.variables.set(K.state, JSON.stringify({ text: "", duration: 0, preset: 0, visible: false, ver: 0 }));
    }
  }
  emit(ctx, patch) {
    const def = { text: "", duration: 0, preset: 0, visible: false, ver: 0 };
    const next = { ...def, ...patch, ver: Date.now() };
    ctx.variables.set(K.state, JSON.stringify(next));
  }
  // ── UI ────────────────────────────────────────────────────────────────
  render() {
    return { component: AnnouncementUI, props: { save: this.save } };
  }
};
_init = __decoratorStart(_a);
_GlobalAnnouncementExtension = __decorateElement(_init, 0, "GlobalAnnouncementExtension", _GlobalAnnouncementExtension_decorators, _GlobalAnnouncementExtension);
_GlobalAnnouncementExtension.settings = settings((s) => ({
  activePreset: s.number("当前预设槽位").default(0).range(0, 20).describe("0=使用下方个体设置；1-20=使用对应编号的预设槽位"),
  presets: s.array("预设槽位列表", (item) => ({
    defaultPosition: item.enum("默认位置", ["top", "middle", "bottom"]).default("top").labels({ top: "顶部", middle: "中间", bottom: "底部" }),
    offsetX: item.number("水平偏移").default(0),
    offsetY: item.number("垂直偏移").default(0),
    animationType: item.enum("入场动画", ["fade", "slideUp", "slideDown", "scale"]).default("slideUp").labels({ fade: "纯淡入", slideUp: "上滑", slideDown: "下滑", scale: "缩放" }),
    fadeInMs: item.number("淡入时长").default(400),
    fadeOutMs: item.number("淡出时长").default(400),
    defaultDuration: item.number("停留时长").default(3e3),
    showProgressBar: item.boolean("进度条").default(true),
    progressColor: item.color("进度条颜色").default("#ffffff"),
    bgColor: item.color("背景颜色").default("rgba(10,10,15,0.82)").allowAlpha(true),
    bgImage: item.asset("背景图片").accepts("image"),
    bgImageOpacity: item.number("底图透明度").default(0.35),
    bgImageWidth: item.string("底图宽度").default(""),
    bgImageHeight: item.string("底图高度").default(""),
    bgImagePosition: item.enum("底图焦点", ["center", "top", "bottom", "left", "right", "topLeft", "topRight", "bottomLeft", "bottomRight"]).default("center").labels({ center: "居中", top: "顶部", bottom: "底部", left: "左侧", right: "右侧", topLeft: "左上", topRight: "右上", bottomLeft: "左下", bottomRight: "右下" }),
    cardWidth: item.number("卡片宽度").default(0),
    cardMinWidth: item.number("最小宽度").default(260),
    cardMaxWidth: item.number("最大宽度").default(720),
    borderRadius: item.number("圆角").default(12),
    paddingX: item.number("水平内边距").default(36),
    paddingY: item.number("垂直内边距").default(20),
    fontFile: item.asset("字体文件").accepts("any"),
    fontFamily: item.string("字体").default(""),
    fontSize: item.number("字号").default(30),
    fontWeight: item.number("字重").default(500),
    textColor: item.color("文字颜色").default("#ffffff"),
    textShadow: item.boolean("文字投影").default(true),
    letterSpacing: item.number("字间距").default(0.04),
    accentColor: item.color("强调色").default("#ffffff").allowAlpha(true),
    showAccentBar: item.boolean("顶部装饰线").default(true)
  })).itemDefault({
    defaultPosition: "top",
    offsetX: 0,
    offsetY: 0,
    animationType: "slideUp",
    fadeInMs: 400,
    fadeOutMs: 400,
    defaultDuration: 3e3,
    showProgressBar: true,
    progressColor: "#ffffff",
    bgColor: "rgba(10,10,15,0.82)",
    bgImage: "",
    bgImageOpacity: 0.35,
    bgImageWidth: "",
    bgImageHeight: "",
    bgImagePosition: "center",
    cardWidth: 0,
    cardMinWidth: 260,
    cardMaxWidth: 720,
    borderRadius: 12,
    paddingX: 36,
    paddingY: 20,
    fontFile: "",
    fontFamily: "",
    fontSize: 30,
    fontWeight: 500,
    textColor: "#ffffff",
    textShadow: true,
    letterSpacing: 0.04,
    accentColor: "#ffffff",
    showAccentBar: true
  }).maxItems(20).addLabel("添加预设槽位").emptyHint("还没有预设槽位。点击「添加预设槽位」创建第一个。").describe("每个槽位保存一整套完整的视觉参数。槽位编号 = 列表中的序号（1-based）。"),
  // ═══ 个体设置（activePreset=0 时生效） ═══
  defaultPosition: s.enum("默认位置", ["top", "middle", "bottom"]).default("top").labels({ top: "顶部", middle: "中间", bottom: "底部" }),
  offsetX: s.number("水平偏移 (px)").default(0).range(-800, 800).step(1),
  offsetY: s.number("垂直偏移 (px)").default(0).range(-500, 500).step(1),
  animationType: s.enum("入场动画", ["fade", "slideUp", "slideDown", "scale"]).default("slideUp").labels({ fade: "纯淡入", slideUp: "上滑淡入", slideDown: "下滑淡入", scale: "缩放淡入" }),
  defaultDuration: s.number("默认显示时长 (ms)").default(3e3).range(500, 3e4).step(100),
  fadeInMs: s.number("淡入时长 (ms)").default(400).range(0, 5e3).step(50),
  fadeOutMs: s.number("淡出时长 (ms)").default(400).range(0, 5e3).step(50),
  showProgressBar: s.boolean("显示进度条").default(true),
  progressColor: s.color("进度条颜色").default("#ffffff").enabledWhen("showProgressBar", true),
  bgColor: s.color("背景颜色").default("rgba(10,10,15,0.82)").allowAlpha(true),
  bgImage: s.asset("背景图片").accepts("image"),
  bgImageOpacity: s.number("底图透明度").default(0.35).range(0, 1).step(0.05),
  bgImageWidth: s.string("底图宽度").default(""),
  bgImageHeight: s.string("底图高度").default(""),
  bgImagePosition: s.enum("底图焦点", ["center", "top", "bottom", "left", "right", "topLeft", "topRight", "bottomLeft", "bottomRight"]).default("center").labels({ center: "居中", top: "顶部", bottom: "底部", left: "左侧", right: "右侧", topLeft: "左上", topRight: "右上", bottomLeft: "左下", bottomRight: "右下" }),
  cardWidth: s.number("卡片宽度").default(0).range(0, 1920).step(10),
  cardMinWidth: s.number("卡片最小宽度").default(260).range(100, 1920).step(10),
  cardMaxWidth: s.number("卡片最大宽度").default(720).range(200, 1920).step(10),
  borderRadius: s.number("圆角").default(12).range(0, 40),
  paddingX: s.number("水平内边距").default(36).range(0, 100),
  paddingY: s.number("垂直内边距").default(20).range(0, 60),
  fontFile: s.asset("字体文件").accepts("any").describe("先拖入素材库再选取"),
  fontFamily: s.string("字体").default(""),
  fontSize: s.number("字号").default(30).range(14, 64),
  fontWeight: s.number("字重").default(500).range(300, 900).step(100),
  textColor: s.color("文字颜色").default("#ffffff"),
  textShadow: s.boolean("文字投影").default(true),
  letterSpacing: s.number("字间距 (em)").default(0.04).range(-0.05, 0.3).step(0.01),
  accentColor: s.color("强调色").default("#ffffff").allowAlpha(true),
  showAccentBar: s.boolean("显示顶部装饰线").default(true)
}));
_GlobalAnnouncementExtension.saveSchema = defineSave({
  stateJson: { type: "string", persistence: "slot", default: '{"text":"","duration":0,"preset":0,"visible":false,"ver":0}', label: "播报状态快照" }
});
_GlobalAnnouncementExtension.showAnnouncement = method({
  title: "显示播报",
  id: "show",
  description: "显示一条播报文字。可选 preset 参数临时切换预设槽位。",
  schema: {
    text: { type: "string", label: "播报内容", required: true },
    duration: { type: "number", label: "显示时长 (ms)", default: 3e3 },
    preset: { type: "number", label: "预设槽位（0=跟随全局）", default: 0 }
  },
  run(ctx, params) {
    this.emit(ctx, {
      text: params.text,
      duration: params.duration,
      preset: params.preset ?? 0,
      visible: true
    });
  },
  skip(ctx, params) {
    this.emit(ctx, {
      text: params.text,
      duration: params.duration,
      preset: params.preset ?? 0,
      visible: true
    });
  },
  runImmediately(ctx, params) {
    this.emit(ctx, {
      text: params.text,
      duration: params.duration,
      preset: params.preset ?? 0,
      visible: true
    });
  }
});
_GlobalAnnouncementExtension.hideAnnouncement = method({
  title: "隐藏播报",
  id: "hide",
  description: "立即隐藏当前播报（带淡出动画）",
  run(ctx) {
    this.emit(ctx, { visible: false });
  },
  skip(ctx) {
    this.emit(ctx, { text: "", duration: 0, preset: 0, visible: false });
  },
  runImmediately(ctx) {
    this.emit(ctx, { visible: false });
  }
});
__runInitializers(_init, 1, _GlobalAnnouncementExtension);
let GlobalAnnouncementExtension = _GlobalAnnouncementExtension;
export {
  GlobalAnnouncementExtension as default
};
//# sourceMappingURL=index.mjs.map
