<script setup lang="ts">
defineProps<{ name: string; label: string; bio?: string }>();
</script>
<template>
  <section class="profile">
    <div class="avatar">
      <slot name="portrait">{{ name.slice(0, 1) }}</slot>
    </div>
    <div>
      <small>{{ label }}</small>
      <h3>{{ name }}</h3>
      <p v-if="bio">{{ bio }}</p>
    </div>
  </section>
</template>
<style scoped>
.profile {
  display: flex;
  align-items: center;
  gap: 1rem;
  overflow-wrap: anywhere;
}
.avatar {
  flex: none;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
  box-shadow:
    0 0 0 3px var(--ds-color-surface),
    0 0 0 4px var(--ds-color-frame);
  font:
    2rem Georgia,
    serif;
}
small {
  font-size: 0.65rem;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  color: var(--ds-color-accent);
}
h3 {
  margin: 0.16rem 0;
  font-size: 1.04rem;
}
p {
  margin: 0;
  color: var(--ds-color-text-muted);
  font-size: 0.84rem;
  line-height: 1.5;
}
</style>
