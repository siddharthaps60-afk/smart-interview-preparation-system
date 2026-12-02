import { User, Bot } from 'lucide-react'

export default function ChatMessage({ message, isUser = false }) {
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-slide-up`}>
      <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
        isUser
          ? 'bg-primary-500 text-white'
          : 'bg-gradient-to-br from-primary-500 to-accent-500 text-white'
      }`}>
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>
      <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
        isUser
          ? 'bg-primary-600 text-white rounded-tr-sm'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-sm'
      }`}>
        <p className="whitespace-pre-wrap leading-relaxed">{message}</p>
      </div>
    </div>
  )
}
