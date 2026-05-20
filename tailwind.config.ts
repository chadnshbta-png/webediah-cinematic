import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#050505',
        bg2: '#0B0F17',
        neon: '#00D1FF',
        purple: '#7A5CFF',
        cyan: '#6EF7FF',
        'off-white': '#F5F7FA',
        muted: '#9CA3AF',
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grad-brand': 'linear-gradient(135deg, #7A5CFF, #00D1FF)',
        'grad-brand-r': 'linear-gradient(135deg, #00D1FF, #7A5CFF)',
        'grad-cyan': 'linear-gradient(135deg, #00D1FF, #6EF7FF)',
        'grad-text': 'linear-gradient(135deg, #00D1FF 0%, #7A5CFF 55%, #6EF7FF 100%)',
      },
      boxShadow: {
        neon: '0 0 20px rgba(0,209,255,0.3), 0 0 40px rgba(0,209,255,0.1)',
        'neon-lg': '0 0 40px rgba(0,209,255,0.4), 0 0 80px rgba(0,209,255,0.15)',
        purple: '0 0 20px rgba(122,92,255,0.3), 0 0 40px rgba(122,92,255,0.1)',
        'glass': '0 24px 60px rgba(0,0,0,0.4)',
      },
      animation: {
        'float-1': 'float1 6s ease-in-out infinite',
        'float-2': 'float2 7s ease-in-out infinite',
        'float-3': 'float3 5.5s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease infinite',
        'marquee': 'marquee 28s linear infinite',
        'border-spin': 'borderSpin 3s linear infinite',
        'scroll-pipe': 'scrollPipe 2s ease infinite',
      },
      keyframes: {
        float1: {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-18px) rotate(-2deg)' },
        },
        float2: {
          '0%, 100%': { transform: 'translateY(0) rotate(3deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        float3: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%': { transform: 'translateY(-12px) rotate(-1deg)' },
        },
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0,209,255,0.6)' },
          '50%': { boxShadow: '0 0 0 5px rgba(0,209,255,0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        borderSpin: {
          to: { '--border-angle': '360deg' } as Record<string, string>,
        },
        scrollPipe: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
