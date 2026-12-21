import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` → normal optimized multi-file build (deploy this).
// `SINGLE=1 npm run build` → one self-contained index.html (handy for previews).
export default defineConfig({
  plugins: [react(), tailwindcss(), ...(process.env.SINGLE ? [viteSingleFile()] : [])],
  build: {
    outDir: process.env.SINGLE ? 'dist-single' : 'dist',
    target: 'es2020',
    cssMinify: true,
    chunkSizeWarningLimit: 600, // main bundle ~500 kB (React, Framer Motion); Supabase loads separately
  },
})
