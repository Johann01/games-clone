import { useState, useEffect } from 'react'
import type { BetEntry, BetTab } from '../types/bets'
import { generateMockBet, generateInitialBets } from '../data/mockBets'

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function useMockBets() {
  const [bets, setBets] = useState<BetEntry[]>(() => generateInitialBets(15))
  const [liveBetsEnabled, setLiveBetsEnabled] = useState<boolean>(true)
  const [activeTab, setActiveTab] = useState<BetTab>('all')

  useEffect(() => {
    if (!liveBetsEnabled) return

    const scheduleNext = () => {
      const delay = randomBetween(1500, 3000)
      return setTimeout(() => {
        const newBet = generateMockBet()
        setBets((prev) => [newBet, ...prev].slice(0, 30))
        timerId = scheduleNext()
      }, delay)
    }

    let timerId = scheduleNext()

    return () => clearTimeout(timerId)
  }, [liveBetsEnabled])

  return {
    bets,
    liveBetsEnabled,
    setLiveBetsEnabled,
    activeTab,
    setActiveTab,
  }
}
