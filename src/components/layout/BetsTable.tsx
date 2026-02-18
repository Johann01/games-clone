import { Tabs, Switch } from 'radix-ui'
import { Dice5, Circle, Bomb, CircleDot, TrendingUp } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMockBets } from '../../hooks/useMockBets'
import { formatCurrency, formatMultiplier, formatBetId } from '../../lib/formatters'
import type { GameType } from '../../types/bets'

const GAME_ICONS: Record<GameType, React.ElementType> = {
  Dice: Dice5,
  Plinko: Circle,
  Mines: Bomb,
  Casino: CircleDot,
  Crash: TrendingUp,
}

const TAB_ITEMS = [
  { value: 'all', label: 'All Bets' },
  { value: 'my', label: 'My Bets' },
  { value: 'high', label: 'High Rollers' },
] as const

export default function BetsTable() {
  const { bets, liveBetsEnabled, setLiveBetsEnabled, activeTab, setActiveTab } = useMockBets()

  return (
    <div className="w-full bg-dark-800 border-t border-dark-600">
      {/* Header row */}
      <div className="flex items-center justify-between px-4 py-2">
        {/* Tabs */}
        <Tabs.Root value={activeTab} onValueChange={(v) => setActiveTab(v as 'all' | 'my' | 'high')}>
          <Tabs.List className="flex items-center gap-1">
            {TAB_ITEMS.map(({ value, label }) => (
              <Tabs.Trigger
                key={value}
                value={value}
                className="px-4 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer text-light-200 data-[state=active]:bg-dark-600 data-[state=active]:text-light-000"
              >
                {label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>

        {/* Live Bets toggle */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-600" />
          <span className="text-sm text-light-200">Live Bets</span>
          <Switch.Root
            checked={liveBetsEnabled}
            onCheckedChange={setLiveBetsEnabled}
            className="w-10 h-5 bg-dark-600 rounded-full relative transition-colors cursor-pointer data-[state=checked]:bg-green-600"
          >
            <Switch.Thumb className="block w-4 h-4 bg-white rounded-full transition-transform translate-x-0.5 data-[state=checked]:translate-x-5" />
          </Switch.Root>
        </div>
      </div>

      {/* Table */}
      <table className="w-full">
        <thead>
          <tr className="text-xs text-light-200 uppercase">
            <th className="text-left px-4 py-2 font-medium">Game</th>
            <th className="text-left px-4 py-2 font-medium">Player</th>
            <th className="text-right px-4 py-2 font-medium">Wager</th>
            <th className="text-right px-4 py-2 font-medium">Multi</th>
            <th className="text-right px-4 py-2 font-medium">Payout</th>
            <th className="text-right px-4 py-2 font-medium">Bet ID</th>
          </tr>
        </thead>
        <AnimatePresence initial={false}>
          <tbody>
            {bets.map((bet) => {
              const Icon = GAME_ICONS[bet.game]
              const won = bet.payout !== null

              return (
                <motion.tr
                  key={bet.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-sm border-b border-dark-700/50"
                >
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-light-200" />
                      <span className="text-light-000">{bet.game}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-light-000">{bet.player}</td>
                  <td className="px-4 py-2 text-right text-light-000">
                    {formatCurrency(bet.wager)}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <span className={won ? 'text-light-000' : 'text-light-200'}>
                      {won ? formatMultiplier(bet.multiplier) : '0x'}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-right">
                    {won ? (
                      <span className="text-green-500">
                        {formatCurrency(bet.payout!)}
                      </span>
                    ) : (
                      <span className="text-light-200">-</span>
                    )}
                  </td>
                  <td className="px-4 py-2 text-right text-light-200">
                    {formatBetId(bet.id)}
                  </td>
                </motion.tr>
              )
            })}
          </tbody>
        </AnimatePresence>
      </table>
    </div>
  )
}
