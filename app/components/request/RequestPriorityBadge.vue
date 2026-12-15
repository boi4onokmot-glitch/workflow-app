<script setup lang="ts">
import type { RequestPriority } from '~/types'
import { getPriorityMeta } from '~/utils/meta'

defineProps<{ priority: RequestPriority }>()
</script>

<template>
  <BaseBadge :tone="getPriorityMeta(priority).tone">{{ getPriorityMeta(priority).label }}</BaseBadge>
</template>