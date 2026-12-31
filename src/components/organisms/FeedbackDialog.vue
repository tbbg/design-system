<script setup lang="ts">
import { ref } from "vue";
const props = defineProps<{
  pl: boolean;
  send: (kind: string, message: string) => Promise<boolean | "limit">;
}>();
const dialog = ref<HTMLDialogElement>();
const kind = ref("bug");
const message = ref("");
const state = ref<"ready" | "busy" | "failed" | "sent" | "limit">("ready");
function open() {
  if (state.value === "sent") state.value = "ready";
  dialog.value?.showModal();
}
async function submit() {
  if (!message.value.trim() || state.value === "busy") return;
  state.value = "busy";
  try {
    const result = await props.send(kind.value, message.value.trim());
    if (result === "limit") {
      state.value = "limit";
      return;
    }
    if (result) {
      message.value = "";
      kind.value = "bug";
      state.value = "sent";
      return;
    }
  } catch {
    /* Keep the text for another attempt. */
  }
  state.value = "failed";
}
</script>
<template>
  <button
    type="button"
    class="report-trigger"
    :title="pl ? 'Zgłoś uwagę' : 'Send feedback'"
    :aria-label="pl ? 'Zgłoś uwagę' : 'Send feedback'"
    @click="open"
  >
    <svg
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M5 22V3m0 1c5-5 9 4 15 0v11c-6 4-10-5-15 0" />
    </svg>
    <span>{{ pl ? "Zgłoś uwagę" : "Send feedback" }}</span>
  </button>
  <Teleport to="body">
    <dialog ref="dialog" class="report-box" aria-labelledby="report-title">
      <h2 id="report-title">{{ pl ? "Zgłoś uwagę" : "Send feedback" }}</h2>
      <p v-if="state === 'sent'" role="status">
        {{
          pl
            ? "Dziękujemy! Zgłoszenie trafiło do zespołu RPGRoot."
            : "Thank you! Your feedback reached the RPGRoot team."
        }}
      </p>
      <form v-else id="report-form" @submit.prevent="submit">
        <label
          >{{ pl ? "Rodzaj zgłoszenia" : "Category" }}
          <select v-model="kind" :disabled="state === 'busy'">
            <option value="bug">{{ pl ? "Błąd" : "Bug" }}</option>
            <option value="idea">{{ pl ? "Pomysł" : "Idea" }}</option>
            <option value="other">{{ pl ? "Inna uwaga" : "Other" }}</option>
          </select></label
        >
        <label
          >{{ pl ? "Opis" : "Description" }}
          <textarea
            v-model="message"
            rows="5"
            required
            maxlength="2000"
            :disabled="state === 'busy'"
            :placeholder="
              pl
                ? 'Co się wydarzyło lub co możemy ulepszyć?'
                : 'What happened or what could we improve?'
            "
          ></textarea>
        </label>
        <small>{{ message.length }} / 2000</small>
        <p>
          {{
            pl
              ? "Dołączymy nazwę ekranu, wersję aplikacji i rodzaj przeglądarki. Nie wpisuj haseł, linków z zaproszeń ani prywatnych treści."
              : "We include the screen, app version and browser family. Leave out passwords, invitation links and private content."
          }}
        </p>
        <p v-if="state === 'limit'" role="alert">
          {{
            pl
              ? "Możesz wysłać jedną uwagę na minutę. Spróbuj za chwilę."
              : "You can send one report per minute. Try again shortly."
          }}
        </p>
        <p v-if="state === 'failed'" role="alert">
          {{
            pl
              ? "Nie udało się potwierdzić wysyłki. Spróbuj ponownie za chwilę."
              : "Could not confirm delivery. Try again shortly."
          }}
        </p>
      </form>
      <footer>
        <button type="button" @click="dialog?.close()">
          {{ pl ? "Zamknij" : "Close" }}
        </button>
        <button
          v-if="state !== 'sent'"
          type="submit"
          form="report-form"
          :disabled="state === 'busy' || !message.trim()"
        >
          {{ state === "busy" ? "…" : pl ? "Wyślij uwagę" : "Send feedback" }}
        </button>
      </footer>
    </dialog>
  </Teleport>
</template>
<style scoped>
:global(.game-menu:has(.report-trigger)) {
  flex-wrap: wrap;
}
@media (max-width: 375px) {
  :global(.game-menu:has(.report-trigger) a) {
    padding-inline: 0.4rem;
  }
}
.report-trigger,
.report-box button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  cursor: pointer;
  background: transparent;
  color: var(--ds-color-accent);
  border: 1px solid transparent;
  border-radius: 8px;
  font: inherit;
  font-size: 0.86rem;
  min-height: 40px;
  padding: 0.4rem 0.65rem;
}
.report-trigger:hover,
.report-box button {
  border-color: currentColor;
}
.report-box {
  box-sizing: border-box;
  width: min(28rem, 94vw);
  max-height: 92dvh;
  overflow: auto;
  padding: clamp(1rem, 4vw, 1.6rem);
  background: var(--ds-color-surface);
  color: var(--ds-color-text);
  border: 1px solid var(--ds-color-border-strong);
  border-radius: 14px;
  text-align: left;
  line-height: 1.45;
}
.report-box::backdrop {
  background: #090806bc;
}
.report-box h2 {
  margin: 0 0 1rem;
  font-size: 1.35rem;
}
.report-box label {
  display: block;
  font-weight: 600;
  margin-top: 0.7rem;
}
.report-box select,
.report-box textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-top: 0.35rem;
  background: var(--ds-color-surface-inset);
  color: inherit;
  font: inherit;
  font-size: 1rem;
  font-weight: 400;
  padding: 0.65rem;
  border: 1px solid var(--ds-color-border-strong);
  border-radius: 6px;
  resize: vertical;
}
.report-box small {
  display: block;
  text-align: right;
}
.report-box p,
.report-box small {
  color: var(--ds-color-text-muted);
  font-size: 0.87rem;
}
.report-box footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.6rem;
  flex-wrap: wrap;
}
.report-box button[type="submit"] {
  background: var(--ds-color-accent);
  color: #171410;
}
.report-box button:disabled {
  opacity: 0.55;
  cursor: default;
}
@media (max-width: 980px) {
  .report-trigger span {
    display: none;
  }
  .report-trigger {
    padding: 0.25rem;
    min-width: 34px;
  }
}
</style>
