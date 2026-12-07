import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the build works under a GitHub Pages sub-path.
  base: './',
  build: {
    // The only chunks over Vite's 500 kB default are the Spline 3D runtime
    // (react-spline + physics, ~2 MB each). HeroSection lazy-loads them after
    // first paint, so they don't block the page; the main bundle is ~440 kB.
    chunkSizeWarningLimit: 2100,
  },
})
