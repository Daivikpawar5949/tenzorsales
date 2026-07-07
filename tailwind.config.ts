import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        paper: '#ffffff',
        smoke: '#f5f5f5',
        line: '#d9d9d9',
        soft: '#7a7a7a'
      },
      boxShadow: {
        brutal: '10px 10px 0 #000000'
      },
      letterSpacing: {
        tightest: '-0.08em'
      }
    }
  },
  plugins: []
};

export default config;
