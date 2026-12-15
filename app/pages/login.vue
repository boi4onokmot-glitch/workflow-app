<script setup lang="ts">
import { useAppAuth } from '~/composables/useAppAuth'

definePageMeta({
  layout: 'public',
})

const { isAuthenticated, login } = useAppAuth()

const email = ref('')
const password = ref('')
const error = ref('')
const submitted = ref(false)

const { route, push } = useRouter() as { route: any; push: (to: string) => void }

function onSubmit() {
  submitted.value = true
  if (!email.value.trim()) {
    error.value = 'Укажите адрес электронной почты.'
    return
  }
  if (!password.value) {
    error.value = 'Введите пароль.'
    return
  }
  if (email.value.trim() !== 'a.smirnova@company.ru') {
    error.value = 'Неверный адрес почты или пароль.'
    return
  }
  error.value = ''
  login(email.value.trim())
  const redirect = (route.query?.redirect as string) || '/dashboard'
  push(redirect)
}

if (isAuthenticated.value) {
  push('/dashboard')
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-card__head">
        <span class="login-card__logo" aria-hidden="true">✓</span>
        <h1 class="login-card__title">Вход в WorkFlow</h1>
        <p class="login-card__subtitle">Демо-доступ: a.smirnova@company.ru / любой пароль</p>
      </div>

      <form class="login-card__form" novalidate @submit.prevent="onSubmit">
        <div class="login-card__field">
          <BaseInput
            id="login-email"
            v-model="email"
            label="Электронная почта"
            type="email"
            placeholder="name@company.ru"
            autocomplete="email"
            inputmode="email"
          />
        </div>
        <div class="login-card__field">
          <BaseInput
            id="login-password"
            v-model="password"
            label="Пароль"
            type="password"
            placeholder="••••••••"
            autocomplete="current-password"
          />
        </div>

        <p v-if="error" class="login-card__error" role="alert">{{ error }}</p>

        <BaseButton type="submit" block :disabled="submitted">Войти</BaseButton>
      </form>

      <p class="login-card__hint">Прототип работает на локальных данных: пароль не проверяется.</p>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  padding: 28px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
  box-shadow: var(--wf-shadow-md);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.login-card__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
}

.login-card__logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--wf-radius-md);
  background: var(--wf-primary);
  color: #fff;
  font-size: 20px;
  font-weight: 700;
}

.login-card__title {
  font-size: 20px;
  font-weight: 700;
  color: var(--wf-text);
}

.login-card__subtitle {
  font-size: 13px;
  color: var(--wf-text-muted);
}

.login-card__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.login-card__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.login-card__error {
  font-size: 13px;
  color: var(--wf-red);
  background: var(--wf-red-soft);
  padding: 8px 12px;
  border-radius: var(--wf-radius-sm);
}

.login-card__hint {
  font-size: 12px;
  color: var(--wf-text-muted);
  text-align: center;
}
</style>