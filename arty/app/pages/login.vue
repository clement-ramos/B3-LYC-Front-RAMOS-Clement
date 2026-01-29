<template>
  <UPage>
    <UPageHeader :title="t('login.title')" :description="t('login.subtitle')" />
      <Section>
        <div class="flex justify-center">
          <div class="auth-card w-full max-w-md p-6 rounded-xl bg-white/70 backdrop-blur-md">
            <div class="flex flex-col items-center gap-3 mb-4">
              <AppLogo :size="72" />
              <h2 class="text-xl font-semibold">{{ t('login.title') }}</h2>
              <p class="text-sm opacity-75 text-center">{{ t('login.subtitle') }}</p>
            </div>

            <form class="flex flex-col gap-3" @submit.prevent="goToDashboard">
              <label for="login-email" class="text-sm">{{ t('login.email') || 'Email' }}</label>
              <input id="login-email" type="email" class="input-field" :placeholder="t('login.placeholder.email')" :aria-label="t('login.email')" />

              <label for="login-password" class="text-sm">{{ t('login.password') || 'Password' }}</label>
              <input id="login-password" type="password" class="input-field" :placeholder="t('login.placeholder.password')" :aria-label="t('login.password')" />

              <div class="mt-2">
                <Button type="submit" size="lg" fullWidth>{{ t('login.action') || 'Se connecter' }}</Button>
              </div>
            </form>

            <div class="my-4">
              <Button variant="ghost" size="lg" fullWidth @click="loginWithGoogle">
                {{ t('login.google') || 'Se connecter avec Google' }}
              </Button>
            </div>

            <p class="text-sm opacity-70 text-center">{{ t('login.hint') }}</p>

            <div class="mt-4 text-center">
              <NuxtLink :to="localePath('/signin')" class="underline">{{ t('login.create') || 'Créer un compte' }}</NuxtLink>
            </div>
          </div>
        </div>
      </Section>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth' })
import AppLogo from '~/components/atoms/AppLogo.vue'
import Button from '@/components/atoms/Button.vue'
const { t } = useI18n()
const localePath = useLocalePath()

const { signIn } = useAuth()

const goToDashboard = () => navigateTo(localePath('/admin'))
const loginWithGoogle = () => signIn('google', { callbackUrl: localePath('/admin') })
</script>

<style scoped>
.auth-card { box-shadow: 0 8px 30px rgba(2,6,23,0.06); }
.input-field { width: 100%; border: 1px solid rgba(15,23,42,0.06); padding: 0.75rem 1rem; border-radius: 0.75rem; background: rgba(255,255,255,0.9); }
.input-field:focus { outline: none; box-shadow: 0 6px 18px rgba(234,84,45,0.06); border-color: rgba(234,84,45,0.14); }
</style>
