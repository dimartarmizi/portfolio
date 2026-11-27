<template>
  <AppLayout>
    <div class="card text-center py-16">
      <h1 class="text-3xl font-bold text-white">404 — Page Not Found</h1>
      <p class="text-slate-400 mt-2">The page you are looking for does not exist.</p>
      <RouterLink to="/" class="inline-block mt-6 text-accent hover:text-white">← Back to Home</RouterLink>
    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import { useSeo } from '@/composables/useSeo'

useSeo({
  title: 'Page Not Found',
  path: '/404',
  noindex: true,
})
</script>
