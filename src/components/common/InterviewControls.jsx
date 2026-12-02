import { Mic, Square, Send, SkipForward, RotateCcw, PhoneOff } from 'lucide-react'

export default function InterviewControls({
  isRecording,
  recordingTime = 0,
  onStartRecording,
  onStopRecording,
  onSubmit,
  onSkip,
  onRepeat,
  onEnd,
  disabled,
  canSubmit = true,
  isSubmitting = false,
}) {
  const formatTime = (s) => {
    const mins = Math.floor(s / 60)
    const secs = s % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-4 bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50">
      {!isRecording ? (
        <button
          onClick={onStartRecording}
          disabled={disabled || isSubmitting}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-error-500 hover:bg-error-600 text-white text-sm font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          title="Start voice dictation"
        >
          <Mic className="w-4 h-4" /> Start Recording
        </button>
      ) : (
        <button
          onClick={onStopRecording}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-sm font-semibold transition-all active:scale-95 animate-pulse shadow-sm"
          title="Stop voice recording"
        >
          <Square className="w-4 h-4 text-error-400" />
          <span>Stop Recording</span>
          <span className="font-mono text-xs bg-black/30 px-2 py-0.5 rounded-md text-error-200">
            {formatTime(recordingTime)}
          </span>
        </button>
      )}

      <button
        onClick={onSubmit}
        disabled={disabled || !canSubmit || isSubmitting}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        title={!canSubmit ? "Enter an answer to submit for evaluation" : "Submit answer"}
      >
        <Send className="w-4 h-4" /> {isSubmitting ? 'Evaluating...' : 'Submit Answer'}
      </button>

      <button
        onClick={onSkip}
        disabled={disabled || isSubmitting}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 text-sm font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <SkipForward className="w-4 h-4" /> Skip
      </button>

      <button
        onClick={onRepeat}
        disabled={disabled || isSubmitting}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 text-sm font-semibold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <RotateCcw className="w-4 h-4" /> Repeat
      </button>

      <button
        onClick={onEnd}
        disabled={isSubmitting}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-error-500 hover:bg-error-600 text-white text-sm font-semibold transition-all active:scale-95 ml-auto disabled:opacity-50"
      >
        <PhoneOff className="w-4 h-4" /> End Interview
      </button>
    </div>
  )
}
