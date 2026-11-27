<template>
  <AppLayout>
    <article v-if="experience" class="card">
      <header>
        <h1 class="text-2xl font-bold text-white">{{ experience.position }}</h1>
        <div class="text-slate-400 mt-1">{{ experience.company }} · {{ experience.location }}</div>
        <div class="text-slate-400 text-sm mt-1">{{ experience.employment_type }} · {{ experience.date_range }}</div>
      </header>

      <div class="mt-6 text-slate-300">
        <p>{{ experience.description }}</p>

        <template v-if="experience.highlights && experience.highlights.length">
          <h3 class="mt-4 text-slate-100">Highlights</h3>
          <ul class="list-disc list-inside mt-2 text-slate-300">
            <li v-for="(h, i) in experience.highlights" :key="i">{{ h.highlight || h }}</li>
          </ul>
        </template>

        <template v-if="experience.tech_stack && experience.tech_stack.length">
          <h3 class="mt-4 text-slate-100">Tech stack</h3>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="(t, i) in experience.tech_stack"
              :key="i"
              class="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300"
            >{{ t.tech || t.name || t }}</span>
          </div>
        </template>
      </div>
    </article>

    <div v-else class="card text-center py-12">
      <h1 class="text-2xl font-bold text-white">Experience Not Found</h1>
      <p class="text-slate-400 mt-2">The requested experience could not be found.</p>
      <RouterLink to="/experiences" class="inline-block mt-4 text-accent hover:text-white">← Back to Experiences</RouterLink>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { experiences } from '@/data/experiences'
import { useSeo } from '@/composables/useSeo'

const route = useRoute()
const experience = computed(() =>
  experiences.find((item) => String(item.id) === String(route.params.id))
)

useSeo(() => ({
  title: experience.value ? `${experience.value.position} — ${experience.value.company}` : 'Experience Not Found',
  description: experience.value?.description,
  path: `/experiences/${route.params.id}`,
  noindex: !experience.value,
}))
</script>
