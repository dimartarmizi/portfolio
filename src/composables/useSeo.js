import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { settings } from '@/data/settings'

/**
 * Configure per-page SEO meta tags, Open Graph, Twitter Card, and canonical URL.
 */
export function useSeo(options = {}) {
  const siteUrl = (settings.site_url || 'https://tarmizi.id').replace(/\/+$/, '')

  useHead(
    computed(() => {
      const opts = typeof options === 'function' ? options() : options
      const title = opts.title
        ? `${opts.title} — ${settings.owner_name}`
        : `${settings.owner_name} — ${settings.headline}`
      const description = opts.description || settings.description || ''
      const path = opts.path || '/'
      const canonical = `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
      const rawImage = opts.image || settings.profile_picture || ''
      const image = rawImage
        ? rawImage.startsWith('http')
          ? rawImage
          : `${siteUrl}${rawImage}`
        : ''
      const type = opts.type || 'website'

      const meta = [
        { name: 'description', content: description },
        { name: 'robots', content: opts.noindex ? 'noindex, nofollow' : 'index, follow' },
        { property: 'og:site_name', content: settings.owner_name },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: type },
        { property: 'og:url', content: canonical },
        { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ]

      if (image) {
        meta.push({ property: 'og:image', content: image })
        meta.push({ name: 'twitter:image', content: image })
      }

      return {
        title,
        meta,
        link: [{ rel: 'canonical', href: canonical }],
      }
    })
  )
}
