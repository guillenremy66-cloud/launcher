# 🎮 Launcher Blackwars52 - Autonome

## 📋 Description

Launcher ultra-premium style Battle.net pour Blackwars52, serveur privé World of Warcraft Wrath of the Lich King. Interface autonome avec toutes ses dépendances incluses.

## 🗂️ Structure du Dossier

```
/launcher/
├── LauncherApp.tsx          # Point d'entrée principal
├── LauncherOverlay.tsx      # Interface du launcher
├── launcher-styles.css      # Styles spécifiques
├── README.md               # Documentation
├── assets/                 # Ressources visuelles
│   ├── logo_blackwars52.png    # Logo principal (à ajouter)
│   ├── ico_blackwars52.png     # Icône (à ajouter)
│   └── placeholder-images.md   # Guide des images
└── ui/                     # Composants UI autonomes
    ├── button.tsx
    ├── card.tsx
    ├── badge.tsx
    ├── progress.tsx
    ├── dropdown-menu.tsx
    └── utils.ts
```

## 🚀 Installation & Utilisation

### 1. Intégration dans votre projet

```tsx
// Dans votre App.tsx ou composant principal
import { LauncherApp } from './launcher/LauncherApp'

function App() {
  return (
    <div>
      {/* Votre application */}
      <LauncherApp />
    </div>
  )
}
```

### 2. Contrôle programmatique

```tsx
// Le launcher expose des fonctions globales
window.blackwarsLauncher.open()    // Ouvrir le launcher
window.blackwarsLauncher.close()   // Fermer le launcher
window.blackwarsLauncher.toggle()  // Basculer l'état
```

### 3. Raccourcis clavier

- **F1** ou **Échap** : Ouvrir/fermer le launcher

## 🎨 Personnalisation

### Variables CSS

Toutes les couleurs Blackwars52 sont définies dans `launcher-styles.css` :

```css
:root {
  --bw-bg: #0A0A0A;
  --bw-surface: #111318;
  --bw-gold: #D4AF37;
  --bw-blue: #4CC9F0;
  /* ... autres couleurs */
}
```

### Images

Placez vos images dans `/launcher/assets/` :
- `logo_blackwars52.png` : Logo principal (128x128px recommandé)
- `ico_blackwars52.png` : Icône de titre (64x64px recommandé)

## 🛠️ Fonctionnalités

### ✨ Interface Premium
- Design ultra-moderne style Battle.net
- Effets de lueur et animations fluides
- Responsive avec mise à l'échelle automatique
- Thème Blackwars52 cohérent

### 👤 Gestion Utilisateur
- Profil utilisateur avec avatar et statistiques
- Menu dropdown avec options avancées
- Système de badges et statuts VIP
- Temps de session en temps réel

### 🎯 Fonctionnalités Jeu
- Bouton JOUER avec simulation téléchargement
- Statistiques serveur en temps réel
- Actualités et événements
- Liens vers site web et Discord

### 🔧 États du Jeu
- **Prêt à jouer** : Lancement direct
- **Mise à jour** : Barre de progression avec vitesse
- **Installation** : Téléchargement initial

## 📱 Responsive

Le launcher s'adapte automatiquement aux différentes tailles d'écran :
- **1800px+** : Taille normale (1700x1200)
- **1600px** : Échelle 90%
- **1400px** : Échelle 80%
- **1200px** : Échelle 70%

## 🎮 Événements & Callbacks

```tsx
<LauncherOverlay 
  onClose={() => console.log('Launcher fermé')}
  onNavigate={(view) => console.log('Navigation vers:', view)}
/>
```

## 🚀 Optimisations Performance

- **GPU Acceleration** : Animations optimisées
- **Will-change** : Properties pour de meilleures performances
- **Backface-visibility** : Hidden pour éviter les flickering
- **Transform3d** : Activation de l'accélération matérielle

## 🔗 Dépendances

### React
- `useState`, `useEffect` pour la gestion d'état
- `React.forwardRef` pour les composants UI

### Icônes (Lucide React)
Tous les icônes utilisés :
```
X, Play, Settings, User, Download, RefreshCw, Minimize, 
Square, Volume2, Wifi, Bell, ChevronDown, Users, Activity, 
Shield, Globe, Zap, Crown, Sword, Snowflake, History, 
Medal, Coins, Settings2, LogOut
```

### Radix UI
- `@radix-ui/react-slot`
- `@radix-ui/react-progress`
- `@radix-ui/react-dropdown-menu`

### Utilitaires
- `class-variance-authority` pour les variants
- `clsx` et `tailwind-merge` pour la gestion des classes

## 🐛 Débogage

### Problèmes courants

1. **Images ne s'affichent pas**
   - Vérifiez que les images sont dans `/launcher/assets/`
   - Contrôlez les noms de fichiers exacts

2. **Styles non appliqués**
   - Importez `launcher-styles.css` dans votre CSS global
   - Vérifiez que les variables CSS sont bien définies

3. **Launcher ne s'ouvre pas**
   - Vérifiez la console pour les erreurs
   - Testez les raccourcis clavier F1/Échap

## 📄 Licence

Partie intégrante du projet Blackwars52. Utilisation selon les termes du projet principal.

## 🤝 Contribution

Pour modifier le launcher :
1. Éditez les fichiers dans `/launcher/`
2. Testez les changements
3. Documentez les modifications
4. Respectez la cohérence visuelle Blackwars52

---

**🎮 Prêt pour l'aventure dans les terres glacées de Northrend ! ⚔️**