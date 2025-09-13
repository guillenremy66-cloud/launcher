import image_5959ff490321cac2403c0b6eceaa57f7d54ce060 from 'figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png';
import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { Progress } from './ui/progress'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu'
import PvPRankings from './PvPRankings'
import { 
  X, 
  Play, 
  Settings, 
  User,
  Download,
  RefreshCw,
  Minimize,
  Square,
  Volume2,
  Wifi,
  Bell,
  ChevronDown,
  Users,
  Activity,
  Shield,
  Globe,
  Zap,
  Crown,
  Sword,
  Snowflake,
  History,
  Medal,
  Coins,
  Settings2,
  LogOut,
  Trophy
} from 'lucide-react'

// Images temporaires - remplacez par vos images dans ./assets/
const logoBlackwars52 = "https://images.unsplash.com/photo-1694609722031-c109b19e2c08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMGZhbnRhc3klMjBibGFja3NtaXRoJTIwZm9yZ2UlMjBsb2dvfGVufDF8fHx8MTc1NzQ4ODAxMHww&ixlib=rb-4.1.0&q=80&w=100&h=100&fit=crop"
const icoBlackwars52 = "https://images.unsplash.com/photo-1737816473291-b1f87f984f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMGNyb3duJTIwaWNvbiUyMGdvbGR8ZW58MXx8fHwxNzU3NDg4MDE4fDA&ixlib=rb-4.1.0&q=80&w=64&h=64&fit=crop"

interface LauncherOverlayProps {
  onClose: () => void
  onNavigate?: (view: string) => void
}

