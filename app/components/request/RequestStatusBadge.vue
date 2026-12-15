<script setup lang="ts">
import type { RequestStatus } from '~/types'
import { getStatusMeta } from '~/utils/meta'

defineProps<{ status: RequestStatus }>()
</script>

<template>
  <BaseBadge :tone="getStatusMeta(status).tone">
    <span class="dot" aria-hidden="true" />
    {{ getStatusMeta(status).label }}
  </BaseBadge>
</template>

<style scoped>
.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.75;
}
</style>