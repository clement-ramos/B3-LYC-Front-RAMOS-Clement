<template>
  <div class="flex items-center gap-2">
    <select
      id="lang-select"
      v-model="selected"
      @change="changeLocale"
      class="px-2 py-1 rounded border hover:bg-gray-100 dark:hover:bg-gray-800 border-gray-300 dark:border-gray-700 bg-transparent"
    >
      <option v-for="l in localeList" :key="l.code" :value="l.code">
        {{ l.code.toUpperCase() }}
      </option>
    </select>
  </div>

</template>

<script setup lang="ts">
const switchLocalePath = useSwitchLocalePath()
const { locales, locale } = useI18n()
const localeCookie = useCookie('i18n_redirected')

const selected = ref(locale.value)

const localeList = computed(() => {
  // Handle both direct array and Ref/Computed
  let raw: any[] = []
  if (Array.isArray(locales)) {
    raw = locales as any[]
  } else if (Array.isArray((locales as any)?.value)) {
    raw = (locales as any).value as any[]
  }

  const normalized = raw.map((l: any) =>
    typeof l === 'string' ? { code: l, name: l.toUpperCase() } : l
  )

  const filtered = normalized.filter((l: any) => ['fr', 'en'].includes(l.code))

  // Fallback to default list if config not loaded yet
  return filtered.length ? filtered : [
    { code: 'fr', name: 'Français' },
    { code: 'en', name: 'English' }
  ]
})

watch(locale, (val) => { selected.value = val })

function changeLocale() {
  const path = switchLocalePath(selected.value)
  localeCookie.value = selected.value
  if (path) navigateTo(path)
}
</script>
