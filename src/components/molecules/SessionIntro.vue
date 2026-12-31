<script setup lang="ts">
defineProps<{ title: string; description?: string; date?: string }>();
</script>
<template>
  <header>
    <h1>{{ title }}</h1>
    <small v-if="date">{{ date }}</small>
    <p v-if="description">{{ description }}</p>
    <div><slot /></div>
  </header>
</template>
<style scoped>
header {
  overflow-wrap: anywhere;
  color: var(--ds-color-text);
}
h1 {
  margin: 0;
  font:
    600 1.65rem/1.25 Georgia,
    serif;
}
small {
  display: block;
  margin-top: 0.35rem;
  color: var(--ds-color-text-muted);
}
p {
  white-space: pre-wrap;
  line-height: 1.6;
  margin: 0.75rem 0 0;
}
div {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.9rem;
}
</style>
