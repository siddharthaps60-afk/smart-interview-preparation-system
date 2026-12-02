import ProgressBar from './ProgressBar'

export default function ScoreCard({ title, score, maxScore = 100, icon: Icon, color = 'primary', description }) {
  const colors = {
    primary: 'from-primary-500 to-primary-700',
    accent: 'from-accent-500 to-accent-700',
    warning: 'from-warning-400 to-warning-600',
    error: 'from-error-400 to-error-600',
    blue: 'from-blue-500 to-blue-700',
    orange: 'from-orange-400 to-orange-600',
  }

  const barColors = {
    primary: 'primary',
    accent: 'accent',
    warning: 'warning',
    error: 'error',
    blue: 'blue',
    orange: 'orange',
  }

  const getScoreColor = (s) => {
    if (s === null || s === undefined || s === 'N/A' || s === '--') return 'text-slate-400 dark:text-slate-500'
    if (s >= 80) return 'text-accent-500'
    if (s >= 60) return 'text-warning-500'
    return 'text-error-500'
  }

  const displayScore = score === null || score === undefined ? 'N/A' : score
  const numericScore = typeof score === 'number' ? score : 0

  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="w-5 h-5 text-slate-400" />}
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{title}</span>
        </div>
        <span className={`text-2xl font-bold ${getScoreColor(score)}`}>{displayScore}</span>
      </div>
      <ProgressBar value={numericScore} max={maxScore} color={barColors[color]} size="md" />
      {description && <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">{description}</p>}
    </div>
  )
}
