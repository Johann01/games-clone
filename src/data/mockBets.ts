import type { BetEntry, GameType } from '../types/bets'

const GAMES: GameType[] = ['Dice', 'Plinko', 'Mines', 'Casino', 'Crash']
const CURRENCIES = ['BTC', 'ETH', 'LTC', 'DOGE', 'SOL']
const PLAYERS = [
  'xRoller', 'BetMax', 'LuckyStar', 'Whale99', 'ProGambler',
  'DiceFreak', 'CoinFlip', 'HighStakes', 'MoonBet', 'RiskIt',
  'ShadowPlay', 'GoldRush', 'SpinMaster', 'AllIn', 'RoyalBet',
]

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

export function generateMockBet(): BetEntry {
  const game = GAMES[Math.floor(Math.random() * GAMES.length)]
  const multiplier = Math.round(randomBetween(1.01, 50) * 100) / 100
  const wager = Math.round(randomBetween(0.001, 10) * 10000) / 10000
  const won = Math.random() > 0.5
  const payout = won ? Math.round(wager * multiplier * 10000) / 10000 : null

  return {
    id: crypto.randomUUID(),
    game,
    player: PLAYERS[Math.floor(Math.random() * PLAYERS.length)],
    wager,
    currency: CURRENCIES[Math.floor(Math.random() * CURRENCIES.length)],
    multiplier,
    payout,
    timestamp: Date.now(),
  }
}

export function generateInitialBets(count: number): BetEntry[] {
  return Array.from({ length: count }, () => generateMockBet())
}
