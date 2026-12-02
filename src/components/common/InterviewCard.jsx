import { Link } from 'react-router-dom'
import { Clock, FileText, BarChart } from 'lucide-react'

const difficultyColors = {
  Easy: 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-400',
  Medium: 'bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-400',
  Hard: 'bg-error-100 text-error-700 dark:bg-error-900/40 dark:text-error-400',
}

export default function InterviewCard({ interview, onStart, showCategory = true }) {
  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {interview.title}
          </h3>
          {interview.role && (
            <p className="text-sm text-slate-500 dark:text-slate-400">{interview.role}</p>
          )}
        </div>
        {interview.difficulty && (
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColors[interview.difficulty] || difficultyColors.Medium}`}>
            {interview.difficulty}
          </span>
        )}
      </div>

      {interview.description && (
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">{interview.description}</p>
      )}

      <div className="flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500 mb-4">
        {interview.questions && (
          <span className="flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" /> {interview.questions} questions
          </span>
        )}
        {interview.duration && (
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {interview.duration}
          </span>
        )}
        {showCategory && interview.category && (
          <span className="flex items-center gap-1">
            <BarChart className="w-3.5 h-3.5" /> {interview.category}
          </span>
        )}
      </div>

      {onStart ? (
        <button
          onClick={() => onStart(interview)}
          className="w-full py-2.5 text-sm font-semibold rounded-xl bg-primary-600 hover:bg-primary-700 text-white transition-all active:scale-[0.98]"
        >
          Start Interview
        </button>
      ) : (
        <Link
          to="/mock-interview"
          className="block w-full py-2.5 text-sm font-semibold rounded-xl bg-primary-600 hover:bg-primary-700 text-white transition-all active:scale-[0.98] text-center"
        >
          Start Interview
        </Link>
      )}
    </div>
  )
}
