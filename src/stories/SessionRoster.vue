<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "../index";
import SessionBanner from "./SessionBanner.vue";

const props = defineProps<{ empty?: boolean }>();
const cast = [
  { player: "Wędrowiec", character: "Narrator", face: "0% 100%" },
  { player: "Płomykówka", character: "Mira Rudolistna", face: "0% 0%" },
  { player: "Północnik", character: "Kael Varn", face: "100% 0%" },
  { player: "Sowa", character: "Iria z Doliny", face: "100% 100%" },
  { player: "Dębowy", character: "", face: "" },
];
const party = ref(props.empty ? cast.slice(0, 1) : [...cast]);
const waiting = ref(props.empty ? [] : ["Jaskółka"]);
const links = ref(props.empty ? [] : [{ id: 1, expiry: "jutro o 18:30" }]);
const candidates = computed(() =>
  [...cast.map((p) => p.player), "Jaskółka", "Iskra", "Gawron"].filter(
    (name) =>
      !waiting.value.includes(name) &&
      !party.value.some((p) => p.player === name),
  ),
);
const notice = ref("");
const modal = ref<HTMLDialogElement>();
const action = ref<"invite" | "remove" | "cancel" | "revoke" | "link">(
  "invite",
);
const target = ref("");
const number = ref(1);
const url = ref("");
function open(mode: typeof action.value, name = "") {
  action.value = mode;
  target.value = name;
  notice.value = "";
  url.value = "";
  modal.value?.showModal();
}
function confirm() {
  const name = target.value;
  if (action.value === "link") {
    const id = ++number.value;
    links.value.unshift({ id, expiry: "za 48 godzin" });
    url.value = "https://rpgroot.example/#/invite/demo-" + id;
    return;
  }
  if (action.value === "invite" && candidates.value.includes(name))
    waiting.value.unshift(name);
  if (action.value === "remove")
    party.value = party.value.filter(
      (p) => p.player !== name || p === party.value[0],
    );
  if (action.value === "cancel")
    waiting.value = waiting.value.filter((p) => p !== name);
  if (action.value === "revoke")
    links.value = links.value.filter((l) => String(l.id) !== name);
  notice.value =
    action.value === "invite"
      ? "Wysłano zaproszenie do " + name
      : action.value === "remove"
        ? "Usunięto z sesji — " + name
        : "Cofnięto zaproszenie.";
  modal.value?.close();
}
async function copy() {
  try {
    await navigator.clipboard.writeText(url.value);
    notice.value = "Skopiowano przykładowy link.";
  } catch {
    notice.value = "Zaznacz i skopiuj adres ręcznie.";
  }
}
</script>
<template>
  <main lang="pl">
    <div class="page">
      <SessionBanner />
      <header class="toolbar">
        <h2>Drużyna sesji</h2>
        <Button
          @click="open('invite', candidates[0])"
          :disabled="!candidates.length"
          ><span class="plus" aria-hidden="true">＋</span>Zaproś gracza</Button
        >
      </header>
      <div class="columns">
        <section>
          <h3>
            Uczestnicy <small>{{ party.length }}</small>
          </h3>
          <div v-for="(p, i) in party" :key="p.player" class="row">
            <span
              class="portrait"
              :style="p.face ? { backgroundPosition: p.face } : {}"
              aria-hidden="true"
              >{{ p.face ? "" : p.player[0] }}</span
            >
            <div class="who">
              <strong>{{ p.player }} <em v-if="!i">Ty</em></strong
              ><span>{{ p.character || "Bez postaci" }}</span>
            </div>
            <span class="role" :class="{ gold: !i }">{{
              i ? "Gracz" : "Mistrz gry"
            }}</span>
            <button
              v-if="i"
              class="icon"
              :aria-label="'Usuń z sesji — ' + p.player"
              title="Usuń z sesji"
              @click="open('remove', p.player)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="9" cy="7" r="4" />
                <path d="M2 21v-2a7 6 0 0 1 14 0v2m1-12h6" />
              </svg>
            </button>
          </div>
          <p v-if="party.length === 1">
            Zaproś graczy z gry lub wyślij znajomym link do tej sesji.
          </p>
        </section>
        <aside>
          <section class="links">
            <h3>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="m10 14 4-4m-6 1-3 3a4 4 0 0 0 6 6l3-3m2-4 3-3a4 4 0 0 0-6-6l-3 3"
                />
              </svg>
              Zaproś przez link
            </h3>
            <p>
              Jeden link dla jednej osoby. Pozwala dołączyć do gry i tej sesji
              jako gracz. Wygasa po 48 godzinach.
            </p>
            <Button variant="outline" @click="open('link')">Utwórz link</Button>
            <div class="row" v-for="link in links" :key="link.id">
              <div class="who">
                <strong>Link nr {{ link.id }}</strong
                ><span>Wygasa {{ link.expiry }}</span>
              </div>
              <button class="text" @click="open('revoke', String(link.id))">
                Cofnij
              </button>
            </div>
          </section>
          <section>
            <h3>
              Oczekujące <small>{{ waiting.length }}</small>
            </h3>
            <div v-for="name in waiting" :key="name" class="row">
              <div class="who">
                <strong>{{ name }}</strong><span>Zaproszenie imienne</span>
              </div>
              <button class="text" @click="open('cancel', name)">Cofnij</button>
            </div>
            <p v-if="!waiting.length">Brak oczekujących zaproszeń imiennych.</p>
          </section>
        </aside>
      </div>
      <p role="status">{{ url ? "" : notice }}</p>
      <dialog
        ref="modal"
        aria-labelledby="heading"
        @close="notice = url ? '' : notice"
      >
        <form @submit.prevent="confirm">
          <template v-if="action === 'invite'">
            <h3 id="heading">Zaproś gracza</h3>
            <label
              >Gracz z Kronik Północy<select v-model="target">
                <option v-for="name in candidates" :key="name">
                  {{ name }}
                </option>
              </select></label
            >
            <p>Po akceptacji dołączy do sesji „Dzwon pod wodą” jako gracz.</p>
          </template>
          <template v-else-if="action === 'link'">
            <h3 id="heading">{{ url ? "Link gotowy" : "Utworzyć link?" }}</h3>
            <p v-if="!url">
              Pierwsza osoba, która zaakceptuje zaproszenie, dołączy jako gracz.
              Wyślij link prywatnie.
            </p>
            <template v-else>
              <p>
                Skopiuj adres teraz. Po zamknięciu tego okna możesz tylko cofnąć
                link. To przykład ze Storybooka.
              </p>
              <input aria-label="Adres zaproszenia" readonly :value="url" />
              <p role="status">{{ notice }}</p>
            </template>
          </template>
          <template v-else>
            <h3 id="heading">
              {{
                action === "remove" ? "Usunąć z sesji?" : "Cofnąć zaproszenie?"
              }}
            </h3>
            <strong>{{
              action === "revoke" ? "Link nr " + target : target
            }}</strong>
            <p>
              {{
                action === "remove"
                  ? "Gracz pozostanie w grze, ale straci dostęp do tej sesji."
                  : "Tego zaproszenia nie będzie już można wykorzystać."
              }}
            </p>
          </template>
          <footer>
            <Button type="button" variant="outline" @click="modal?.close()">{{
              url ? "Zamknij" : "Anuluj"
            }}</Button>
            <Button v-if="url" type="button" @click="copy">Kopiuj link</Button>
            <Button v-else type="submit">{{
              action === "invite"
                ? "Wyślij zaproszenie"
                : action === "link"
                  ? "Utwórz link"
                  : action === "remove"
                    ? "Usuń z sesji"
                    : "Cofnij"
            }}</Button>
          </footer>
        </form>
      </dialog>
    </div>
  </main>
