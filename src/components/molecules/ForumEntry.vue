<script setup lang="ts">
defineProps<{
  author: string;
  role: string;
  time: string;
  narrator?: boolean;
  selected?: boolean;
}>();
defineEmits<{ inspect: [] }>();
</script>
<template>
  <article :class="{ narrator, selected }">
    <header>
      <button type="button" :aria-pressed="selected" @click="$emit('inspect')">
        <span class="face"
          ><slot name="portrait">{{ author.slice(0, 1) }}</slot></span
        >
        <span
          ><b>{{ author }}</b
          ><small>{{ role }}</small></span
        >
      </button>
      <span class="stamp">{{ time }}</span>
    </header>
    <div class="prose"><slot /></div>
  </article>
</template>
<style scoped>
article {
  border: 1px solid var(--ds-color-border);
  border-radius: var(--ds-radius-md);
  padding: 1.3rem 1.55rem;
  background: var(--ds-color-surface);
  overflow-wrap: anywhere;
}
.narrator {
  background: linear-gradient(110deg, #26251f, var(--ds-color-surface));
  border-color: #564939;
}
.selected {
  border-color: var(--ds-color-frame-highlight);
  box-shadow: inset 3px 0 var(--ds-color-frame-highlight);
}
header,
button {
  display: flex;
  align-items: center;
  gap: 1rem;
}
header {
  justify-content: space-between;
}
button {
  color: inherit;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  border-radius: 0.3rem;
}
button:hover b {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.face {
  display: grid;
  place-items: center;
  flex: none;
  width: 3.6rem;
  height: 3.6rem;
  overflow: hidden;
  border-radius: 50%;
  border: 1px solid var(--ds-color-frame-highlight);
  font:
    1.6rem Georgia,
    serif;
}
b {
  font:
    600 1.23rem Georgia,
    serif;
}
.narrator b {
  color: var(--ds-color-warning);
}
small,
.stamp {
  color: var(--ds-color-text-muted);
  font-size: 0.78rem;
}
small {
  display: block;
  margin-top: 0.25rem;
}
.stamp {
  font-variant-numeric: tabular-nums;
}
.prose {
  font:
    1.1rem/1.65 Georgia,
    serif;
  white-space: pre-line;
  margin: 0.6rem 0 0 4.6rem;
  color: #dce1dc;
}
@media (max-width: 620px) {
  article {
    padding: 1rem;
  }
  .prose {
    margin: 0.85rem 0 0;
  }
  .face {
    width: 3rem;
    height: 3rem;
  }
  button {
    gap: 0.7rem;
  }
}
.face :slotted(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
