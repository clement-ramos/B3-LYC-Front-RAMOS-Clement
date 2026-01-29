<template>
  <div class="p-8 text-center">
    <h1 class="text-2xl font-bold">Erreur</h1>
    <p>{{ error?.message }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  error: {
    statusCode?: number
    message?: string
  }
}>()
</script>
