import type { RollDirection } from '../types/game'

export const DEFAULTS = {
  rollOver: 50.05,
  winChance: 49.95,
  multiplier: 2.0,
  betAmount: 0,
  rollDirection: 'over' as RollDirection,
  balance: 1000,
}

export const LIMITS = {
  minRollOver: 2,
  maxRollOver: 98,
  minMultiplier: 1.0102,
  maxMultiplier: 50,
}

export const MOCK_BALANCE = 1000
