import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import autoprefixer from 'autoprefixer'
import tailwindcss from '@tailwindcss/postcss' // correct Tailwind PostCSS import

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          'babel-plugin-react-compiler',
          '@emotion/babel-plugin',
          'babel-plugin-macros',
        ],
      },
    }),
  ],

  css: {
    postcss: {
      plugins: [
        tailwindcss(),   // must be a function call
        autoprefixer(),
      ],
    },
  },
})
