import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function sriSha384Plugin() {
  let outDir = 'dist'
  return {
    name: 'vite-sri-sha384',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const indexPath = resolve(outDir, 'index.html')
      if (!existsSync(indexPath)) return

      const hashForUrl = (rawUrl) => {
        const assetPath = resolve(outDir, rawUrl.replace(/^\/+/, ''))
        if (!existsSync(assetPath)) return null
        const rawBytes = readFileSync(assetPath)
        return `sha384-${createHash('sha384').update(rawBytes).digest('base64')}`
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

      const html = readFileSync(indexPath, 'utf8')
      const updated = html
        .replace(/<script\b[^>]*\bsrc="\/assets\/[^"]+"[^>]*>/g, (tag) =>
          injectIntegrity(tag, 'src')
        )
        .replace(/<link\b[^>]*>/g, (tag) => {
          if (!/\brel="(?:stylesheet|modulepreload)"/.test(tag)) return tag
          if (!/\bhref="\/assets\/[^"]+"/.test(tag)) return tag
          return injectIntegrity(tag, 'href')
        })

      writeFileSync(indexPath, updated, 'utf8')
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
