/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F6',
        surface: '#FFFFFF',
        'surface-muted': '#F3F1EC',
        'surface-subtle': '#EAE7E0',
        ink: '#18181B',
        stone: '#57534E',
        'stone-light': '#78716C',
        border: '#E7E5E4',
        'border-strong': '#D6D3D1',
        accent: {
          DEFAULT: '#7C2D12',
          hover: '#9A3412',
          soft: '#F5EAE5',
          ink: '#5E1700',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xs: '2px',
        sm: '4px',
        md: '6px',
      },
      boxShadow: {
        drawer: '0 20px 40px -15px rgba(24, 24, 27, 0.14)',
        card: '0 1px 2px rgba(24, 24, 27, 0.04)',
      },
    },
  },
  plugins: [],
};
