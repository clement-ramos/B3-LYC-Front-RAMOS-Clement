<script setup>
import { computed } from 'vue'
import logoUrl from '~/assets/logo/SquareLogoMainColor.png'

const props = defineProps({
  // pixel size of the square logo
  size: { type: Number, default: 64 }
})

const imgStyle = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
  objectFit: 'contain',
  aspectRatio: '1 / 1'
}))
</script>

<template>
  <div class="flex items-center gap-2 m-0 p-0">
    <img :src="logoUrl" :style="imgStyle" alt="Arty Logo" class="block m-0 p-0" />
  </div>
</template>

<style scoped>

</style>
