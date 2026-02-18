export type RollDirection = 'over' | 'under'
export type GameMode = 'manual' | 'auto'

export interface BetResult {
  id: string
  roll: number
  target: number
  direction: RollDirection
  won: boolean
  betAmount: number
  multiplier: number
  payout: number
  profit: number
  timestamp: number
}
