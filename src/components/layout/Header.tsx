import {
  X,
  CircleDot,
  Trophy,
  ChevronDown,
  Wallet,
  User,
} from 'lucide-react'

const navItems = [
  { label: 'Originals', icon: X, active: true },
  { label: 'Casino', icon: CircleDot, active: false },
  { label: 'Sports', icon: Trophy, active: false },
] as const

export default function Header() {
  return (
    <header className="h-14 bg-dark-800 border-b border-dark-600 flex items-center justify-between px-4 md:px-8 shrink-0">
      {/* Left: Logo */}
      <div className="flex items-center">
        <span className="text-2xl font-black italic text-light-000 select-none">
          Duel
        </span>
      </div>

      {/* Center: Nav items */}
      <nav className="hidden md:flex items-center gap-6">
        {navItems.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            className="relative flex items-center gap-2 px-2 py-4 text-sm font-medium transition-colors cursor-pointer"
          >
            <Icon
              size={16}
              className={active ? 'text-light-000' : 'text-light-200'}
            />
            <span className={active ? 'text-light-000' : 'text-light-200'}>
              {label}
            </span>
            {active && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
            )}
          </button>
        ))}
      </nav>

      {/* Right: Balance, Wallet, Avatar */}
      <div className="flex items-center gap-3">
        {/* Balance dropdown */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-dark-700 transition-colors cursor-pointer">
          <span className="w-2 h-2 rounded-full bg-yellow-500" />
          <span className="text-sm font-medium text-light-000">$0.00</span>
          <ChevronDown size={14} className="text-light-200" />
        </button>

        {/* Wallet button */}
        <button className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-light-000 text-sm font-medium rounded-lg transition-colors cursor-pointer">
          <Wallet size={16} />
          <span>Wallet</span>
        </button>

        {/* User avatar */}
        <button className="w-8 h-8 rounded-full bg-dark-600 flex items-center justify-center hover:bg-dark-500 transition-colors cursor-pointer">
          <User size={16} className="text-light-200" />
        </button>
      </div>
    </header>
  )
}
