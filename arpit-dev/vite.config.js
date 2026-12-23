import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-core',
              test: /node_modules[\\/]three[\\/]/,
            },
            {
              name: 'react-three',
              test: /node_modules[\\/]@react-three[\\/]/,
            },
            {
              name: 'gsap',
              test: /node_modules[\\/]gsap[\\/]/,
            },
          ],
        },
      },
    },
  },
})
