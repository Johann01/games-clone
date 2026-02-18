import { motion } from 'motion/react'
import clsx from 'clsx'

interface ResultBadgeProps {
  result: {
    roll: number
    won: boolean
    id: string
  }
}

export default function ResultBadge({ result }: ResultBadgeProps) {
  return (
    <motion.div
      className="absolute -top-2"
      animate={{
        left: `${result.roll}%`,
      }}
      transition={{
        left: { type: 'spring', stiffness: 60, damping: 12 },
      }}
      style={{ translateX: '-50%' }}
    >
      <motion.div
        key={result.id}
        initial={{ opacity: 0, scale: 0.5, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={clsx(
          'relative px-3 py-1 rounded-md text-white font-bold text-sm whitespace-nowrap',
          result.won ? 'bg-green-600' : 'bg-red-500'
        )}
      >
        {result.roll.toFixed(2)}
        <div
          className={clsx(
            'absolute left-1/2 -translate-x-1/2 -bottom-[6px] w-0 h-0',
            'border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent',
            result.won
              ? 'border-t-[6px] border-t-green-600'
              : 'border-t-[6px] border-t-red-500'
          )}
        />
      </motion.div>
    </motion.div>
  )
}
