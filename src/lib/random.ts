export function generateDiceRoll(): number {
  const array = new Uint32Array(1)
  crypto.getRandomValues(array)
  const roll = (array[0] / 4294967296) * 100
  return Math.round(roll * 100) / 100
}

export function determineWin(roll: number, target: number, direction: 'over' | 'under'): boolean {
  return direction === 'over' ? roll > target : roll < target
}
