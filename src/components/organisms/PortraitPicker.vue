<script setup lang="ts">
import { ref, watch } from "vue";
import { localPortrait } from "./localPortrait";
const props = defineProps<{
  revision: number;
  hint: string;
  english?: boolean;
}>();
const emit = defineEmits<{
  picked: [url: string];
  pending: [state: boolean];
}>();
const dragging = ref(false);
const busy = ref(false);
const error = ref("");
let version = 0;
function pending(value: boolean) {
  busy.value = value;
  emit("pending", value);
}
function invalidate() {
  version++;
  pending(false);
  error.value = "";
}
watch(() => props.revision, invalidate);
async function pick(files: FileList | null) {
  dragging.value = false;
  invalidate();
  const current = version;
  if (!files || files.length !== 1) {
    error.value = props.english ? "Select one image." : "Wybierz jeden obraz.";
    return;
  }
  pending(true);
  try {
    const image = await localPortrait(files[0]);
    if (current !== version) return;
    emit("picked", image);
  } catch (e) {
    if (current === version)
      error.value = props.english
        ? "Select a valid JPEG or PNG up to 1 MiB and 2048 × 2048 px."
        : e instanceof Error
          ? e.message
          : "Nie udało się odczytać obrazu.";
  } finally {
    if (current === version) pending(false);
  }
}
function selectFile(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files?.length) void pick(input.files);
  input.value = "";
}
</script>
<template>
  <label
    class="drop"
    :class="{ dragging }"
    @dragover.prevent="dragging = true"
    @dragleave="dragging = false"
    @drop.prevent="pick($event.dataTransfer?.files ?? null)"
  >
    <input
      type="file"
      accept="image/jpeg,image/png"
      :aria-label="english ? 'Select your portrait' : 'Wybierz własny portret'"
      @change="selectFile"
    />
    <span>{{
      english
        ? busy
          ? "Preparing preview…"
          : "Drop a portrait or select a file"
        : busy
          ? "Przygotowuję podgląd…"
          : "Upuść portret lub wybierz plik"
    }}</span>
    <small v-if="english">JPG or PNG · up to 1 MiB · max. 2048 × 2048 px</small
    ><small v-else>JPG lub PNG · do 1 MiB · maks. 2048 × 2048 px</small>
    <small>{{ hint }}</small>
  </label>
  <p v-if="error" role="alert">{{ error }}</p>
</template>
<style scoped>
.drop {
  display: grid;
  gap: 0.22rem;
  position: relative;
  cursor: pointer;
  margin-top: 1rem;
  padding: 0.85rem 1rem;
  border: 1px dashed var(--ds-color-frame-highlight);
  border-radius: var(--ds-radius-sm);
  color: var(--ds-color-warning);
  background: var(--ds-color-surface-inset);
  font-size: 0.9rem;
}
.drop small {
  color: var(--ds-color-text-muted);
  font-weight: 400;
}
.drop input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.drop:focus-within,
.drop:hover,
.dragging {
  box-shadow: var(--ds-focus-ring);
  background: var(--ds-color-surface-raised);
}
[role="alert"] {
  color: var(--ds-color-danger);
  margin-bottom: 0;
}
</style>
