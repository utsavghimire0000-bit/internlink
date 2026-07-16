import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for InternLink
//
// IMPORTANT for GitHub Pages: set `base` to "/<your-repo-name>/"
// (with leading and trailing slashes) so built asset links resolve
// correctly at https://<username>.github.io/<repo-name>/
// If you are NOT deploying to GitHub Pages (e.g. Netlify/Vercel), leave base as '/'.
export default defineConfig({
  base: '/internlink/',
  plugins: [react()],
  server: {
    port: 5173,
    open: false
  }
})