export function LauncherOverlay({ onClose, onNavigate }: LauncherOverlayProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState(0)
  const [gameStatus, setGameStatus] = useState<'ready' | 'updating' | 'installing'>('ready')
  const [currentTime, setCurrentTime] = useState(new Date())
  const [showPvPRankings, setShowPvPRankings] = useState(false)

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Download simulation
  useEffect(() => {
    if (isDownloading) {
      setGameStatus('updating')
      const interval = setInterval(() => {
        setDownloadProgress(prev => {
          if (prev >= 100) {
            setIsDownloading(false)
            setGameStatus('ready')
            return 0
          }
          return prev + Math.random() * 3
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [isDownloading])

  const handlePlayGame = () => {
    if (gameStatus === 'ready') {
      console.log('Lancement du jeu...')
      // Ici vous pouvez ajouter la logique pour lancer le jeu
      alert('Le jeu se lance ! (Simulation)')
    } else {
      setIsDownloading(true)
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm">
      {/* Blackwars52 Themed Launcher Responsive */}
      <div className="w-full h-full max-w-[1700px] max-h-[1200px] relative overflow-hidden mx-auto my-auto md:mt-6 md:rounded-3xl shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-[var(--bw-gold)]/20 launcher-container lg:w-[1700px] lg:h-[1200px] md:w-[90vw] md:h-[90vh] sm:w-full sm:h-full sm:rounded-none">
        
        {/* Background WotLK avec overlays Blackwars52 Premium */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://cdn12.idcgames.com/storage/image/1271/lich/default.jpg')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bw-bg)]/90 via-[var(--bw-bg)]/75 to-[var(--bw-bg)]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bw-bg)]/80 via-transparent to-[var(--bw-bg)]/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bw-blue)]/10 via-transparent to-[var(--bw-gold)]/5" />
        
        {/* Effets de lueur ambiants ultra-premium */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-[var(--bw-flame)]/30 rounded-full blur-[100px] launcher-animate-pulse" 
             style={{ animationDuration: '6s' }} />
        <div className="absolute top-40 right-24 w-48 h-48 bg-[var(--bw-gold)]/35 rounded-full blur-[80px] launcher-animate-pulse" 
             style={{ animationDuration: '4s', animationDelay: '1s' }} />
        <div className="absolute bottom-48 left-1/3 w-40 h-40 bg-[var(--bw-amber)]/25 rounded-full blur-[60px] launcher-animate-pulse" 
             style={{ animationDuration: '7s', animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-[var(--bw-ice)]/15 rounded-full blur-[40px] launcher-animate-pulse" 
             style={{ animationDuration: '5s', animationDelay: '3s' }} />

        {/* Top Bar Ultra-Premium Blackwars52 */}
        <div className="relative h-14 bg-gradient-to-r from-[var(--bw-surface)]/95 via-[var(--bw-surface)]/90 to-[var(--bw-surface)]/95 backdrop-blur-xl border-b border-[var(--bw-gold)]/25 flex items-center justify-between px-6 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--bw-gold)] to-[var(--bw-amber)] p-0.5 shadow-xl warm-glow">
              <div className="w-full h-full rounded-lg bg-[var(--bw-bg)] flex items-center justify-center">
                <img src={icoBlackwars52} alt="Blackwars52" className="w-6 h-6 rounded object-cover" />
              </div>
            </div>
            <div>
              <h1 className="font-black text-[var(--bw-gold)] text-lg tracking-wide">BLACKWARS52 LAUNCHER</h1>
              <p className="text-sm text-[var(--bw-ice)]/80 font-medium">WotLK • v3.3.5b • {currentTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge 
              variant="outline" 
              className="border-[var(--bw-success)]/40 text-[var(--bw-success)] bg-[var(--bw-success)]/15 warm-glow px-4 py-2 text-sm font-semibold rounded-lg"
            >
              <div className="w-2.5 h-2.5 bg-[var(--bw-success)] rounded-full animate-pulse mr-2" />
              SERVEUR ONLINE
            </Badge>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-[var(--bw-surface)]/70 text-[var(--bw-ice)]/70 hover:text-[var(--bw-ice)] rounded-lg launcher-transition">
                <Minimize className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-[var(--bw-surface)]/70 text-[var(--bw-ice)]/70 hover:text-[var(--bw-ice)] rounded-lg launcher-transition">
                <Square className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onClose}
                className="w-10 h-10 p-0 hover:bg-[var(--bw-danger)]/20 text-[var(--bw-ice)]/70 hover:text-[var(--bw-danger)] rounded-lg launcher-transition launcher-focus"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex h-[calc(100%-3.5rem)] md:h-[1186px]">
          
          {/* Sidebar gauche Ultra-Premium - Style Blackwars52 Responsive */}
          <div className="w-[420px] lg:w-[420px] md:w-[350px] sm:w-[280px] xs:hidden bg-gradient-to-b from-[var(--bw-surface)]/40 via-[var(--bw-surface)]/35 to-[var(--bw-surface)]/45 backdrop-blur-xl border-r border-[var(--bw-gold)]/30 flex flex-col relative shadow-2xl">
            
            {/* Effet de lueur latérale premium */}
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[var(--bw-gold)] via-[var(--bw-amber)] to-[var(--bw-gold)]/30 opacity-80 shadow-lg" />
            <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-[var(--bw-ice)]/20 via-[var(--bw-blue)]/10 to-transparent opacity-60" />
            
            {/* Profile Section */}
            <div className="p-6 border-b border-[var(--bw-gold)]/25 bg-gradient-to-r from-[var(--bw-bg)]/20 via-transparent to-[var(--bw-bg)]/10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--bw-gold)] via-[var(--bw-amber)] to-[var(--bw-gold)] p-1 shadow-lg warm-glow relative">
                  <div className="w-full h-full rounded-lg bg-gradient-to-br from-[var(--bw-bg)] to-[var(--bw-surface)]/50 flex items-center justify-center">
                    <Crown className="w-8 h-8 text-[var(--bw-gold)]" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--bw-success)] rounded-full border-2 border-[var(--bw-bg)] animate-pulse" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold text-[var(--bw-ice)]">FrostLordGaming</p>
                    <Badge className="bg-[var(--bw-gold)]/15 text-[var(--bw-gold)] border-[var(--bw-gold)]/30 text-xs px-2 py-0.5">VIP</Badge>
                  </div>
                  <p className="text-sm text-[var(--bw-success)] font-medium">Statut du compte : activé</p>
                  <p className="text-sm text-[var(--bw-ice)]/70 mb-2">8h56 min</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[var(--bw-success)] rounded-full animate-pulse" />
                      <span className="text-xs text-[var(--bw-success)]">Connexion stable</span>
                    </div>
                    <div className="w-px h-3 bg-[var(--bw-ice)]/20" />
                    <span className="text-xs text-[var(--bw-ice)]/60">23ms</span>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-6 h-6 p-0 hover:bg-[var(--bw-gold)]/10 rounded-lg launcher-focus">
                      <ChevronDown className="w-4 h-4 text-[var(--bw-ice)]/60" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent 
                    align="end" 
                    className="w-64 bg-[var(--bw-surface)]/95 backdrop-blur-xl border-[var(--bw-gold)]/20 shadow-2xl"
                  >
                    <DropdownMenuItem className="text-[var(--bw-ice)] hover:bg-[var(--bw-gold)]/10 hover:text-[var(--bw-gold)] cursor-pointer launcher-transition">
                      <User className="w-4 h-4 mr-3" />
                      Profil du compte
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-[var(--bw-ice)] hover:bg-[var(--bw-blue)]/10 hover:text-[var(--bw-blue)] cursor-pointer launcher-transition">
                      <History className="w-4 h-4 mr-3" />
                      Historique de jeu
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-[var(--bw-ice)] hover:bg-[var(--bw-amber)]/10 hover:text-[var(--bw-amber)] cursor-pointer launcher-transition">
                      <Medal className="w-4 h-4 mr-3" />
                      Hauts faits & Badges
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-[var(--bw-ice)] hover:bg-[var(--bw-success)]/10 hover:text-[var(--bw-success)] cursor-pointer launcher-transition">
                      <Coins className="w-4 h-4 mr-3" />
                      Monnaie virtuelle
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-[var(--bw-gold)]/20" />
                    <DropdownMenuItem className="text-[var(--bw-ice)] hover:bg-[var(--bw-gold)]/10 hover:text-[var(--bw-gold)] cursor-pointer launcher-transition">
                      <Settings2 className="w-4 h-4 mr-3" />
                      Préférences compte
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-[var(--bw-ice)] hover:bg-[var(--bw-gold)]/10 hover:text-[var(--bw-gold)] cursor-pointer launcher-transition">
                      <Crown className="w-4 h-4 mr-3" />
                      Statut VIP
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-[var(--bw-gold)]/20" />
                    <DropdownMenuItem className="text-[var(--bw-danger)] hover:bg-[var(--bw-danger)]/10 hover:text-[var(--bw-danger)] cursor-pointer launcher-transition">
                      <LogOut className="w-4 h-4 mr-3" />
                      Déconnexion
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* WoW Game Card */}
            <div className="p-6">
              <Card className="bg-gradient-to-br from-[var(--bw-surface)]/85 via-[var(--bw-surface)]/70 to-[var(--bw-surface)]/85 border-[var(--bw-gold)]/40 p-5 relative overflow-hidden ice-glow shadow-xl rounded-xl launcher-gpu-accelerated">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--bw-blue)]/15 via-transparent to-[var(--bw-gold)]/12" />
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[var(--bw-gold)] via-[var(--bw-amber)] to-[var(--bw-gold)] opacity-80" />
                <div className="relative">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--bw-blue)]/30 to-[var(--bw-ice)]/25 flex items-center justify-center border border-[var(--bw-blue)]/40 shadow-lg ice-glow">
                      <img src={logoBlackwars52} alt="WoW" className="w-10 h-10 rounded-lg object-cover" />
                    </div>
                    <div>
                      <h3 className="font-black text-[var(--bw-gold)] text-sm tracking-wide">SERVEUR : ELIVYA</h3>
                      <p className="text-[var(--bw-ice)] font-bold text-sm">Wrath of the Lich King</p>
                      <p className="text-xs text-[var(--bw-ice)]/70">Version 3.3.5b • Blizzlike</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge className="bg-[var(--bw-success)]/25 text-[var(--bw-success)] border-[var(--bw-success)]/40 text-xs px-3 py-1.5 rounded-lg font-medium">
                      <Zap className="w-3 h-3 mr-2 animate-pulse" />
                      Prêt à jouer
                    </Badge>
                    <div className="text-right">
                      <p className="text-xs text-[var(--bw-ice)]/60 text-left">Statut :</p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[var(--bw-success)] rounded-full animate-pulse" />
                        <p className="text-sm text-[var(--bw-success)] font-bold">En ligne</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Server Stats */}
            <div className="px-6 mb-6">
              <h4 className="text-sm font-bold text-[var(--bw-ice)] mb-4 flex items-center gap-3">
                <div className="w-5 h-5 rounded-lg bg-gradient-to-br from-[var(--bw-blue)] to-[var(--bw-ice)] flex items-center justify-center">
                  <Activity className="w-3 h-3 text-[var(--bw-bg)]" />
                </div>
                Statut Serveur
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-br from-[var(--bw-bg)]/70 to-[var(--bw-bg)]/90 rounded-lg p-3 border border-[var(--bw-success)]/30 shadow-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-[var(--bw-success)]" />
                    <span className="text-xs text-[var(--bw-ice)]/80">Population</span>
                  </div>
                  <p className="font-bold text-[var(--bw-success)] text-lg">1,247</p>
                  <p className="text-xs text-[var(--bw-success)]/70">Joueurs</p>
                </div>
                <div className="bg-gradient-to-br from-[var(--bw-bg)]/70 to-[var(--bw-bg)]/90 rounded-lg p-3 border border-[var(--bw-amber)]/30 shadow-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Wifi className="w-4 h-4 text-[var(--bw-amber)]" />
                    <span className="text-xs text-[var(--bw-ice)]/80">Latence</span>
                  </div>
                  <p className="font-bold text-[var(--bw-amber)] text-lg">23ms</p>
                  <p className="text-xs text-[var(--bw-amber)]/70">Stable</p>
                </div>
              </div>
              
              {/* Stats additionnelles */}
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="bg-gradient-to-br from-[var(--bw-bg)]/70 to-[var(--bw-bg)]/90 rounded-lg p-3 border border-[var(--bw-gold)]/30 shadow-md warm-glow">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-[var(--bw-gold)]" />
                    <span className="text-xs text-[var(--bw-ice)]/80">Uptime</span>
                  </div>
                  <p className="font-bold text-[var(--bw-gold)] text-lg">8h56 min</p>
                  <p className="text-xs text-[var(--bw-gold)]/70">Disponible</p>
                </div>
                <div className="bg-gradient-to-br from-[var(--bw-bg)]/70 to-[var(--bw-bg)]/90 rounded-lg p-3 border border-[var(--bw-ice)]/30 shadow-md ice-glow">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-[var(--bw-ice)]" />
                    <span className="text-xs text-[var(--bw-ice)]/80">Version</span>
                  </div>
                  <p className="font-bold text-[var(--bw-ice)] text-base">3.3.5b</p>
                  <p className="text-xs text-[var(--bw-ice)]/70">Stable</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-auto lg:mt-[390px] md:mt-auto border-t border-[var(--bw-gold)]/25 bg-gradient-to-t from-[var(--bw-bg)]/20 via-transparent to-transparent space-y-1 py-3 py-[12px] mr-[0px] mb-[0px] ml-[0px] px-[16px]">
              <Button 
                variant="ghost" 
                className="w-full justify-start text-[var(--bw-ice)]/80 hover:text-[var(--bw-gold)] hover:bg-[var(--bw-gold)]/10 launcher-transition py-2 text-xs font-medium rounded-md launcher-focus"
              >
                <Settings className="w-3 h-3 mr-2" />
                Paramètres
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => { onNavigate?.('home'); onClose(); }}
                className="w-full justify-start text-[var(--bw-ice)]/80 hover:text-[var(--bw-blue)] hover:bg-[var(--bw-blue)]/10 launcher-transition py-2 text-xs font-medium rounded-md launcher-focus"
              >
                <Globe className="w-3 h-3 mr-2" />
                Site web
              </Button>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-[var(--bw-ice)]/80 hover:text-[var(--bw-amber)] hover:bg-[var(--bw-amber)]/10 launcher-transition py-2 text-xs font-medium rounded-md launcher-focus"
              >
                <Users className="w-3 h-3 mr-2" />
                Discord
              </Button>
            </div>
          </div>

          {/* Zone principale - Hero Section */}
          <div className="flex-1 relative flex flex-col">
            
            {/* Content Hero */}
            <div className="flex-1 flex flex-col justify-center items-center p-4 md:p-8 lg:p-12 min-h-0 relative">
              <div className="max-w-5xl relative lg:ml-16 md:ml-8 sm:ml-0 w-full px-2 sm:px-4">
                
                {/* Titre épique avec effets Blackwars52 */}
                <div className="mb-8 relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--bw-ice)] to-[var(--bw-blue)] flex items-center justify-center shadow-lg ice-glow">
                      <Snowflake className="w-5 h-5 text-[var(--bw-bg)]" />
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-[var(--bw-ice)] via-[var(--bw-blue)] to-transparent opacity-70" />
                  </div>
                  
                  <div className="mb-6 flex justify-center">
                    <img 
                      src={image_5959ff490321cac2403c0b6eceaa57f7d54ce060} 
                      alt="BLACKWARS52"
                      className="h-12 sm:h-14 md:h-16 w-auto opacity-95 hover:opacity-100 transition-all duration-500 hover:drop-shadow-md"
                      style={{
                        filter: 'drop-shadow(0 2px 8px rgba(212, 175, 55, 0.25)) brightness(1.05)'
                      }}
                    />
                  </div>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--bw-gold)] to-[var(--bw-amber)] opacity-70" />
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--bw-gold)] to-[var(--bw-amber)] flex items-center justify-center shadow-lg warm-glow">
                      <Sword className="w-5 h-5 text-[var(--bw-bg)]" />
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-[var(--bw-amber)] via-[var(--bw-gold)] to-transparent opacity-70" />
                  </div>
                  
                  <p className="text-sm sm:text-base md:text-lg text-[var(--bw-ice)]/90 leading-relaxed max-w-4xl text-center">
                    Conquérez les terres glacées de <span className="text-[var(--bw-ice)] font-semibold">Northrend</span> et défiez le <span className="text-[var(--bw-gold)] font-semibold">Roi-Liche</span> dans l'extension la plus épique de World of Warcraft. Rejoignez des milliers d'aventuriers sur <span className="text-[var(--bw-gold)] font-semibold">Blackwars52</span>.
                  </p>
                </div>

                {/* Statistiques Serveur en Temps Réel */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6 w-full max-w-4xl">
                  <Card className="bg-gradient-to-br from-[var(--bw-surface)]/80 to-[var(--bw-surface)]/60 border-[var(--bw-success)]/30 p-4 ice-glow shadow-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--bw-success)] to-[var(--bw-success)]/80 flex items-center justify-center">
                        <Users className="w-5 h-5 text-[var(--bw-bg)]" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--bw-ice)]/70 uppercase tracking-wide">Population Active</p>
                        <p className="text-2xl font-black text-[var(--bw-success)]">1,247</p>
                      </div>
                    </div>
                    <div className="text-xs text-[var(--bw-success)]/80">
                      ↗ +12% depuis hier • Peak: 1,890
                    </div>
                  </Card>

                  <Card className="bg-gradient-to-br from-[var(--bw-surface)]/80 to-[var(--bw-surface)]/60 border-[var(--bw-blue)]/30 p-4 ice-glow shadow-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--bw-blue)] to-[var(--bw-ice)] flex items-center justify-center">
                        <Zap className="w-5 h-5 text-[var(--bw-bg)]" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--bw-ice)]/70 uppercase tracking-wide">Performance</p>
                        <p className="text-2xl font-black text-[var(--bw-blue)]">99.8%</p>
                      </div>
                    </div>
                    <div className="text-xs text-[var(--bw-blue)]/80">
                      Uptime • 23ms latence moyenne
                    </div>
                  </Card>

                  <Card className="bg-gradient-to-br from-[var(--bw-surface)]/80 to-[var(--bw-surface)]/60 border-[var(--bw-gold)]/30 p-4 warm-glow shadow-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--bw-gold)] to-[var(--bw-amber)] flex items-center justify-center">
                        <Crown className="w-5 h-5 text-[var(--bw-bg)]" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--bw-ice)]/70 uppercase tracking-wide">Événements Actifs</p>
                        <p className="text-2xl font-black text-[var(--bw-gold)]">3</p>
                      </div>
                    </div>
                    <div className="text-xs text-[var(--bw-gold)]/80">
                      PvP • Raid • Double XP
                    </div>
                  </Card>
                </div>

                {/* Fonctionnalités Premium du Serveur */}
                <Card className="bg-gradient-to-br from-[var(--bw-bg)]/70 via-[var(--bw-bg)]/60 to-[var(--bw-bg)]/80 backdrop-blur-xl border-[var(--bw-blue)]/40 p-4 md:p-6 ice-glow max-w-4xl w-full rounded-xl shadow-xl relative overflow-hidden launcher-gpu-accelerated mb-6">
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[var(--bw-blue)] via-[var(--bw-ice)] to-[var(--bw-blue)] opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--bw-blue)]/5 via-transparent to-[var(--bw-ice)]/5" />
                  
                  <div className="relative">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--bw-blue)] to-[var(--bw-ice)] flex items-center justify-center shadow-lg ice-glow">
                        <Shield className="w-5 h-5 text-[var(--bw-bg)]" />
                      </div>
                      <h3 className="font-bold text-[var(--bw-blue)] text-lg">Fonctionnalités Premium</h3>
                      <div className="ml-auto">
                        <span className="text-xs text-[var(--bw-blue)]/80 bg-[var(--bw-blue)]/15 px-3 py-1 rounded-full border border-[var(--bw-blue)]/30">WotLK 3.3.5b</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="bg-[var(--bw-surface)]/40 p-3 rounded-lg border border-[var(--bw-ice)]/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-[var(--bw-success)] rounded-full flex items-center justify-center">
                            <span className="text-xs text-[var(--bw-bg)]">✓</span>
                          </div>
                          <span className="text-sm font-semibold text-[var(--bw-ice)]">Blizzlike Authentique</span>
                        </div>
                        <p className="text-xs text-[var(--bw-ice)]/70">Expérience 100% fidèle à Blizzard</p>
                      </div>

                      <div className="bg-[var(--bw-surface)]/40 p-3 rounded-lg border border-[var(--bw-ice)]/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-[var(--bw-success)] rounded-full flex items-center justify-center">
                            <span className="text-xs text-[var(--bw-bg)]">✓</span>
                          </div>
                          <span className="text-sm font-semibold text-[var(--bw-ice)]">Anti-Cheat Avancé</span>
                        </div>
                        <p className="text-xs text-[var(--bw-ice)]/70">Protection maximale contre les tricheurs</p>
                      </div>

                      <div className="bg-[var(--bw-surface)]/40 p-3 rounded-lg border border-[var(--bw-ice)]/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-[var(--bw-success)] rounded-full flex items-center justify-center">
                            <span className="text-xs text-[var(--bw-bg)]">✓</span>
                          </div>
                          <span className="text-sm font-semibold text-[var(--bw-ice)]">Raids Exclusifs</span>
                        </div>
                        <p className="text-xs text-[var(--bw-ice)]/70">Contenu custom unique et épique</p>
                      </div>

                      <div className="bg-[var(--bw-surface)]/40 p-3 rounded-lg border border-[var(--bw-ice)]/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-[var(--bw-success)] rounded-full flex items-center justify-center">
                            <span className="text-xs text-[var(--bw-bg)]">✓</span>
                          </div>
                          <span className="text-sm font-semibold text-[var(--bw-ice)]">PvP Équilibré</span>
                        </div>
                        <p className="text-xs text-[var(--bw-ice)]/70">Combat joueur vs joueur optimisé</p>
                      </div>

                      <div className="bg-[var(--bw-surface)]/40 p-3 rounded-lg border border-[var(--bw-ice)]/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-[var(--bw-success)] rounded-full flex items-center justify-center">
                            <span className="text-xs text-[var(--bw-bg)]">✓</span>
                          </div>
                          <span className="text-sm font-semibold text-[var(--bw-ice)]">Support 24/7</span>
                        </div>
                        <p className="text-xs text-[var(--bw-ice)]/70">Équipe dédiée toujours disponible</p>
                      </div>

                      <div className="bg-[var(--bw-surface)]/40 p-3 rounded-lg border border-[var(--bw-ice)]/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-6 h-6 bg-[var(--bw-success)] rounded-full flex items-center justify-center">
                            <span className="text-xs text-[var(--bw-bg)]">✓</span>
                          </div>
                          <span className="text-sm font-semibold text-[var(--bw-ice)]">Événements Daily</span>
                        </div>
                        <p className="text-xs text-[var(--bw-ice)]/70">Nouveaux défis chaque jour</p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Actualités et Événements */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-4xl">
                  {/* Actualités */}
                  <Card className="bg-gradient-to-br from-[var(--bw-bg)]/70 via-[var(--bw-bg)]/60 to-[var(--bw-bg)]/80 backdrop-blur-xl border-[var(--bw-gold)]/40 p-4 md:p-5 warm-glow rounded-xl shadow-xl relative overflow-hidden launcher-gpu-accelerated">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[var(--bw-gold)] via-[var(--bw-amber)] to-[var(--bw-gold)] opacity-80" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--bw-gold)]/5 via-transparent to-[var(--bw-amber)]/5" />
                    
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[var(--bw-gold)] to-[var(--bw-amber)] flex items-center justify-center shadow-lg warm-glow">
                          <Bell className="w-4 h-4 text-[var(--bw-bg)]" />
                        </div>
                        <h3 className="font-bold text-[var(--bw-gold)] text-base">Actualités</h3>
                        <div className="ml-auto">
                          <span className="text-xs text-[var(--bw-gold)] bg-[var(--bw-gold)]/15 px-2 py-0.5 rounded-full border border-[var(--bw-gold)]/30">LIVE</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex gap-3 p-2 rounded-lg bg-[var(--bw-blue)]/10 border border-[var(--bw-blue)]/20 hover:bg-[var(--bw-blue)]/15 launcher-transition cursor-pointer">
                          <div className="w-2 h-2 bg-[var(--bw-blue)] rounded-full mt-1.5 animate-pulse flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-[var(--bw-ice)] text-xs mb-1 truncate">Événement PvP Glacecouronne</p>
                            <p className="text-[var(--bw-ice)]/70 text-xs leading-relaxed line-clamp-2">Bataille épique dans les Terres Foudroyées</p>
                            <p className="text-xs text-[var(--bw-ice)]/50 mt-1">Il y a 2h</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-3 p-2 rounded-lg bg-[var(--bw-amber)]/10 border border-[var(--bw-amber)]/20 hover:bg-[var(--bw-amber)]/15 launcher-transition cursor-pointer">
                          <div className="w-2 h-2 bg-[var(--bw-amber)] rounded-full mt-1.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-[var(--bw-ice)] text-xs mb-1 truncate">Mise à jour 3.3.5b</p>
                            <p className="text-[var(--bw-ice)]/70 text-xs leading-relaxed line-clamp-2">Optimisations et équilibrage</p>
                            <p className="text-xs text-[var(--bw-ice)]/50 mt-1">Il y a 5h</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Événements en cours */}
                  <Card className="bg-gradient-to-br from-[var(--bw-bg)]/70 via-[var(--bw-bg)]/60 to-[var(--bw-bg)]/80 backdrop-blur-xl border-[var(--bw-success)]/40 p-4 md:p-5 ice-glow rounded-xl shadow-xl relative overflow-hidden launcher-gpu-accelerated">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[var(--bw-success)] via-[var(--bw-success)] to-[var(--bw-success)] opacity-80" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--bw-success)]/5 via-transparent to-[var(--bw-success)]/5" />
                    
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[var(--bw-success)] to-[var(--bw-success)]/80 flex items-center justify-center shadow-lg ice-glow">
                          <Zap className="w-4 h-4 text-[var(--bw-bg)]" />
                        </div>
                        <h3 className="font-bold text-[var(--bw-success)] text-base">Événements Actifs</h3>
                        <div className="ml-auto">
                          <div className="w-2 h-2 bg-[var(--bw-success)] rounded-full animate-pulse" />
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="bg-[var(--bw-surface)]/40 p-3 rounded-lg border border-[var(--bw-success)]/20">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-sm font-semibold text-[var(--bw-success)]">Double XP Weekend</span>
                            <span className="text-xs text-[var(--bw-success)]/80 bg-[var(--bw-success)]/15 px-2 py-0.5 rounded-full">ACTIF</span>
                          </div>
                          <p className="text-xs text-[var(--bw-ice)]/70 mb-2">Expérience doublée pour tous les joueurs</p>
                          <div className="text-xs text-[var(--bw-success)]/80">⏱ Se termine dans 1j 14h</div>
                        </div>

                        <div className="bg-[var(--bw-surface)]/40 p-3 rounded-lg border border-[var(--bw-gold)]/20">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-sm font-semibold text-[var(--bw-gold)]">Tournoi PvP</span>
                            <span className="text-xs text-[var(--bw-gold)] bg-[var(--bw-gold)]/15 px-2 py-0.5 rounded-full">EN COURS</span>
                          </div>
                          <p className="text-xs text-[var(--bw-ice)]/70 mb-2">Élimination en arène 2v2</p>
                          <div className="text-xs text-[var(--bw-gold)]/80">🏆 Prix: 5000 gold + Monture épique</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Liens rapides communauté */}
                <div className="flex flex-wrap justify-center gap-3 mt-6 max-w-4xl w-full">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="bg-[var(--bw-surface)]/40 hover:bg-[var(--bw-blue)]/20 text-[var(--bw-ice)]/80 hover:text-[var(--bw-blue)] border border-[var(--bw-blue)]/20 hover:border-[var(--bw-blue)]/40 launcher-transition px-4 py-2 text-xs"
                  >
                    <Users className="w-3 h-3 mr-2" />
                    Forum Communauté
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowPvPRankings(true)}
                    className="bg-[var(--bw-surface)]/40 hover:bg-[var(--bw-gold)]/20 text-[var(--bw-ice)]/80 hover:text-[var(--bw-gold)] border border-[var(--bw-gold)]/20 hover:border-[var(--bw-gold)]/40 launcher-transition px-4 py-2 text-xs"
                  >
                    <Trophy className="w-3 h-3 mr-2" />
                    Classements PvP
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="bg-[var(--bw-surface)]/40 hover:bg-[var(--bw-amber)]/20 text-[var(--bw-ice)]/80 hover:text-[var(--bw-amber)] border border-[var(--bw-amber)]/20 hover:border-[var(--bw-amber)]/40 launcher-transition px-4 py-2 text-xs"
                  >
                    <Coins className="w-3 h-3 mr-2" />
                    Boutique VIP
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="bg-[var(--bw-surface)]/40 hover:bg-[var(--bw-success)]/20 text-[var(--bw-ice)]/80 hover:text-[var(--bw-success)] border border-[var(--bw-success)]/20 hover:border-[var(--bw-success)]/40 launcher-transition px-4 py-2 text-xs"
                  >
                    <Shield className="w-3 h-3 mr-2" />
                    Support Ticket
                  </Button>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="bg-gradient-to-r from-[var(--bw-surface)]/90 via-[var(--bw-surface)]/85 to-[var(--bw-surface)]/90 backdrop-blur-xl border-t border-[var(--bw-gold)]/30 flex-shrink-0 shadow-xl relative px-4 sm:px-6 md:px-8 py-4 sm:py-6 px-[32px] py-[48px] mx-[0px] my-[43px]">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[var(--bw-gold)] via-[var(--bw-amber)] to-[var(--bw-gold)] opacity-80" />
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg bg-gradient-to-br from-[var(--bw-gold)] to-[var(--bw-amber)] p-0.5 shadow-lg warm-glow relative flex-shrink-0">
                    <div className="w-full h-full rounded-md bg-gradient-to-br from-[var(--bw-bg)] to-[var(--bw-surface)]/50 flex items-center justify-center">
                      <img src={logoBlackwars52} alt="WoW" className="w-5 sm:w-7 h-5 sm:h-7 rounded-md object-cover" />
                    </div>
                    <div className="absolute -top-0.5 -right-0.5 w-2 sm:w-3 h-2 sm:h-3 bg-[var(--bw-success)] rounded-full border border-[var(--bw-bg)] animate-pulse" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[var(--bw-gold)] text-xs sm:text-sm mb-0.5 truncate">WORLD OF WARCRAFT</h3>
                    <p className="text-[var(--bw-ice)] font-medium text-xs mb-1 truncate">Wrath of the Lich King</p>
                    <div className="flex items-center gap-1 sm:gap-3 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-[var(--bw-success)] rounded-full animate-pulse" />
                        <span className="text-[var(--bw-success)]">En ligne</span>
                      </div>
                      <span className="text-[var(--bw-ice)]/60 hidden sm:inline">•</span>
                      <span className="text-[var(--bw-ice)]/70 hidden sm:inline">1,247 joueurs</span>
                      <span className="text-[var(--bw-ice)]/60 hidden sm:inline">•</span>
                      <span className="text-[var(--bw-amber)] hidden sm:inline">23ms</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto">
                  {gameStatus === 'updating' && (
                    <div className="text-center sm:text-right bg-[var(--bw-bg)]/40 p-2 sm:p-3 rounded-lg border border-[var(--bw-blue)]/30 w-full sm:w-auto mb-2 sm:mb-0">
                      <div className="flex items-center justify-center sm:justify-end gap-2 sm:gap-3 mb-2">
                        <span className="text-xs sm:text-sm text-[var(--bw-ice)]/80">Mise à jour...</span>
                        <span className="font-bold text-[var(--bw-ice)] text-sm sm:text-base">{Math.round(downloadProgress)}%</span>
                      </div>
                      <Progress 
                        value={downloadProgress} 
                        className="w-full sm:w-32 h-2 bg-[var(--bw-surface)] [&>div]:bg-gradient-to-r [&>div]:from-[var(--bw-blue)] [&>div]:to-[var(--bw-ice)] rounded-full"
                      />
                      <div className="flex justify-between mt-1 text-xs text-[var(--bw-ice)]/60">
                        <span>45.2 MB/s</span>
                        <span>2m 15s</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Button
                      onClick={handlePlayGame}
                      disabled={isDownloading}
                      className={`
                        flex-1 sm:flex-none px-6 sm:px-12 py-3 sm:py-4 text-sm sm:text-lg font-black rounded-xl launcher-transition-bounce relative overflow-hidden group shadow-2xl launcher-focus launcher-gpu-accelerated
                        ${gameStatus === 'ready' 
                          ? 'bg-gradient-to-r from-[var(--bw-gold)] via-[var(--bw-amber)] to-[var(--bw-gold)] hover:from-[var(--bw-amber)] hover:via-[var(--bw-flame)] hover:to-[var(--bw-amber)] text-[var(--bw-bg)] warm-glow hover:scale-105 hover:shadow-[0_20px_40px_rgba(212,175,55,0.4)]' 
                          : 'bg-gradient-to-r from-[var(--bw-blue)] via-[var(--bw-ice)] to-[var(--bw-blue)] hover:from-[var(--bw-ice)] hover:via-[var(--bw-blue)] hover:to-[var(--bw-ice)] text-[var(--bw-bg)] ice-glow hover:scale-105 hover:shadow-[0_20px_40px_rgba(76,201,240,0.4)]'
                        }
                      `}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                      <div className="relative flex items-center gap-2 sm:gap-4 justify-center">
                        {gameStatus === 'ready' ? (
                          <>
                            <Play className="w-4 sm:w-6 h-4 sm:h-6" />
                            <span className="text-xs sm:text-base">JOUER</span>
                            <span className="hidden sm:inline">MAINTENANT</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-4 sm:w-6 h-4 sm:h-6 animate-bounce" />
                            <span className="text-xs sm:text-base">TÉLÉCHARGER</span>
                          </>
                        )}
                      </div>
                    </Button>

                    <div className="flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-10 sm:w-12 h-10 sm:h-12 p-0 bg-[var(--bw-surface)]/50 hover:bg-[var(--bw-surface)]/70 text-[var(--bw-ice)]/70 hover:text-[var(--bw-ice)] rounded-lg launcher-transition backdrop-blur-sm border border-[var(--bw-ice)]/20 launcher-focus"
                      >
                        <RefreshCw className="w-3 sm:w-5 h-3 sm:h-5" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-10 sm:w-12 h-10 sm:h-12 p-0 bg-[var(--bw-surface)]/50 hover:bg-[var(--bw-surface)]/70 text-[var(--bw-ice)]/70 hover:text-[var(--bw-ice)] rounded-lg launcher-transition backdrop-blur-sm border border-[var(--bw-ice)]/20 launcher-focus"
                      >
                        <Volume2 className="w-3 sm:w-5 h-3 sm:h-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Overlay PvP Rankings */}
      {showPvPRankings && (
        <PvPRankings onClose={() => setShowPvPRankings(false)} />
      )}
    </div>
  )
}