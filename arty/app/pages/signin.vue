<template>
  <UPage>
    <UPageHeader :title="t('signin.title') || 'Create Account'" :description="t('signin.subtitle') || 'Sign up to access the dashboard'" />
      <Section>
        <div class="flex justify-center">
          <div class="auth-card w-full max-w-md p-6 rounded-xl bg-white/70 backdrop-blur-md">
            <div class="flex flex-col items-center gap-3 mb-4">
              <AppLogo :size="72" />
              <h2 class="text-xl font-semibold">{{ t('signin.title') || 'Create Account' }}</h2>
              <p class="text-sm opacity-75 text-center">{{ t('signin.subtitle') || 'Sign up to access the dashboard' }}</p>
            </div>

            <form class="flex flex-col gap-3" @submit.prevent="goToDashboard">
              <label for="signin-name" class="text-sm">{{ t('signin.name') || 'Name' }}</label>
              <input id="signin-name" type="text" class="input-field" :placeholder="t('signin.placeholder.name')" :aria-label="t('signin.name')" />

              <label for="signin-email" class="text-sm">{{ t('signin.email') || 'Email' }}</label>
              <input id="signin-email" type="email" class="input-field" :placeholder="t('signin.placeholder.email')" :aria-label="t('signin.email')" />

              <label for="signin-password" class="text-sm">{{ t('signin.password') || 'Password' }}</label>
              <input id="signin-password" type="password" class="input-field" :placeholder="t('signin.placeholder.password')" :aria-label="t('signin.password')" />

              <div class="mt-2">
                <UButton type="submit" size="lg" color="primary" variant="solid" class="w-full">{{ t('signin.action') || 'Créer un compte' }}</UButton>
              </div>
            </form>

            <div class="mt-4 text-center">
              <NuxtLink :to="localePath('/login')" class="underline">{{ t('signin.have') || 'Déjà un compte ? Se connecter' }}</NuxtLink>
            </div>
          </div>
        </div>
      </Section>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth' })
import AppLogo from '~/components/atoms/AppLogo.vue'
const { t } = useI18n()
const localePath = useLocalePath()
const goToDashboard = () => navigateTo(localePath('/admin'))
</script>

<style scoped>
.auth-card { box-shadow: 0 8px 30px rgba(2,6,23,0.06); }
.input-field { width: 100%; border: 1px solid rgba(15,23,42,0.06); padding: 0.75rem 1rem; border-radius: 0.75rem; background: rgba(255,255,255,0.9); }
.input-field:focus { outline: none; box-shadow: 0 6px 18px rgba(234,84,45,0.06); border-color: rgba(234,84,45,0.14); }
</style>
