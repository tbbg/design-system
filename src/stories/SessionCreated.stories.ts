import { Button, Panel } from "../index";
import type { Meta, StoryObj } from "@storybook/vue3";

export default {
  title: "Game foundation/Session created",
  component: Panel,
} satisfies Meta<typeof Panel>;

export const Created: StoryObj<typeof Panel> = {
  render: () => ({
    components: { Button, Panel },
    template: `
      <Panel title="Twoje sesje" subtitle="1 sesja" frame="ornate">
        <div role="status" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;overflow-wrap:anywhere">
          <span>Utworzono sesję „Dzwon w dolinie”.</span>
          <Button size="small">Zarządzaj sesją</Button>
        </div>
      </Panel>
    `,
  }),
};
