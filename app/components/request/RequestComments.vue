<script setup lang="ts">
import type { Comment } from '~/types'
import { formatRelativeTime } from '~/utils/format'

defineProps<{ comments: Comment[] }>()
</script>

<template>
  <div class="comments">
    <template v-if="comments.length">
      <div v-for="comment in comments" :key="comment.id" class="comment">
        <BaseAvatar :name="comment.author" size="sm" tone="purple" />
        <div class="comment__body">
          <div class="comment__head">
            <span class="comment__author">{{ comment.author }}</span>
            <time class="comment__time" :datetime="comment.createdAt">{{ formatRelativeTime(comment.createdAt) }}</time>
          </div>
          <p class="comment__text">{{ comment.text }}</p>
        </div>
      </div>
    </template>
    <p v-else class="comments__empty">Комментариев пока нет. Станьте первым.</p>
  </div>
</template>

<style scoped>
.comments {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.comment {
  display: flex;
  gap: 10px;
}

.comment__body {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.comment__head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}

.comment__author {
  font-size: 13px;
  font-weight: 600;
  color: var(--wf-text);
}

.comment__time {
  font-size: 12px;
  color: var(--wf-text-muted);
}

.comment__text {
  font-size: 13px;
  color: var(--wf-text-secondary);
  background: var(--wf-surface-2);
  border-radius: var(--wf-radius-md);
  padding: 8px 12px;
}

.comments__empty {
  font-size: 13px;
  color: var(--wf-text-muted);
}
</style>