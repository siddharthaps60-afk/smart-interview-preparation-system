import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Video, Library, BookOpen, Code2, Network,
  FileText, Briefcase, TrendingUp, History, MessageSquare,
  Settings, X, Brain,
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/mock-interview', label: 'Mock Interview', icon: Video },
  { to: '/interview-library', label: 'Interview Library', icon: Library },
  { to: '/practice', label: 'Practice', icon: BookOpen },
  { to: '/coding', label: 'Coding Interview', icon: Code2 },
  { to: '/system-design', label: 'System Design', icon: Network },
  { to: '/resume-analyzer', label: 'Resume Analyzer', icon: FileText },
  { to: '/job-description', label: 'Job Description', icon: Briefcase },
  { to: '/progress', label: 'Progress', icon: TrendingUp },
  { to: '/history', label: 'Interview History', icon: History },
  { to: '/chatbot', label: 'AI Chatbot', icon: MessageSquare },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed lg:sticky top-0 left-0 z-40
        h-screen w-72 flex-shrink-0
        bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800
        flex flex-col
        transition-transform duration-300 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 dark:border-slate-800">
          <NavLink to="/dashboard" className="flex items-center gap-2.5" onClick={onClose}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-slate-900 dark:text-white">Smart Interview</p>
              <p className="text-xs text-slate-400">Preparation System</p>
            </div>
          </NavLink>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                }
              `}
            >
              <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800">
          <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl p-3 text-white">
            <p className="text-xs font-semibold">Upgrade to Pro</p>
            <p className="text-xs opacity-80 mt-0.5">Unlock AI-powered feedback</p>
          </div>
        </div>
      </aside>
    </>
  )
}
