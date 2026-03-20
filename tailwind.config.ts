import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dot-pink': '#E6007A',
        'dot-pink-dark': '#C40066',
        'dot-bg': '#0a0a0f',
        'dot-card': '#1a1a2e',
        'dot-card-hover': '#222240',
        'dot-border': '#2a2a4a',
      },
    },
  },
  plugins: [],
}

export default config
