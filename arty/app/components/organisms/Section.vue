<template>
  <section class="w-full" v-bind="$attrs">
    <div :class="containerClasses">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ containerClass?: string }>(), {
  containerClass: 'py-8 sm:py-10 lg:py-12'
})

const containerClasses = computed(() => ['mx-auto w-4/5', props.containerClass].filter(Boolean).join(' '))
</script>
