import { useState, useCallback } from 'react'
import { round2 } from '../lib/math'

export function useDraggable(
  containerRef: React.RefObject<HTMLDivElement | null>,
  value: number,
  onChange: (v: number) => void,
  min: number = 2,
  max: number = 98
) {
  const [isDragging, setIsDragging] = useState(false)

  const calculateValue = useCallback(
    (clientX: number) => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const x = clientX - rect.left
      const percentage = (x / rect.width) * 100
      const clamped = Math.min(Math.max(percentage, min), max)
      const rounded = round2(clamped)

      onChange(rounded)
    },
    [containerRef, onChange, min, max]
  )

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      setIsDragging(true)
      ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
      calculateValue(e.clientX)
    },
    [calculateValue]
  )

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return
      calculateValue(e.clientX)
    },
    [isDragging, calculateValue]
  )

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return
      setIsDragging(false)
      ;(e.target as HTMLElement).releasePointerCapture(e.pointerId)
    },
    [isDragging]
  )

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    isDragging,
  }
}
