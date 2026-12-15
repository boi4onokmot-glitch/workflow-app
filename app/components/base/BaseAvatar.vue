<script setup lang="ts">
interface Props {
  name: string
  size?: 'sm' | 'md' | 'lg'
  tone?: 'blue' | 'amber' | 'green' | 'purple' | 'red' | 'gray'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  tone: 'blue',
})

const initials = computed(() => {
  const parts = props.name.trim().split(/\s+/)
  if (parts.length === 0) return '?'
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : ''
  return `${first}${last}`.toUpperCase()
})

const classes = computed(() => ({
  'base-avatar': true,
  [`base-avatar--${props.size}`]: true,
  [`base-avatar--${props.tone}`]: true,
}))
</script>

<template>
  <span :class="classes" :aria-label="`Аватар: ${name}`" role="img">{{ initials }}</span>
</template>

<style scoped>
.base-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: var(--wf-radius-full);
  font-weight: 700;
  letter-spacing: 0.02em;
  user-select: none;
}

.base-avatar--sm {
  width: 28px;
  height: 28px;
  font-size: 11px;
}

.base-avatar--md {
  width: 36px;
  height: 36px;
  font-size: 13px;
}

.base-avatar--lg {
  width: 48px;
  height: 48px;
  font-size: 16px;
}

.base-avatar--blue {
  background: var(--wf-blue-soft);
  color: var(--wf-blue);
}

.base-avatar--amber {
  background: var(--wf-amber-soft);
  color: var(--wf-amber);
}

.base-avatar--green {
  background: var(--wf-green-soft);
  color: var(--wf-green);
}

.base-avatar--purple {
  background: var(--wf-purple-soft);
  color: var(--wf-purple);
}

.base-avatar--red {
  background: var(--wf-red-soft);
  color: var(--wf-red);
}

.base-avatar--gray {
  background: var(--wf-gray-soft);
  color: var(--wf-gray);
}
</style>