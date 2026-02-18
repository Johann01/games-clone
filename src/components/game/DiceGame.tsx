import { useDiceGame } from '../../hooks/useDiceGame'
import BetControls from './BetControls'
import DiceSlider from './DiceSlider'
import GameSettings from './GameSettings'
import MobileBetControls from './MobileBetControls'

export default function DiceGame() {
  const {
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
    rollDice,
    halfBet,
    doubleBet,
    maxBet,
    profitOnWin,
  } = useDiceGame()

  return (
    <>
      {/* Desktop layout */}
      <div className="hidden lg:flex flex-row h-full overflow-hidden bg-dark-950 rounded-xl">
        {/* Left: Bet Controls */}
        <div className="w-[380px] shrink-0 p-8 bg-dark-900 rounded-l-xl flex flex-col">
          <BetControls
            mode={mode}
            setMode={setMode}
            betAmount={betAmount}
            setBetAmount={setBetAmount}
            balance={balance}
            profitOnWin={profitOnWin}
            isRolling={isRolling}
            onRoll={rollDice}
            onHalf={halfBet}
            onDouble={doubleBet}
            onMax={maxBet}
          />
        </div>

        {/* Right: Slider + Settings */}
        <div className="flex-1 flex flex-col justify-center px-8 py-4 min-h-0">
          <div className="flex-1 flex flex-col justify-center">
            <DiceSlider
              rollOver={rollOver}
              rollDirection={rollDirection}
              onRollOverChange={setRollOver}
              lastResult={lastResult}
              isRolling={isRolling}
            />
          </div>
          <div className="px-8">
            <GameSettings
              multiplier={multiplier}
              rollOver={rollOver}
              winChance={winChance}
              rollDirection={rollDirection}
              onMultiplierChange={setMultiplier}
              onRollOverChange={setRollOver}
              onWinChanceChange={setWinChance}
              onToggleDirection={toggleRollDirection}
            />
          </div>
        </div>
      </div>

      {/* Mobile layout - matches duel.com mobile order */}
      <div className="flex lg:hidden flex-col h-full overflow-y-auto px-4 py-4">
        {/* Slider first on mobile */}
        <DiceSlider
          rollOver={rollOver}
          rollDirection={rollDirection}
          onRollOverChange={setRollOver}
          lastResult={lastResult}
          isRolling={isRolling}
          compact
        />

        {/* Settings */}
        <div className="mt-4">
          <GameSettings
            multiplier={multiplier}
            rollOver={rollOver}
            winChance={winChance}
            rollDirection={rollDirection}
            onMultiplierChange={setMultiplier}
            onRollOverChange={setRollOver}
            onWinChanceChange={setWinChance}
            onToggleDirection={toggleRollDirection}
          />
        </div>

        {/* Mobile bet controls (Roll Dice, Profit, Bet Amount) */}
        <div className="mt-4">
          <MobileBetControls
            betAmount={betAmount}
            setBetAmount={setBetAmount}
            profitOnWin={profitOnWin}
            isRolling={isRolling}
            onRoll={rollDice}
            onHalf={halfBet}
            onDouble={doubleBet}
            onMax={maxBet}
          />
        </div>
      </div>
    </>
  )
}
