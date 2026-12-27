/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The same build is hosted at two different paths: Vercel serves it from the
// domain root, GitHub Pages from /the-read-path/. Relative asset URLs work for
// both. This is only safe because routing is hash-based, so the document is
// always loaded from the site root and never from a nested path.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
