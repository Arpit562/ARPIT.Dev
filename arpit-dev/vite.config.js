import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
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
              name: 'three-stdlib',
              test: /node_modules[\\/]three-stdlib[\\/]/,
            },
          ],
        },
      },
    },
  },
})
