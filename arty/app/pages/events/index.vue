<template>
  <UPage class="p-0">
    <Section class="p-0" container-class="py-8 sm:py-10 lg:py-12">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-xl font-bold">{{ t('events.title') }}</h1>
        </div>

        <div class="w-full sm:w-auto flex flex-col sm:flex-row gap-2 sm:items-center">
          <UInput
            v-model="query"
            size="lg"
            class="w-full sm:w-72"
            :placeholder="t('events.search.placeholder') || 'Rechercher un événement…'"
            :aria-label="t('events.search.placeholder') || 'Rechercher'"
          />

          <div class="flex gap-2">
            <Button
              type="button"
              size="lg"
              :variant="status === 'upcoming' ? 'primary' : 'ghost'"
              @click="status = 'upcoming'"
            >
              {{ t('events.upcoming') }}
            </Button>
            <Button
              type="button"
              size="lg"
              :variant="status === 'passed' ? 'primary' : 'ghost'"
              @click="status = 'passed'"
            >
              {{ t('events.past') }}
            </Button>
          </div>
        </div>
      </div>
    </Section>
    <Section class="p-0" container-class="py-8 sm:py-10 lg:py-12">
      <h2 class="text-xl font-semibold">{{ status === 'upcoming' ? t('events.upcoming') : t('events.past') }}</h2>

      <p v-if="visibleEvents.length === 0" class="opacity-70 mt-3">
        {{ t('events.search.empty') || 'Aucun résultat.' }}
      </p>

      <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
        <EventCard
          v-for="ev in visibleEvents"
          :key="ev.id"
          :event="ev"
          :variant="status === 'upcoming' ? 'upcoming' : 'passed'"
        />
      </div>
    </Section>
  </UPage>
</template>

<script setup lang="ts">
import Button from '@/components/atoms/Button.vue'
import { useEventsFilter } from '~/composables/useEventsFilter'

const { t } = useI18n()
const { data } = await useFetch('/api/events')
const upcoming = computed(() => data.value?.upcoming ?? [])
const past = computed(() => data.value?.past ?? [])

const { status, query, visibleEvents } = useEventsFilter({ upcoming, past, initialStatus: 'upcoming' })
</script>
