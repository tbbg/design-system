<script setup lang="ts">
defineProps<{ author: string; time: string; pl: boolean }>();
</script>
<template>
  <article>
    <header>
      <strong>{{ author }}</strong
      ><span>{{ pl ? "Poza fabułą" : "Out of character" }}</span
      ><time>{{ time }}</time>
    </header>
    <slot />
  </article>
</template>
<style scoped>
article {
  padding: 0.8rem 1rem;
  border-left: 3px solid #82ada7;
  background: #80b3af0e;
  border-radius: 4px;
  font: normal 0.94rem/1.55 system-ui;
  color: var(--ds-color-text);
  overflow-wrap: anywhere;
}
header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.75rem;
  color: #a6cfc6;
  font-size: 0.81rem;
}
time {
  margin-left: auto;
  color: var(--ds-color-text-muted);
  font-size: 0.76rem;
}
article :deep(p) {
  margin: 0.35em 0;
  white-space: pre-wrap;
}
</style>
