import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { 
  X, 
  Trophy, 
  Crown, 
  Sword, 
  Shield, 
  Target,
  Filter,
  ChevronLeft,
  ChevronRight,
  Medal,
  Star,
  Users,
  Zap,
  Activity,
  Search
} from 'lucide-react'

// Types pour le classement PvP
interface PvPPlayer {
  rank: number
  name: string
  guild: string
  class: WoWClass
  spec: string
  rating: number
  wins: number
  losses: number
  killsDeath: string
  winRate: number
  region: string
  title: string
  isOnline: boolean
}

type WoWClass = 'Paladin' | 'Warrior' | 'Death Knight' | 'Hunter' | 'Rogue' | 'Priest' | 'Shaman' | 'Mage' | 'Warlock' | 'Druid'

interface PvPRankingsProps {
  onClose: () => void
}

const classColors: Record<WoWClass, string> = {
  'Paladin': '#F58CBA',
  'Warrior': '#C79C6E', 
  'Death Knight': '#C41F3B',
  'Hunter': '#ABD473',
  'Rogue': '#FFF569',
  'Priest': '#FFFFFF',
  'Shaman': '#0070DE',
  'Mage': '#69CCF0',
  'Warlock': '#9482C9',
  'Druid': '#FF7D0A'
}

const classIcons: Record<WoWClass, string> = {
  'Paladin': '🛡️',
  'Warrior': '⚔️',
  'Death Knight': '💀',
  'Hunter': '🏹',
  'Rogue': '🗡️',
  'Priest': '✨',
  'Shaman': '⚡',
  'Mage': '🔥',
  'Warlock': '👹',
  'Druid': '🌿'
}

// Données mockées pour le classement PvP
const mockPvPData: PvPPlayer[] = [
  {
    rank: 1,
    name: 'Frostborne',
    guild: 'Blackwars Elite',
    class: 'Death Knight',
    spec: 'Unholy',
    rating: 2847,
    wins: 312,
    losses: 45,
    killsDeath: '8.2',
    winRate: 87.4,
    region: 'Northrend',
    title: 'Grand Marshal',
    isOnline: true
  },
  {
    rank: 2,
    name: 'IceCrown',
    guild: 'Frozen Throne',
    class: 'Mage',
    spec: 'Frost',
    rating: 2784,
    wins: 289,
    losses: 52,
    killsDeath: '7.8',
    winRate: 84.7,
    region: 'Icecrown',
    title: 'High Warlord',
    isOnline: false
  },
  {
    rank: 3,
    name: 'Arthasbane',
    guild: 'Lightbringers',
    class: 'Paladin',
    spec: 'Retribution',
    rating: 2756,
    wins: 278,
    losses: 48,
    killsDeath: '7.5',
    winRate: 85.3,
    region: 'Stormwind',
    title: 'Warlord',
    isOnline: true
  },
  {
    rank: 4,
    name: 'ShadowStrike',
    guild: 'Void Walkers',
    class: 'Rogue',
    spec: 'Subtlety',
    rating: 2712,
    wins: 267,
    losses: 58,
    killsDeath: '6.9',
    winRate: 82.2,
    region: 'Dalaran',
    title: 'General',
    isOnline: true
  },
  {
    rank: 5,
    name: 'Netherblade',
    guild: 'Dark Legion',
    class: 'Warlock',
    spec: 'Affliction',
    rating: 2689,
    wins: 245,
    losses: 62,
    killsDeath: '6.4',
    winRate: 79.8,
    region: 'Outland',
    title: 'Lieutenant General',
    isOnline: false
  },
  {
    rank: 6,
    name: 'Stormcaller',
    guild: 'Elements Fury',
    class: 'Shaman',
    spec: 'Enhancement',
    rating: 2634,
    wins: 234,
    losses: 67,
    killsDeath: '5.8',
    winRate: 77.7,
    region: 'Kalimdor',
    title: 'Major',
    isOnline: true
  },
  {
    rank: 7,
    name: 'Beastmaster',
    guild: 'Wild Hunt',
    class: 'Hunter',
    spec: 'Beast Mastery',
    rating: 2598,
    wins: 223,
    losses: 71,
    killsDeath: '5.6',
    winRate: 75.9,
    region: 'Eastern Kingdoms',
    title: 'Captain',
    isOnline: false
  },
  {
    rank: 8,
    name: 'Holyblade',
    guild: 'Divine Order',
    class: 'Paladin',
    spec: 'Holy',
    rating: 2567,
    wins: 212,
    losses: 74,
    killsDeath: '4.2',
    winRate: 74.1,
    region: 'Stormwind',
    title: 'Lieutenant',
    isOnline: true
  },
  {
    rank: 9,
    name: 'Moonfire',
    guild: 'Nature Guardians',
    class: 'Druid',
    spec: 'Balance',
    rating: 2534,
    wins: 198,
    losses: 78,
    killsDeath: '4.8',
    winRate: 71.7,
    region: 'Teldrassil',
    title: 'Sergeant Major',
    isOnline: false
  },
  {
    rank: 10,
    name: 'Berserker',
    guild: 'Iron Horde',
    class: 'Warrior',
    spec: 'Arms',
    rating: 2501,
    wins: 187,
    losses: 82,
    killsDeath: '4.5',
    winRate: 69.5,
    region: 'Orgrimmar',
    title: 'Master Sergeant',
    isOnline: true
  }
]

