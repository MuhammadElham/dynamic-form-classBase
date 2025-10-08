// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'

// export default defineConfig({
//   plugins: [
//     tailwindcss(),
//   ],
// })

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'  // ✅ Ye import add karo
import path from 'path'  // ✅ Ye import add karo

export default defineConfig({
  plugins: [
    react(),  // ✅ React plugin add karo
    tailwindcss(),
  ],
  // ✅ Ye resolve section add karo
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})