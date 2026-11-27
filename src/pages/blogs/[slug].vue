<template>
  <AppLayout>
    <article v-if="post" class="card">
      <header>
        <h1 class="text-2xl font-bold text-white">{{ post.title }}</h1>
        <div class="text-slate-400 text-sm mt-1">Published: {{ post.published_at }}</div>
      </header>

      <figure v-if="post.cover_image_url" class="mt-4">
        <img :src="post.cover_image_url" :alt="post.title" class="w-full max-h-80 object-cover rounded" />
      </figure>

      <div class="prose prose-invert mt-6 text-slate-200" v-html="post.content"></div>
    </article>

    <div v-else class="card text-center py-12">
      <h1 class="text-2xl font-bold text-white">Post Not Found</h1>
      <p class="text-slate-400 mt-2">The requested blog post could not be found.</p>
      <RouterLink to="/blogs" class="inline-block mt-4 text-accent hover:text-white">← Back to Blog</RouterLink>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { posts } from '@/data/posts'
import { useSeo } from '@/composables/useSeo'

const route = useRoute()
const post = computed(() =>
  posts.find((item) => item.slug === route.params.slug)
)

useSeo(() => ({
  title: post.value ? post.value.title : 'Post Not Found',
  description: post.value?.short_title,
  image: post.value?.cover_image_url,
  type: 'article',
  path: `/blogs/${route.params.slug}`,
  noindex: !post.value,
}))
</script>
