import { Link } from 'react-router-dom'

export default function DashboardCard({ title, value, icon: Icon, color = 'primary', trend, link, linkText, children }) {
  const colorMap = {
    primary: { bg: 'bg-primary-50 dark:bg-primary-950/30', text: 'text-primary-600 dark:text-primary-400', iconBg: 'bg-primary-500' },
    accent: { bg: 'bg-accent-50 dark:bg-accent-950/30', text: 'text-accent-600 dark:text-accent-400', iconBg: 'bg-accent-500' },
    warning: { bg: 'bg-warning-50 dark:bg-warning-950/30', text: 'text-warning-600 dark:text-warning-400', iconBg: 'bg-warning-500' },
    error: { bg: 'bg-error-50 dark:bg-error-950/30', text: 'text-error-600 dark:text-error-400', iconBg: 'bg-error-500' },
    blue: { bg: 'bg-blue-50 dark:bg-blue-950/30', text: 'text-blue-600 dark:text-blue-400', iconBg: 'bg-blue-500' },
    orange: { bg: 'bg-orange-50 dark:bg-orange-950/30', text: 'text-orange-600 dark:text-orange-400', iconBg: 'bg-orange-500' },
  }

  const c = colorMap[color] || colorMap.primary

  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/20 transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-11 h-11 rounded-xl ${c.iconBg} flex items-center justify-center shadow-lg`}>
          {Icon && <Icon className="w-5 h-5 text-white" />}
        </div>
        {trend && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${trend > 0 ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-400' : 'bg-error-100 text-error-700 dark:bg-error-900/40 dark:text-error-400'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      {value !== undefined && (
        <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{value}</p>
      )}
      {title && <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>}
      {children}
      {link && linkText && (
        <Link to={link} className={`mt-3 inline-flex items-center text-sm font-semibold ${c.text} hover:underline`}>
          {linkText} →
        </Link>
      )}
    </div>
  )
}
