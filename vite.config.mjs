import { copyFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import { localRoutePaths } from './pages.js'

export default defineConfig({
  plugins: [{
    name: 'brandmint-static-route-entries',
    apply: 'build',
    async writeBundle({ dir }) {
      await Promise.all(localRoutePaths.map(async route => {
        const target = join(dir, route)
        await mkdir(target, { recursive: true })
        await copyFile(join(dir, 'index.html'), join(target, 'index.html'))
      }))
    }
  }]
})
