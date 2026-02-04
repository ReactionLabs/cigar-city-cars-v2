import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tobacco: {
          50: '#faf8f5',
          100: '#f2ede4',
          200: '#e4d9c8',
          300: '#d3c0a5',
          400: '#bfa07d',
          500: '#a78660',
          600: '#8b6a4a',
          700: '#73563f',
          800: '#5f4737',
          900: '#4a3a2e',
          950: '#2d221b',
        },
        cream: {
          50: '#fdfcfa',
          100: '#faf7f0',
          200: '#f5f0e3',
          300: '#ebe3cd',
          400: '#ddd0b0',
          500: '#c9b68e',
          600: '#b59b6d',
          700: '#9a7f55',
          800: '#7e6747',
          900: '#67543c',
          950: '#372c1f',
        },
        gold: {
          50: '#fdfaec',
          100: '#faf2ca',
          200: '#f5e391',
          300: '#efd058',
          400: '#e9bc30',
          500: '#d9a01e',
          600: '#ba7a17',
          700: '#9a5917',
          800: '#7f461a',
          900: '#693a1a',
          950: '#3c1d0a',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
