<template>
  <AppLayout>
    <article v-if="project" class="card">
      <header class="flex items-start gap-6">
        <div class="w-28 h-28 shrink-0 bg-slate-800 rounded overflow-hidden">
          <img v-if="project.thumbnail_url" :src="project.thumbnail_url" :alt="project.title" class="w-full h-full object-cover" />
        </div>
        <div>
          <h1 class="text-2xl font-bold text-white">{{ project.title }}</h1>
          <div class="text-slate-400">{{ project.year }} · {{ project.made_at }}</div>
          <div class="mt-2">
            <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer" class="text-accent hover:text-white">Visit site</a>
          </div>
        </div>
      </header>

      <div class="mt-6 text-slate-300">
        <p v-if="project.description">{{ project.description }}</p>

        <template v-if="project.features && project.features.length">
          <h3 class="mt-4 text-slate-100">Features</h3>
          <ul class="list-disc list-inside mt-2 text-slate-300">
            <li v-for="(f, i) in project.features" :key="i">{{ f.feature || f }}</li>
          </ul>
        </template>

        <template v-if="project.technologies && project.technologies.length">
          <h3 class="mt-4 text-slate-100">Technologies</h3>
          <div class="mt-2 flex flex-wrap gap-2">
            <span
              v-for="(t, i) in project.technologies"
              :key="i"
              class="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300"
            >{{ t.name || t.tech || t }}</span>
          </div>
        </template>

        <template v-if="project.results && project.results.length">
          <h3 class="mt-4 text-slate-100">Results</h3>
          <p class="text-slate-300 mt-2">{{ project.results[0].result || project.results[0] }}</p>
        </template>

        <div v-if="project.gallery && project.gallery.length" class="mt-4">
          <h3 class="mt-4 text-slate-100">Gallery</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
            <a
              v-for="(g, i) in project.gallery"
              :key="i"
              :href="g.image || g"
              target="_blank"
              rel="noopener noreferrer"
              :title="g.caption || ''"
              class="block rounded overflow-hidden"
            >
              <div class="relative w-full" style="padding-top: 56.25%;">
                <img :src="g.image || g" :alt="g.caption || project.title" class="absolute inset-0 w-full h-full object-cover" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </article>

    <div v-else class="card text-center py-12">
      <h1 class="text-2xl font-bold text-white">Project Not Found</h1>
      <p class="text-slate-400 mt-2">The requested project could not be found.</p>
      <RouterLink to="/projects" class="inline-block mt-4 text-accent hover:text-white">← Back to Projects</RouterLink>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { projects } from '@/data/projects'
import { useSeo } from '@/composables/useSeo'

const route = useRoute()
const project = computed(() =>
  projects.find((item) => item.slug === route.params.slug)
)

useSeo(() => ({
  title: project.value ? project.value.title : 'Project Not Found',
  description: project.value?.description,
  image: project.value?.thumbnail_url,
  path: `/projects/${route.params.slug}`,
  noindex: !project.value,
}))
</script>
