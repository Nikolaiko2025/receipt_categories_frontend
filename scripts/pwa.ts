import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import type { Plugin } from 'vite'

const icons = [192, 512].map((size) => ({
  src: `receipt-${size}.png`,
  sizes: `${size}x${size}`,
  type: 'image/png',
}))

export function receiptCategoriesPwa(): Plugin {
  let base: string

  return {
    name: 'receipt-categories-pwa',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml() {
      return [
        { tag: 'link', attrs: { rel: 'manifest', href: `${base}manifest.webmanifest` } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${base}${icons[0].src}` } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#FFFFFF' } },
      ]
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const manifest = JSON.stringify({
          name: 'Категории квитанций',
          short_name: 'Квитанции',
          lang: 'ru',
          start_url: './',
          scope: './',
          display: 'standalone',
          background_color: '#FFFFFF',
          theme_color: '#FFFFFF',
          icons,
        }, null, 2)

        const publicFiles = ['DefaultImage.jpg', 'DefaultVideo.mp4', 'favicon.svg', ...icons.map(({ src }) => src)]
        const assets = ['index.html', 'manifest.webmanifest', ...Object.keys(bundle).filter((file) => file.startsWith('assets/')), ...publicFiles]
        const worker = readFileSync('scripts/pwa-worker.js', 'utf8')
        const hash = createHash('sha256').update(worker).update(manifest).update(base).update(assets.join('\n'))
        const index = bundle['index.html']
        if (index?.type === 'asset') hash.update(index.source)
        for (const file of publicFiles) hash.update(readFileSync(`public/${file}`))

        this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: manifest })
        this.emitFile({
          type: 'asset',
          fileName: 'sw.js',
          source: worker
            .replace('"__PRECACHE_FILES__"', JSON.stringify(assets))
            .replace('__CACHE_VERSION__', hash.digest('hex').slice(0, 16)),
        })
      },
    },
  }
}
