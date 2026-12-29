import { ref } from "vue";
import { Button, Panel } from "../index";
import type { Meta, StoryObj } from "@storybook/vue3";

export default {
  title: "Game foundation/Session inbox",
  component: Panel,
} satisfies Meta<typeof Panel>;

export const Pending: StoryObj<typeof Panel> = {
  render: () => ({
    components: { Button, Panel },
    setup() {
      return { answer: ref("") };
    },
    template: `
      <Panel v-if="!answer" title="Dzwon w dolinie" subtitle="Zaproszenie do sesji · Gracz" frame="ornate">
        <template #footer>
          <Button size="small" @click="answer = 'Dołączono do sesji'">Dołącz do sesji</Button>
          <Button size="small" variant="outline" @click="answer = 'Odrzucono zaproszenie'">Odrzuć</Button>
        </template>
      </Panel>
      <Panel v-else :title="answer" />
    `,
  }),
};
