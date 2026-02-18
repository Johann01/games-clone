export type BetTab = 'all' | 'my' | 'high'
export type GameType = 'Dice' | 'Plinko' | 'Mines' | 'Casino' | 'Crash'

export interface BetEntry {
  id: string
  game: GameType
  player: string
  wager: number
  currency: string
  multiplier: number
  payout: number | null
  timestamp: number
}
