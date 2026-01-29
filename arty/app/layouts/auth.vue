<template>
  <div class="min-h-screen flex flex-col">
    <header class="border-b" style="background: var(--color-secondary-100);">
      <div class="container mx-auto px-4 flex items-center justify-between">
        <NuxtLink :to="localePath('/')" aria-label="Go home">
          <AppLogo :size="96" />
        </NuxtLink>
        <div class="flex items-center gap-3">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
    <main class="container mx-auto px-4 py-10 flex-1">
      <slot />
    </main>
    <Footer style="background: var(--color-secondary-100);" />
  </div>
</template>

<script setup lang="ts">
import Footer from '@/components/organisms/Footer.vue'

const localePath = useLocalePath()
</script>