</template>
<style scoped>
main {
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 60% 0%, #1d3136, transparent 65%),
    var(--ds-color-canvas);
  padding: clamp(0.8rem, 3vw, 2.7rem);
  font: 15px/1.5 system-ui;
  color: var(--ds-color-text);
}
.page {
  max-width: 1120px;
  margin: auto;
}
.toolbar,
h3,
footer,
.row {
  display: flex;
  align-items: center;
  gap: 14px;
}
.toolbar {
  justify-content: space-between;
  margin: 26px 0 18px;
  flex-wrap: wrap;
}
h2,
h3 {
  font:
    normal 32px Georgia,
    serif;
  margin: 0;
}
h3 {
  font-size: 23px;
  gap: 10px;
}
small,
.role,
em {
  font: 600 12px system-ui;
  color: var(--ds-color-accent);
  padding: 4px 10px;
  background: #22332f;
  border-radius: 20px;
}
em {
  margin-left: 5px;
}
.gold,
svg {
  color: var(--ds-color-warning);
}
.gold {
  background: #332e23;
  margin-right: 48px;
}
.columns {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 20px;
  align-items: start;
}
aside {
  display: grid;
  gap: 18px;
}
section,
dialog {
  background: var(--ds-color-surface);
  border: 1px solid var(--ds-color-border-strong);
  border-radius: var(--ds-radius-md);
  padding: 22px 24px;
  color: inherit;
  min-width: 0;
}
.links {
  background: linear-gradient(130deg, #232a26, #131d22);
  border-color: var(--ds-color-frame);
}
.links :deep(.ds-button) {
  width: 100%;
}
.row {
  border-top: 1px solid var(--ds-color-border);
  padding: 14px 0;
}
.row:last-child {
  padding-bottom: 0;
}
:not(.row) + .row {
  margin-top: 18px;
}
.portrait {
  width: 53px;
  height: 53px;
  border-radius: 50%;
  border: 1px solid #aa8754;
  background: #263739 url("./portraits.png") 0 0/200% 200%;
  flex: none;
  display: grid;
  place-items: center;
}
.portrait:not(:empty) {
  background-image: none;
  font: 24px Georgia;
  color: var(--ds-color-warning);
}
.who {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.who span,
p,
label {
  display: block;
  color: #b1bfbc;
  font-size: 14px;
}
p,
label {
  margin: 14px 0;
}
p:last-child {
  margin-bottom: 0;
}
.plus {
  font-size: 18px;
  margin-right: 6px;
}
.icon,
.text {
  background: none;
  border: none;
  color: #b3c2bf;
  cursor: pointer;
  padding: 7px;
  display: grid;
  place-items: center;
  font-size: 14px;
}
.icon svg {
  color: inherit;
}
svg {
  width: 20px;
  height: 20px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.7;
  stroke-linecap: round;
}
.icon:hover,
.text:hover {
  color: var(--ds-color-danger);
}
dialog {
  width: min(420px, 95vw);
  padding: 26px;
}
dialog::backdrop {
  background: #040b0fc9;
  backdrop-filter: blur(3px);
}
footer {
  justify-content: flex-end;
  flex-wrap: wrap;
  margin-top: 22px;
}
select,
input {
  width: 100%;
  margin-top: 8px;
  padding: 12px;
  background: var(--ds-color-surface-inset);
  color: var(--ds-color-text);
  border: 1px solid var(--ds-color-border-strong);
  border-radius: 8px;
}
dialog h3 {
  margin-bottom: 18px;
}
@media (max-width: 820px) {
  .columns {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 540px) {
  section,
  dialog {
    padding: 16px;
  }
  .row {
    gap: 7px;
  }
  .gold {
    margin: 0;
  }
  .portrait {
    width: 40px;
    height: 40px;
  }
  .role {
    padding: 4px 7px;
  }
  .icon {
    padding: 4px;
  }
  h2 {
    font-size: 24px;
  }
  .toolbar {
    gap: 8px;
  }
  .toolbar :deep(.ds-button) {
    padding: 9px;
    font-size: 13px;
  }
  .plus {
    display: none;
  }
}
</style>
