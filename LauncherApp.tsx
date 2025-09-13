import { useState, useEffect } from 'react'
import { LauncherOverlay } from './LauncherOverlay'

export function LauncherApp() {
  const [isVisible, setIsVisible] = useState(false)

  // Simuler le déclenchement du launcher (peut être modifié selon les besoins)
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ouvrir/fermer avec Échap ou F1
      if (e.key === 'Escape' || e.key === 'F1') {
        setIsVisible(!isVisible)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isVisible])

  // Fonction pour ouvrir le launcher depuis l'extérieur
  const openLauncher = () => setIsVisible(true)
  const closeLauncher = () => setIsVisible(false)

  // Exposer les fonctions globalement si nécessaire
  useEffect(() => {
    // @ts-ignore
    window.blackwarsLauncher = {
      open: openLauncher,
      close: closeLauncher,
      toggle: () => setIsVisible(!isVisible),
      isVisible
    }
  }, [isVisible])

  if (!isVisible) return null

  return <LauncherOverlay onClose={closeLauncher} />
}