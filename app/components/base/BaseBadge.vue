<script setup lang="ts">
interface Props {
  tone?: 'gray' | 'blue' | 'amber' | 'green' | 'purple' | 'red'
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  tone: 'gray',
  size: 'sm',
})

const classes = computed(() => ({
  'base-badge': true,
  [`base-badge--${props.tone}`]: true,
  [`base-badge--${props.size}`]: true,
}))
</script>

<template>
  <span :class="classes"><slot /></span>
</template>

<style scoped>
.base-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: var(--wf-radius-full);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
}

.base-badge--sm {
  padding: 4px 9px;
  font-size: 12px;
}

.base-badge--md {
  padding: 6px 12px;
  font-size: 13px;
}

.base-badge--gray {
  background: var(--wf-gray-soft);
  color: var(--wf-gray);
}

.base-badge--blue {
  background: var(--wf-blue-soft);
  color: var(--wf-blue);
}

.base-badge--amber {
  background: var(--wf-amber-soft);
  color: var(--wf-amber);
}

.base-badge--green {
  background: var(--wf-green-soft);
  color: var(--wf-green);
}

.base-badge--purple {
  background: var(--wf-purple-soft);
  color: var(--wf-purple);
}

.base-badge--red {
  background: var(--wf-red-soft);
  color: var(--wf-red);
}
</style>