import { useState, useRef, useEffect } from 'react'
import { MessageSquare, Send, Bot, Trash2, Sparkles } from 'lucide-react'
import ChatMessage from '../../components/common/ChatMessage'
import { chatbotResponses, chatbotSuggestions } from '../../data/mockData'
import { chatbotAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

const initialMessages = [
  {
    id: 'welcome',
    message: "Hi! I'm your AI Interview Preparation Assistant. I can help you prepare for technical interviews, understand your scores, review system design topics, and guide your daily practice plan. How can I help you today?",
    isUser: false,
  },
]

export default function ChatbotPage() {
  const { user } = useAuth()
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [sessionId, setSessionId] = useState(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    chatbotAPI.history()
      .then((res) => {
        if (res.data && res.data.length > 0) {
          const loaded = res.data.map(item => ({
            id: item.id,
            message: item.message,
            isUser: item.is_user,
          }))
          setMessages([...initialMessages, ...loaded])
          setSessionId(res.data[0]?.session_id || null)
        }
      })
      .catch(() => {
        // Use default initial welcome message
      })
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const getFallbackResponse = (text) => {
    const normalized = text.toLowerCase().replace(/[?.!]/g, '').trim()
    for (const [key, response] of Object.entries(chatbotResponses)) {
      if (normalized.includes(key)) return response
    }
    return "I'm here to help with your interview preparation! You can ask me about starting mock interviews, understanding your scores, improving specific skills, system design concepts, or how to prepare for specific roles. Try one of the suggested questions below."
  }

  const handleSend = async (text) => {
    const message = text || input
    if (!message.trim() || typing) return

    const userMsg = { id: `user-${Date.now()}`, message, isUser: true }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    const contextPayload = {
      user_name: user?.name,
      target_role: user?.role || 'Software Engineer',
      experience: user?.experience || 'intermediate',
    }

    try {
      const res = await chatbotAPI.send(message, sessionId, contextPayload)
      if (res.data?.session_id) {
        setSessionId(res.data.session_id)
      }
      const replyText = res.data?.reply || getFallbackResponse(message)
      setMessages((prev) => [...prev, { id: `ai-${Date.now()}`, message: replyText, isUser: false }])
    } catch {
      // Fallback
      setTimeout(() => {
        const fallbackText = getFallbackResponse(message)
        setMessages((prev) => [...prev, { id: `ai-${Date.now()}`, message: fallbackText, isUser: false }])
      }, 700)
    } finally {
      setTyping(false)
    }
  }

  const handleClearHistory = async () => {
    try {
      await chatbotAPI.clearHistory()
    } catch {
      // ignore
    }
    setMessages(initialMessages)
    setSessionId(null)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-7rem)] flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">AI Interview Chatbot</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Context-aware coaching and platform guidance</p>
          </div>
        </div>
        {messages.length > 1 && (
          <button
            onClick={handleClearHistory}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl text-slate-500 dark:text-slate-400 hover:text-error-600 hover:bg-error-50 dark:hover:bg-error-950/20 transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" /> Clear History
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-white dark:bg-slate-800/30 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-4 space-y-4 mb-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg.message} isUser={msg.isUser} />
        ))}
        {typing && (
          <div className="flex gap-3 animate-fade-in">
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-primary-500" /> Suggested questions:
          </p>
          <div className="flex flex-wrap gap-2">
            {chatbotSuggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSend(s)}
                className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary-100 dark:hover:bg-primary-900/40 hover:text-primary-600 dark:hover:text-primary-400 transition-all text-left"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex items-center gap-2 bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about your interview preparation..."
          className="flex-1 px-4 py-2.5 text-sm bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
        />
        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || typing}
          className="w-10 h-10 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
