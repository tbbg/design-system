import type { StoryObj } from "@storybook/vue3-vite";

export default { title: "Game/Browser icon" };

export const BrowserIcon: StoryObj = {
  render: () => ({
    data: () => ({ sizes: [16, 32, 48, 96, 180] }),
    template: `
      <div style="display:flex;align-items:end;gap:16px;flex-wrap:wrap">
        <figure v-for="size in sizes" :key="size" style="margin:0">
          <img alt="RPGRoot" :width="size" :height="size"
            :src="size === 180 ? './apple-touch-icon.png' : './favicon-' + size + 'x' + size + '.png'" />
          <figcaption>{{ size }} px</figcaption>
        </figure>
      </div>`,
  }),
};
