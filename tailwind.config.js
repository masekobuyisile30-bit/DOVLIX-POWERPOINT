/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'dovix-bg': '#080c14',
        'dovix-surface': '#0e1420',
        'dovix-surface2': '#131926',
        'dovix-border': '#1e2840',
        'dovix-accent': '#2e7fff',
        'dovix-cyan': '#00d4ff',
        'dovix-text': '#e8edf5',
        'dovix-muted': '#6b7a99',
        'dovix-red': '#ef4444',
      },
    },
  },
  plugins: [],
}