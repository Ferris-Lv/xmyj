import { INTERNAL_ACTION, settings, extension, Extension } from "@avg-studio/sdk";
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
var __publicField = (obj, key, value) => __defNormalProp(obj, key + "", value);
const ACTIONS = [
  { action: INTERNAL_ACTION.Advance, enableKey: "onAdvance", soundKey: "advanceSound" },
  { action: INTERNAL_ACTION.Skip, enableKey: "onSkip", soundKey: "skipSound" },
  { action: INTERNAL_ACTION.AutoToggle, enableKey: "onAuto", soundKey: "autoSound" },
  { action: INTERNAL_ACTION.HideDialogue, enableKey: "onHide", soundKey: "hideSound" },
  { action: INTERNAL_ACTION.ReplayVoice, enableKey: "onReplay", soundKey: "replaySound" }
];
const PICK_HINT = "直接选择项目音频库（资源 → 音频管理）中已导入的素材，无需重新上传";
const TRACKS = /* @__PURE__ */ new Set(["bgm", "se", "vocal"]);
const resolveChannel = (uri) => {
  const category = uri.split("/")[1] ?? "";
  return TRACKS.has(category) ? category : void 0;
};
let uiClickCleanup = null;
let latestUiClickCtx = null;
const bindUiClick = (ctx, play) => {
  uiClickCleanup == null ? void 0 : uiClickCleanup();
  latestUiClickCtx = ctx;
  const handler = (e) => {
    if (latestUiClickCtx !== ctx) return;
    if (!(ctx.settings.get("onUiClick") ?? false)) return;
    const target = e.target;
    if (!target || typeof target.closest !== "function") return;
    if (ctx.dialogue.choice()) return;
    const control = target.closest(
      'button, [role="button"], input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"], select, a[href]'
    );
    let clickable = control !== null;
    if (!clickable) {
      let el = target;
      for (let i = 0; el && i < 4; i += 1, el = el.parentElement) {
        if (getComputedStyle(el).cursor === "pointer") {
          clickable = true;
          break;
        }
      }
    }
    if (!clickable) return;
    play("onUiClick", "uiClickSound", "action-sfx.ui-click");
  };
  document.addEventListener("click", handler, true);
  uiClickCleanup = () => {
    document.removeEventListener("click", handler, true);
    if (latestUiClickCtx === ctx) latestUiClickCtx = null;
  };
};
let ActionSfx = class extends Extension {
  static onRegister(ctx) {
    const play = (enableKey, soundKey, playId) => {
      if (ctx.flow.isRestoring === true) return;
      const enabled = ctx.settings.get(enableKey) ?? false;
      if (!enabled) return;
      const uri = ctx.settings.get(soundKey);
      if (!uri) return;
      const volume = (ctx.settings.get("volume") ?? 100) / 100;
      const channel = resolveChannel(uri);
      void ctx.sound.play(uri, { id: playId, volume, ...channel ? { channel } : {} });
    };
    for (const { action, enableKey, soundKey } of ACTIONS) {
      ctx.input.onAction(action, () => play(enableKey, soundKey, `action-sfx.${action}`));
    }
    ctx.subscribe("choice:opened", () => play("onChoiceOpen", "choiceOpenSound", "action-sfx.choice-open"));
    ctx.subscribe("choice:closed", () => play("onChoiceSelect", "choiceSelectSound", "action-sfx.choice-select"));
    bindUiClick(ctx, play);
    let lastLineKey = null;
    ctx.subscribe("dialogue:changed", () => {
      const line = ctx.dialogue.line();
      if (!line) return;
      const key = `${line.characterId ?? ""}
${line.text}`;
      if (key === lastLineKey) return;
      lastLineKey = key;
      if (line.characterId) {
        play("onDialogue", "dialogueSound", "action-sfx.dialogue-text");
      } else {
        play("onNarration", "narrationSound", "action-sfx.narration-text");
      }
    });
    let lastHistoryCount = ctx.history.entries().length;
    let lastParagraphKey = null;
    ctx.subscribe("history:changed", () => {
      const entries = ctx.history.entries();
      const count = entries.length;
      const delta = count - lastHistoryCount;
      lastHistoryCount = count;
      if (delta !== 1) return;
      const entry = entries[count - 1];
      if (!entry || entry.name || entry.uuid) return;
      const line = ctx.dialogue.line();
      if (line && !line.characterId && line.text === entry.text) return;
      const key = `
${entry.text}`;
      if (key === lastParagraphKey) return;
      lastParagraphKey = key;
      play("onParagraph", "paragraphSound", "action-sfx.paragraph-text");
    });
  }
};
__publicField(ActionSfx, "settings", settings((s) => ({
  // 额外增益（0~100，播放时换算为 0~1）：在软件音量链之上再微调。
  volume: s.number("额外音量增益").default(100).range(0, 100).describe("最终响度自动跟随「项目设置 → 声音」的音效基准与玩家端的音效/主音量；100 = 不额外调整"),
  // —— 文字出现 ——
  onDialogue: s.boolean("对白文字出现时播放").default(false),
  dialogueSound: s.asset("对白音效").accepts("audio").describe(PICK_HINT).enabledWhen("onDialogue"),
  onNarration: s.boolean("旁白文字出现时播放").default(false),
  narrationSound: s.asset("旁白音效").accepts("audio").describe(PICK_HINT).enabledWhen("onNarration"),
  onParagraph: s.boolean("整屏段落出现时播放").default(false),
  paragraphSound: s.asset("段落音效").accepts("audio").describe(PICK_HINT).enabledWhen("onParagraph"),
  // —— 推进对话（鼠标点击 / 空格 / Enter / 滚轮） ——
  onAdvance: s.boolean("推进对话时播放").default(true),
  advanceSound: s.asset("推进音效").accepts("audio").describe(PICK_HINT).enabledWhen("onAdvance"),
  // —— 快进（Ctrl，切换跳过模式） ——
  onSkip: s.boolean("切换快进时播放").default(false),
  skipSound: s.asset("快进音效").accepts("audio").describe(PICK_HINT).enabledWhen("onSkip"),
  // —— 切换自动播放（A） ——
  onAuto: s.boolean("切换自动播放时播放").default(false),
  autoSound: s.asset("自动播放音效").accepts("audio").describe(PICK_HINT).enabledWhen("onAuto"),
  // —— 隐藏对话框（右键 / Delete） ——
  onHide: s.boolean("隐藏对话框时播放").default(false),
  hideSound: s.asset("隐藏对话框音效").accepts("audio").describe(PICK_HINT).enabledWhen("onHide"),
  // —— 重放语音（R） ——
  onReplay: s.boolean("重放语音时播放").default(false),
  replaySound: s.asset("重放语音音效").accepts("audio").describe(PICK_HINT).enabledWhen("onReplay"),
  // —— 剧情选项 ——
  onChoiceOpen: s.boolean("剧情选项出现时播放").default(false),
  choiceOpenSound: s.asset("选项出现音效").accepts("audio").describe(PICK_HINT).enabledWhen("onChoiceOpen"),
  onChoiceSelect: s.boolean("剧情选项选中时播放").default(false),
  choiceSelectSound: s.asset("选项选中音效").accepts("audio").describe(PICK_HINT).enabledWhen("onChoiceSelect"),
  // —— 通用按钮点击（标题画面 + 所有界面） ——
  onUiClick: s.boolean("按钮点击时播放（标题画面与所有界面）").default(false),
  uiClickSound: s.asset("按钮点击音效").accepts("audio").describe(PICK_HINT).enabledWhen("onUiClick")
})));
ActionSfx = __decorateClass([
  extension({ id: "action-sfx", label: "操作音效", autonomous: true })
], ActionSfx);
export {
  ActionSfx
};
