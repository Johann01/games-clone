import { useState, useCallback, useMemo } from 'react'
import type { BetResult, RollDirection, GameMode } from '../types/game'
import { DEFAULTS, LIMITS, MOCK_BALANCE } from '../lib/constants'
import {
  calcFromMultiplier,
  calcFromRollOver,
  calcFromWinChance,
  calcProfitOnWin,
  round2,
} from '../lib/math'
import { generateDiceRoll, determineWin } from '../lib/random'

export interface UseDiceGameReturn {
  betAmount: number
  setBetAmount: (v: number) => void
  balance: number
  multiplier: number
  setMultiplier: (v: number) => void
  rollOver: number
  setRollOver: (v: number) => void
  winChance: number
  setWinChance: (v: number) => void
  rollDirection: RollDirection
  toggleRollDirection: () => void
  mode: GameMode
  setMode: (m: GameMode) => void
  isRolling: boolean
  lastResult: BetResult | null
  resultHistory: BetResult[]
  rollDice: () => void
  halfBet: () => void
  doubleBet: () => void
  maxBet: () => void
  profitOnWin: number
}

export function useDiceGame(): UseDiceGameReturn {
  const [betAmount, setBetAmount] = useState<number>(DEFAULTS.betAmount)
  const [multiplier, setMultiplierState] = useState<number>(DEFAULTS.multiplier)
  const [rollOver, setRollOverState] = useState<number>(DEFAULTS.rollOver)
  const [winChance, setWinChanceState] = useState<number>(DEFAULTS.winChance)
  const [rollDirection, setRollDirection] = useState<RollDirection>(DEFAULTS.rollDirection)
  const [mode, setMode] = useState<GameMode>('manual')
  const [isRolling, setIsRolling] = useState<boolean>(false)
  const [lastResult, setLastResult] = useState<BetResult | null>(null)
  const [resultHistory, setResultHistory] = useState<BetResult[]>([])
  const [balance, setBalance] = useState<number>(MOCK_BALANCE)

  const setMultiplier = useCallback(
    (value: number) => {
      const clamped = Math.min(Math.max(value, LIMITS.minMultiplier), LIMITS.maxMultiplier)
      setMultiplierState(clamped)
      const { rollOver: newRollOver, winChance: newWinChance } = calcFromMultiplier(
        clamped,
        rollDirection
      )
      setRollOverState(newRollOver)
      setWinChanceState(newWinChance)
    },
    [rollDirection]
  )

  const setRollOver = useCallback(
    (value: number) => {
      const clamped = Math.min(Math.max(value, LIMITS.minRollOver), LIMITS.maxRollOver)
      setRollOverState(clamped)
      const { multiplier: newMultiplier, winChance: newWinChance } = calcFromRollOver(
        clamped,
        rollDirection
      )
      setMultiplierState(newMultiplier)
      setWinChanceState(newWinChance)
    },
    [rollDirection]
  )

  const setWinChance = useCallback(
    (value: number) => {
      const clamped = Math.min(Math.max(value, LIMITS.minRollOver), LIMITS.maxRollOver)
      setWinChanceState(clamped)
      const { multiplier: newMultiplier, rollOver: newRollOver } = calcFromWinChance(
        clamped,
        rollDirection
      )
      setMultiplierState(newMultiplier)
      setRollOverState(newRollOver)
    },
    [rollDirection]
  )

  const toggleRollDirection = useCallback(() => {
    setRollDirection((prev) => {
      const newDirection: RollDirection = prev === 'over' ? 'under' : 'over'
      const newRollOver = round2(100 - rollOver)
      setRollOverState(newRollOver)
      const { multiplier: newMultiplier, winChance: newWinChance } = calcFromRollOver(
        newRollOver,
        newDirection
      )
      setMultiplierState(newMultiplier)
      setWinChanceState(newWinChance)
      return newDirection
    })
  }, [rollOver])

  const rollDice = useCallback(() => {
    if (isRolling || betAmount > balance) return

    setIsRolling(true)

    const delay = Math.floor(Math.random() * 300) + 400

    setTimeout(() => {
      const roll = generateDiceRoll()
      const won = determineWin(roll, rollOver, rollDirection)
      const payout = won ? round2(betAmount * multiplier) : 0
      const profit = won ? round2(payout - betAmount) : round2(-betAmount)

      const result: BetResult = {
        id: crypto.randomUUID(),
        roll,
        target: rollOver,
        direction: rollDirection,
        won,
        betAmount,
        multiplier,
        payout,
        profit,
        timestamp: Date.now(),
      }

      setBalance((prev) => round2(prev - betAmount + payout))
      setLastResult(result)
      setResultHistory((prev) => [result, ...prev].slice(0, 100))
      setIsRolling(false)
    }, delay)
  }, [isRolling, betAmount, balance, rollOver, rollDirection, multiplier])

  const halfBet = useCallback(() => {
    setBetAmount(round2(betAmount / 2))
  }, [betAmount])

  const doubleBet = useCallback(() => {
    setBetAmount(round2(Math.min(betAmount * 2, balance)))
  }, [betAmount, balance])

  const maxBet = useCallback(() => {
    setBetAmount(balance)
  }, [balance])

  const profitOnWin = useMemo(
    () => calcProfitOnWin(betAmount, multiplier),
    [betAmount, multiplier]
  )

  return {
    betAmount,
    setBetAmount,
    balance,
    multiplier,
    setMultiplier,
    rollOver,
    setRollOver,
    winChance,
    setWinChance,
    rollDirection,
    toggleRollDirection,
    mode,
    setMode,
    isRolling,
    lastResult,
    resultHistory,
    rollDice,
    halfBet,
    doubleBet,
    maxBet,
    profitOnWin,
  }
}
