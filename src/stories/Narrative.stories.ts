import type { Meta, StoryObj } from "@storybook/vue3";
import NarrativeEditor from "./NarrativeEditor.vue";

export default {
  title: "Game foundation/Narrative editor",
  component: NarrativeEditor,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof NarrativeEditor>;
type Story = StoryObj<typeof NarrativeEditor>;
export const Writing: Story = { args: { scenario: "writing" } };
export const Retry: Story = { args: { scenario: "retry" } };
export const Empty: Story = { args: { scenario: "empty" } };
