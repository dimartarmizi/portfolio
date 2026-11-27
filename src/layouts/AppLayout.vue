<template>
  <div class="antialiased text-slate-100 relative z-10 min-h-screen flex flex-col">
    <div class="mouse-gradient" aria-hidden="true">
      <div class="g g1"></div>
    </div>

    <header class="py-8">
      <div class="container grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-4 flex items-center justify-between">
          <div>
            <RouterLink to="/" class="text-2xl font-bold tracking-tight">{{ ownerName }}</RouterLink>
            <div class="text-slate-400 mt-1">{{ headline }}</div>
          </div>
          <button
            @click="mobileOpen = !mobileOpen"
            id="mobile-menu-button"
            type="button"
            aria-label="Toggle navigation menu"
            class="lg:hidden text-slate-300 hover:text-white focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <nav id="desktop-menu" class="lg:col-span-8 text-right hidden lg:block">
          <RouterLink to="/" class="text-slate-300 hover:text-white mx-3" :class="{ 'text-white': isActive('/') }">Home</RouterLink>
          <RouterLink to="/experiences" class="text-slate-300 hover:text-white mx-3" :class="{ 'text-white': isActive('/experiences') }">Experience</RouterLink>
          <RouterLink to="/projects" class="text-slate-300 hover:text-white mx-3" :class="{ 'text-white': isActive('/projects') }">Projects</RouterLink>
          <RouterLink v-if="showBlog" to="/blogs" class="text-slate-300 hover:text-white mx-3" :class="{ 'text-white': isActive('/blogs') }">Blog</RouterLink>
        </nav>

        <nav
          id="mobile-menu"
          :class="['lg:hidden', mobileOpen ? '' : 'hidden', 'flex', 'flex-col', 'text-center', 'bg-panel', 'p-4', 'rounded-md', 'gap-4', 'card']"
        >
          <RouterLink to="/" class="text-slate-300 hover:text-white">Home</RouterLink>
          <RouterLink to="/experiences" class="text-slate-300 hover:text-white">Experience</RouterLink>
          <RouterLink to="/projects" class="text-slate-300 hover:text-white">Projects</RouterLink>
          <RouterLink v-if="showBlog" to="/blogs" class="text-slate-300 hover:text-white">Blog</RouterLink>
        </nav>
      </div>
    </header>

    <main>
      <div class="container">
        <slot />
      </div>
    </main>

    <footer class="py-8 text-center text-slate-500 text-sm">
      <div class="container">{{ footer }}</div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { settings } from '@/data/settings'

const route = useRoute()
const mobileOpen = ref(false)

const ownerName = settings.owner_name || 'Dimar Tarmizi'
const headline = settings.headline || ''
const showBlog = !!settings.show_blog
const footer = settings.footer || ''

watch(
  () => route.path,
  () => {
    mobileOpen.value = false
  }
)

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

let mouseHandler = null
onMounted(() => {
  const root = document.documentElement
  const onMove = (e) => {
    const x = e.clientX || (e.touches && e.touches[0] && e.touches[0].clientX) || 0
    const y = e.clientY || (e.touches && e.touches[0] && e.touches[0].clientY) || 0
    root.style.setProperty('--mx1', `${x}px`)
    root.style.setProperty('--my1', `${y}px`)
    root.style.setProperty('--mx2', `${x * 0.6}px`)
    root.style.setProperty('--my2', `${y * 0.6}px`)
  }
  mouseHandler = onMove
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('touchmove', onMove, { passive: true })
})

onBeforeUnmount(() => {
  if (!mouseHandler) return
  window.removeEventListener('mousemove', mouseHandler)
  window.removeEventListener('touchmove', mouseHandler)
})
</script>

<style>
.container {
  max-width: 78rem;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

.card {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01));
  border: 1px solid rgba(255, 255, 255, 0.03);
  padding: 1.25rem;
  border-radius: 0.75rem;
}

main {
  flex: 1;
}

.mouse-gradient {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.mouse-gradient .g {
  position: absolute;
  left: var(--mx1, 50%);
  top: var(--my1, 50%);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  filter: blur(80px);
  will-change: transform, left, top;
  transition: transform 160ms linear;
}

.mouse-gradient .g1 {
  width: 700px;
  height: 700px;
  background: radial-gradient(
    circle at center,
    rgba(19, 247, 211, 0.18) 0%,
    rgba(19, 247, 211, 0.06) 30%,
    rgba(19, 247, 211, 0.02) 50%,
    transparent 70%
  );
  mix-blend-mode: screen;
  opacity: 0.9;
}

@media (prefers-reduced-motion: reduce) {
  .mouse-gradient {
    display: none !important;
  }
}
</style>
