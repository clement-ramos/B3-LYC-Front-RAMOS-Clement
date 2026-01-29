<template>
  <UPage class="space-y-0 p-0">
    <Section class="py-0" container-class="py-8 sm:py-10 lg:py-12">
      <HeroCarousel :slides="slides" :subtitle="t('home.subtitle')" :buttonLabel="t('home.cta')" buttonLink="/events">
        <template #title>
          <i18n-t keypath="home.title_rich">
            <template #brand>
              <span class="text-accent">Arty</span>
            </template>
          </i18n-t>
        </template>
      </HeroCarousel>
    </Section>

    <Section class="pt-0 pb-2" container-class="py-8 sm:py-10 lg:py-12">
      <div class="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 class="text-xl font-semibold mb-2">{{ t('home.next.title') }}</h2>
          <div class="grid gap-4 sm:grid-cols-2 my-4">
            <EventCard v-for="ev in previewEvents" :key="ev.id" :event="ev" variant="preview" />
          </div>
          <div class="mt-3">
            <Button to="/events" variant="ghost" size="md">{{ t('home.next.more') }}</Button>
          </div>
        </div>
      </div>
    </Section>

    <!-- Association highlight section -->
    <Section class="p-0 bg-transparent" container-class="py-0 sm:py-0 lg:py-0">
      <section
      class="w-full rounded overflow-hidden"
    style="width:100vw; margin-left:calc(50% - 50vw); margin-right:calc(50% - 50vw); padding:3rem 0; background: radial-gradient(1000px 400px at 10% 20%, var(--color-main-500), transparent), conic-gradient(from 200deg at 80% 20%, var(--color-secondary-100), var(--color-white-50)); min-height:360px;"      >
        <!-- Centered container so content stays within site width -->
        <div class="max-w-7xl mx-auto px-4 w-full">
          <div class="flex flex-col lg:flex-row items-stretch h-full">
            <div class="lg:w-1/2 p-8 md:p-12 text-white flex flex-col justify-between h-full">
              <div>
                <h2 class="text-2xl font-semibold mb-4">{{ t('association.title') }}</h2>
                <p class="opacity-90 mb-4">{{ t('association.about.text') }}</p>
              </div>
              <div class="mt-6">
                <Button to="/association" variant="ghost" size="md">Nous découvrir</Button>
              </div>
            </div>
            <div class="lg:w-1/2 w-full h-full">
              <div class="w-full h-full overflow-hidden rounded-xl">
                <img :src="heroBg3" alt="Association" class="w-full h-full object-cover block" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Section>

    <!-- Presentation video section -->
    <Section class="pt-2 pb-6" container-class="py-8 sm:py-10 lg:py-12 lg:flex">
      <div class="w-full max-w-7xl mx-auto text-center px-4">
        <h3 class="text-2xl font-semibold mb-4">{{ t('home.presentation.title') }}</h3>
        <div class="mx-auto w-full lg:w-3/5 mb-4 aspect-video rounded-lg overflow-hidden">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Présentation"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            class="w-full h-full"
          ></iframe>
        </div>
        <div>
          <Button to="/contact" variant="primary" size="md">{{ t('home.presentation.cta') || 'Nous contacter' }}</Button>
        </div>
      </div>
    </Section>

  </UPage>
</template>

<script setup lang="ts">
const { t } = useI18n()
const { data } = await useFetch('/api/events')
const previewEvents = computed(() => (data.value?.upcoming || []).slice(0, 2))

import heroBg1 from '../assets/img/Herobg1.jpg'
import heroBg2 from '../assets/img/Herobg2.jpg'
import heroBg3 from '../assets/img/Herobg3.jpg'
import Button from '@/components/atoms/Button.vue'

const slides = [
  { src: heroBg1, alt: 'Hero background 1' },
  { src: heroBg2, alt: 'Hero background 2' },
  { src: heroBg3, alt: 'Hero background 3' }
]
</script>
