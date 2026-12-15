<script setup lang="ts">
interface Props {
  to?: string
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md'
  type?: 'button' | 'submit'
  disabled?: boolean
  block?: boolean
  ariaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  block: false,
  ariaLabel: undefined,
})

const emit = defineEmits<{ click: [event: MouseEvent] }>()

const classes = computed(() => ({
  'base-button': true,
  [`base-button--${props.variant}`]: true,
  [`base-button--${props.size}`]: true,
  'base-button--block': props.block,
  'base-button--disabled': props.disabled,
}))

function onClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :class="classes"
    :aria-label="ariaLabel"
    :aria-disabled="disabled"
    @click="onClick"
  >
    <slot />
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    :class="classes"
    :aria-label="ariaLabel"
    :aria-disabled="disabled"
    @click="onClick"
  >
    <slot />
  </a>
  <button
    v-else
    :type="type"
    :class="classes"
    :disabled="disabled"
    :aria-label="ariaLabel"
    @click="onClick"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: var(--wf-radius-md);
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease, transform 0.05s ease;
  -webkit-tap-highlight-color: transparent;
}

.base-button:active:not(.base-button--disabled) {
  transform: translateY(1px);
}

.base-button--sm {
  height: 32px;
  padding: 0 12px;
  font-size: 13px;
}

.base-button--md {
  height: 40px;
  padding: 0 16px;
  font-size: 14px;
}

.base-button--block {
  display: flex;
  width: 100%;
}

.base-button--primary {
  background: var(--wf-primary);
  color: var(--wf-primary-contrast);
  border-color: var(--wf-primary);
}

.base-button--primary:hover:not(.base-button--disabled) {
  background: var(--wf-primary-hover);
  border-color: var(--wf-primary-hover);
}

.base-button--primary:active:not(.base-button--disabled) {
  background: var(--wf-primary-active);
  border-color: var(--wf-primary-active);
}

.base-button--secondary {
  background: var(--wf-surface);
  color: var(--wf-text);
  border-color: var(--wf-border-strong);
}

.base-button--secondary:hover:not(.base-button--disabled) {
  background: var(--wf-surface-2);
  border-color: var(--wf-border-strong);
}

.base-button--ghost {
  background: transparent;
  color: var(--wf-primary);
  border-color: transparent;
}

.base-button--ghost:hover:not(.base-button--disabled) {
  background: var(--wf-primary-soft);
}

.base-button--danger {
  background: var(--wf-red);
  color: #ffffff;
  border-color: var(--wf-red);
}

.base-button--danger:hover:not(.base-button--disabled) {
  background: #b91c1c;
  border-color: #b91c1c;
}

.base-button--disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>