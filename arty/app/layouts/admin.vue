<template>
  <div class="min-h-screen flex">
    <aside class="w-64 border-r">
      <div class="p-4 flex items-center justify-between border-b">
        <NuxtLink :to="localePath('/')" aria-label="Go home">
          <AppLogo :size="96" />
        </NuxtLink>
        <LanguageSwitcher />
      </div>
      <nav class="p-4 flex flex-col gap-2">
        <NuxtLink :to="localePath('/admin')" class="hover:underline">Dashboard</NuxtLink>
        <NuxtLink :to="localePath('/admin/workshops')" class="hover:underline">Workshops</NuxtLink>
      </nav>
    </aside>
    <main class="flex-1">
      <header class="border-b">
        <div class="container mx-auto px-6 py-3 flex items-center justify-between">
          <h1 class="text-xl font-semibold">Admin</h1>
          <div class="flex items-center gap-3">
            <NuxtLink :to="localePath('/')" class="hover:underline">Back to site</NuxtLink>
          </div>
        </div>
      </header>
      <div class="container mx-auto px-6 py-6">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
</script>
