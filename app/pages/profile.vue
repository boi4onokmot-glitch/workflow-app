<script setup lang="ts">
import { useAppAuth } from '~/composables/useAppAuth'
import { useAppModal } from '~/composables/useAppModal'

definePageMeta({
  title: 'Профиль',
})

const { user, logout } = useAppAuth()
const { isOpen, open, close } = useAppModal()

const edited = reactive({
  name: user.value?.name ?? '',
  email: user.value?.email ?? '',
  role: user.value?.role ?? '',
  department: user.value?.department ?? '',
})
const saved = ref(false)

function save() {
  saved.value = true
  setTimeout(() => {
    saved.value = false
  }, 2500)
}

function onLogout() {
  logout()
  close()
  navigateTo('/')
}
</script>

<template>
  <section class="profile-page">
    <header class="page-head">
      <div>
        <h1 class="page-head__title">Профиль</h1>
        <p class="page-head__subtitle">Данные пользователя и учётная запись</p>
      </div>
    </header>

    <div class="profile-grid">
      <div class="profile-card panel">
        <div class="profile-card__head">
          <BaseAvatar :name="user?.name ?? 'Гость'" size="lg" tone="blue" />
          <div class="profile-card__info">
            <h2 class="profile-card__name">{{ user?.name ?? 'Гость' }}</h2>
            <span class="profile-card__role">{{ user?.role ?? '—' }}</span>
            <span class="profile-card__department">{{ user?.department ?? '—' }}</span>
          </div>
        </div>

        <dl class="profile-card__meta">
          <div class="profile-card__row">
            <dt>Электронная почта</dt>
            <dd>{{ user?.email ?? '—' }}</dd>
          </div>
          <div class="profile-card__row">
            <dt>Отдел</dt>
            <dd>{{ user?.department ?? '—' }}</dd>
          </div>
          <div class="profile-card__row">
            <dt>Роль</dt>
            <dd>{{ user?.role ?? '—' }}</dd>
          </div>
        </dl>
      </div>

      <div class="panel">
        <h2 class="panel__title">Редактирование</h2>
        <form class="profile-form" @submit.prevent="save">
          <div class="profile-form__field">
            <BaseInput id="profile-name" v-model="edited.name" label="Имя" />
          </div>
          <div class="profile-form__field">
            <BaseInput id="profile-email" v-model="edited.email" label="Электронная почта" type="email" />
          </div>
          <div class="profile-form__field">
            <BaseInput id="profile-role" v-model="edited.role" label="Должность" />
          </div>
          <div class="profile-form__field">
            <BaseInput id="profile-department" v-model="edited.department" label="Отдел" />
          </div>
          <BaseButton type="submit" variant="primary">Сохранить (прототип)</BaseButton>
        </form>
        <p v-if="saved" class="profile-form__success" role="status">Изменения сохранены в прототипе.</p>
      </div>

      <div class="panel profile-danger">
        <h2 class="panel__title">Учётная запись</h2>
        <p class="profile-danger__text">При выходе будет очищена сессия в рамках прототипа.</p>
        <BaseButton variant="danger" @click="open">Выйти из системы</BaseButton>
      </div>
    </div>

    <BaseModal :open="isOpen.value" title="Выход из системы" @close="close">
      <p class="logout-text">Вы уверены, что хотите выйти из учётной записи?</p>
      <template #footer>
        <BaseButton variant="secondary" @click="close">Отмена</BaseButton>
        <BaseButton variant="danger" @click="onLogout">Выйти</BaseButton>
      </template>
    </BaseModal>
  </section>
</template>

<style scoped>
.profile-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 880px;
  margin: 0 auto;
}

.page-head__title {
  font-size: 24px;
}

.page-head__subtitle {
  font-size: 14px;
  color: var(--wf-text-secondary);
  margin-top: 2px;
}

.profile-grid {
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

.profile-card__head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.profile-card__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.profile-card__name {
  font-size: 17px;
  font-weight: 700;
}

.profile-card__role {
  font-size: 13px;
  color: var(--wf-text-secondary);
}

.profile-card__department {
  font-size: 13px;
  color: var(--wf-text-muted);
}

.profile-card__meta {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.profile-card__row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
  border-bottom: 1px solid var(--wf-border);
  font-size: 14px;
}

.profile-card__row:last-child {
  border-bottom: none;
}

.profile-card__row dt {
  color: var(--wf-text-muted);
}

.profile-card__row dd {
  margin: 0;
  font-weight: 500;
  text-align: right;
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.profile-form__success {
  margin-top: 12px;
  font-size: 13px;
  color: var(--wf-green);
  background: var(--wf-green-soft);
  padding: 8px 12px;
  border-radius: var(--wf-radius-sm);
}

.profile-danger {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.profile-danger__text {
  font-size: 13px;
  color: var(--wf-text-secondary);
  margin-bottom: 6px;
}

.logout-text {
  font-size: 14px;
  color: var(--wf-text-secondary);
}
</style>