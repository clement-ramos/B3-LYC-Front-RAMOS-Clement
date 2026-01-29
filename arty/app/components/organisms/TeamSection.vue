<template>
  <section class="team-section" :style="sectionStyle">
    <div class="team-inner">
      <div :class="['team-content', { reverse: props.reverse }]">
        <img v-if="logo" :src="logo" alt="" class="team-logo" />
        <div class="team-copy">
          <p class="opacity-80" :style="{ color: props.secondaryColor || '#111827' }">{{ description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'


const props = defineProps<{
  logo?: string
  description?: string
  primaryColor?: string
  secondaryColor?: string
  reverse?: boolean
}>()

const sectionStyle = computed(() => ({
  background: props.primaryColor || '#ffffff'
}))
</script>

<style scoped>
.team-section { padding: 3rem 0; width: 100%; }
.team-inner { width: 60%; max-width: 1100px; margin: 0 auto; padding: 0 1.25rem; }
.team-content { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
  .team-logo { width: 18rem; height: auto; max-height: 24rem; max-width: 100%; padding: 0; border-radius: 0.5rem; object-fit: cover; background: transparent; display: block; box-shadow: none; }
.team-copy { width: 100%; text-align: center; }

@media (min-width: 768px) {
  .team-content { flex-direction: row; align-items: center; gap: 2rem; }
  .team-content.reverse { flex-direction: row-reverse; }
  .team-logo { width: 40%; max-width: 480px; height: auto; }
  .team-copy { width: 60%; text-align: left; }
  .team-content.reverse .team-copy { text-align: left; }
}
</style>
