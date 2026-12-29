import type { Meta, StoryObj } from "@storybook/vue3";
import SessionScene from "./SessionScene.vue";
export default {
  title: "Game foundation/Session",
  component: SessionScene,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SessionScene>;
export const Forum: StoryObj<typeof SessionScene> = {};
