<template>
  <article
    class="rounded p-4 flex flex-col gap-2"
    :class="cardClass"
    style="background: var(--color-secondary-100); box-shadow: 0 8px 24px rgba(10,9,12,0.06);"
  >
    <img
      v-if="showImage && imageSrc"
      :src="imageSrc"
      :alt="event.title"
      class="w-full h-40 object-cover rounded"
      :class="imageClass"
    />
    <h3 class="text-lg font-semibold">{{ event.title }}</h3>
    <div v-if="statusLabel" class="-mt-1">
      <span class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium" :class="statusClass">
        {{ statusLabel }}
      </span>
    </div>
    <p v-if="showDescription && event.description" class="opacity-80">{{ event.description }}</p>
    <hr />
    <div class="text-sm opacity-70 flex justify-between gap-3">
      <div class="flex flex-col">
        <span>{{ formattedDate }}</span>
        <span v-if="event.location" class="opacity-80">{{ event.location }}</span>
      </div>
      <div class="flex flex-col items-end">
        <span v-if="formattedTimeRange">{{ formattedTimeRange }}</span>
        <span :class="priceClass">{{ displayPrice }}</span>
      </div>
    </div>
    <Button v-if="showRegister" @click="openModal" class="mt-2" variant="primary" size="sm">{{ t('events.register') }}</Button>
    <!-- Registration Modal (fake) -->
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center">
      <div class="absolute inset-0 bg-black/50" @click.self="closeModal"></div>
      <div class="relative bg-white rounded shadow-lg p-6 max-w-md w-full mx-4">
        <h4 class="text-lg font-semibold mb-2">{{ t('events.registrationTitle', { title: event.title }) }}</h4>
        <div v-if="!isSubmitted">
          <p class="mb-3 text-sm opacity-80">{{ t('events.registrationNotice') }}</p>
          <label class="block mb-2 text-sm">
            <span class="text-xs opacity-80">{{ t('contact.form.name') }}</span>
            <input v-model="regName" class="mt-1 block w-full border rounded px-2 py-1" />
          </label>
          <label class="block mb-3 text-sm">
            <span class="text-xs opacity-80">{{ t('contact.form.email') }}</span>
            <input v-model="regEmail" type="email" class="mt-1 block w-full border rounded px-2 py-1" />
          </label>
          <div class="flex gap-2 justify-end">
            <Button type="button" @click.stop.prevent="closeModal" variant="ghost" size="sm">{{ t('events.cancel') }}</Button>
            <Button type="button" @click.stop.prevent="submitRegistration" variant="primary" size="sm">{{ t('events.register') }}</Button>
          </div>
        </div>
        <div v-else class="text-center">
          <p class="mb-4">{{ t('events.thanks') }}</p>
          <Button type="button" @click.stop.prevent="closeModal" variant="primary" size="sm">{{ t('events.close') }}</Button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import Button from '@/components/atoms/Button.vue'

type EventCardVariant = 'preview' | 'upcoming' | 'passed' | 'auto'

interface Event {
  id: number | string
  title: string
  description?: string
  location?: string
  date: string
  price?: string
  startHour?: string
  endHour?: string
  image?: string
}
const props = defineProps<{ event: Event; variant?: EventCardVariant }>()
const { t, locale } = useI18n()
const route = useRoute()
const imageSrc = computed(() => props.event.image ?? '')

// Whether the event is in the future
const isUpcoming = computed(() => {
  const dateVal = props.event.date
  if (!dateVal) return false
  const ts = Date.parse(String(dateVal))
  if (Number.isNaN(ts)) return false
  return ts > Date.now()
})

const resolvedVariant = computed<EventCardVariant>(() => {
  if (props.variant && props.variant !== 'auto') return props.variant
  if (route.path.startsWith('/events')) return isUpcoming.value ? 'upcoming' : 'passed'
  return 'preview'
})

const showImage = computed(() => resolvedVariant.value !== 'preview')
const showDescription = computed(() => resolvedVariant.value !== 'preview')
const showRegister = computed(() => resolvedVariant.value === 'upcoming' && isUpcoming.value)

const cardClass = computed(() => {
  if (resolvedVariant.value === 'passed') return 'opacity-80'
  return ''
})

const imageClass = computed(() => {
  if (resolvedVariant.value === 'passed') return 'grayscale opacity-80'
  return ''
})

const statusLabel = computed(() => {
  if (resolvedVariant.value === 'upcoming') return t('events.status.upcoming')
  if (resolvedVariant.value === 'passed') return t('events.status.passed')
  return ''
})

const statusClass = computed(() => {
  if (resolvedVariant.value === 'upcoming') return 'bg-green-100 text-green-700'
  if (resolvedVariant.value === 'passed') return 'bg-slate-100 text-slate-700'
  return 'bg-slate-100 text-slate-700'
})

// Registration modal state (fake)
const showModal = ref(false)
const regName = ref('')
const regEmail = ref('')
const isSubmitted = ref(false)
function openModal() {
  if (!showRegister.value) return
  showModal.value = true
}
function closeModal() {
  showModal.value = false
  // reset form
  regName.value = ''
  regEmail.value = ''
  isSubmitted.value = false
}
function submitRegistration() {
  // fake submission
  isSubmitted.value = true
}
const formattedDate = computed(() => {
  const d = new Date(props.event.date)
  return d.toLocaleDateString(locale.value, { day: '2-digit', month: 'long', year: 'numeric' })
})
const formattedTimeRange = computed(() => {
  const { startHour, endHour } = props.event
  if (startHour && endHour) return `${startHour} – ${endHour}`
  if (startHour) return startHour
  if (endHour) return endHour
  return ''
})
const displayPrice = computed(() => {
  const p = props.event.price
  if (p === undefined || p === null) return t('events.free')
  const s = String(p).trim()
  if (s === '') return t('events.free')
  // Normalize numeric part: remove currency, whitespace, normalize comma
  const numericPart = s.replaceAll('€', '').split(/\s+/).join('').replaceAll(',', '.')
  const match = numericPart.match(/-?\d+(?:\.\d+)?/)
  const num = match ? Number.parseFloat(match[0]) : Number.NaN
  if (!Number.isNaN(num) && num === 0) return t('events.free')
  return s
})
const priceClass = computed(() => {
  const dp = String(displayPrice.value).toLowerCase()
  const freeWord = String(t('events.free')).toLowerCase()
  if (dp.includes(freeWord)) return 'text-lg font-semibold text-green-600'
  return 'text-lg font-semibold text-accent'
})
</script>
