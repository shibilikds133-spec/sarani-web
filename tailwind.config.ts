import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-noto-malayalam)', 'system-ui', 'sans-serif'],
        suparna: ['var(--font-suparna)', 'sans-serif'],
      },
      colors: {
        sarani: {
          ink: '#1f2933',
          leaf: '#22685f',
          gold: '#b88a2f',
          paper: '#faf7f0',
          line: '#ded8cb',
        },
      },
    },
  },
  plugins: [],
}

export default config
