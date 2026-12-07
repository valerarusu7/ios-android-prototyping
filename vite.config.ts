import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Framework7's lite bundle is ~830 kB minified by itself and only loads inside the phone iframes.
const FRAMEWORK7_CHUNK_KB = 900

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  css: { devSourcemap: true },
  // Pre-bundle everything up front: the demos load lazily, so discovering a dependency
  // mid-session would make Vite re-bundle and reload the page.
  optimizeDeps: {
    include: ['dom7', 'framework7/lite-bundle', 'framework7-react'],
  },
  build: {
    // No production sourcemaps: Vite's CSS plugin emits maps it flags as possibly incorrect
    // (SOURCEMAP_BROKEN). Dev keeps full sourcemaps.
    sourcemap: false,
    chunkSizeWarningLimit: FRAMEWORK7_CHUNK_KB,
    rolldownOptions: {
      // A build warning is a bug: fail the build instead of scrolling past it.
      onwarn(warning) {
        throw new Error(`Build warning treated as error: ${warning.message}`)
      },
    },
  },
})
