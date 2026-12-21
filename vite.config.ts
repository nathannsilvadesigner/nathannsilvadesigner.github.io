import fs from 'fs'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const PHOSPHOR_CSR_DIR = path.resolve(
  import.meta.dirname,
  'node_modules/@phosphor-icons/react/dist/csr'
)

const PHOSPHOR_BARREL_RE =
  /\bimport\s*\{([^}]*)\}\s*from\s+["']@phosphor-icons\/react["'];?/g

function resolvePhosphorFileBase(importedName: string): string | null {
  const candidates = importedName.endsWith('Icon')
    ? [importedName, importedName.slice(0, -4)]
    : [importedName]

  for (const candidate of candidates) {
    if (fs.existsSync(path.join(PHOSPHOR_CSR_DIR, `${candidate}.es.js`))) {
      return candidate
    }
  }
  return null
}

/**
 * Rewrites barrel imports from `@phosphor-icons/react` into direct subpath
 * imports (`@phosphor-icons/react/<Icon>`) so Vite only transforms the icons
 * actually used instead of all ~4,796 modules in the barrel package.
 */
function phosphorSubpathPlugin(): Plugin {
  return {
    name: 'phosphor-subpath-imports',
    enforce: 'pre',
    transform(code, id) {
      if (id.includes('node_modules') || !code.includes('@phosphor-icons/react')) {
        return null
      }

      let changed = false
      const rewritten = code.replace(PHOSPHOR_BARREL_RE, (fullMatch, body: string) => {
        const specs = body
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)

        const directLines: string[] = []
        const fallbackSpecs: string[] = []

        for (const spec of specs) {
          if (spec.startsWith('type ')) {
            fallbackSpecs.push(spec)
            continue
          }
          const [importedPart] = spec.split(/\s+as\s+/)
          const importedName = importedPart.trim()
          const fileBase = resolvePhosphorFileBase(importedName)
          if (fileBase) {
            directLines.push(`import { ${spec} } from "@phosphor-icons/react/${fileBase}";`)
          } else {
            fallbackSpecs.push(spec)
          }
        }

        if (directLines.length === 0) {
          return fullMatch
        }

        changed = true
        if (fallbackSpecs.length > 0) {
          directLines.push(
            `import { ${fallbackSpecs.join(', ')} } from "@phosphor-icons/react";`
          )
        }
        return directLines.join('\n')
      })

      if (!changed) return null
      return { code: rewritten, map: null }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [phosphorSubpathPlugin(), react(), tailwindcss()],
  optimizeDeps: {
    exclude: ['@phosphor-icons/react'],
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
