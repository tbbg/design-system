<script setup lang="ts">
import { ref, nextTick } from "vue";
import { Button, Panel } from "../index";
import SessionBanner from "./SessionBanner.vue";

type Screen = "name" | "home" | "return" | "create" | "session" | "error";
const props = defineProps<{ start: Screen }>();
const screen = ref(props.start);
const name = ref(props.start === "name" ? "" : "Sójka");
const confirm = ref(false);
const title = ref(
  props.start === "return" || props.start === "session" ? "Dzwon pod wodą" : "",
);
const saved = ref(title.value);
const message = ref("");
const heading = ref<HTMLElement>();
const field = ref<HTMLInputElement>();
async function go(to: Screen) {
  screen.value = to;
  message.value = "";
  await nextTick();
  heading.value?.focus();
}
async function review() {
  if (!name.value.trim()) return;
  name.value = name.value.trim();
  confirm.value = true;
  await nextTick();
  heading.value?.focus();
}
async function edit() {
  confirm.value = false;
  await nextTick();
  field.value?.focus();
}
function create() {
  if (!title.value.trim()) return;
  saved.value = title.value.trim();
  go("session");
}
</script>
<template>
  <main class="scene">
    <div class="page">
      <SessionBanner
        ><template #chapter>RPGRoot　✦　Gra</template>Kroniki
        Północy</SessionBanner
      >
      <Panel frame="ornate">
        <div class="body">
          <div ref="heading" tabindex="-1" class="heading">
            <div class="overline">
              {{ screen === "name" ? "Profil gracza" : "Gracz　·　" + name }}
            </div>
            <h2>
              {{
                screen === "name"
                  ? confirm
                    ? "Tak chcesz się przedstawiać?"
                    : "Jak mamy się do Ciebie zwracać?"
                  : screen === "home"
                    ? "Zacznij pierwszą opowieść"
                    : screen === "create"
                      ? "Nowa sesja"
                      : screen === "session"
                        ? saved
                        : "Twoje sesje"
              }}
            </h2>
          </div>
          <template v-if="screen === 'name'">
            <p>
              Pod tym imieniem poznają Cię gracze na wspólnym czacie. W
              przyszłości może ono też służyć w trybie idle.
            </p>
            <form v-if="!confirm" @submit.prevent="review">
              <label for="nick">Imię gracza w tej grze</label>
              <input
                ref="field"
                id="nick"
                v-model="name"
                required
                placeholder="np. Sójka"
                aria-describedby="once"
              />
              <small id="once"
                >Imię wybierasz raz dla tej gry. Za chwilę możesz je jeszcze
                sprawdzić.</small
              >
              <div class="note">
                <span aria-hidden="true">✧</span>
                <div>
                  <strong>Imię postaci wybierasz osobno</strong>
                  <p>
                    W każdej sesji możesz stworzyć inną postać. W jednej możesz
                    grać jako Mira, w drugiej jako Orin.
                  </p>
                </div>
              </div>
              <Button type="submit" :disabled="!name.trim()">Dalej →</Button>
            </form>
            <template v-else>
              <blockquote>{{ name }}</blockquote>
              <p>
                Po zapisaniu nie zmienisz tego imienia w tej grze. W każdej
                sesji nadal możesz wybrać inne imię dla postaci.
              </p>
              <div class="row">
                <Button @click="go('home')">Zapisz i wejdź do gry</Button
                ><Button variant="outline" @click="edit">Popraw imię</Button>
              </div>
            </template>
          </template>
          <template v-else-if="screen === 'home'">
            <p>
              Możesz poprowadzić własną sesję w tym świecie. Tylko uczestnicy
              sesji zobaczą jej wpisy.
            </p>
            <Button @click="go('create')">＋ Utwórz pierwszą sesję</Button>
            <div class="note">
              <span aria-hidden="true">✧</span>
              <div>
                <strong>Masz zaproszenie od Mistrza Gry?</strong>
                <p>
                  Otwórz otrzymany link lub przyjmij zaproszenie w zakładce
                  Sesje. Nie musisz tworzyć własnej sesji.
                </p>
              </div>
            </div>
          </template>
          <template v-else-if="screen === 'create'">
            <form @submit.prevent="create">
              <label for="title">Tytuł sesji</label
              ><input
                id="title"
                v-model="title"
                required
                placeholder="np. Dzwon pod wodą"
              />
              <label for="description">Opis sesji</label
              ><textarea
                id="description"
                rows="3"
                placeholder="Wprowadź graczy w swoją opowieść"
              ></textarea>
              <div class="row">
                <Button type="submit" :disabled="!title.trim()"
                  >Utwórz sesję</Button
                ><Button
                  type="button"
                  variant="outline"
                  @click="go(saved ? 'return' : 'home')"
                  >Anuluj</Button
                >
              </div>
            </form>
          </template>
          <template v-else-if="screen === 'session'">
            <p>
              Sesja jest gotowa. Możesz napisać pierwszą scenę przed
              zaproszeniem graczy albo zaczekać na drużynę. Jako prowadzący
              możesz pisać bez karty postaci.
            </p>
            <div class="row">
              <Button @click="message = 'Edytor fabularny'"
                >Napisz pierwszy wpis</Button
              ><Button
                variant="secondary"
                @click="message = 'Zaproszenia do sesji'"
                >Zaproś gracza</Button
              >
            </div>
            <p role="status" v-if="message">
              Podgląd przejścia · {{ message }}
            </p>
            <button class="back" @click="go('return')">← Twoje sesje</button>
          </template>
          <template v-else-if="screen === 'return'">
            <button class="session" @click="go('session')">
              {{ saved }} <span>Otwórz →</span>
            </button>
            <Button
              variant="outline"
              @click="
                title = '';
                go('create');
              "
              >＋ Utwórz sesję</Button
            >
          </template>
          <template v-else>
            <p role="alert">Nie udało się pobrać Twoich sesji.</p>
            <Button @click="go('return')">Spróbuj ponownie</Button>
          </template>
        </div>
      </Panel>
    </div>
  </main>
