/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#103058",
        brandBlue: "#0F6CFB",
        loginBg: "#EAF2FF",
        pillBg: "#F4F7FD",
        pillBorder: "#E2E8F0",
        ctaYellow: "#FFB902",
        videoBlue1: "#0E1E34",
        videoBlue2: "#11467E",
      },
      fontFamily: {
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}