<script setup lang="ts">
import { ref, useId } from "vue";
import Button from "../atoms/Button.vue";
export interface CharacterDraft {
  name: string;
  role: string;
  description: string;
  portrait: string;
}
const props = defineProps<{
  busy?: boolean;
  portraits: { id: string; label: string }[];
  labels: {
    portrait: string;
    name: string;
    role: string;
    description: string;
    submit: string;
    cancel: string;
    required: string;
    nameExample: string;
    roleExample: string;
    descriptionExample: string;
  };
}>();
const draft = defineModel<CharacterDraft>({ required: true });
const emit = defineEmits<{ save: [value: CharacterDraft]; cancel: [] }>();
const attempted = ref(false);
const group = useId();
const field = ref<HTMLInputElement>();
function update(key: keyof CharacterDraft, value: string) {
  draft.value = { ...draft.value, [key]: value };
}
function save() {
  if (props.busy) return;
  attempted.value = true;
  const { name, role, description, portrait } = draft.value;
  if (!name.trim()) {
    field.value?.focus();
    return;
  }
  emit("save", {
    name: name.trim(),
    role: role.trim(),
    description: description.trim(),
    portrait,
  });
  attempted.value = false;
}
</script>
<template>
  <form @submit.prevent="save" novalidate>
    <fieldset>
      <legend>{{ props.labels.portrait }}</legend>
      <div class="choices">
        <label
          v-for="item in portraits"
          :key="item.id"
          class="option"
          :title="item.label"
        >
          <input
            type="radio"
            :name="group"
            :value="item.id"
            :checked="draft.portrait === item.id"
            :aria-label="item.label"
            @change="update('portrait', item.id)"
          />
          <span class="face"
            ><slot name="portrait" :portrait="item.id">{{
              item.label
            }}</slot></span
          >
          <span
            v-if="item.id === draft.portrait"
            class="check"
            aria-hidden="true"
            >✓</span
          >
        </label>
      </div>
      <slot name="portraitPicker" />
    </fieldset>
    <label
      >{{ labels.name
      }}<input
        ref="field"
        type="text"
        required
        :placeholder="labels.nameExample"
        maxlength="60"
        :value="draft.name"
        :aria-invalid="attempted && !draft.name.trim()"
        :aria-describedby="
          attempted && !draft.name.trim() ? group + '-error' : undefined
        "
        @input="update('name', ($event.target as HTMLInputElement).value)"
    /></label>
    <span
      v-if="attempted && !draft.name.trim()"
      :id="group + '-error'"
      role="alert"
      >{{ labels.required }}</span
    >
    <label
      >{{ labels.role
      }}<input
        type="text"
        maxlength="64"
        :placeholder="labels.roleExample"
        :value="draft.role"
        @input="update('role', ($event.target as HTMLInputElement).value)"
    /></label>
    <label
      ><span class="counter">{{ draft.description.length }} / 400</span
      >{{ labels.description }}
      <textarea
        rows="4"
        maxlength="400"
        :placeholder="labels.descriptionExample"
        :value="draft.description"
        @input="
          update('description', ($event.target as HTMLTextAreaElement).value)
        "
      />
    </label>
    <div class="actions">
      <Button
        type="button"
        variant="outline"
        @click="
          attempted = false;
          emit('cancel');
        "
        >{{ labels.cancel }}</Button
      >
      <Button type="submit" :disabled="busy">{{ labels.submit }}</Button>
    </div>
  </form>
</template>
<style scoped>
form {
  display: grid;
  gap: 1.15rem;
  min-width: 0;
}
fieldset,
legend {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}
label,
legend {
  font-size: 0.875rem;
  font-weight: 600;
  display: block;
}
.choices,
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.choices {
  margin: 0.85rem 0 0.25rem 0.25rem;
}
.option {
  width: clamp(3rem, 12vw, 4.4rem);
  aspect-ratio: 1;
  position: relative;
  cursor: pointer;
}
.option input {
  position: absolute;
  inset: 0;
  opacity: 0;
  margin: 0;
  cursor: pointer;
}
.face {
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  height: 100%;
  background: var(--ds-color-surface-inset);
  outline: 1px solid var(--ds-color-border-strong);
  outline-offset: 2px;
}
.option:hover .face,
input:checked + .face {
  outline: 2px solid var(--ds-color-warning);
}
input:focus-visible + .face {
  box-shadow: 0 0 0 7px var(--ds-color-accent);
}
.check {
  position: absolute;
  right: -3px;
  bottom: 0;
  background: var(--ds-color-warning);
  color: var(--ds-color-canvas);
  width: 1.3rem;
  line-height: 1.3rem;
  text-align: center;
  border-radius: 50%;
}
input[type="text"],
textarea {
  display: block;
  width: 100%;
  border-radius: var(--ds-radius-sm);
  padding: 0.75rem 0.9rem;
  background: var(--ds-color-surface-inset);
  color: var(--ds-color-text);
  border: 1px solid var(--ds-color-border-strong);
  margin-top: 0.45rem;
  font: 400 1rem/1.45 system-ui;
}
textarea {
  resize: vertical;
}
::placeholder,
.counter {
  color: var(--ds-color-text-muted);
}
.counter {
  float: right;
  font-size: 0.75rem;
  font-weight: 400;
}
[role="alert"] {
  color: var(--ds-color-danger);
  margin-top: -0.7rem;
  font-size: 0.9rem;
}
.actions {
  justify-content: flex-end;
  gap: 0.65rem;
}
.face :slotted(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
