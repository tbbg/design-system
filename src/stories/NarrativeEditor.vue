<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useEditor, EditorContent } from "@tiptap/vue-3";
import StarterKit from "@tiptap/starter-kit";
import { Button } from "../index";
import SessionBanner from "./SessionBanner.vue";

const props = defineProps<{ scenario: "writing" | "retry" | "empty" }>();
const key = "rpgroot:storybook:v1:north:04:gm:" + props.scenario;
const sample =
  "<p>Na brzegu jeziora zapada cisza. Nawet trzciny przestają szeleścić. Wtedy, głęboko pod taflą wody, <strong>odzywa się dzwon.</strong></p><blockquote><p>— Za trzecim uderzeniem otworzą się drzwi — szepcze przewoźnik.</p></blockquote><p>Na waszej mapie pojawia się cienka, złota linia. <em>Co robicie?</em></p>";
const preview = ref(false),
  busy = ref(false),
  failed = ref(false),
  published = ref(false);
const storageError = ref(false),
  notice = ref(""),
  conflict = ref(false);
let saved: string | null = null;
let simulateFailure = props.scenario === "retry";
function persist(value: string | null) {
  if (conflict.value) return;
  try {
    if (localStorage.getItem(key) !== saved) {
      conflict.value = true;
      return;
    }
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
    saved = value;
    storageError.value = false;
    notice.value = value === null ? "" : "Szkic zapisany na tym urządzeniu";
  } catch {
    storageError.value = true;
  }
}
const editor = useEditor({
  extensions: [
    StarterKit.configure({
      heading: false,
      code: false,
      codeBlock: false,
      link: false,
      horizontalRule: false,
      strike: false,
      orderedList: false,
    }),
  ],
  editorProps: {
    attributes: {
      role: "textbox",
      "aria-label": "Treść wpisu",
      "aria-multiline": "true",
      lang: "pl",
    },
  },
  onUpdate: ({ editor: e }) => persist(JSON.stringify(e.getJSON())),
});
onMounted(() => {
  const e = editor.value;
  if (!e) return;
  try {
    saved = localStorage.getItem(key);
    e.chain()
      .setMeta("addToHistory", false)
      .setContent(
        saved ? JSON.parse(saved) : props.scenario === "empty" ? "" : sample,
        { emitUpdate: false, errorOnInvalidContent: true },
      )
      .setTextSelection(1)
      .run();
    if (saved) notice.value = "Przywrócono szkic z tego urządzenia";
    else if (!e.isEmpty) persist(JSON.stringify(e.getJSON()));
  } catch {
    storageError.value = true;
    conflict.value = true;
  }
});
const words = computed(
  () => editor.value?.getText().trim().match(/\S+/g)?.length || 0,
);
const tools = computed(() => {
  const e = editor.value!;
  return [
    {
      label: "Pogrubienie",
      active: "bold",
      letter: "B",
      run: () => e.chain().focus().toggleBold().run(),
    },
    {
      label: "Kursywa",
      active: "italic",
      letter: "I",
      run: () => e.chain().focus().toggleItalic().run(),
    },
    {
      label: "Podkreślenie",
      active: "underline",
      letter: "U",
      run: () => e.chain().focus().toggleUnderline().run(),
    },
    {
      label: "Cytat",
      active: "blockquote",
      path: "M10 6H5v6h5v2l-4 4m13-12h-5v6h5v2l-4 4",
      run: () => e.chain().focus().toggleBlockquote().run(),
    },
    {
      label: "Lista",
      active: "bulletList",
      path: "M8 6h12M8 12h12M8 18h12M3 6h.5M3 12h.5M3 18h.5",
      run: () => e.chain().focus().toggleBulletList().run(),
    },
    {
      label: "Cofnij",
      path: "M9 5 4 10l5 5M4 10h10a6 6 0 0 1 6 6v2",
      disabled: !e.can().undo(),
      run: () => e.chain().focus().undo().run(),
    },
    {
      label: "Ponów",
      path: "M15 5l5 5-5 5m5-5H10a6 6 0 0 0-6 6v2",
      disabled: !e.can().redo(),
      run: () => e.chain().focus().redo().run(),
    },
  ];
});
function toggle() {
  preview.value = !preview.value;
  editor.value?.setEditable(!preview.value, false);
}
async function publish() {
  const e = editor.value;
  if (!e || !words.value || busy.value || published.value || conflict.value)
    return;
  busy.value = true;
  e.setEditable(false, false);
  // Storybook only. No request leaves this page.
  await new Promise((resolve) => setTimeout(resolve, 650));
  if (e.isDestroyed) return;
  busy.value = false;
  failed.value = simulateFailure;
  simulateFailure = false;
  if (failed.value) {
    e.setEditable(!preview.value, false);
    return;
  }
  published.value = true;
  persist(null);
}
</script>
<template>
  <main>
    <SessionBanner />
    <section v-if="editor" :class="{ reading: preview || published }">
      <header>
        <span class="face"></span>
        <div>
          <small>{{
            published
              ? "Opublikowano w podglądzie"
              : preview
                ? "Podgląd wpisu"
                : "Nowy wpis"
          }}</small>
          <h2>Mistrz Gry</h2>
        </div>
        <button v-if="!published" class="view" :disabled="busy" @click="toggle">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="preview" d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4" />
            <g v-else>
              <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </g>
          </svg>
          {{ preview ? "Edytuj" : "Podgląd" }}
        </button>
      </header>
      <div
        v-if="!preview && !published"
        class="bar"
        role="group"
        aria-label="Formatowanie"
      >
        <button
          v-for="tool in tools"
          :key="tool.label"
          :title="tool.label"
          :aria-label="tool.label"
          :aria-pressed="tool.active ? editor.isActive(tool.active) : undefined"
          :disabled="busy || tool.disabled"
          @mousedown.prevent
          @click="tool.run"
        >
          <span v-if="tool.letter">{{ tool.letter }}</span>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true">
            <path :d="tool.path" />
          </svg>
        </button>
      </div>
      <EditorContent
        :editor="editor"
        class="paper"
        :class="{ empty: editor.isEmpty }"
      />
      <div v-if="failed" role="alert">
        Nie udało się opublikować wpisu. Tekst pozostał w edytorze.
      </div>
      <div v-if="conflict" role="alert">
        Nie można bezpiecznie nadpisać szkicu. Sprawdź drugą kartę i skopiuj
        swój tekst.
      </div>
      <div v-else-if="storageError" role="alert">
        {{
          published
            ? "Nie udało się usunąć lokalnej kopii."
            : "Zapis lokalny jest niedostępny. Skopiuj tekst przed zamknięciem strony."
        }}
      </div>
      <footer v-if="!published">
        <div class="meta">
          <span v-if="notice && !storageError && !conflict" role="status"
            ><svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="m8 12 3 3 5-6" /></svg
            >{{ notice }}</span
          >
          <span>Słowa · {{ words }}</span>
        </div>
        <Button :disabled="busy || !words || conflict" @click="publish">{{
          busy
            ? "Publikowanie…"
            : failed
              ? "Spróbuj ponownie"
              : "Opublikuj wpis"
        }}</Button>
      </footer>
    </section>
    <p class="demo">Storybook · Publikacja próbna, widoczna tylko tutaj.</p>
  </main>
