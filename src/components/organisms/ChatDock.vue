<template>
  <div class="ds-chat-dock">
    <dialog
      ref="panel"
      :class="size"
      @cancel.prevent="emit('restore')"
      v-show="modelValue"
      :id="panelId"
      class="ds-chat-dock__panel"
      :aria-label="title"
    >
      <header class="ds-chat-dock__header">
        <div class="ds-chat-dock__heading">
          <h2 class="ds-chat-dock__title">{{ title }}</h2>
        </div>
        <button
          type="button"
          class="ds-chat-dock__toggle"
          :aria-label="closeLabel"
          :aria-controls="panelId"
          aria-expanded="true"
          @click="setOpen(false)"
        >
          <span aria-hidden="true">−</span>
        </button>
      </header>
      <div class="ds-chat-dock__content">
        <slot />
      </div>
    </dialog>
    <button
      v-if="!modelValue"
      type="button"
      class="ds-chat-dock__reopen"
      :aria-label="reopenLabel"
      :title="reopenLabel"
      :aria-controls="panelId"
      aria-expanded="false"
      @click="setOpen(true)"
    >
      <svg
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path
          d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
        />
        <path d="M7 10h10M7 13h6" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { getCurrentInstance, ref, watch, onBeforeUnmount } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    size?: "mini" | "large" | "max";
    title?: string;
    reopenLabel?: string;
    closeLabel?: string;
  }>(),
  {
    modelValue: true,
    size: "large",
    title: "Game chat",
    reopenLabel: "Open game chat",
    closeLabel: "Close game chat",
  },
);

const panel = ref<HTMLDialogElement>();
watch(
  () => [props.modelValue, props.size, panel.value],
  () => {
    const el = panel.value;
    if (!el) return;
    if (!el.showModal) return;
    if (!props.modelValue) {
      el.close();
      return;
    }
    if (props.size === "max") {
      if (!el.matches(":modal")) {
        el.close();
        el.showModal();
      }
    } else {
      if (el.matches(":modal")) el.close();
      if (!el.open) el.show();
    }
  },
  { flush: "post" },
);
onBeforeUnmount(() => panel.value?.close?.());

const emit = defineEmits<{
  restore: [];
  "update:modelValue": [value: boolean];
}>();

const panelId = `ds-chat-${getCurrentInstance()?.uid ?? "dock"}`;

function setOpen(value: boolean) {
  emit("update:modelValue", value);
}
</script>

<style scoped>
.ds-chat-dock {
  position: fixed;
  right: 0.6rem;
  z-index: 20;
  bottom: 0;
  width: fit-content;
  color: var(--ds-color-text);
}

.ds-chat-dock__panel {
  position: static;
  margin: 0;
  box-sizing: border-box;
  color: inherit;
  padding: 0;
  width: min(32rem, calc(100vw - 1.2rem));
  height: min(32rem, 72dvh);
  max-width: none;
  max-height: 100dvh;
  overflow: auto;
  border: 1px solid var(--ds-color-border-strong);
  border-radius: var(--ds-radius-lg) var(--ds-radius-lg) 0 0;
  background: var(--ds-color-surface);
  box-shadow: 0 -1rem 3rem rgb(0 0 0 / 24%);
}

.ds-chat-dock__panel[open] {
  display: flex;
  flex-direction: column;
}
.ds-chat-dock__panel.mini {
  width: min(23rem, calc(100vw - 1.2rem));
  height: min(22rem, 55dvh);
}
.ds-chat-dock__panel.max {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100dvh;
  border-radius: 0;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    env(safe-area-inset-bottom) env(safe-area-inset-left);
}
:global(body:has(.ds-chat-dock__panel:modal)) {
  overflow: hidden;
}
.ds-chat-dock__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.4rem 0.8rem;
  border-bottom: 1px solid var(--ds-color-border);
}

.ds-chat-dock__heading {
  display: grid;
  gap: 0.2rem;
}

.ds-chat-dock__title {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 680;
}

.ds-chat-dock__toggle {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--ds-color-border);
  border-radius: var(--ds-radius-sm);
  background: var(--ds-color-surface-raised);
  color: var(--ds-color-text);
  font-size: 1.4rem;
  line-height: 1;
  cursor: pointer;
}

.ds-chat-dock__content {
  padding: 0.65rem;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
}

.ds-chat-dock__reopen {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin-bottom: max(0.6rem, env(safe-area-inset-bottom));
  background: var(--ds-color-surface-raised);
  color: var(--ds-color-accent);
  border: 1px solid var(--ds-color-border-strong);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 3px 12px #0005;
}
.ds-chat-dock__content :deep(.chat-window) {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(3rem, 1fr) auto;
  gap: 0.55rem;
}
.ds-chat-dock__content :deep(.chat-size-controls) {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  max-width: 100%;
}
.ds-chat-dock__content :deep(.chat-size-controls button) {
  flex: auto;
  padding: 0.45rem 0.35rem;
  min-height: 36px;
}
.ds-chat-dock__content :deep(.chat-size-controls button[aria-pressed="true"]) {
  color: var(--ds-color-accent);
  border-color: currentColor;
}
.ds-chat-dock__content :deep(.chat-composer input) {
  font-size: 1rem;
}
</style>