export function PvPRankings({ onClose }: PvPRankingsProps) {
  const [selectedClass, setSelectedClass] = useState<WoWClass | 'All'>('All')
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'rating' | 'winRate' | 'wins'>('rating')
  const [filteredData, setFilteredData] = useState<PvPPlayer[]>(mockPvPData)
  const playersPerPage = 10

  const allClasses: (WoWClass | 'All')[] = ['All', 'Death Knight', 'Druid', 'Hunter', 'Mage', 'Paladin', 'Priest', 'Rogue', 'Shaman', 'Warlock', 'Warrior']

  // Filtrage et tri des données
  useEffect(() => {
    let filtered = mockPvPData.filter(player => {
      const matchesClass = selectedClass === 'All' || player.class === selectedClass
      const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           player.guild.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesClass && matchesSearch
    })

    // Tri
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating
        case 'winRate':
          return b.winRate - a.winRate
        case 'wins':
          return b.wins - a.wins
        default:
          return a.rank - b.rank
      }
    })

    setFilteredData(filtered)
    setCurrentPage(1)
  }, [selectedClass, searchTerm, sortBy])

  const totalPages = Math.ceil(filteredData.length / playersPerPage)
  const startIndex = (currentPage - 1) * playersPerPage
  const currentPlayers = filteredData.slice(startIndex, startIndex + playersPerPage)

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-[var(--bw-gold)]" />
    if (rank === 2) return <Trophy className="w-5 h-5 text-[var(--bw-ice)]" />
    if (rank === 3) return <Medal className="w-5 h-5 text-[var(--bw-amber)]" />
    return <Star className="w-4 h-4 text-[var(--bw-ice)]/60" />
  }

  const getRatingBadge = (rating: number) => {
    if (rating >= 2700) return { label: 'Gladiator', color: 'var(--bw-gold)' }
    if (rating >= 2400) return { label: 'Duelist', color: 'var(--bw-ice)' }
    if (rating >= 2100) return { label: 'Rival', color: 'var(--bw-amber)' }
    if (rating >= 1800) return { label: 'Challenger', color: 'var(--bw-success)' }
    return { label: 'Unranked', color: 'var(--bw-ice)' }
  }

  return (
    <div className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-sm">
      <div className="w-full h-full max-w-[1600px] max-h-[1000px] relative overflow-hidden mx-auto my-auto mt-8 rounded-2xl shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-[var(--bw-gold)]/30">
        
        {/* Background WotLK */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://cdn12.idcgames.com/storage/image/1271/lich/default.jpg')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bw-bg)]/95 via-[var(--bw-bg)]/85 to-[var(--bw-bg)]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bw-bg)]/90 via-transparent to-[var(--bw-bg)]/90" />

        {/* Effets de lueur */}
        <div className="absolute top-20 left-20 w-48 h-48 bg-[var(--bw-gold)]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-24 w-40 h-40 bg-[var(--bw-blue)]/25 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Header */}
        <div className="relative h-16 bg-gradient-to-r from-[var(--bw-surface)]/95 to-[var(--bw-surface)]/90 backdrop-blur-xl border-b border-[var(--bw-gold)]/30 flex items-center justify-between px-6 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--bw-gold)] to-[var(--bw-amber)] p-0.5 shadow-xl warm-glow">
              <div className="w-full h-full rounded-lg bg-[var(--bw-bg)] flex items-center justify-center">
                <Trophy className="w-6 h-6 text-[var(--bw-gold)]" />
              </div>
            </div>
            <div>
              <h1 className="font-black text-[var(--bw-gold)] text-xl tracking-wide">CLASSEMENT PVP</h1>
              <p className="text-sm text-[var(--bw-ice)]/80 font-medium">Arène 3v3 • Saison 8 • {filteredData.length} joueurs</p>
            </div>
          </div>

          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="w-10 h-10 p-0 hover:bg-[var(--bw-danger)]/20 text-[var(--bw-ice)]/70 hover:text-[var(--bw-danger)] rounded-lg transition-all duration-300"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex h-[calc(100%-4rem)]">
          
          {/* Filtres latéraux */}
          <div className="w-80 bg-gradient-to-b from-[var(--bw-surface)]/40 to-[var(--bw-surface)]/50 backdrop-blur-xl border-r border-[var(--bw-gold)]/30 p-6 overflow-y-auto">
            
            {/* Recherche */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-[var(--bw-ice)] mb-3 flex items-center gap-2">
                <Search className="w-4 h-4" />
                Recherche
              </h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Nom du joueur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[var(--bw-bg)]/60 border border-[var(--bw-ice)]/20 rounded-lg px-4 py-2 text-sm text-[var(--bw-ice)] placeholder-[var(--bw-ice)]/60 focus:border-[var(--bw-gold)]/50 focus:outline-none transition-all duration-300"
                />
              </div>
            </div>

            {/* Filtres par classe */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-[var(--bw-ice)] mb-3 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Classes
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {allClasses.map((className) => (
                  <Button
                    key={className}
                    variant={selectedClass === className ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedClass(className)}
                    className={`justify-start text-xs p-2 h-auto transition-all duration-300 ${
                      selectedClass === className 
                        ? 'bg-[var(--bw-gold)]/20 text-[var(--bw-gold)] border-[var(--bw-gold)]/40' 
                        : 'text-[var(--bw-ice)]/80 hover:text-[var(--bw-ice)] hover:bg-[var(--bw-surface)]/60'
                    }`}
                  >
                    <span className="mr-2 text-sm">
                      {className === 'All' ? '🌟' : classIcons[className as WoWClass]}
                    </span>
                    {className}
                  </Button>
                ))}
              </div>
            </div>

            {/* Tri */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-[var(--bw-ice)] mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Trier par
              </h3>
              <div className="space-y-2">
                {[
                  { value: 'rating', label: 'Rating', icon: Trophy },
                  { value: 'winRate', label: 'Taux de victoire', icon: Target },
                  { value: 'wins', label: 'Victoires', icon: Sword }
                ].map(({ value, label, icon: Icon }) => (
                  <Button
                    key={value}
                    variant={sortBy === value ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSortBy(value as any)}
                    className={`w-full justify-start text-xs transition-all duration-300 ${
                      sortBy === value
                        ? 'bg-[var(--bw-blue)]/20 text-[var(--bw-blue)] border-[var(--bw-blue)]/40'
                        : 'text-[var(--bw-ice)]/80 hover:text-[var(--bw-ice)] hover:bg-[var(--bw-surface)]/60'
                    }`}
                  >
                    <Icon className="w-3 h-3 mr-2" />
                    {label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Stats globales */}
            <Card className="bg-gradient-to-br from-[var(--bw-surface)]/60 to-[var(--bw-surface)]/40 border-[var(--bw-gold)]/30 p-4">
              <h3 className="text-sm font-bold text-[var(--bw-gold)] mb-3">Stats Globales</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[var(--bw-ice)]/70">Joueurs actifs</span>
                  <span className="text-[var(--bw-success)] font-semibold">{mockPvPData.filter(p => p.isOnline).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--bw-ice)]/70">Rating moyen</span>
                  <span className="text-[var(--bw-amber)] font-semibold">2,612</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--bw-ice)]/70">Taux victoire moy.</span>
                  <span className="text-[var(--bw-blue)] font-semibold">78.5%</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Zone principale - Tableau */}
          <div className="flex-1 flex flex-col overflow-hidden">
            
            {/* Contenu du tableau */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="bg-gradient-to-br from-[var(--bw-surface)]/60 to-[var(--bw-surface)]/40 backdrop-blur-xl border border-[var(--bw-gold)]/30 rounded-xl overflow-hidden shadow-xl">
                
                {/* Header du tableau */}
                <div className="bg-gradient-to-r from-[var(--bw-gold)]/20 to-[var(--bw-amber)]/20 border-b border-[var(--bw-gold)]/30 px-6 py-4">
                  <div className="grid grid-cols-12 gap-4 text-xs font-bold text-[var(--bw-gold)] uppercase tracking-wide">
                    <div className="col-span-1 text-center">Rang</div>
                    <div className="col-span-3">Joueur</div>
                    <div className="col-span-2">Classe</div>
                    <div className="col-span-1 text-center">Rating</div>
                    <div className="col-span-2 text-center">V/D</div>
                    <div className="col-span-1 text-center">% Vict.</div>
                    <div className="col-span-1 text-center">K/D</div>
                    <div className="col-span-1 text-center">Statut</div>
                  </div>
                </div>

                {/* Corps du tableau */}
                <div className="max-h-[600px] overflow-y-auto">
                  {currentPlayers.map((player, index) => {
                    const ratingBadge = getRatingBadge(player.rating)
                    return (
                      <div 
                        key={player.name}
                        className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-[var(--bw-ice)]/10 hover:bg-[var(--bw-gold)]/5 transition-all duration-300 items-center animate-optimized"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        {/* Rang */}
                        <div className="col-span-1 text-center">
                          <div className="flex items-center justify-center gap-2">
                            {getRankIcon(player.rank)}
                            <span className="font-bold text-[var(--bw-ice)]">#{player.rank}</span>
                          </div>
                        </div>

                        {/* Joueur */}
                        <div className="col-span-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--bw-gold)] to-[var(--bw-amber)] p-0.5">
                              <div className="w-full h-full rounded-md bg-[var(--bw-bg)] flex items-center justify-center text-xs">
                                {classIcons[player.class]}
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-semibold text-[var(--bw-ice)]">{player.name}</p>
                                {player.isOnline && (
                                  <div className="w-2 h-2 bg-[var(--bw-success)] rounded-full animate-pulse" />
                                )}
                              </div>
                              <p className="text-xs text-[var(--bw-ice)]/60">&lt;{player.guild}&gt;</p>
                              <p className="text-xs text-[var(--bw-gold)]/80">{player.title}</p>
                            </div>
                          </div>
                        </div>

                        {/* Classe */}
                        <div className="col-span-2">
                          <div className="flex flex-col">
                            <span 
                              className="text-sm font-semibold"
                              style={{ color: classColors[player.class] }}
                            >
                              {player.class}
                            </span>
                            <span className="text-xs text-[var(--bw-ice)]/60">{player.spec}</span>
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="col-span-1 text-center">
                          <div className="flex flex-col items-center">
                            <span className="text-lg font-bold text-[var(--bw-gold)]">{player.rating}</span>
                            <span 
                              className="text-xs px-2 py-0.5 rounded-full border"
                              style={{ 
                                color: ratingBadge.color, 
                                borderColor: `${ratingBadge.color}40`,
                                backgroundColor: `${ratingBadge.color}20`
                              }}
                            >
                              {ratingBadge.label}
                            </span>
                          </div>
                        </div>

                        {/* V/D */}
                        <div className="col-span-2 text-center">
                          <div className="flex justify-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <span className="text-[var(--bw-success)]">{player.wins}</span>
                              <span className="text-[var(--bw-ice)]/60">V</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-[var(--bw-danger)]">{player.losses}</span>
                              <span className="text-[var(--bw-ice)]/60">D</span>
                            </div>
                          </div>
                        </div>

                        {/* % Victoire */}
                        <div className="col-span-1 text-center">
                          <span className="text-sm font-semibold text-[var(--bw-blue)]">
                            {player.winRate}%
                          </span>
                        </div>

                        {/* K/D */}
                        <div className="col-span-1 text-center">
                          <span className="text-sm font-semibold text-[var(--bw-amber)]">
                            {player.killsDeath}
                          </span>
                        </div>

                        {/* Statut */}
                        <div className="col-span-1 text-center">
                          <div className="flex justify-center">
                            {player.isOnline ? (
                              <span className="text-xs text-[var(--bw-success)] bg-[var(--bw-success)]/20 px-2 py-1 rounded-full border border-[var(--bw-success)]/40">
                                En ligne
                              </span>
                            ) : (
                              <span className="text-xs text-[var(--bw-ice)]/60 bg-[var(--bw-surface)]/60 px-2 py-1 rounded-full border border-[var(--bw-ice)]/20">
                                Hors ligne
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Pagination */}
            <div className="border-t border-[var(--bw-gold)]/30 bg-gradient-to-r from-[var(--bw-surface)]/90 to-[var(--bw-surface)]/80 backdrop-blur-xl px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-[var(--bw-ice)]/70">
                  Affichage {startIndex + 1}-{Math.min(startIndex + playersPerPage, filteredData.length)} sur {filteredData.length} joueurs
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="text-[var(--bw-ice)]/70 hover:text-[var(--bw-ice)] disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 p-0 text-xs ${
                          currentPage === page
                            ? 'bg-[var(--bw-gold)]/20 text-[var(--bw-gold)] border-[var(--bw-gold)]/40'
                            : 'text-[var(--bw-ice)]/70 hover:text-[var(--bw-ice)]'
                        }`}
                      >
                        {page}
                      </Button>
                    ))}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="text-[var(--bw-ice)]/70 hover:text-[var(--bw-ice)] disabled:opacity-50"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PvPRankings