import { useEffect, useState } from 'react'

export default function Timer({ seconds, onExpire, autoStart = false, showControls = false }) {
  const [timeLeft, setTimeLeft] = useState(seconds)
  const [running, setRunning] = useState(autoStart)

  useEffect(() => {
    setTimeLeft(seconds)
  }, [seconds])

  useEffect(() => {
    if (!running) return
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          setRunning(false)
          onExpire && onExpire()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [running, onExpire])

  const formatTime = (s) => {
    const mins = Math.floor(s / 60)
    const secs = s % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const isLow = timeLeft <= 60

  return (
    <div className="flex items-center gap-3">
      {showControls && (
        <button
          onClick={() => setRunning(!running)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
        >
          {running ? 'Pause' : 'Start'}
        </button>
      )}
      <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-lg ${
        isLow
          ? 'bg-error-100 dark:bg-error-900/40 text-error-600 dark:text-error-400 animate-pulse'
          : 'bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200'
      }`}>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6l4 2" />
        </svg>
        {formatTime(timeLeft)}
      </div>
    </div>
  )
}
