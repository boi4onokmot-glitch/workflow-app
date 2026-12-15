<script setup lang="ts">
import { useRequestDetail } from '~/composables/useRequestDetail'
import { formatDate, formatDateTime } from '~/utils/format'
import { getCategoryLabel } from '~/utils/meta'

const route = useRoute()

const requestId = computed(() => String(route.params.id ?? ''))

const { state, request, notFound, errorMessage, statusCode, retry } = useRequestDetail(requestId.value)

const commentText = ref('')
const commentAuthor = ref('Вы')

const submittedComment = ref<string | null>(null)

definePageMeta({
  title: 'Детали заявки',
})
</script>

<template>
  <section class="request-detail">
    <nav class="request-detail__back" aria-label="Навигация назад">
      <NuxtLink to="/requests" class="request-detail__back-link">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        К списку заявок
      </NuxtLink>
    </nav>

    <div v-if="state === 'loading'" class="request-detail__state">
      <StateSkeleton :rows="1" variant="row" />
    </div>

    <div v-else-if="notFound" class="request-detail__state">
      <StateEmpty
        title="Заявка не найдена"
        description="Возможно, она была удалена или ссылка неверна."
      >
        <template #action>
          <BaseButton to="/requests" size="sm" variant="secondary">К списку заявок</BaseButton>
        </template>
      </StateEmpty>
    </div>

    <div v-else-if="state === 'error'" class="request-detail__state">
      <StateError
        :description="errorMessage || undefined"
        :status-code="statusCode"
        retry-label="Повторить запрос"
        @retry="retry"
      />
    </div>

    <template v-else-if="request">
      <header class="detail-head">
        <div class="detail-head__badges">
          <RequestStatusBadge :status="request.status" />
          <RequestPriorityBadge :priority="request.priority" />
          <RequestCategoryBadge :label="getCategoryLabel(request.category)" />
        </div>
        <div class="detail-head__title-row">
          <div class="detail-head__title-wrap">
            <span class="detail-head__number">{{ request.number }}</span>
            <h1 class="detail-head__title">{{ request.title }}</h1>
          </div>
          <BaseButton variant="secondary" size="sm" to="/requests">Изменить статус</BaseButton>
        </div>
      </header>

      <div class="detail-grid">
        <div class="detail-main">
          <article class="panel">
            <h2 class="panel__title">Описание</h2>
            <p class="detail-desc">{{ request.description }}</p>

            <dl class="detail-meta">
              <div class="detail-meta__row">
                <dt>Автор</dt>
                <dd>{{ request.customer.name }}</dd>
              </div>
              <div class="detail-meta__row">
                <dt>Исполнитель</dt>
                <dd>{{ request.assignee?.name ?? 'Не назначен' }}</dd>
              </div>
              <div class="detail-meta__row">
                <dt>Дата создания</dt>
                <dd>{{ formatDateTime(request.createdAt) }}</dd>
              </div>
              <div class="detail-meta__row">
                <dt>Срок</dt>
                <dd>{{ formatDate(request.dueDate) }}</dd>
              </div>
            </dl>
          </article>

          <article class="panel">
            <h2 class="panel__title">История</h2>
            <RequestTimeline :events="request.timeline" />
          </article>
        </div>

        <aside class="detail-side">
          <article class="panel">
            <h2 class="panel__title">Комментарии ({{ request.comments.length }})</h2>
            <RequestComments :comments="request.comments" />

            <form class="comment-form" @submit.prevent="() => {
              if (commentText.trim()) {
                submittedComment = commentText.trim()
                commentText = ''
              }
            }">
              <label class="comment-form__label" for="comment-input">Добавить комментарий</label>
              <textarea
                id="comment-input"
                v-model="commentText"
                class="comment-form__input"
                rows="3"
                placeholder="Напишите комментарий…"
              />
              <div class="comment-form__actions">
                <BaseButton type="submit" size="sm" :disabled="!commentText.trim()">Отправить</BaseButton>
              </div>
            </form>

            <p v-if="submittedComment" class="comment-form__success" role="status">
              Комментарий «{{ submittedComment }}» добавлен в прототипе.
            </p>
          </article>
        </aside>
      </div>
    </template>
  </section>
</template>

<style scoped>
.request-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 1100px;
  margin: 0 auto;
}

.request-detail__back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--wf-text-secondary);
}

.request-detail__back-link:hover {
  color: var(--wf-primary);
}

.request-detail__state {
  display: flex;
  justify-content: center;
}

.detail-head__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.detail-head__title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.detail-head__title-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-head__number {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--wf-text-muted);
}

.detail-head__title {
  font-size: 22px;
  line-height: 1.3;
}

.detail-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 20px;
  align-items: start;
}

@media (max-width: 980px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}

.detail-main,
.detail-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.panel {
  padding: 20px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
  box-shadow: var(--wf-shadow-sm);
}

.panel__title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
}

.detail-desc {
  font-size: 14px;
  color: var(--wf-text-secondary);
  line-height: 1.6;
  margin-bottom: 16px;
}

.detail-meta {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  border-top: 1px solid var(--wf-border);
  padding-top: 14px;
}

.detail-meta__row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.detail-meta__row dt {
  font-size: 12px;
  color: var(--wf-text-muted);
}

.detail-meta__row dd {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--wf-text);
}

.comment-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 18px;
  border-top: 1px solid var(--wf-border);
  padding-top: 18px;
}

.comment-form__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--wf-text-secondary);
}

.comment-form__input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--wf-border-strong);
  border-radius: var(--wf-radius-md);
  font-size: 14px;
  font-family: inherit;
  color: var(--wf-text);
  resize: vertical;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.comment-form__input::placeholder {
  color: var(--wf-text-muted);
}

.comment-form__input:focus-visible {
  border-color: var(--wf-primary);
  box-shadow: var(--wf-focus-ring);
  outline: none;
}

.comment-form__actions {
  display: flex;
  justify-content: flex-end;
}

.comment-form__success {
  margin-top: 12px;
  font-size: 13px;
  color: var(--wf-green);
  background: var(--wf-green-soft);
  padding: 8px 12px;
  border-radius: var(--wf-radius-sm);
}
</style>