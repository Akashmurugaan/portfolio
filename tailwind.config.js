/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        bg: '#f0f2f5',
        surface: '#ffffff',
        border: '#d1d5db',
        comment: '#6a9955',
        keyword: '#0000ff',
        string: '#a31515',
        func: '#795e26',
        type: '#267f99',
        number: '#098658',
        operator: '#000000',
        variable: '#001080',
        bracket: '#0431fa',
        accent: '#0066cc',
        accentLight: '#e8f0fe',
        lineNum: '#999999',
        terminal: '#1e1e1e',
        terminalGreen: '#4ec9b0',
        terminalBlue: '#9cdcfe',
        terminalYellow: '#dcdcaa',
        terminalPurple: '#c586c0',
        terminalOrange: '#ce9178',
        dark: '#1e1e1e',
        darkSurface: '#252526',
        darkBorder: '#3c3c3c',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        fadeIn: 'fadeIn 0.5s ease forwards',
        slideUp: 'slideUp 0.6s ease forwards',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        glow: {
          from: { boxShadow: '0 0 5px #0066cc33' },
          to: { boxShadow: '0 0 20px #0066cc55' },
        },
      },
    },
  },
  plugins: [],
};
