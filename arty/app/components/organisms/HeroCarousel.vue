<template>
  <div class="relative h-96 sm:h-112 lg:h-160 overflow-hidden rounded-xl">
    <div class="absolute inset-0">
      <img
        v-for="(slide, i) in slides"
        :key="i"
        :src="slide.src"
        :alt="slide.alt || ''"
        class="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        :class="i === current ? 'opacity-100' : 'opacity-0'"
      />
    </div>
    <div class="absolute inset-0 bg-linear-to-t from-black/40 to-transparent"></div>
    <div class="absolute left-1/2 top-8 -translate-x-1/2">
      <img
        :src="logoUrl"
        alt="Logo principal Color 1"
        class="w-72 sm:w-96 lg:w-md select-none pointer-events-none drop-shadow-md"
      />
    </div>
    <div class="absolute bottom-4 left-4 text-white">
      <h2 class="text-3xl sm:text-4xl font-semibold">
        <slot name="title">{{ title }}</slot>
      </h2>
      <p v-if="subtitle" class="text-base sm:text-lg opacity-90">{{ subtitle }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Slide { src: string; alt?: string }
const props = defineProps<{
  slides: Slide[]
  title?: string
  subtitle?: string
  buttonLabel?: string
  buttonLink?: string
}>()
const emit = defineEmits<(e: 'cta') => void>()
const current = ref(0)
let timer: any
import logoUrl from '../../assets/logo/WideLogoSecondaryColor.png'

onMounted(() => {
  timer = setInterval(() => {
    current.value = (current.value + 1) % (props.slides?.length || 1)
  }, 4000)
})

onBeforeUnmount(() => {
  clearInterval(timer)
})
</script>
