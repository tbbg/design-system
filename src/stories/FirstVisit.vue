<script setup lang="ts">
import { ref, nextTick, computed } from "vue";
import { Button, Panel } from "../index";
import SessionBanner from "./SessionBanner.vue";

type Screen = "name" | "home" | "return" | "create" | "session" | "error";
const props = defineProps<{ start: Screen; locale?: "pl" | "en" }>();
import { copy } from "./firstVisitCopy";
const t = computed(() => copy[props.locale ?? "pl"]);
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
  <main class="scene" :lang="locale ?? 'pl'">
    <div class="page">
      <SessionBanner
        ><template #chapter>RPGRoot　✦　{{ t.game }}</template
        >Kroniki Północy</SessionBanner
      >
      <Panel frame="ornate">
        <div class="body">
          <div ref="heading" tabindex="-1" class="heading">
            <div class="overline">
              {{ screen === "name" ? t.profile : t.player + "　·　" + name }}
            </div>
            <h2>
              {{
                screen === "name"
                  ? confirm
                    ? t.confirm
                    : t.choose
                  : screen === "home"
                    ? t.start
                    : screen === "create"
                      ? t.newSession
                      : screen === "session"
                        ? saved
                        : t.sessions
              }}
            </h2>
          </div>
          <template v-if="screen === 'name'">
            <p>
              {{ t.intro }}
            </p>
            <form v-if="!confirm" @submit.prevent="review">
              <label for="nick">{{ t.label }}</label>
              <input
                ref="field"
                id="nick"
                v-model="name"
                required
                :placeholder="t.example"
                aria-describedby="once"
              />
              <small id="once">{{ t.once }}</small>
              <div class="note">
                <span aria-hidden="true">✧</span>
                <div>
                  <strong>{{ t.separate }}</strong>
                  <p>
                    {{ t.exampleRoles }}
                  </p>
                </div>
              </div>
              <Button type="submit" :disabled="!name.trim()"
                >{{ t.next }} →</Button
              >
            </form>
            <template v-else>
              <blockquote>{{ name }}</blockquote>
              <p>
                {{ t.warning }}
              </p>
              <div class="row">
                <Button @click="go('home')">{{ t.save }}</Button><Button
                  variant="outline"
                  @click="edit"
                  >{{ t.edit }}</Button
                >
              </div>
            </template>
          </template>
          <template v-else-if="screen === 'home'">
            <p>
              {{ t.lead }}
            </p>
            <Button @click="go('create')">＋ {{ t.first }}</Button>
            <div class="note">
              <span aria-hidden="true">✧</span>
              <div>
                <strong>{{ t.invited }}</strong>
                <p>
                  {{ t.follow }}
                </p>
              </div>
            </div>
          </template>
          <template v-else-if="screen === 'create'">
            <form @submit.prevent="create">
              <label for="title">{{ t.title }}</label><input
                id="title"
                v-model="title"
                required
                :placeholder="t.titleExample"
              />
              <label for="description">{{ t.description }}</label><textarea
                id="description"
                rows="3"
                :placeholder="t.hint"
              ></textarea>
              <div class="row">
                <Button type="submit" :disabled="!title.trim()">{{
                  t.create
                }}</Button><Button
                  type="button"
                  variant="outline"
                  @click="go(saved ? 'return' : 'home')"
                  >{{ t.cancel }}</Button
                >
              </div>
            </form>
          </template>
          <template v-else-if="screen === 'session'">
            <p>
              {{ t.ready }}
            </p>
            <div class="row">
              <Button @click="message = t.editor">{{ t.write }}</Button><Button
                variant="secondary"
                @click="message = t.links"
                >{{ t.invite }}</Button
              >
            </div>
            <p role="status" v-if="message">{{ t.preview }} · {{ message }}</p>
            <button class="back" @click="go('return')">
              ← {{ t.sessions }}
            </button>
          </template>
          <template v-else-if="screen === 'return'">
            <button class="session" @click="go('session')">
              {{ saved }} <span>{{ t.open }} →</span>
            </button>
            <Button
              variant="outline"
              @click="
                title = '';
                go('create');
              "
              >＋ {{ t.create }}</Button
            >
          </template>
          <template v-else>
            <p role="alert">{{ t.failed }}</p>
            <Button @click="go('return')">{{ t.retry }}</Button>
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
