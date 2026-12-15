<script setup lang="ts">
const route = useRoute()

const publicPages = ['/login']

const isPublic = computed(() => publicPages.includes(route.path))

useHead({
  title: computed(() => route.meta.title ? `${String(route.meta.title)} — WorkFlow` : 'WorkFlow — система заявок'),
})
</script>

<template>
  <div class="root">
    <AppHeader v-if="!isPublic" />
    <div class="root__body">
      <AppSidebar v-if="!isPublic" class="root__sidebar" />
      <main id="main-content" class="root__main" tabindex="-1">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
.root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--wf-bg);
}

.root__body {
  display: flex;
  flex: 1;
  min-height: 0;
}

.root__sidebar {
  flex-shrink: 0;
}

.root__main {
  flex: 1;
  min-width: 0;
  padding: 24px;
  background: var(--wf-bg);
}

@media (max-width: 900px) {
  .root__body {
    flex-direction: column;
  }

  .root__sidebar {
    display: none;
  }

  .root__main {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .root__main {
    padding: 12px;
  }
}
</style>