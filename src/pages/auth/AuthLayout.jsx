import { Link } from 'react-router-dom'
import { Brain, CheckCircle } from 'lucide-react'

const features = [
  'AI-powered mock interviews',
  'Practice coding & system design',
  'Track your progress over time',
  'Get personalized feedback',
]

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-300 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 text-white">
          <Link to="/" className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-lg font-bold">Smart Interview</p>
              <p className="text-sm opacity-80">Preparation System</p>
            </div>
          </Link>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Ace your next interview with confidence
          </h1>
          <p className="text-lg opacity-80 mb-10">
            Practice with AI-powered mock interviews, get instant feedback, and track your progress.
          </p>
          <div className="space-y-3">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent-300 flex-shrink-0" />
                <span className="text-sm opacity-90">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Smart Interview</p>
              <p className="text-xs text-slate-400">Preparation System</p>
            </div>
          </Link>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{title}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">{subtitle}</p>

          {children}
        </div>
      </div>
    </div>
  )
}
