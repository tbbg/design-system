import { ref } from "vue";
import { SessionIntro, Panel, Button } from "../index";

export default { title: "Game foundation/Reading" };
export const Session = {
  render: () => ({
    components: { SessionIntro, Panel, Button },
    setup: () => ({ tool: ref("") }),
    template: `<main style="background:var(--ds-color-surface);padding:1rem;display:grid;gap:1rem">
      <SessionIntro title="Mglisty Bród" date="30 gru 2026, 19:45" description="Nad rzeką zapada zmierzch. Na drugim brzegu widać światło.">
        <Button v-for="name in ['Uczestnicy','Moja postać']" :key="name" size="small" variant="outline"
          :aria-expanded="tool === name" @click="tool = tool === name ? '' : name">{{ name }}</Button>
      </SessionIntro>
      <Panel v-if="tool" :title="tool">{{ tool === 'Uczestnicy' ? 'Zaproś gracza' : 'Utwórz postać' }}</Panel>
      <Panel title="Dotychczasowa historia">Przewoźnik podniósł latarnię.</Panel>
      <Panel title="Napisz wpis" />
    </main>`,
  }),
};
