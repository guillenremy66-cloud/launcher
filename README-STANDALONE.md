# 🎮 Blackwars52 Launcher - Version Autonome

![Blackwars52 Logo](https://images.unsplash.com/photo-1698082683621-5e9abb5b4e8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=100)

## 📋 Description

Launcher autonome premium pour **Blackwars52**, serveur privé World of Warcraft Wrath of the Lich King. Interface moderne et responsive avec l'identité visuelle Blackwars52 (bleus glacés + ors chaleureux).

## ✨ Fonctionnalités

- 🎨 **Design Premium** - Interface WotLK avec ambiance taverne
- 📱 **100% Responsive** - Desktop, tablet, mobile
- ⚡ **Performance Optimisée** - GPU accelerated, animations fluides
- 🔧 **Totalement Autonome** - Aucune dépendance externe au site
- 🎯 **Prêt à l'emploi** - Plug & play dans n'importe quel projet React
- 🏆 **Classements PvP** - Système complet de rankings avec filtres et recherche

## 🚀 Installation Rapide

### 1. Copier les fichiers
```bash
# Copier le dossier launcher dans votre projet
cp -r launcher/ votre-projet/src/components/
```

### 2. Installer les dépendances
```bash
npm install react react-dom lucide-react
npm install @radix-ui/react-dropdown-menu @radix-ui/react-progress @radix-ui/react-slot
npm install class-variance-authority clsx tailwind-merge
npm install tailwindcss autoprefixer postcss
```

### 3. Utilisation
```tsx
import LauncherStandalone from './components/launcher/LauncherStandalone'

function App() {
  const [showLauncher, setShowLauncher] = useState(false)

  return (
    <div>
      <button onClick={() => setShowLauncher(true)}>
        Ouvrir le Launcher
      </button>
      
      {showLauncher && (
        <LauncherStandalone 
          onClose={() => setShowLauncher(false)}
          onNavigate={(view) => console.log('Navigation:', view)}
        />
      )}
    </div>
  )
}
```

## 📦 Structure des fichiers

```
launcher/
├── LauncherStandalone.tsx    # Composant principal autonome
├── standalone-styles.css     # Styles CSS autonomes
├── package-standalone.json   # Dépendances
├── README-STANDALONE.md      # Cette documentation
├── ui/                       # Composants UI autonomes
│   ├── badge.tsx
│   ├── button.tsx
│   ├── card.tsx
│   ├── dropdown-menu.tsx
│   ├── progress.tsx
│   └── utils.ts
└── assets/                   # Images (à remplacer)
    └── placeholder-images.md
```

## 🎨 Personnalisation

### Couleurs Blackwars52
Les variables CSS sont intégrées dans `standalone-styles.css` :

```css
:root {
  --bw-bg: #0A0A0A;        /* Fond principal */
  --bw-surface: #111318;    /* Surfaces */
  --bw-gold: #D4AF37;       /* Or principal */
  --bw-blue: #4CC9F0;       /* Bleu glacé */
  --bw-ice: #A8D8FF;        /* Glace */
  --bw-amber: #E8B66A;      /* Ambre */
  --bw-success: #22C55E;    /* Succès */
  /* ... */
}
```

### Images
Remplacez les URLs dans `LauncherStandalone.tsx` :

```tsx
// Remplacez ces URLs par vos vraies images
const logoBlackwars52 = "votre-logo-100x100.png"
const icoBlackwars52 = "votre-icone-64x64.png"
const mainLogoBlackwars52 = "votre-logo-principal-400x100.png"
```

## 📱 Responsive

Le launcher s'adapte automatiquement :

- **Desktop** (>1024px) : Taille complète 1700x1200px
- **Tablet** (769-1024px) : 95% viewport avec sidebar réduite
- **Mobile** (<768px) : Plein écran avec optimisations
- **Mobile paysage** : Hauteur optimisée

## ⚡ Performance

### Optimisations intégrées :
- **GPU Acceleration** avec `launcher-gpu-accelerated`
- **Reduced Motion** support pour l'accessibilité
- **Touch Device** optimizations (pas de hover)
- **Animation** simplification sur mobile
- **Blur effects** réduits sur petits écrans

## 🔧 Configuration Tailwind

Si vous utilisez Tailwind CSS, ajoutez dans votre `tailwind.config.js` :

```js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/components/launcher/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'bw-bg': '#0A0A0A',
        'bw-surface': '#111318',
        'bw-gold': '#D4AF37',
        'bw-blue': '#4CC9F0',
        // ... autres couleurs Blackwars52
      }
    }
  }
}
```

## 🎮 Fonctionnalités du Launcher

### Interface Principale
- ⏰ **Horloge temps réel**
- 📊 **Statut serveur en direct**
- 👤 **Profil utilisateur avec dropdown**
- 📈 **Statistiques serveur (population, latence, uptime)**
- 📰 **Fil d'actualités interactif**

### Actions Disponibles
- ▶️ **Bouton JOUER** avec simulation de téléchargement
- ⚙️ **Paramètres** launcher
- 🌐 **Lien vers site web**
- 🏆 **Classements PvP** complets
- 👥 **Lien Discord**
- 🔄 **Actualisation**
- 🔊 **Volume**

### États Dynamiques
- ✅ **Prêt à jouer** - Bouton or/ambre
- ⬇️ **Téléchargement** - Bouton bleu avec progress bar
- 🔄 **Mise à jour** - Barre de progression animée

### 🏆 Système PvP Rankings
- 📋 **Tableau complet** avec rang, joueur, classe, rating
- 🔍 **Recherche avancée** par nom/guilde
- 🎯 **Filtres par classe** (toutes les classes WoW)
- 📊 **Tri dynamique** (rating, taux victoire, victoires)
- 📄 **Pagination** fluide
- 🎨 **Design WotLK** authentique avec couleurs de classe
- 📱 **Mobile responsive** avec optimisations
- ⚡ **Animations fluides** et micro-interactions
- 🏅 **Badges de rang** (Gladiator, Duelist, Rival, etc.)
- 👥 **Statut en ligne** temps réel
- 📈 **Statistiques globales** serveur

## 🛠️ Développement

### Mode développement
```bash
npm run dev
```

### Build production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## 📞 Support

- 🌐 **Site web** : [blackwars52.fr](https://blackwars52.fr)
- 💬 **Discord** : [discord.gg/blackwars52](https://discord.gg/blackwars52)
- 📧 **Email** : support@blackwars52.fr

## 📄 Licence

MIT License - Libre d'utilisation et modification

---

## 🎯 Ready to Deploy !

Le launcher est **100% autonome** et prêt à être intégré dans n'importe quel projet React/Next.js/Vite. Aucune dépendance externe au site principal ! 🚀

**Powered by Blackwars52 - WotLK Server** ⚔️❄️