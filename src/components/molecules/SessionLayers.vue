<script setup lang="ts">
type Layer = "story" | "ooc";
const props = defineProps<{
  modelValue: Layer | "all";
  compose?: boolean;
  pl: boolean;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: Layer | "all"] }>();
const layers = ["story", "ooc"] as const;
function select(layer: Layer) {
  emit(
    "update:modelValue",
    props.compose
      ? layer
      : props.modelValue === "all"
        ? layer === "story"
          ? "ooc"
          : "story"
        : "all",
  );
}
</script>
<template>
  <div
    class="layers"
    role="group"
    :aria-label="
      compose
        ? pl
          ? 'Rodzaj wpisu'
          : 'Post type'
        : pl
          ? 'Widoczność wpisów'
          : 'Post visibility'
    "
  >
    <span>{{
      compose ? (pl ? "Piszę" : "Writing") : pl ? "Widzę" : "Showing"
    }}</span>
    <button
      v-for="layer in layers"
      :key="layer"
      type="button"
      :disabled="disabled"
      :aria-pressed="modelValue === 'all' || modelValue === layer"
      @click="select(layer)"
    >
      <span
        v-if="modelValue === 'all' || modelValue === layer"
        aria-hidden="true"
        >✓ </span
      >{{
        layer === "story"
          ? pl
            ? "Fabuła"
            : "Story"
          : pl
            ? "Poza fabułą"
            : "Out of character"
      }}
    </button>
  </div>
</template>
<style scoped>
.layers {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  color: var(--ds-color-text-muted);
  font-size: 0.84rem;
  margin-block: 0.5rem 1rem;
}
.layers > span {
  margin-right: 0.35rem;
}
button {
  color: inherit;
  background: var(--ds-color-surface-inset);
  border: 1px solid var(--ds-color-border-strong);
  border-radius: 1.5rem;
  font: inherit;
  min-height: 40px;
  padding: 0.4rem 0.8rem;
  cursor: pointer;
}
button[aria-pressed="true"] {
  color: var(--ds-color-accent-strong);
  border-color: var(--ds-color-accent);
  background: #263933;
}
button:hover {
  border-color: var(--ds-color-frame-highlight);
}
</style>
