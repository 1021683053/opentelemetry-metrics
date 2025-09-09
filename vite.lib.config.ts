import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import path from 'path' 

// https://vite.dev/config/
export default defineConfig({
  plugins: [dts({
    rollupTypes: true, 
    tsconfigPath: path.resolve(__dirname, 'tsconfig.app.json'),
    outDir: 'lib/types'
  })],
  build: {
    lib: {
      name: 'opentelemetry-metrics',
      entry: ['src/index.ts'],
      fileName: (format) => `lib.${format}.js`,
    },
    outDir: 'lib',
    copyPublicDir: false,
  },
})