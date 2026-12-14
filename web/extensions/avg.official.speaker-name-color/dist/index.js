var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
var _a;
import { Extension, settings, extension } from "@avg-studio/sdk";
const manifest = {
  id: "avg.official.speaker-name-color",
  name: "\u89D2\u8272\u540D\u5B57\u548C\u5BF9\u8BDD\u4E3B\u9898\u8272",
  description: "\u7ED9\u6BCF\u4E2A\u89D2\u8272\u914D\u4E00\u4E2A\u4E13\u5C5E\u7684\u540D\u5B57\u989C\u8272,\u8BE5\u89D2\u8272\u8BF4\u8BDD\u65F6\u5BF9\u8BDD\u6846\u4E0A\u7684\u540D\u5B57\u724C\u5C31\u7528\u5B83\u81EA\u5DF1\u7684\u989C\u8272\u663E\u793A\u3002\u652F\u6301\u8865\u5145\u81EA\u5B9A\u4E49 CSS \u505A\u63CF\u8FB9\u3001\u53D1\u5149\u7B49\u6548\u679C;\u6CA1\u914D\u8FC7\u7684\u89D2\u8272\u4FDD\u6301\u539F\u6837\u3002",
  author: "LetsGal Studio",
  version: "1.1.0",
  entry: "dist/index.mjs",
  sdkVersion: ">=1.9.0",
  riskTier: "safe",
  permissions: []
};
var __defProp2 = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp2(target, key, result);
  return result;
};
const DEFAULT_NAME_MODE = "theme";
const DEFAULT_TEXT_MODE = "none";
function parseInlineCss(css) {
  if (!(css == null ? void 0 : css.trim()))
    return {};
  const out = {};
  for (const chunk of css.split(";")) {
    const declaration = chunk.trim();
    const colon = declaration.indexOf(":");
    if (colon <= 0)
      continue;
    const rawProperty = declaration.slice(0, colon).trim();
    const value = declaration.slice(colon + 1).trim();
    if (!rawProperty || !value)
      continue;
    out[rawProperty.startsWith("--") ? rawProperty : rawProperty.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase())] = value;
  }
  return out;
}
function resolveTextStyles(mode, customColor, css, themeColor) {
  if (mode === "none")
    return null;
  const baseColor = mode === "theme" ? themeColor : customColor;
  const styles = {};
  if (baseColor == null ? void 0 : baseColor.trim())
    styles.color = baseColor.trim();
  Object.assign(styles, parseInlineCss(css));
  return Object.keys(styles).length > 0 ? styles : null;
}
function resolveDialogueStyle(rows, characterId, themeColorOf) {
  var _a2, _b;
  if (!characterId || !Array.isArray(rows))
    return null;
  const row = rows.find(
    (r) => r && typeof r === "object" && r.character === characterId
  );
  if (!row)
    return null;
  const themeColor = themeColorOf(characterId);
  const nameStyles = resolveTextStyles(
    (_a2 = row.mode) != null ? _a2 : DEFAULT_NAME_MODE,
    row.color,
    row.css,
    themeColor
  );
  const textStyles = resolveTextStyles(
    (_b = row.textMode) != null ? _b : DEFAULT_TEXT_MODE,
    row.textColor,
    row.textCss,
    themeColor
  );
  if (!nameStyles && !textStyles)
    return null;
  const styles = {};
  if (nameStyles)
    styles.name_card = { text_styles: nameStyles };
  if (textStyles)
    styles.dialogue = { text_styles: textStyles };
  return { styles };
}
const registered = /* @__PURE__ */ new WeakMap();
function resolveEngine(ctx) {
  var _a2;
  try {
    const host = ctx.getHost();
    return (_a2 = host == null ? void 0 : host.application) != null ? _a2 : null;
  } catch {
    return null;
  }
}
let SpeakerNameColor = (_a = class extends Extension {
  static onRegister(ctx) {
    var _a2;
    const engine = resolveEngine(ctx);
    if (engine && registered.has(engine)) {
      (_a2 = registered.get(engine)) == null ? void 0 : _a2();
      registered.delete(engine);
    }
    const dispose = ctx.dialogue.useStyle(
      (line) => resolveDialogueStyle(
        ctx.settings.get("palette"),
        line.characterId,
        (id) => {
          var _a3, _b;
          return (_b = (_a3 = ctx.character.get(id)) == null ? void 0 : _a3.themeColor) == null ? void 0 : _b.fg;
        }
      )
    );
    if (engine)
      registered.set(engine, dispose);
  }
}, __publicField(_a, "settings", settings((s) => ({
  palette: s.array("\u89D2\u8272\u914D\u8272", (item) => ({
    character: item.character("\u89D2\u8272"),
    mode: item.enum("\u540D\u5B57\u53D6\u8272", ["theme", "custom", "none"]).labels({
      theme: "\u8DDF\u968F\u89D2\u8272\u9884\u8BBE\u8272",
      custom: "\u81EA\u5B9A\u4E49",
      none: "\u4E0D\u67D3\u8272"
    }).default("theme"),
    color: item.color("\u540D\u5B57\u989C\u8272").default("#ffffff").allowAlpha().describe("\u540D\u5B57\u53D6\u8272\u9009\u300C\u81EA\u5B9A\u4E49\u300D\u65F6\u624D\u751F\u6548\u3002").enabledWhen("mode", "custom"),
    css: item.string("\u540D\u5B57\u8865\u5145 CSS").describe(
      '\u53EF\u9009,\u4F8B\u5982 "text-shadow: 0 0 6px #fff"\u3002\u53EA\u4F5C\u7528\u5728\u540D\u5B57\u724C\u6587\u5B57\u4E0A;position \u4E4B\u7C7B\u6539\u5E03\u5C40\u7684\u5C5E\u6027\u4F1A\u8DDF\u5F15\u64CE\u6392\u7248\u6253\u67B6,\u4E0D\u5EFA\u8BAE\u5199\u3002'
    ),
    textMode: item.enum("\u6B63\u6587\u53D6\u8272", ["none", "theme", "custom"]).labels({
      none: "\u4E0D\u67D3\u8272",
      theme: "\u8DDF\u968F\u89D2\u8272\u9884\u8BBE\u8272",
      custom: "\u81EA\u5B9A\u4E49"
    }).default("none"),
    textColor: item.color("\u6B63\u6587\u989C\u8272").default("#ffffff").allowAlpha().describe("\u6B63\u6587\u53D6\u8272\u9009\u300C\u81EA\u5B9A\u4E49\u300D\u65F6\u624D\u751F\u6548\u3002").enabledWhen("textMode", "custom"),
    textCss: item.string("\u6B63\u6587\u8865\u5145 CSS").describe(
      "\u53EF\u9009\u3002\u5267\u672C\u91CC\u7528 [color=xx] \u6807\u8BB0\u8FC7\u7684\u7247\u6BB5\u4E0D\u53D7\u5F71\u54CD \u2014\u2014 \u90A3\u662F\u884C\u5185\u6837\u5F0F,\u4F18\u5148\u7EA7\u6BD4\u8FD9\u91CC\u9AD8\u3002"
    )
  })).addLabel("\u6DFB\u52A0\u89D2\u8272").emptyHint("\u8FD8\u6CA1\u6709\u7ED9\u4EFB\u4F55\u89D2\u8272\u914D\u989C\u8272 \u2014\u2014 \u6240\u6709\u5BF9\u8BDD\u90FD\u7528\u5BF9\u8BDD\u6846\u6837\u5F0F\u91CC\u7684\u5168\u5C40\u989C\u8272\u3002").itemDefault({
    character: "",
    mode: "theme",
    color: "#ffffff",
    css: "",
    textMode: "none",
    textColor: "#ffffff",
    textCss: ""
  }).maxItems(50).describe(
    "\u7ED9\u89D2\u8272\u914D\u4E13\u5C5E\u7684\u540D\u5B57\u548C\u6B63\u6587\u989C\u8272\u3002\u540D\u5B57\u548C\u6B63\u6587\u5404\u914D\u5404\u7684,\u6CA1\u5217\u5728\u8FD9\u91CC\u7684\u89D2\u8272\u4FDD\u6301\u5168\u5C40\u989C\u8272\u4E0D\u53D8\u3002"
  )
}))), _a);
SpeakerNameColor = __decorateClass([
  extension({
    id: "speaker-name-color",
    label: "\u89D2\u8272\u540D\u5B57\u67D3\u8272"
  })
], SpeakerNameColor);
export {
  SpeakerNameColor,
  manifest
};
//# sourceMappingURL=index.mjs.map
