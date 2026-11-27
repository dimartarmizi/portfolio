<template>
  <AppLayout>
    <h1 class="text-2xl text-slate-100 font-semibold mb-4">Latest Posts</h1>
    <div v-if="posts.length" class="space-y-4">
      <article v-for="post in posts" :key="post.id" class="card">
        <h2 class="text-lg font-semibold text-white">{{ post.title }}</h2>
        <p class="text-slate-400 mt-1">{{ post.short_title }}</p>
        <div class="mt-3 text-sm text-slate-400">Published: {{ post.published_at }}</div>
        <div class="mt-4">
          <RouterLink :to="`/blogs/${post.slug}`" class="text-accent hover:text-white">Read more →</RouterLink>
        </div>
      </article>
    </div>
    <div v-else class="card text-slate-400">
      No published posts yet.
    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import { posts } from '@/data/posts'
import { useSeo } from '@/composables/useSeo'

useSeo({
  title: 'Blog',
  description: 'Articles, engineering notes, and tutorials.',
  path: '/blogs',
})
</script>
