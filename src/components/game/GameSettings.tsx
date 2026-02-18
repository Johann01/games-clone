import { useState, useEffect } from 'react'
import { RefreshCw, Shield, BadgeCheck } from 'lucide-react'
import type { RollDirection } from '../../types/game'

interface GameSettingsProps {
  multiplier: number
  rollOver: number
  winChance: number
  rollDirection: RollDirection
  onMultiplierChange: (v: number) => void
  onRollOverChange: (v: number) => void
  onWinChanceChange: (v: number) => void
  onToggleDirection: () => void
}

function useLocalInput(value: number, decimals: number) {
  const [local, setLocal] = useState(value.toFixed(decimals))
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    if (!isFocused) {
      setLocal(value.toFixed(decimals))
    }
  }, [value, decimals, isFocused])

  return { local, setLocal, isFocused, setIsFocused }
}

export default function GameSettings({
  multiplier,
  rollOver,
  winChance,
  rollDirection,
  onMultiplierChange,
  onRollOverChange,
  onWinChanceChange,
  onToggleDirection,
}: GameSettingsProps) {
  const mult = useLocalInput(multiplier, 4)
  const roll = useLocalInput(rollOver, 2)
  const chance = useLocalInput(winChance, 2)

  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {/* Multiplier - label: 14px semibold #767faa, input container: bg-dark-700 h-[40px] br-8 */}
        <div>
          <label className="text-sm font-semibold text-light-200 mb-2 block">
            Multiplier
          </label>
          <div className="bg-dark-700 rounded-lg flex items-center pl-3 pr-1 h-[40px]">
            <input
              type="text"
              className="flex-1 bg-transparent text-light-000 text-base font-medium outline-none min-w-0"
              value={mult.local}
              onChange={(e) => mult.setLocal(e.target.value)}
              onFocus={() => mult.setIsFocused(true)}
              onBlur={() => {
                mult.setIsFocused(false)
                const parsed = parseFloat(mult.local)
                if (!isNaN(parsed)) {
                  onMultiplierChange(parsed)
                }
              }}
            />
            <div className="w-3.5 h-3.5 shrink-0 text-light-200 mr-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 14 14" className="w-full h-full">
                <path d="m8.285 7 4.363-4.362c.12-.12.186-.28.186-.452a.63.63 0 0 0-.186-.45l-.383-.383a.63.63 0 0 0-.452-.186.63.63 0 0 0-.451.186L7 5.715 2.638 1.353a.63.63 0 0 0-.451-.186.63.63 0 0 0-.452.186l-.383.382a.64.64 0 0 0 0 .903L5.715 7l-4.363 4.362a.63.63 0 0 0-.186.452c0 .17.066.33.186.45l.383.383a.63.63 0 0 0 .452.186.63.63 0 0 0 .451-.186L7 8.285l4.362 4.362c.12.12.28.186.451.186a.63.63 0 0 0 .452-.186l.383-.382a.64.64 0 0 0 0-.903z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Roll Over / Roll Under */}
        <div>
          <label className="text-sm font-semibold text-light-200 mb-2 block">
            {rollDirection === 'over' ? 'Roll Over' : 'Roll Under'}
          </label>
          <div className="bg-dark-700 rounded-lg flex items-center pl-3 pr-1 h-[40px]">
            <input
              type="text"
              className="flex-1 bg-transparent text-light-000 text-base font-medium outline-none min-w-0"
              value={roll.local}
              onChange={(e) => roll.setLocal(e.target.value)}
              onFocus={() => roll.setIsFocused(true)}
              onBlur={() => {
                roll.setIsFocused(false)
                const parsed = parseFloat(roll.local)
                if (!isNaN(parsed)) {
                  onRollOverChange(parsed)
                }
              }}
            />
            <button
              onClick={onToggleDirection}
              className="w-8 h-8 flex items-center justify-center bg-dark-500 hover:bg-dark-400 rounded-md text-light-200 hover:text-light-000 transition-colors duration-150 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Win Chance */}
        <div>
          <label className="text-sm font-semibold text-light-200 mb-2 block">
            Win Chance
          </label>
          <div className="bg-dark-700 rounded-lg flex items-center pl-3 pr-1 h-[40px]">
            <input
              type="text"
              className="flex-1 bg-transparent text-light-000 text-base font-medium outline-none min-w-0"
              value={chance.local}
              onChange={(e) => chance.setLocal(e.target.value)}
              onFocus={() => chance.setIsFocused(true)}
              onBlur={() => {
                chance.setIsFocused(false)
                const parsed = parseFloat(chance.local)
                if (!isNaN(parsed)) {
                  onWinChanceChange(parsed)
                }
              }}
            />
            <div className="w-3.5 h-3.5 shrink-0 text-light-200 mr-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                <path d="M21.414 3.293a1 1 0 0 1 0 1.414L4.707 21.414a1 1 0 0 1-1.414 0l-.707-.707a1 1 0 0 1 0-1.414L19.293 2.586a1 1 0 0 1 1.414 0zM7.5 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7m0 2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M16.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7m0 2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Badges - fs:14px, fw:600, color:#767faa */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-light-200">
          <Shield className="w-4 h-4" />
          <span>Zero Edge</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm font-semibold text-light-200">
          <BadgeCheck className="w-4 h-4" />
          <span>Provably Fair</span>
        </div>
      </div>
    </div>
  )
}
