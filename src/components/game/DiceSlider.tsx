import { useRef } from 'react'
import { Zap } from 'lucide-react'
import { useDraggable } from '../../hooks/useDraggable'
import ResultBadge from './ResultBadge'
import type { BetResult } from '../../types/game'

interface DiceSliderProps {
  rollOver: number
  rollDirection: 'over' | 'under'
  onRollOverChange: (v: number) => void
  lastResult: BetResult | null
  isRolling: boolean
  compact?: boolean
}

export default function DiceSlider({
  rollOver,
  rollDirection,
  onRollOverChange,
  lastResult,
  isRolling,
  compact = false,
}: DiceSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { handlePointerDown, handlePointerMove, handlePointerUp } =
    useDraggable(containerRef, rollOver, onRollOverChange)

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Visualization area above slider */}
      <div className={`relative w-full flex items-end justify-center pb-8 ${compact ? 'h-[80px]' : 'h-[200px]'}`}>
        {/* Lightning bolt icon top-left */}
        <Zap className="absolute top-2 left-2 w-5 h-5 text-dark-300" />

        {/* Last result value top-right */}
        {lastResult && (
          <span className="absolute top-2 right-2 text-sm font-semibold text-light-200">
            {lastResult.roll.toFixed(2)}
          </span>
        )}

        {/* Result badge positioned relative to slider width */}
        <div className="relative w-[calc(100%-32px)] max-w-[700px] h-12">
          {lastResult && (
            <ResultBadge result={lastResult} />
          )}
        </div>
      </div>

      {/* Slider bar - outer border container */}
      <div className="rounded-full border-2 border-dark-600 bg-dark-950 p-2 mx-auto w-[calc(100%-32px)] max-w-[700px]">
        <div
          ref={containerRef}
          className="flex h-[22px] w-full rounded-full relative cursor-pointer select-none"
          style={{
            background:
              rollDirection === 'over'
                ? `linear-gradient(to right, #e9485e 0%, #e9485e ${rollOver}%, #2dc96e ${rollOver}%, #2dc96e 100%)`
                : `linear-gradient(to right, #2dc96e 0%, #2dc96e ${rollOver}%, #e9485e ${rollOver}%, #e9485e 100%)`,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          {/* Dots at interval positions */}
          {[0, 25, 50, 75, 100].map((pos) => (
            <div
              key={pos}
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#0c102b]"
              style={{ left: `${pos}%`, transform: `translate(-50%, -50%)` }}
            />
          ))}

          {/* Draggable divider handle */}
          <div
            className="absolute top-1/2 -translate-y-1/2 z-10"
            style={{
              left: `${rollOver}%`,
              transform: `translate(-50%, -50%)`,
            }}
          >
            <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 18" className="w-[18px] h-[18px] text-dark-900">
                <g clipPath="url(#duel-swords)">
                  <path d="M17.544.323a.55.55 0 0 0-.49-.149L14.66.653a1.64 1.64 0 0 0-.832.445L2.968 12.196l2.937 2.584L16.77 4.044c.228-.228.384-.516.445-.832l.479-2.4a.55.55 0 0 0-.15-.489M2.102 10.653l-.544.543a.54.54 0 0 0-.112.605l.934 2.107-1.909 1.909a.546.546 0 0 0 0 .768l.816.815c.21.211.557.211.767 0l1.91-1.91 2.105.935a.54.54 0 0 0 .605-.112l.543-.543a.546.546 0 0 0 0-.768l-4.348-4.35a.545.545 0 0 0-.767 0m12.34.703L12.72 9.633l-2.942 2.943 1.723 1.722-.703.704a.546.546 0 0 0 0 .768l.543.543c.16.16.4.204.605.112l2.106-.934 1.909 1.91c.21.21.557.21.767 0l.816-.816a.546.546 0 0 0 0-.768l-1.91-1.91.935-2.106a.54.54 0 0 0-.112-.605l-.544-.543a.545.545 0 0 0-.768 0zM1.246 4.044l4.049 4.05 2.941-2.942-4.045-4.054a1.6 1.6 0 0 0-.832-.445L.96.174a.55.55 0 0 0-.492.15.55.55 0 0 0-.15.492l.483 2.392c.064.316.217.605.445.833z" />
                </g>
                <defs>
                  <clipPath id="duel-swords">
                    <path d="M.309.164h17.394v17.394H.309z" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
