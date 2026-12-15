<script setup lang="ts">
import { useAppAuth } from '~/composables/useAppAuth'

const { isAuthenticated } = useAppAuth()

const features = [
  { icon: '▦', title: 'Дашборд', text: 'Сводка по статусам и приоритетам всех заявок.' },
  { icon: '☰', title: 'Заявки', text: 'Список с фильтрацией, поиском и деталями.' },
  { icon: '◉', title: 'Профиль', text: 'Данные пользователя и настройки аккаунта.' },
]
</script>

<template>
  <section class="home">
    <div class="home__hero">
      <span class="home__badge">WorkFlow v1 · Локальный прототип</span>
      <h1 class="home__title">Система управления заявками</h1>
      <p class="home__subtitle">
        Собирайте заявки от сотрудников, отслеживайте статусы, комментируйте и доводите задачи до результата.
        Первая версия работает на локальных данных — без бэкенда.
      </p>
      <div class="home__actions">
        <BaseButton to="/requests" size="md">Открыть заявки</BaseButton>
        <BaseButton v-if="!isAuthenticated" to="/login" size="md" variant="secondary">Войти</BaseButton>
        <BaseButton v-else to="/dashboard" size="md" variant="secondary">Дашборд</BaseButton>
      </div>
    </div>

    <div class="home__features">
      <article v-for="feature in features" :key="feature.title" class="home__feature">
        <span class="home__feature-icon" aria-hidden="true">{{ feature.icon }}</span>
        <h2 class="home__feature-title">{{ feature.title }}</h2>
        <p class="home__feature-text">{{ feature.text }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.home {
  max-width: 1080px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 24px 0;
}

.home__hero {
  background: linear-gradient(135deg, #2f6bff 0%, #1e56e0 100%);
  border-radius: var(--wf-radius-lg);
  padding: 40px 32px;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: flex-start;
}

.home__badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: var(--wf-radius-full);
  background: rgba(255, 255, 255, 0.18);
  font-size: 12px;
  font-weight: 600;
}

.home__title {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  max-width: 560px;
}

@media (max-width: 640px) {
  .home__title {
    font-size: 22px;
  }
}

.home__subtitle {
  font-size: 15px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  max-width: 620px;
}

.home__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
}

.home__actions :deep(.base-button--secondary) {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.4);
  color: #fff;
}

.home__actions :deep(.base-button--secondary:hover) {
  background: rgba(255, 255, 255, 0.24);
}

.home__features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.home__feature {
  padding: 20px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
  box-shadow: var(--wf-shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.home__feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--wf-radius-md);
  background: var(--wf-primary-soft);
  color: var(--wf-primary);
  font-size: 17px;
}

.home__feature-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--wf-text);
}

.home__feature-text {
  font-size: 13px;
  color: var(--wf-text-secondary);
  line-height: 1.5;
}
</style>