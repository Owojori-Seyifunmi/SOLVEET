import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/SOLVEET/',
  

  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // extracted/approximated from your screenshot
        navy: "#103058",        // headline/navy text
        brandBlue: "#0F6CFB",   // optional accent (not heavily used here)
        loginBg: "#EAF2FF",     // “Login to App” chip background
        pillBg: "#F4F7FD",      // light pill/badge background
        pillBorder: "#E2E8F0",  // subtle pill border
        ctaYellow: "#FFB902",   // CTA button fill (from image sampling)
        videoBlue1: "#0E1E34",  // video gradient (dark)
        videoBlue2: "#11467E",  // video gradient (mid)
      },
      fontFamily: {
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [
    react(),
    tailwindcss()
  ],
})
