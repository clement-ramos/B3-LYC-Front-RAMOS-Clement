<template>
  <div class="min-h-screen flex flex-col">
    <header class="border-b" style="background: var(--color-secondary-100);">
      <div class="container mx-auto px-4 flex items-center justify-between">

        <AppLogo :shape="'square'" :color="'main'" :size="96" />

        <nav class="flex items-center gap-6">
          <NuxtLink :to="localePath('/')" :class="['hover:underline', isActive('/') ? 'nav-link--active' : '']">{{ t('nav.home') }}</NuxtLink>
          <NuxtLink :to="localePath('/events')" :class="['hover:underline', isActive('/events') ? 'nav-link--active' : '']">{{ t('nav.events') }}</NuxtLink>
          <NuxtLink :to="localePath('/association')" :class="['hover:underline', isActive('/association') ? 'nav-link--active' : '']">{{ t('nav.association') }}</NuxtLink>
          <NuxtLink :to="localePath('/contact')" :class="['hover:underline', isActive('/contact') ? 'nav-link--active' : '']">{{ t('nav.contact') }}</NuxtLink>

          <ClientOnly>
            <NuxtLink
              v-if="isAdmin"
              :to="localePath('/admin')"
              :class="['hover:underline', isActive('/admin') ? 'nav-link--active' : '']"
            >{{ t('nav.admin') || 'Admin' }}</NuxtLink>
          </ClientOnly>
        </nav>

        <div class="flex items-center gap-3">
          <ClientOnly>
            <Button v-if="!isAuthenticated" :to="localePath('/login')" variant="ghost">{{ t('nav.login') }}</Button>
            <Button v-else variant="ghost" @click="logout">{{ t('nav.logout') || 'Déconnexion' }}</Button>
          </ClientOnly>
          <LanguageSwitcher />
        </div>

      </div>
    </header>
    <main class="flex-1">
      <slot />
    </main>
    <Footer style="background: var(--color-secondary-100);" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const { t, locale, defaultLocale } = useI18n()
const localePath = useLocalePath()
import Footer from '@/components/organisms/Footer.vue'
import Button from '@/components/atoms/Button.vue'

const route = useRoute()

const { status, data, signOut } = useAuth()

const isAuthenticated = computed(() => status.value === 'authenticated')
const isAdmin = computed(() => (data.value?.user as any)?.role === 'ADMIN')

const logout = () => signOut({ callbackUrl: localePath('/') })

const stripLocalePrefix = (path: string) => {
  const current = locale.value
  if (!current || current === defaultLocale) return path
  const prefix = `/${current}`
  if (path === prefix) return '/'
  if (path.startsWith(prefix + '/')) return path.slice(prefix.length)
  return path
}

const isActive = (path: string) => {
  const currentPath = stripLocalePrefix(route.path)
  if (path === '/') return currentPath === '/' || currentPath === ''
  return currentPath.startsWith(path)
}
</script>
