<script setup lang="ts">
interface Option {
  value: string
  label: string
}

interface Props {
  id: string
  modelValue: string
  label?: string
  options: Option[]
  disabled?: boolean
  placeholder?: string
  ariaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  disabled: false,
  placeholder: '',
  ariaLabel: undefined,
})

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

function onChange(event: Event) {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="base-select__wrap">
    <label v-if="label" class="base-select__label" :for="id">{{ label }}</label>
    <select
      :id="id"
      :value="modelValue"
      :disabled="disabled"
      :aria-label="ariaLabel || label"
      class="base-select"
      @change="onChange"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.base-select__wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.base-select__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--wf-text-secondary);
}

.base-select {
  height: 40px;
  padding: 0 34px 0 12px;
  border: 1px solid var(--wf-border-strong);
  border-radius: var(--wf-radius-md);
  background: var(--wf-surface) url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%235b6b84' d='M4.5 6.5 8 10l3.5-3.5' stroke='%235b6b84' stroke-width='1.4' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 10px center;
  color: var(--wf-text);
  font-size: 14px;
  font-family: inherit;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  width: 100%;
}

.base-select:hover:not(:disabled) {
  border-color: var(--wf-text-muted);
}

.base-select:focus-visible {
  border-color: var(--wf-primary);
  box-shadow: var(--wf-focus-ring);
  outline: none;
}

.base-select:disabled {
  background-color: var(--wf-surface-2);
  color: var(--wf-text-muted);
  cursor: not-allowed;
}
</style>