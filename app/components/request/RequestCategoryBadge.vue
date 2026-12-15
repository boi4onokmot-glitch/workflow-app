<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <div class="req-category">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 4.5h11v7h-11z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
      <path d="M5 2.75h6v1.75M2.5 7h11" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
    </svg>
    {{ label }}
  </div>
</template>

<style scoped>
.req-category {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--wf-text-secondary);
  font-size: 13px;
  white-space: nowrap;
}
</style>