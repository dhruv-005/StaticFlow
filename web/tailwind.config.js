/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        volt: '#00E5C7',
        void: '#060809',
        panel: '#0B0F11',
        raise: '#10161A',
        line: '#1B2429',
        ink: '#E8F1F2',
        mute: '#8CA3AB',
        dim: '#4E636B',
        amberglow: '#FFB454',
      },
      fontFamily: {
        sans: ['Space Grotesk', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
