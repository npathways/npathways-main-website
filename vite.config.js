import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Auto-sync uploaded storyboard asset into public and src/assets
const uploadedMedia = 'C:/Users/rajiv/.gemini/antigravity/brain/d667dd78-c829-45bd-bfeb-3e35ea27b90e/.user_uploaded/media_1794418339033_3771e74d.jpg'
try {
  if (fs.existsSync(uploadedMedia)) {
    const publicDest = path.resolve('public', 'storyboard.jpg')
    fs.mkdirSync('public', { recursive: true })
    fs.copyFileSync(uploadedMedia, publicDest)

    const assetsDest = path.resolve('src', 'assets', 'storyboard.jpg')
    fs.mkdirSync(path.resolve('src', 'assets'), { recursive: true })
    fs.copyFileSync(uploadedMedia, assetsDest)
  }
} catch (err) {
  console.warn('Storyboard asset copy note:', err)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
      }
    }
  }
})
