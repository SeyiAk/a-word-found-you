import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { christmasPage } from './src/christmas/page.ts'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // VITE_SANTA_EXPERIENCE=true builds the Christmas edition (see src/experience.ts).
  // loadEnv also picks it up from the shell and from .env.local.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const christmas = env.VITE_SANTA_EXPERIENCE === 'true'

  return {
    plugins: [react(), christmas && [christmasHtml(), pruneUnusedImages()]],
  }
})

/**
 * Christmas edition's index.html: title, description and theme-color (so
 * shared links preview correctly), data-edition on <html> (so the right
 * background shows before React loads), its two extra fonts (Caveat for the
 * handwritten note, Lora for the Scripture) and the Christmas stylesheet.
 * The standard edition's index.html is left exactly as it is.
 */
function christmasHtml(): Plugin {
  const replacements: [RegExp, string][] = [
    [/<html lang="en">/, '<html lang="en" data-edition="christmas">'],
    [/(family=Manrope:wght@[\d;]+)&display=swap/, `$1&${christmasPage.fonts}&display=swap`],
    [/<meta name="theme-color" content="[^"]*" \/>/, `<meta name="theme-color" content="${christmasPage.themeColor}" />`],
    [/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escape(christmasPage.description)}" />`],
    [/<title>[^<]*<\/title>/, `<title>${escape(christmasPage.title)}</title>`],
    [/<\/head>/, `  <link rel="stylesheet" href="${christmasPage.stylesheet}" />\n  </head>`],
  ]

  return {
    name: 'christmas-edition-html',
    transformIndexHtml: {
      // Before Vite's own HTML processing, so the stylesheet is bundled
      order: 'pre',
      handler(html) {
        for (const [pattern, value] of replacements) {
          if (!pattern.test(html)) throw new Error(`Christmas edition: index.html no longer matches ${pattern}`)
          html = html.replace(pattern, value)
        }
        return html
      },
    },
  }
}

/**
 * Vite writes every imported image to dist/, even when tree-shaking has
 * dropped the only code that used it. In the Christmas build that leaves
 * the standard edition's smoke wave behind, so drop images that no
 * script, stylesheet or page refers to.
 */
function pruneUnusedImages(): Plugin {
  return {
    name: 'christmas-edition-prune-images',
    enforce: 'post',
    generateBundle(_, bundle) {
      if (!bundle['index.html']) return
      const texts = Object.values(bundle).map((file) =>
        file.type === 'chunk' ? file.code : typeof file.source === 'string' ? file.source : '',
      )
      for (const [fileName, file] of Object.entries(bundle)) {
        if (file.type !== 'asset' || !/\.(png|jpe?g|gif|webp|avif|svg)$/i.test(fileName)) continue
        const name = fileName.slice(fileName.lastIndexOf('/') + 1)
        if (!texts.some((text) => text.includes(name))) delete bundle[fileName]
      }
    },
  }
}

function escape(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}
