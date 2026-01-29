import { computed, ref } from 'vue'
import type { Ref } from 'vue'

export type EventsStatusFilter = 'upcoming' | 'passed'

export interface EventLike {
  id: number | string
  title: string
  description?: string
  location?: string
  date: string
  startHour?: string
  endHour?: string
  price?: string
  image?: string
}

function normalizeText(value: unknown): string {
  if (value === null || value === undefined) return ''
  if (typeof value !== 'string' && typeof value !== 'number' && typeof value !== 'boolean') return ''

  return String(value)
    .normalize('NFD')
    .split(/[\u0300-\u036f]/g)
    .join('')
    .toLowerCase()
    .trim()
}

export function useEventsFilter(params: {
  upcoming: Ref<EventLike[]>
  past: Ref<EventLike[]>
  initialStatus?: EventsStatusFilter
}) {
  const status = ref<EventsStatusFilter>(params.initialStatus ?? 'upcoming')
  const query = ref('')

  const normalizedQuery = computed(() => normalizeText(query.value))

  const matchesQuery = (ev: EventLike) => {
    const q = normalizedQuery.value
    if (!q) return true

    const haystack = normalizeText([ev.title, ev.description, ev.location].filter(Boolean).join(' '))
    return haystack.includes(q)
  }

  const filteredUpcoming = computed(() => (params.upcoming.value ?? []).filter(matchesQuery))
  const filteredPast = computed(() => (params.past.value ?? []).filter(matchesQuery))

  const visibleEvents = computed(() => {
    return status.value === 'upcoming' ? filteredUpcoming.value : filteredPast.value
  })

  return {
    status,
    query,
    filteredUpcoming,
    filteredPast,
    visibleEvents
  }
}
