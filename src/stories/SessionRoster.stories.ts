import type { Meta, StoryObj } from "@storybook/vue3";
import SessionRoster from "./SessionRoster.vue";
export default {
  title: "Game foundation/Session roster",
  component: SessionRoster,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof SessionRoster>;
export const Party: StoryObj<typeof SessionRoster> = {};
export const NewSession: StoryObj<typeof SessionRoster> = {
  args: { empty: true },
};
