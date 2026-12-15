<script setup lang="ts">
useHead({
  title: computed(() => 'WorkFlow — система заявок'),
})
</script>

<template>
  <div class="public">
    <main id="main-content" class="public__main" tabindex="-1">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.public {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--wf-bg);
}

.public__main {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>