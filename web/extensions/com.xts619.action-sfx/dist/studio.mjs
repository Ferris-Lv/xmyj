import { jsxs, jsx } from "react/jsx-runtime";
import { Panel, Section, SettingField, useSetting, FieldRow, Row, NumberSlider, Button } from "@avg-studio/studio-ui";
const P = "action-sfx";
function VolumeRow() {
  const [volume, setVolume, info] = useSetting(`${P}.volume`);
  return /* @__PURE__ */ jsx(
    FieldRow,
    {
      label: "额外音量增益",
      description: "最终响度自动跟随软件本身的音效基准与玩家端音量；100 = 不额外调整",
      children: /* @__PURE__ */ jsxs(Row, { children: [
        /* @__PURE__ */ jsx(NumberSlider, { value: volume ?? 100, onChange: setVolume, min: 0, max: 100 }),
        info.isModified && /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: info.reset, children: "恢复默认" })
      ] })
    }
  );
}
function ActionSfxSettingsPage() {
  return /* @__PURE__ */ jsxs(Panel, { children: [
    /* @__PURE__ */ jsx(Section, { title: "全局", description: "对所有触发源统一生效", children: /* @__PURE__ */ jsx(VolumeRow, {}) }),
    /* @__PURE__ */ jsxs(
      Section,
      {
        title: "文字出现",
        description: "每句对白、旁白或整屏段落上屏时播放（三组独立音效）",
        children: [
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onDialogue`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.dialogueSound`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onNarration`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.narrationSound`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onParagraph`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.paragraphSound` })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      Section,
      {
        title: "玩家动作",
        description: "推进对话 / 快进 / 自动播放 / 隐藏对话框 / 重放语音",
        collapsible: true,
        children: [
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onAdvance`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.advanceSound`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onSkip`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.skipSound`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onAuto`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.autoSound`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onHide`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.hideSound`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onReplay`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.replaySound` })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(Section, { title: "剧情选项", description: "选项面板出现与选中各播放一次", children: [
      /* @__PURE__ */ jsx(SettingField, { name: `${P}.onChoiceOpen`, divider: true }),
      /* @__PURE__ */ jsx(SettingField, { name: `${P}.choiceOpenSound`, divider: true }),
      /* @__PURE__ */ jsx(SettingField, { name: `${P}.onChoiceSelect`, divider: true }),
      /* @__PURE__ */ jsx(SettingField, { name: `${P}.choiceSelectSound` })
    ] }),
    /* @__PURE__ */ jsxs(
      Section,
      {
        title: "界面按钮",
        description: "标题画面与所有界面（存读档、设置、历史、鉴赏、工具栏等）的按钮点击",
        collapsible: true,
        children: [
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.onUiClick`, divider: true }),
          /* @__PURE__ */ jsx(SettingField, { name: `${P}.uiClickSound` })
        ]
      }
    )
  ] });
}
const settingsPage = ActionSfxSettingsPage;
export {
  settingsPage
};
