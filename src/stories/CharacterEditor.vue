<script setup lang="ts">
import PortraitPicker from "../components/organisms/PortraitPicker.vue";
import { ref, computed } from "vue";
import { CharacterForm, PlayerProfile, SessionCharacter } from "../index";
import type { CharacterDraft } from "../index";
const atlas = new URL("./portraits.png", import.meta.url).href;
const presets = [
  { id: "ranger", label: "Tropicielka", position: "0% 0%" },
  { id: "sailor", label: "Przewoźnik", position: "100% 0%" },
  { id: "hood", label: "Wędrowiec", position: "0% 100%" },
  { id: "none", label: "Bez portretu", position: "" },
];
const props = defineProps<{ edit?: boolean }>();
const empty = { name: "", role: "", description: "", portrait: "none" };
const mira = {
  name: "Mira Rudolistna",
  role: "Tropicielka z Północy",
  portrait: "ranger",
  description:
    "Zna każdy szlak w dolinie. Na szyi nosi mosiężny liść, jedyną pamiątkę po bracie, który zaginął nad jeziorem.",
};
const saved = ref(props.edit ? mira : empty);
const draft = ref({ ...saved.value });
const notice = ref("");
const custom = ref("");
const savedImage = ref("");

const busy = ref(false);

const version = ref(0);
const portraits = computed(() =>
  custom.value
    ? [...presets, { id: "custom", label: "Własny portret", position: "" }]
    : presets,
);
function invalidate() {
  version.value++;
  busy.value = false;

  notice.value = "";
}
function changed(value: CharacterDraft) {
  if (value.portrait !== draft.value.portrait) invalidate();
  draft.value = value;
  notice.value = "";
}
function portrait(id: string) {
  if (id === "custom")
    return {
      backgroundImage: "url(" + custom.value + ")",
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  return {
    backgroundImage: "url(" + atlas + ")",
    backgroundPosition: presets.find((p) => p.id === id)?.position,
  };
}
function save(value: CharacterDraft) {
  savedImage.value = value.portrait === "custom" ? custom.value : "";
  custom.value = savedImage.value;
  saved.value = value;
  draft.value = { ...value };
  notice.value = "Karta zapisana w podglądzie do odświeżenia strony.";
}
function reset() {
  invalidate();
  custom.value = savedImage.value;
  draft.value = { ...saved.value };
  notice.value = "Cofnięto niezapisane zmiany.";
}
</script>
<template>
  <main lang="pl">
    <div class="wrap">
      <header>
        <div class="eyebrow">Kroniki Północy　✦　Sesja 04</div>
        <h1>{{ saved.name ? "Edytuj postać" : "Stwórz postać" }}</h1>
        <p>Sesja „Dzwon pod wodą”. Tylko imię jest wymagane.</p>
      </header>
      <div class="layout">
        <section>
          <CharacterForm
            :model-value="draft"
            :busy="busy"
            :portraits="portraits"
            :labels="{
              portrait: 'Portret',
              name: 'Imię postaci *',
              role: 'Rola lub przydomek',
              description: 'Opis dla uczestników sesji',
              nameExample: 'np. Mira Rudolistna',
              roleExample: 'np. Tropicielka z Północy',
              descriptionExample: 'Po czym inni rozpoznają Twoją postać?',
              required: 'Wpisz imię postaci.',
              cancel: saved.name ? 'Anuluj' : 'Wyczyść',
              submit: saved.name ? 'Zapisz zmiany' : 'Utwórz postać',
            }"
            @update:model-value="changed"
            @save="save"
            @cancel="reset"
          >
            <template #portraitPicker>
              <PortraitPicker
                :revision="version"
                hint="Tylko lokalny podgląd · kadr ze środka"
                @pending="busy = $event"
                @picked="
                  custom = $event;
                  draft.portrait = 'custom';
                  notice = '';
                "
            /></template>
            <template #portrait="{ portrait: id }"
              ><span
                v-if="id !== 'none'"
                class="image"
                :style="portrait(id)"
              /><span v-else class="initial">{{
                draft.name.trim().slice(0, 1) || "—"
              }}</span></template
            >
          </CharacterForm>
          <p v-if="notice" role="status">{{ notice }}</p>
        </section>
        <aside>
          <SessionCharacter
            label="Podgląd karty"
            :name="draft.name.trim() || 'Imię postaci'"
            :role="draft.role.trim()"
            :description="
              draft.description.trim() || 'Tutaj pojawi się opis postaci.'
            "
          >
            <template #portrait
              ><div class="crop">
                <div
                  v-if="draft.portrait !== 'none'"
                  class="image"
                  :style="portrait(draft.portrait)"
                />
                <div v-else class="blank">
                  {{ draft.name.trim().slice(0, 1) || "✧" }}
                </div>
              </div></template
            >
            <div class="rule" />
            <PlayerProfile
              label="Profil gracza"
              name="Płomykówka"
              bio="Lubię stare mapy i historie bez oczywistych zakończeń."
              ><template #portrait
                ><span
                  class="image"
                  :style="{
                    backgroundImage: 'url(' + atlas + ')',
                    backgroundPosition: '100% 100%',
                  }" /></template
            ></PlayerProfile>
          </SessionCharacter>
        </aside>
      </div>
    </div>
  </main>
</template>
<style scoped>
main {
  background:
    radial-gradient(ellipse at 70% 0%, #20383b, transparent 65%),
    var(--ds-color-canvas);
  min-height: 100vh;
  padding: clamp(0.85rem, 3vw, 3rem);
  color: var(--ds-color-text);
  font-family: system-ui, sans-serif;
}
.wrap {
  max-width: 980px;
  margin: auto;
}
.eyebrow {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--ds-color-warning);
  font-weight: 600;
}
h1 {
  font:
    normal clamp(2rem, 4vw, 2.7rem) Georgia,
    serif;
  margin: 0.5rem 0;
}
p {
  color: var(--ds-color-text-muted);
  font-size: 0.94rem;
  margin: 0.5rem 0 1.65rem;
}
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  align-items: start;
  gap: 1.55rem;
}
.layout > section {
  padding: clamp(1rem, 2.3vw, 2rem);
  background: var(--ds-color-surface);
  border: 1px solid var(--ds-color-border-strong);
  border-radius: var(--ds-radius-md);
  min-width: 0;
}
.image {
  display: block;
  width: 100%;
  height: 100%;
  background-size: 200% 200%;
}
.crop {
  aspect-ratio: 1.4;
  overflow: hidden;
}
.crop .image {
  height: auto;
  aspect-ratio: 1;
}
.blank,
.initial {
  font:
    2rem Georgia,
    serif;
  color: var(--ds-color-warning);
}
.blank {
  height: 100%;
  display: grid;
  place-items: center;
  font-size: 5rem;
  background: radial-gradient(circle, #304b4c, #0c161b);
}
.rule {
  height: 1px;
  margin: 1.3rem 0;
  background: linear-gradient(
    90deg,
    transparent,
    var(--ds-color-frame-highlight),
    transparent
  );
}
[role="status"] {
  color: var(--ds-color-success);
  margin-bottom: 0;
}
@media (max-width: 800px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
  }
  aside {
    max-width: 410px;
    width: 100%;
    margin: auto;
  }
}
</style>
