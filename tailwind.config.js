/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090b',
        primary: '#a78bfa',
        tertiary: '#34d399',
        surface: '#0c0c0f',
        'surface-variant': '#18181b',
        'surface-container': '#121215',
        'outline-variant': '#27272a',
        'on-surface': '#fafafa',
        'on-surface-variant': '#a1a1aa',
        success: '#34d399', 
        error: '#ef4444',
      },
      fontFamily: {
        geist: ['Geist', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      }
    },
  },
  plugins: [],
}
