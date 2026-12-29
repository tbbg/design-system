<script setup lang="ts">
import Panel from "./Panel.vue";
defineProps<{
  name: string;
  role: string;
  label: string;
  description: string;
}>();
</script>
<template>
  <Panel frame="ornate" class="sheet">
    <div class="art">
      <slot name="portrait" /><span>{{ label }}</span>
    </div>
    <div class="summary">
      <h2>{{ name }}</h2>
      <strong>{{ role }}</strong>
      <p>{{ description }}</p>
    </div>
    <slot />
  </Panel>
</template>
<style scoped>
.sheet {
  overflow-wrap: anywhere;
}
.art {
  position: relative;
  overflow: hidden;
  border-radius: 0.32rem;
  background: var(--ds-color-surface-inset);
}
.art span {
  position: absolute;
  inset: auto 0 0;
  background: linear-gradient(transparent, rgba(6, 14, 17, 0.96));
  padding: 3rem 0.9rem 0.8rem;
  font-size: 0.67rem;
  font-weight: 650;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #fff0d0;
}
.summary h2 {
  margin: 1rem 0 0.24rem;
  font:
    normal 1.85rem Georgia,
    serif;
}
.summary strong {
  font-size: 0.8rem;
  color: var(--ds-color-warning);
  font-weight: 500;
}
.summary p {
  margin: 0.85rem 0 1.15rem;
  line-height: 1.6;
  color: #c5cfca;
  font-size: 0.91rem;
}
</style>
