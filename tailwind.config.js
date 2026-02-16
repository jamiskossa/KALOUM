/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pharma: {
          green: '#4ade80',
          'green-dark': '#22c55e',
          'green-darker': '#16a34a',
          'green-light': '#86efac',
          'green-lighter': '#bbf7d0',
          lime: '#84cc16',
          'lime-light': '#a3e635',
          emerald: '#10b981',
          'emerald-dark': '#059669',
          mint: '#6ee7b7',
          'mint-light': '#a7f3d0',
          forest: '#14532d',
          teal: '#4a7c7e',
          light: '#f0fdf4',
          gray: '#667371',
          dark: '#14532d',
          primary: '#4ade80',
          primaryDark: '#22c55e',
          accent: '#84cc16',
        },
      },
      backgroundImage: {
        'gradient-logo': 'linear-gradient(135deg, #4ade80 0%, #22c55e 40%, #16a34a 70%, #84cc16 100%)',
        'gradient-cta': 'linear-gradient(to right, #4ade80, #22c55e, #10b981)',
        'gradient-hero': 'linear-gradient(to bottom right, rgba(74, 222, 128, 0.08), rgba(134, 239, 172, 0.05), transparent)',
        'gradient-nature': 'linear-gradient(135deg, #4ade80 0%, #22c55e 25%, #10b981 50%, #84cc16 75%, #a3e635 100%)',
        'gradient-fresh': 'linear-gradient(to right, #22c55e, #16a34a, #059669)',
        'gradient-soft': 'linear-gradient(135deg, #bbf7d0 0%, #86efac 50%, #4ade80 100%)',
        'gradient-emerald': 'linear-gradient(to bottom right, #10b981, #059669, #047857)',
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(74, 222, 128, 0.5), 0 0 40px rgba(34, 197, 94, 0.3)',
        'glow-lime': '0 0 25px rgba(132, 204, 22, 0.5)',
        'glow-emerald': '0 0 30px rgba(16, 185, 129, 0.6)',
        'hover-soft': '0 10px 40px rgba(74, 222, 128, 0.4), 0 5px 15px rgba(34, 197, 94, 0.3)',
        'hover-intense': '0 20px 60px rgba(16, 185, 129, 0.5), 0 10px 30px rgba(74, 222, 128, 0.4)',
        'float': '0 25px 50px rgba(74, 222, 128, 0.4), 0 15px 30px rgba(132, 204, 22, 0.3)',
      },
      animation: {
        'glow-pulse': 'glowPulse 3s ease-in-out infinite alternate',
        'shine': 'shine 6s linear infinite',
        'slideshow': 'slideshow 20s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'slide-in': 'slideIn 0.5s ease-out',
        'fade-scale': 'fadeScale 0.4s ease-out',
        'shimmer': 'shimmer 3s linear infinite',
        'morph': 'morph 8s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce': 'bounce 1s infinite',
      },
      keyframes: {
        glowPulse: {
          '0%': { boxShadow: '0 0 15px rgba(74, 222, 128, 0.4)' },
          '100%': { boxShadow: '0 0 35px rgba(132, 204, 22, 0.6)' },
        },
        shine: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        slideshow: {
          '0%, 100%': { opacity: '1' },
          '33%': { opacity: '0' },
          '66%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideIn: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeScale: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        morph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        },
      },
      borderRadius: {
        pill: '9999px',
      },
    },
  },
  plugins: [],
};
