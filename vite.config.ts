import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Configuration Vite pour le launcher autonome
export default defineConfig({
  plugins: [react()],
  
  // Configuration pour utilisation autonome
  build: {
    lib: {
      entry: path.resolve(__dirname, 'LauncherStandalone.tsx'),
      name: 'Blackwars52Launcher',
      fileName: (format) => `blackwars52-launcher.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    },
    sourcemap: true,
    minify: 'terser',
    target: 'es2020'
  },
  
  // Optimisation des dépendances
  optimizeDeps: {
    include: [
      'react', 
      'react-dom', 
      'lucide-react',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-progress'
    ]
  },
  
  // Configuration de résolution
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
      '@/ui': path.resolve(__dirname, './ui'),
      '@/assets': path.resolve(__dirname, './assets')
    }
  },
  
  // Configuration CSS
  css: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer')
      ]
    },
    preprocessorOptions: {
      scss: {
        additionalData: `@import "./standalone-styles.css";`
      }
    }
  },
  
  // Configuration du serveur de dev
  server: {
    port: 3001,
    host: true,
    open: false
  },
  
  // Performance et cache
  define: {
    __LAUNCHER_VERSION__: JSON.stringify('1.0.0'),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString())
  }
})