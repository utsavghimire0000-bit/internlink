/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4F46E5',
          light: '#6366F1',
          dark: '#4338CA'
        },
        accent: {
          DEFAULT: '#06B6D4',
          light: '#22D3EE'
        },
        violet: {
          DEFAULT: '#8B5CF6'
        },
        bg: '#F8FAFC',
        ink: '#0F172A'
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(15, 23, 42, 0.08)',
        card: '0 2px 12px -2px rgba(79, 70, 229, 0.12)'
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #4F46E5 0%, #8B5CF6 50%, #06B6D4 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(79,70,229,0.08) 0%, rgba(139,92,246,0.08) 50%, rgba(6,182,212,0.08) 100%)'
      }
    }
  },
  plugins: []
}
