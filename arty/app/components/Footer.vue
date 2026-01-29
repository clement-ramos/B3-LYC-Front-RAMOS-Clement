<template>
  <footer class="border-t bg-gray-50">
    <div class="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <AppLogo :size="56" :shape="'square'" :color="'main'" />
        <div>
          <p class="text-sm">Association Arty — Tous droits réservés</p>
          <p class="text-xs text-gray-600">@ {{ new Date().getFullYear() }}</p>
        </div>
      </div>
      <nav class="flex gap-4">
          <NuxtLink :to="localePath('/')" class="text-sm hover:underline">Accueil</NuxtLink>
          <NuxtLink :to="localePath('/events')" class="text-sm hover:underline">Événements</NuxtLink>
          <NuxtLink :to="localePath('/contact')" class="text-sm hover:underline">Contact</NuxtLink>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
import AppLogo from '@/components/AppLogo.vue'
  const localePath = useLocalePath()
</script>