</template>
<style scoped>
.scene {
  background:
    radial-gradient(ellipse at top, #1b3035, transparent 70%),
    var(--ds-color-canvas);
  min-height: 100vh;
  box-sizing: border-box;
  padding: clamp(12px, 4vw, 48px);
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.page {
  max-width: 740px;
  margin: auto;
}
.body {
  padding: clamp(4px, 2vw, 24px);
  display: grid;
  gap: 20px;
  justify-items: start;
}
.body > * {
  min-width: 0;
  max-width: 100%;
}
.heading:focus {
  outline: none;
}
.overline {
  color: var(--ds-color-warning);
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.73rem;
  font-weight: 650;
}
h2 {
  font:
    normal clamp(1.65rem, 4vw, 2.1rem)/1.16 Georgia,
    serif;
  margin: 8px 0 0;
}
p,
small {
  margin: 0;
  color: #bdccc9;
}
form {
  width: 100%;
  display: grid;
  gap: 9px;
  justify-items: start;
}
label,
strong {
  font-weight: 600;
}
input,
textarea,
.session {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  background: var(--ds-color-surface-inset);
  border: 1px solid var(--ds-color-border-strong);
  border-radius: 8px;
  color: inherit;
  font: inherit;
  padding: 12px 15px;
}
:focus-visible:not(.heading) {
  outline: 2px solid var(--ds-color-warning);
  outline-offset: 3px;
}
.row,
.note,
.session {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}
.note {
  flex-wrap: nowrap;
  align-items: start;
  background: #19282c;
  border-left: 2px solid var(--ds-color-frame-highlight);
  padding: 16px 19px;
  font-size: 0.94rem;
  border-radius: 0 8px 8px 0;
}
.note span {
  color: var(--ds-color-warning);
  font-size: 1.5rem;
  line-height: 1;
}
.note p {
  margin-top: 4px;
}
form .note {
  margin: 12px 0;
}
.session {
  justify-content: space-between;
  cursor: pointer;
}
.session span,
.back {
  color: var(--ds-color-accent);
}
.back {
  background: none;
  border: none;
  padding: 8px 0;
  cursor: pointer;
  font: inherit;
}
blockquote {
  margin: 0;
  font: 2rem Georgia;
  color: var(--ds-color-accent);
}
@media (max-width: 520px) {
  .body {
    gap: 15px;
  }
  .note {
    padding: 12px;
    gap: 8px;
  }
  .body :deep(.ds-button),
  .row {
    width: 100%;
  }
  .page :deep(.banner) {
    margin-bottom: 12px;
  }
  .page :deep(.banner svg) {
    right: -3rem;
  }
}
</style>
