<template>
  <UPage>
    <UPageHeader title="Admin Dashboard" description="Manage site and workshops" />
    <Section>
      <p>Welcome to the admin dashboard.</p>
    </Section>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['admin'] })
</script>
