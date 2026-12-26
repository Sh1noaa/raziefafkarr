import { createHash } from 'node:crypto'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function sriSha384Plugin() {
  return {
    name: 'vite-sri-sha384',
    enforce: 'post',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx?.bundle
        if (!bundle) return html

        const hashForUrl = (rawUrl) => {
          const key = rawUrl.replace(/^\/+/, '')
          const item = bundle[key]
          if (!item) return null
          const content = item.type === 'chunk' ? item.code : item.source
          if (content == null) return null
          const buf =
            typeof content === 'string' ? Buffer.from(content, 'utf8') : Buffer.from(content)
          return `sha384-${createHash('sha384').update(buf).digest('base64')}`
        }

        const injectIntegrity = (tag, attrName) => {
          if (/\bintegrity=/.test(tag)) return tag
          const match = tag.match(new RegExp(`\\b${attrName}="(\\/assets\\/[^"]+)"`))
          if (!match) return tag
          const hash = hashForUrl(match[1])
          if (!hash) return tag
          const hasCrossOrigin = /\bcrossorigin\b/i.test(tag)
          const extra = hasCrossOrigin
            ? ` integrity="${hash}"`
            : ` integrity="${hash}" crossorigin="anonymous"`
          return tag.replace(/(\s*\/?>)$/, `${extra}$1`)
        }

        return html
          .replace(/<script\b[^>]*\bsrc="\/assets\/[^"]+"[^>]*>/g, (tag) =>
            injectIntegrity(tag, 'src')
          )
          .replace(/<link\b[^>]*>/g, (tag) => {
            if (!/\brel="(?:stylesheet|modulepreload)"/.test(tag)) return tag
            if (!/\bhref="\/assets\/[^"]+"/.test(tag)) return tag
            return injectIntegrity(tag, 'href')
          })
      },
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    sriSha384Plugin(),
  ],
  server: {
    host: '127.0.0.1',
    fs: {
      strict: true,
    },
  },
  esbuild: {
    drop: ['console', 'debugger'],
  },
  build: {
    sourcemap: false,
  },
})
