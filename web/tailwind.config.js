/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#060809',
        panel: '#0B0F11',
        raise: '#10161A',
        line: '#1B2429',
        ink: '#E8F1F2',
        mute: '#8CA3AB',
        dim: '#4E636B',
        volt: '#00E5C7',
        amberglow: '#FFB454',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
