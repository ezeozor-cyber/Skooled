import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#534AB7',
          teal: '#1D9E75',
          coral: '#D85A30',
          amber: '#EF9F27',
          danger: '#E24B4A',
          blue: '#185FA5',
          'bg-primary': '#FFFFFF',
          'bg-secondary': '#F8F7FF',
          'text-primary': '#1A1A2E',
          'text-secondary': '#6B6B8A',
          border: 'rgba(83, 74, 183, 0.15)',
        },
        portal: {
          parent: '#534AB7',
          teacher: '#1D9E75',
          student: '#D85A30',
          management: '#185FA5',
        }
      },
      fontFamily: {
        display: ['"DM Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        input: '10px',
        btn: '10px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(83,74,183,0.08), 0 4px 12px rgba(83,74,183,0.06)',
        'card-hover': '0 4px 12px rgba(83,74,183,0.15), 0 12px 32px rgba(83,74,183,0.10)',
        modal: '0 20px 60px rgba(83,74,183,0.20)',
      },
      keyframes: {
        pulse_brand: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(83,74,183,0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(83,74,183,0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      },
      animation: {
        'pulse-brand': 'pulse_brand 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        shimmer: 'shimmer 1.5s linear infinite',
        'slide-up': 'slide-up 0.3s ease-out',
      },
      backgroundImage: {
        shimmer: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
      }
    },
  },
  plugins: [],
};

export default config;
