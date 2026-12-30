import FirstVisit from "./FirstVisit.vue";
import type { Meta, StoryObj } from "@storybook/vue3";
export default {
  title: "Game foundation/First visit",
  component: FirstVisit,
  args: { locale: "pl" },
  argTypes: { locale: { options: ["pl", "en"], control: "radio" } },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof FirstVisit>;
type Story = StoryObj<typeof FirstVisit>;
export const Name: Story = { args: { start: "name" } };
export const FirstSession: Story = { args: { start: "home" } };
export const Returning: Story = { args: { start: "return" } };
export const SessionReady: Story = { args: { start: "session" } };
export const LoadError: Story = { args: { start: "error" } };
export const English: Story = { args: { start: "name", locale: "en" } };
