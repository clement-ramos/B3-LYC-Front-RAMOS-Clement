<template>
  <UPage>
    <UPageHeader :title="t('contact.title')" />
    <Section>
      <div class="grid gap-6 md:grid-cols-2">
        <div class="bg-white/70 backdrop-blur-md rounded-xl p-6">
          <h2 class="text-xl font-semibold mb-2">{{ t('contact.info.title') }}</h2>
          <p class="opacity-80">{{ t('contact.info.text') }}</p>
        </div>

        <div class="bg-white/70 backdrop-blur-md rounded-xl p-6">
          <form class="grid gap-4" novalidate @submit="onSubmit">
            <div class="grid gap-2">
              <label class="text-sm font-medium" for="contact-name">{{ t('contact.form.name') }}</label>
              <UInput
                id="contact-name"
                v-model="name"
                v-bind="nameAttrs"
                :placeholder="t('contact.form.name')"
                size="lg"
                :aria-invalid="Boolean(errors.name)"
                aria-describedby="contact-name-error"
              />
              <p id="contact-name-error" v-if="errors.name" class="text-xs text-red-700">{{ errors.name }}</p>
            </div>

            <div class="grid gap-2">
              <label class="text-sm font-medium" for="contact-email">{{ t('contact.form.email') }}</label>
              <UInput
                id="contact-email"
                v-model="email"
                v-bind="emailAttrs"
                :placeholder="t('contact.form.email')"
                size="lg"
                :aria-invalid="Boolean(errors.email)"
                aria-describedby="contact-email-error"
              />
              <p id="contact-email-error" v-if="errors.email" class="text-xs text-red-700">{{ errors.email }}</p>
            </div>

            <div class="grid gap-2">
              <label class="text-sm font-medium" for="contact-message">{{ t('contact.form.message') }}</label>
              <UTextarea
                id="contact-message"
                v-model="message"
                v-bind="messageAttrs"
                :placeholder="t('contact.form.message')"
                size="lg"
                :aria-invalid="Boolean(errors.message)"
                aria-describedby="contact-message-error"
              />
              <p id="contact-message-error" v-if="errors.message" class="text-xs text-red-700">{{ errors.message }}</p>
            </div>

            <Button type="submit" size="lg" fullWidth :disabled="isSubmitting">
              {{ isSubmitting ? (t('contact.form.sending') || 'Envoi…') : t('contact.form.send') }}
            </Button>

            <p v-if="submitError" class="text-sm text-red-700">{{ submitError }}</p>
            <p v-else-if="submitSuccess" class="text-sm text-green-700">
              {{ t('contact.form.success') || 'Message envoyé. Merci !' }}
            </p>
          </form>
        </div>
      </div>
    </Section>
  </UPage>
</template>

<script setup lang="ts">
import Button from '@/components/atoms/Button.vue'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z } from 'zod'

const { t } = useI18n()

const schema = toTypedSchema(
  z.object({
    name: z
      .string()
      .min(2, { message: "Merci d'indiquer ton nom" })
      .max(80, { message: 'Nom trop long' }),
    email: z
      .string()
      .min(1, { message: 'Email requis' })
      .email({ message: 'Email invalide' }),
    message: z
      .string()
      .min(10, { message: 'Message trop court (min 10 caractères)' })
      .max(2000, { message: 'Message trop long' })
  })
)

const submitSuccess = ref(false)
const submitError = ref<string | null>(null)

const { errors, isSubmitting, handleSubmit, defineField, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    name: '',
    email: '',
    message: ''
  }
})

const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')
const [message, messageAttrs] = defineField('message')

const onSubmit = handleSubmit(async (values) => {
  submitSuccess.value = false
  submitError.value = null

  try {
    console.info('Contact form submit:', values)
    submitSuccess.value = true
    resetForm()
  } catch (error) {
    submitError.value =
      (error as Error)?.message || t('contact.form.error') || "Une erreur est survenue pendant l'envoi"
  }
})
</script>
