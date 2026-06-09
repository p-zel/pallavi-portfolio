import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red:      '#DC2626',
          orange:   '#F97316',
          gold:     '#EAB308',
          green:    '#22C55E',
          bg:       '#0F1117',
          card:     '#1A1D29',
          panel:    '#13161F',
          border:   'rgba(220,38,38,0.18)',
        },
      },
      fontFamily: {
        bebas:   ['var(--font-bebas)',  'Impact', 'sans-serif'],
        outfit:  ['var(--font-outfit)', 'sans-serif'],
        dm:      ['var(--font-dm)',     'sans-serif'],
      },
      animation: {
        'pulse-slow':    'pulse 3s ease-in-out infinite',
        'float':         'float 4s ease-in-out infinite',
        'scan':          'scan 3s linear infinite',
        'glow-red':      'glow-red 2s ease-in-out infinite',
        'spin-slow':     'spin 10s linear infinite',
        'blink':         'blink 1.2s step-end infinite',
        'slide-up':      'slide-up 0.5s ease-out forwards',
      },
      keyframes: {
        float:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        scan:     { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(600%)' } },
        'glow-red':{ '0%,100%': { boxShadow: '0 0 20px rgba(220,38,38,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(220,38,38,0.6)' } },
        blink:    { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        'slide-up':{ from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      backgroundImage: {
        'warm-grid': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cpath stroke='%23DC2626' stroke-opacity='0.05' d='M40 0H0v40'/%3E%3C/g%3E%3C/svg%3E\")",
        'grad-red':    'linear-gradient(135deg, #DC2626 0%, #F97316 100%)',
        'grad-orange': 'linear-gradient(135deg, #F97316 0%, #EAB308 100%)',
        'grad-warm':   'linear-gradient(135deg, #DC2626 0%, #F97316 50%, #EAB308 100%)',
        'grad-green':  'linear-gradient(135deg, #F97316 0%, #22C55E 100%)',
      },
      boxShadow: {
        'red':    '0 0 24px rgba(220,38,38,0.25), 0 0 60px rgba(220,38,38,0.08)',
        'orange': '0 0 24px rgba(249,115,22,0.25)',
        'gold':   '0 0 24px rgba(234,179,8,0.25)',
        'card':   '0 4px 32px rgba(0,0,0,0.5)',
        'glow':   '0 0 40px rgba(220,38,38,0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
}
export default config
