import { ref } from "vue";
import { PlayerNote, SessionLayers } from "../index";
export default {
  title: "Game foundation/Session layers",
  component: SessionLayers,
};
export const Conversation = {
  render: () => ({
    components: { SessionLayers, PlayerNote },
    setup: () => ({ view: ref("all"), mode: ref("story") }),
    template: `<div style="background:#171b20;color:#ede4cf;padding:16px"><SessionLayers v-model="view" pl/><p v-if="view!=='ooc'">Nad traktem zapada mgła.</p><PlayerNote v-if="view!=='story'" author="Adam" time="18:33" pl><p>Czy mamy jeszcze pochodnie?</p></PlayerNote><SessionLayers v-model="mode" compose pl/></div>`,
  }),
};
