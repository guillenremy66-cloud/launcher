/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./LauncherStandalone.tsx",
    "./ui/**/*.{js,ts,jsx,tsx}",
    "./**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      // Couleurs Blackwars52 autonomes
      colors: {
        'bw-bg': '#0A0A0A',
        'bw-surface': '#111318',
        'bw-ink': '#E5E7EB',
        'bw-blue': '#4CC9F0',
        'bw-ice': '#A8D8FF',
        'bw-gold': '#D4AF37',
        'bw-amber': '#E8B66A',
        'bw-success': '#22C55E',
        'bw-danger': '#EF4444',
        'bw-warning': '#F59E0B',
        'bw-flame': '#FF6B35',
        'bw-ember': '#CC4125',
        'bw-copper': '#B87333',
        'bw-bronze': '#CD7F32',
        
        // Variables compatibles shadcn
        border: "hsl(var(--border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
        },
      },
      
      // Animations spécifiques au launcher
      animation: {
        'launcher-pulse': 'launcherPulse 2s ease-in-out infinite',
        'launcher-shimmer': 'launcherShimmer 2s ease-in-out infinite',
      },
      
      // Keyframes
      keyframes: {
        launcherPulse: {
          '0%, 100%': {
            opacity: '0.6',
            transform: 'scale(1)',
          },
          '50%': {
            opacity: '0.9',
            transform: 'scale(1.05)',
          },
        },
        launcherShimmer: {
          '0%': {
            backgroundPosition: '-200% center',
          },
          '100%': {
            backgroundPosition: '200% center',
          },
        },
      },
      
      // Typographie Montserrat
      fontFamily: {
        'sans': ['Montserrat', 'ui-sans-serif', 'system-ui'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      
      // Bordures arrondies Blackwars52
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      
      // Breakpoints personnalisés pour le launcher
      screens: {
        'xs': '320px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        'launcher-sm': '480px',
        'launcher-md': '768px',
        'launcher-lg': '1024px',
        'launcher-xl': '1400px',
        'launcher-2xl': '1700px',
      },
      
      // Espacements launcher
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
      
      // Z-index pour overlay
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
        '9999': '9999',
      },
      
      // Backdrop blur variations
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        '3xl': '40px',
      },
      
      // Box shadows Blackwars52
      boxShadow: {
        'warm-glow': '0 0 20px rgba(212, 175, 55, 0.3), 0 0 40px rgba(212, 175, 55, 0.1)',
        'ice-glow': '0 0 20px rgba(168, 216, 255, 0.3), 0 0 40px rgba(168, 216, 255, 0.1)',
        'flame-glow': '0 0 15px rgba(255, 107, 53, 0.4), 0 0 30px rgba(255, 107, 53, 0.2)',
        'launcher-premium': '0 50px 100px rgba(0, 0, 0, 0.8)',
      },
    },
  },
  plugins: [
    // Plugin pour les utilitaires personnalisés
    function({ addUtilities }) {
      const newUtilities = {
        '.line-clamp-1': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '1',
        },
        '.line-clamp-2': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '2',
        },
        '.line-clamp-3': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '3',
        },
        '.launcher-gpu-accelerated': {
          'will-change': 'transform, opacity',
          'backface-visibility': 'hidden',
          'transform': 'translateZ(0)',
        },
        '.launcher-transition': {
          'transition': 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        },
        '.launcher-transition-bounce': {
          'transition': 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        },
      }
      
      addUtilities(newUtilities)
    },
  ],
  
  // Configuration pour dark mode (optionnel)
  darkMode: 'class',
  
  // Préfixes pour éviter les conflits (optionnel)
  // prefix: 'bw-',
  
  // Configuration pour la purge CSS en production
  safelist: [
    'animate-pulse',
    'animate-bounce',
    'blur-[100px]',
    'blur-[80px]',
    'blur-[60px]',
    'blur-[40px]',
    'launcher-animate-pulse',
    'warm-glow',
    'ice-glow',
    'launcher-gpu-accelerated',
    'launcher-transition',
    'launcher-transition-bounce',
    'line-clamp-1',
    'line-clamp-2',
  ],
}