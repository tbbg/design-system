import PortraitPicker from "./components/organisms/PortraitPicker.vue";
import type { App, Plugin } from "vue";
export { default as SessionIntro } from "./components/molecules/SessionIntro.vue";
import "./styles/tokens.css";
import Button from "./components/atoms/Button.vue";
import ChatDock from "./components/organisms/ChatDock.vue";
import GameLayout from "./components/layout/GameLayout.vue";
import Panel from "./components/molecules/Panel.vue";
import PlayerIdentity from "./components/molecules/PlayerIdentity.vue";
import Stat from "./components/molecules/Stat.vue";

import PlayerProfile from "./components/molecules/PlayerProfile.vue";
import SessionCharacter from "./components/molecules/SessionCharacter.vue";
import ForumEntry from "./components/molecules/ForumEntry.vue";
import CharacterForm from "./components/organisms/CharacterForm.vue";
export type { CharacterDraft } from "./components/organisms/CharacterForm.vue";
export {
  PortraitPicker,
  CharacterForm,
  Button,
  ForumEntry,
  SessionCharacter,
  PlayerProfile,
  ChatDock,
  GameLayout,
  Panel,
  PlayerIdentity,
  Stat,
};
export type { ButtonProps } from "./components/atoms/Button.vue";

const components = [
  ["DsPortraitPicker", PortraitPicker],
  ["DsCharacterForm", CharacterForm],
  ["DsForumEntry", ForumEntry],
  ["DsSessionCharacter", SessionCharacter],
  ["DsPlayerProfile", PlayerProfile],
  ["DsButton", Button],
  ["DsChatDock", ChatDock],
  ["DsGameLayout", GameLayout],
  ["DsPanel", Panel],
  ["DsPlayerIdentity", PlayerIdentity],
  ["DsStat", Stat],
] as const;

const plugin: Plugin = {
  install(app: App) {
    components.forEach(([name, component]) => app.component(name, component));
  },
};

export default plugin;
export { default as FeedbackDialog } from "./components/organisms/FeedbackDialog.vue";
export { default as SessionLayers } from "./components/molecules/SessionLayers.vue";
export { default as PlayerNote } from "./components/molecules/PlayerNote.vue";
