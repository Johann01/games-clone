import type { RollDirection } from '../types/game'

export function round2(n: number): number {
  return Math.round(n * 100) / 100
}

export function round4(n: number): number {
  return Math.round(n * 10000) / 10000
}

export function calcFromMultiplier(
  multiplier: number,
  direction: RollDirection
): { rollOver: number; winChance: number } {
  const winChance = round2(100 / multiplier)
  const rollOver =
    direction === 'over' ? round2(100 - winChance) : round2(winChance)
  return { rollOver, winChance }
}

export function calcFromRollOver(
  rollOver: number,
  direction: RollDirection
): { multiplier: number; winChance: number } {
  const winChance =
    direction === 'over' ? round2(100 - rollOver) : round2(rollOver)
  const multiplier = round4(100 / winChance)
  return { multiplier, winChance }
}

export function calcFromWinChance(
  winChance: number,
  direction: RollDirection
): { multiplier: number; rollOver: number } {
  const multiplier = round4(100 / winChance)
  const rollOver =
    direction === 'over' ? round2(100 - winChance) : round2(winChance)
  return { multiplier, rollOver }
}

export function calcProfitOnWin(betAmount: number, multiplier: number): number {
  return round2(betAmount * multiplier - betAmount)
}
