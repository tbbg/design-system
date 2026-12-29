import type { Meta, StoryObj } from "@storybook/vue3";
import CharacterEditor from "./CharacterEditor.vue";
const meta = {
  title: "Game foundation/Character editor",
  component: CharacterEditor,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof CharacterEditor>;
export default meta;
export const Create: StoryObj<typeof meta> = { args: { edit: false } };
export const Edit: StoryObj<typeof meta> = { args: { edit: true } };
