export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`
}

export function formatMultiplier(mult: number): string {
  return `${mult.toFixed(2)}x`
}

export function formatBetId(id: string): string {
  return id.slice(-8)
}
