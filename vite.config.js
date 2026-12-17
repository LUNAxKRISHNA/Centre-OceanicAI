import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Scans public/images/gallery/<category>/ and exposes the file list as
// `virtual:gallery`, so dropping a photo into a folder is all that's needed.
function galleryPlugin() {
  const id = 'virtual:gallery'
  const resolved = '\0' + id
  const root = path.resolve('public/images/gallery')
  const exts = /\.(jpe?g|png|webp|avif|gif)$/i
  const scan = () => {
    if (!fs.existsSync(root)) return []
    return fs.readdirSync(root, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .flatMap(d =>
        fs.readdirSync(path.join(root, d.name))
          .filter(f => exts.test(f))
          .sort()
          .map(f => ({ category: d.name, file: `images/gallery/${d.name}/${f}` }))
      )
  }
  return {
    name: 'coai-gallery',
    resolveId: s => (s === id ? resolved : null),
    load: s => (s === resolved ? `export default ${JSON.stringify(scan())}` : null),
    configureServer(server) {
      server.watcher.add(root)
      const reload = file => {
        if (!file.startsWith(root)) return
        const mod = server.moduleGraph.getModuleById(resolved)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reload)
      server.watcher.on('unlink', reload)
    },
  }
}

export default defineConfig({
  base: './', // relative paths so the build can live under any cvv.ac.in path
  plugins: [react(), galleryPlugin()],
})