</template>
<style scoped>
main {
  width: min(920px, 100%);
  margin: auto;
  padding: clamp(12px, 4vw, 46px) clamp(10px, 3vw, 26px);
  color: var(--ds-color-text);
}
section {
  background: var(--ds-color-surface);
  border: 1px solid var(--ds-color-border-strong);
  border-radius: var(--ds-radius-md);
  overflow: hidden;
  box-shadow: var(--ds-shadow-panel);
}
section > header,
footer,
.bar,
.view,
.meta,
.meta span {
  display: flex;
  align-items: center;
  gap: 12px;
}
section > header,
footer {
  padding: 18px 24px;
}
.face {
  width: 50px;
  height: 50px;
  background: url("./portraits.png") 0 100%/200% 200%;
  border-radius: 50%;
  border: 1px solid var(--ds-color-frame-highlight);
  box-shadow: 0 0 0 3px #332f24;
}
small {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--ds-color-warning);
  font-weight: bold;
}
h2 {
  font:
    normal 23px Georgia,
    serif;
  margin: 3px 0 0;
}
.view,
.bar button {
  background: none;
  color: var(--ds-color-text);
  border: 1px solid transparent;
  cursor: pointer;
  min-height: 36px;
  border-radius: 6px;
  justify-content: center;
}
.view {
  margin-left: auto;
  border-color: var(--ds-color-border-strong);
  padding: 0 13px;
  font-size: 14px;
  gap: 8px;
}
.bar {
  background: var(--ds-color-surface-raised);
  border-block: 1px solid var(--ds-color-border);
  padding: 6px 20px;
  gap: 4px;
}
.bar button {
  display: grid;
  place-items: center;
  width: 37px;
  font:
    19px Georgia,
    serif;
}
.bar button:first-child {
  font-weight: bold;
}
.bar button:nth-child(2) {
  font-style: italic;
}
.bar button:nth-child(3) {
  text-decoration: underline;
}
.bar button:nth-child(6) {
  margin-left: auto;
}
.bar button[aria-pressed="true"],
.bar button:enabled:hover,
.view:enabled:hover {
  background: #324441;
  color: var(--ds-color-accent-strong);
}
button:disabled {
  opacity: 0.42;
  cursor: default;
}
svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex: none;
}
.paper {
  position: relative;
  background: var(--ds-color-surface-inset);
  font:
    19px/1.7 Georgia,
    serif;
  overflow-wrap: anywhere;
}
.paper :deep(.tiptap) {
  padding: 26px 32px;
  min-height: 265px;
}
.paper :deep(.tiptap:focus) {
  box-shadow: inset 0 0 0 1px var(--ds-color-frame-highlight);
}
.paper :deep(p) {
  margin: 0;
}
.paper :deep(p + p) {
  margin-top: 0.7em;
}
.paper :deep(blockquote) {
  margin: 1em 0;
  border-left: 2px solid var(--ds-color-frame-highlight);
  padding: 4px 0 4px 20px;
  color: #e3c592;
}
.empty:before {
  content: "Jak zaczyna się ta scena?";
  position: absolute;
  top: 26px;
  left: 32px;
  color: var(--ds-color-text-muted);
  pointer-events: none;
  font-style: italic;
}
.reading .paper {
  border-top: 1px solid var(--ds-color-frame);
}
footer {
  border-top: 1px solid var(--ds-color-border);
  justify-content: space-between;
}
.meta,
.demo {
  font-size: 13px;
  color: var(--ds-color-text-muted);
}
.meta span {
  gap: 6px;
}
.meta span[role="status"] {
  color: var(--ds-color-success);
}
.demo {
  text-align: center;
  margin: 20px auto;
}
[role="alert"] {
  padding: 14px 20px;
  background: #322220;
  color: #ffb6ab;
  line-height: 1.5;
}
@media (max-width: 640px) {
  section > header,
  footer {
    padding: 14px;
    gap: 10px;
  }
  .face {
    width: 38px;
    height: 38px;
  }
  h2 {
    font-size: 18px;
  }
  small {
    font-size: 9px;
  }
  .view {
    font-size: 13px;
    gap: 5px;
    padding: 0 8px;
  }
  .bar {
    padding: 5px 8px;
    gap: 1px;
  }
  .bar button {
    min-height: 40px;
    flex-shrink: 1;
  }
  .paper {
    font-size: 17px;
  }
  .paper :deep(.tiptap) {
    padding: 20px 16px;
  }
  .empty:before {
    left: 16px;
    top: 20px;
  }
  footer {
    flex-direction: column;
    align-items: stretch;
  }
  .meta {
    justify-content: space-between;
    gap: 6px;
    font-size: 12px;
  }
  .meta span:last-child {
    white-space: nowrap;
  }
}
</style>
