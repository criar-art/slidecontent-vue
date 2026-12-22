import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [cssInjectedByJsPlugin(), vue()],
  // public/ holds the demo images, not package files
  publicDir: false,
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/main-slidecontent.js'),
      name: 'SlideContentVue',
      // the proper extensions will be added
      fileName: 'slidecontent-vue',
    },
    rollupOptions: {
      // vue is provided by the app (peerDependency) and must not be bundled
      external: ['vue'],
      output: {
        exports: 'named',
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
})
