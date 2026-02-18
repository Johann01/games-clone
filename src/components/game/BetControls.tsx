import { Tabs } from 'radix-ui'
import type { GameMode } from '../../types/game'

function CoinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14" width={size} height={size} className="shrink-0">
      <path fill="#2B63F4" d="M14 7A7 7 0 1 1 0 7a7 7 0 0 1 14 0" />
      <path fill="#fff" d="M6.927 11.705a.24.24 0 0 1-.238-.238v-.807c-.924-.06-1.727-.38-2.25-.864a.25.25 0 0 1-.066-.27.24.24 0 0 1 .216-.156h.018a.24.24 0 0 1 .162.066c.445.403 1.11.672 1.92.726V7.474l-.324-.102c-.978-.312-1.596-.798-1.596-1.638 0-.936.756-1.632 1.92-1.722v-.774a.238.238 0 0 1 .476 0v.774c.756.054 1.416.3 1.884.672a.24.24 0 0 1 .072.264.24.24 0 0 1-.216.156.24.24 0 0 1-.156-.054 2.64 2.64 0 0 0-1.584-.57v2.532l.354.108c1.044.324 1.656.792 1.656 1.644 0 .984-.78 1.692-2.01 1.776v.807a.24.24 0 0 1-.238.238m-.238-7.161c-.924.084-1.44.612-1.44 1.236 0 .588.402.96 1.2 1.212l.24.078zm.476 2.994v2.73c.99-.078 1.53-.612 1.53-1.29 0-.606-.39-.984-1.242-1.254z" />
    </svg>
  )
}

interface BetControlsProps {
  mode: GameMode
  setMode: (m: GameMode) => void
  betAmount: number
  setBetAmount: (v: number) => void
  balance: number
  profitOnWin: number
  isRolling: boolean
  onRoll: () => void
  onHalf: () => void
  onDouble: () => void
  onMax: () => void
}

export default function BetControls({
  mode,
  setMode,
  betAmount,
  setBetAmount,
  profitOnWin,
  isRolling,
  onRoll,
  onHalf,
  onDouble,
  onMax,
}: BetControlsProps) {
  return (
    <div className="flex flex-col h-full w-full gap-4">
      {/* Manual/Auto Tabs - height:48px, p:4px, br:12px, bg:dark-700 */}
      <Tabs.Root
        value={mode}
        onValueChange={(v) => setMode(v as GameMode)}
      >
        <Tabs.List className="h-[48px] p-1 bg-dark-700 rounded-xl relative flex">
          {/* Sliding indicator - bg:dark-500 (#343c64), br:8px, h:40px */}
          <div
            className="absolute top-1 bg-dark-500 rounded-lg transition-all duration-200"
            style={{
              left: mode === 'manual' ? '4px' : '50%',
              width: 'calc(50% - 4px)',
              height: 'calc(100% - 8px)',
            }}
          />
          <Tabs.Trigger
            value="manual"
            className="flex-1 z-10 relative text-sm font-semibold text-light-000 cursor-pointer transition-colors duration-100"
          >
            Manual
          </Tabs.Trigger>
          <Tabs.Trigger
            value="auto"
            className="flex-1 z-10 relative text-sm font-semibold text-light-200 cursor-pointer transition-colors duration-100 data-[state=active]:text-light-000"
          >
            Auto
          </Tabs.Trigger>
        </Tabs.List>
      </Tabs.Root>

      {/* Bet Amount Section */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm font-semibold text-light-200">
            Bet Amount
          </span>
          <span className="text-sm font-semibold text-light-200">0 BTC</span>
        </div>
        {/* Input container - bg:dark-700, br:8px, h:48px, p:8px 12px */}
        <div className="bg-dark-700 rounded-lg flex items-center px-3 h-[48px]">
          <CoinIcon size={20} />
          <input
            type="text"
            className="flex-1 bg-transparent text-light-000 text-base font-semibold outline-none px-2 min-w-0"
            placeholder="0.00"
            value={betAmount || ''}
            onChange={(e) => {
              const val = e.target.value
              if (val === '') {
                setBetAmount(0)
                return
              }
              const parsed = parseFloat(val)
              if (!isNaN(parsed)) {
                setBetAmount(parsed)
              }
            }}
          />
          {/* Buttons - bg:dark-500, hover:bg-dark-400, h:32px, br:8px, fs:12px, fw:600 */}
          <div className="flex gap-1.5 shrink-0">
            <button
              onClick={onHalf}
              className="min-w-[32px] h-8 px-2.5 bg-dark-500 hover:bg-dark-400 active:bg-dark-400 rounded-lg text-xs font-semibold text-light-000 transition-colors duration-150 cursor-pointer"
            >
              &frac12;
            </button>
            <button
              onClick={onDouble}
              className="min-w-[32px] h-8 px-2.5 bg-dark-500 hover:bg-dark-400 active:bg-dark-400 rounded-lg text-xs font-semibold text-light-000 transition-colors duration-150 cursor-pointer"
            >
              2x
            </button>
            <button
              onClick={onMax}
              className="min-w-[32px] h-8 px-2.5 bg-dark-500 hover:bg-dark-400 active:bg-dark-400 rounded-lg text-xs font-semibold text-light-000 transition-colors duration-150 cursor-pointer"
            >
              MAX
            </button>
          </div>
        </div>
      </div>

      {/* Spacer to push Profit + Roll Dice to bottom */}
      <div className="flex-1" />

      {/* Profit on Win - color: #a3a5c7 (dark-100), fs:14px, fw:600 */}
      <div className="flex items-center justify-center gap-2 text-sm font-semibold mb-1">
        <span className="text-dark-100">Profit on Win</span>
        <CoinIcon size={20} />
        <span className="text-light-000">
          {profitOnWin.toFixed(2)}
        </span>
      </div>

      {/* Roll Dice Button - bg:#4558ff, hover:#5a6bff, br:8px, h:48px, fw:700 */}
      <button
        onClick={onRoll}
        disabled={isRolling}
        className={`w-full h-[48px] bg-blue-600 hover:bg-blue-500 active:bg-blue-500 disabled:bg-dark-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-bold text-base transition-colors duration-250 cursor-pointer`}
      >
        {isRolling ? (
          <span className="animate-pulse">Rolling...</span>
        ) : (
          'Roll Dice'
        )}
      </button>
    </div>
  )
}
