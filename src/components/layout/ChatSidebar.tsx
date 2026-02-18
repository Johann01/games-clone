import { useRef, useEffect } from 'react'
import { Send } from 'lucide-react'
import { useMockChat } from '../../hooks/useMockChat'

export default function ChatSidebar() {
  const { messages, onlineCount } = useMockChat()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <aside className="w-[280px] h-full bg-dark-800 border-r border-dark-600 flex flex-col shrink-0">
      {/* Online count */}
      <div className="px-4 py-3 border-b border-dark-600">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-600" />
          <span className="text-sm font-medium text-light-000">
            {onlineCount} Online
          </span>
        </div>
      </div>

      {/* Announcement banner */}
      <div className="mx-3 mt-3 mb-2 px-3 py-2 bg-dark-700 rounded-lg">
        <p className="text-xs text-light-200 leading-relaxed">
          Weekly leaderboard competition is live! Top 10 players share the $5,000
          prize pool. Check the leaderboard for standings.
        </p>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className="group">
            {/* Occasionally show a reply quote for visual variety */}
            {msg.message.length > 25 && Math.random() > 0.85 && (
              <div className="mb-1 pl-3 border-l-2 border-dark-500">
                <p className="text-xs text-light-200 truncate">
                  @SomeUser: Nice win there!
                </p>
              </div>
            )}
            <div className="flex items-start gap-2">
              <div
                className="w-6 h-6 rounded-full shrink-0 mt-0.5"
                style={{ backgroundColor: msg.avatarColor }}
              />
              <div className="min-w-0">
                <span className="text-sm font-bold text-light-000">
                  {msg.username}
                </span>{' '}
                <span className="text-sm text-light-100">{msg.message}</span>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="px-3 py-3 border-t border-dark-600">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Say something..."
            disabled
            className="flex-1 bg-dark-700 rounded-lg px-3 py-2 text-sm text-light-200 placeholder:text-light-200/60 outline-none cursor-not-allowed"
          />
          <button
            disabled
            className="p-2 text-light-200 hover:text-light-000 transition-colors cursor-not-allowed opacity-50"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}
