<script setup lang="ts">
interface Props {
  id: string
  modelValue: string
  label?: string
  type?: 'text' | 'email' | 'password' | 'search'
  placeholder?: string
  disabled?: boolean
  required?: boolean
  autocomplete?: string
  inputmode?: 'text' | 'email'
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  type: 'text',
  placeholder: '',
  disabled: false,
  required: false,
  autocomplete: 'off',
  inputmode: 'text',
})

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="base-input__wrap">
    <label v-if="label" class="base-input__label" :for="id">{{ label }}</label>
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      class="base-input"
      @input="onInput"
    />
  </div>
</template>

<style scoped>
.base-input__wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.base-input__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--wf-text-secondary);
}

.base-input {
  height: 40px;
  padding: 0 12px;
  border: 1px solid var(--wf-border-strong);
  border-radius: var(--wf-radius-md);
  background: var(--wf-surface);
  color: var(--wf-text);
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  width: 100%;
}

.base-input::placeholder {
  color: var(--wf-text-muted);
}

.base-input:hover:not(:disabled) {
  border-color: var(--wf-border-strong);
}

.base-input:focus-visible {
  border-color: var(--wf-primary);
  box-shadow: var(--wf-focus-ring);
}

.base-input:disabled {
  background: var(--wf-surface-2);
  color: var(--wf-text-muted);
  cursor: not-allowed;
}
</style>