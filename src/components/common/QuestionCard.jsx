import ProgressBar from './ProgressBar'

export default function QuestionCard({ question, index, total, onAnswer, userAnswer, score }) {
  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Question {index + 1} of {total}
        </span>
        {question.difficulty && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            question.difficulty === 'Easy' ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-400' :
            question.difficulty === 'Hard' ? 'bg-error-100 text-error-700 dark:bg-error-900/40 dark:text-error-400' :
            'bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-400'
          }`}>
            {question.difficulty}
          </span>
        )}
      </div>
      <p className="text-base font-medium text-slate-900 dark:text-white mb-4">{question.question}</p>
      {onAnswer && (
        <textarea
          value={userAnswer || ''}
          onChange={(e) => onAnswer(e.target.value)}
          placeholder="Type your answer here..."
          className="w-full min-h-[120px] p-3 text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-y"
        />
      )}
      {score !== undefined && (
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500">Score</span>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{score}/100</span>
          </div>
          <ProgressBar value={score} color={score >= 80 ? 'accent' : score >= 60 ? 'warning' : 'error'} size="sm" />
        </div>
      )}
    </div>
  )
}
