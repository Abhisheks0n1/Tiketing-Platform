import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  test: {
    environment: 'node',
  },
  resolve: {
    alias: {
      '@repo/database': path.resolve(__dirname, '../../packages/database/src/index.ts')
    }
  }
})
