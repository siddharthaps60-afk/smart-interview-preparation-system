import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import {
  Video, BookOpen, Code2, FileText, Briefcase, MessageSquare,
  TrendingUp, Award, Mic, Target, Flame, CheckCircle,
} from 'lucide-react'
import DashboardCard from '../../components/common/DashboardCard'
import ScoreCard from '../../components/common/ScoreCard'
import { AreaChartComponent, RadarChartComponent } from '../../components/common/Chart'
import { useAuth } from '../../context/AuthContext'
import {
  dashboardStats as fallbackStats,
  weeklyScores as fallbackWeekly,
  skillPerformance,
  recommendedPractice,
  recentActivity as fallbackActivity,
} from '../../data/mockData'
import { dashboardAPI } from '../../services/api'

const quickActions = [
  { label: 'Start Mock Interview', icon: Video, link: '/mock-interview', color: 'primary' },
  { label: 'Practice Technical Questions', icon: BookOpen, link: '/practice', color: 'accent' },
  { label: 'Practice Coding', icon: Code2, link: '/coding', color: 'blue' },
  { label: 'Analyze Resume', icon: FileText, link: '/resume-analyzer', color: 'orange' },
  { label: 'Analyze Job Description', icon: Briefcase, link: '/job-description', color: 'warning' },
  { label: 'Ask AI', icon: MessageSquare, link: '/chatbot', color: 'primary' },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    interviewsCompleted: 0,
    averageScore: null,
    technicalScore: null,
    communicationScore: null,
    confidenceScore: null,
    questionsPracticed: 0,
    currentStreak: 0,
  })
  const [weekly, setWeekly] = useState([
    { day: 'Mon', score: 0 },
    { day: 'Tue', score: 0 },
    { day: 'Wed', score: 0 },
    { day: 'Thu', score: 0 },
    { day: 'Fri', score: 0 },
    { day: 'Sat', score: 0 },
    { day: 'Sun', score: 0 },
  ])
  const [activity, setActivity] = useState([])

  const refreshDashboardData = useCallback(() => {
    // Fetch live stats from FastAPI backend
    dashboardAPI.stats()
      .then((res) => {
        if (res.data) {
          const completed = res.data.interviews_completed || 0
          setStats({
            interviewsCompleted: completed,
            averageScore: completed > 0 ? res.data.average_score : null,
            technicalScore: completed > 0 ? res.data.technical_score : null,
            communicationScore: completed > 0 ? res.data.communication_score : null,
            confidenceScore: completed > 0 ? res.data.confidence_score : null,
            questionsPracticed: res.data.questions_practiced || 0,
            currentStreak: res.data.current_streak || 0,
          })
        }
      })
      .catch(() => {})

    dashboardAPI.weekly()
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setWeekly(res.data)
        }
      })
      .catch(() => {})

    dashboardAPI.activity()
      .then((res) => {
        if (Array.isArray(res.data)) {
          setActivity(res.data)
        }
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    refreshDashboardData()
    window.addEventListener('sips_interview_updated', refreshDashboardData)
    return () => window.removeEventListener('sips_interview_updated', refreshDashboardData)
  }, [refreshDashboardData])

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome section */}
      <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="relative z-10">
          <h1 className="text-2xl lg:text-3xl font-bold mb-1">
            {getGreeting()}, {user?.name?.split(' ')[0] || 'Engineer'} 👋
          </h1>
          <p className="text-white/80 text-sm lg:text-base">
            Track your interview performance, practice role competencies, and achieve job readiness.
          </p>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action, i) => (
            <Link
              key={i}
              to={action.link}
              className="group bg-white dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700/50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center transition-transform group-hover:scale-110 ${
                action.color === 'primary' ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400' :
                action.color === 'accent' ? 'bg-accent-100 dark:bg-accent-900/40 text-accent-600 dark:text-accent-400' :
                action.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' :
                action.color === 'orange' ? 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400' :
                'bg-warning-100 dark:bg-warning-900/40 text-warning-600 dark:text-warning-400'
              }`}>
                <action.icon className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-tight">{action.label}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Performance overview */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Performance Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <DashboardCard title="Interviews Completed" value={stats.interviewsCompleted} icon={CheckCircle} color="primary" />
          <DashboardCard title="Avg. Score" value={stats.averageScore !== null ? `${stats.averageScore}%` : 'N/A'} icon={Award} color="accent" />
          <DashboardCard title="Technical" value={stats.technicalScore !== null ? `${stats.technicalScore}%` : 'N/A'} icon={Target} color="blue" />
          <DashboardCard title="Communication" value={stats.communicationScore !== null ? `${stats.communicationScore}%` : 'N/A'} icon={Mic} color="orange" />
          <DashboardCard title="Questions Practiced" value={stats.questionsPracticed} icon={BookOpen} color="primary" />
          <DashboardCard title="Current Streak" value={`${stats.currentStreak} days`} icon={Flame} color="warning" />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Weekly Score Trend</h3>
              <p className="text-xs text-slate-400">Average interview score across recent days</p>
            </div>
            <TrendingUp className="w-5 h-5 text-accent-500" />
          </div>
          <AreaChartComponent data={weekly} xKey="day" yKey="score" color="#3385ff" height={260} />
        </div>

        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Skill Breakdown</h3>
          <p className="text-xs text-slate-400 mb-4">Competency profile based on interview results</p>
          <RadarChartComponent
            data={stats.interviewsCompleted > 0 ? [
              { skill: 'Technical', score: stats.technicalScore || 0 },
              { skill: 'Communication', score: stats.communicationScore || 0 },
              { skill: 'Confidence', score: stats.confidenceScore || 0 },
              { skill: 'Problem Solving', score: stats.averageScore || 0 },
              { skill: 'Consistency', score: Math.min(stats.interviewsCompleted * 10, 100) },
            ] : [
              { skill: 'Technical', score: 0 },
              { skill: 'Communication', score: 0 },
              { skill: 'Confidence', score: 0 },
              { skill: 'Problem Solving', score: 0 },
              { skill: 'Consistency', score: 0 },
            ]}
            dataKey="score"
            nameKey="skill"
            height={260}
          />
        </div>
      </div>

      {/* Score cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <ScoreCard title="Technical" score={stats.technicalScore} icon={Target} color="blue" />
        <ScoreCard title="Communication" score={stats.communicationScore} icon={Mic} color="orange" />
        <ScoreCard title="Confidence" score={stats.confidenceScore} icon={Award} color="warning" />
        <ScoreCard title="Questions" score={stats.questionsPracticed} icon={BookOpen} color="accent" description="total questions answered" />
      </div>

      {/* Recommended practice */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Recommended Practice</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendedPractice.map((item) => (
            <Link
              key={item.id}
              to="/mock-interview"
              className="group bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl shadow-lg`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400">{item.role}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className={`px-2 py-0.5 rounded-full font-semibold ${
                  item.difficulty === 'Easy' ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-400' :
                  item.difficulty === 'Hard' ? 'bg-error-100 text-error-700 dark:bg-error-900/40 dark:text-error-400' :
                  'bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-400'
                }`}>{item.difficulty}</span>
                <span className="text-slate-400">{item.questions} questions</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Recent Activity</h2>
        {activity.length > 0 ? (
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 overflow-hidden">
            {activity.map((act, i) => (
              <div
                key={act.id || i}
                className={`flex items-center gap-4 p-4 ${i !== activity.length - 1 ? 'border-b border-slate-100 dark:border-slate-700/50' : ''} hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  act.type === 'Mock Interview' ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400' :
                  act.type === 'Coding Practice' ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' :
                  act.type === 'System Design' ? 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400' :
                  'bg-accent-100 dark:bg-accent-900/40 text-accent-600 dark:text-accent-400'
                }`}>
                  {act.type === 'Mock Interview' ? <Video className="w-5 h-5" /> :
                   act.type === 'Coding Practice' ? <Code2 className="w-5 h-5" /> :
                   act.type === 'System Design' ? <Target className="w-5 h-5" /> :
                   <BookOpen className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{act.title}</p>
                  <p className="text-xs text-slate-400">{act.type} · {act.duration} · {act.date}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="text-right">
                    <span className={`text-lg font-bold ${act.score >= 80 ? 'text-accent-500' : act.score >= 60 ? 'text-warning-500' : 'text-error-500'}`}>
                      {act.score !== null && act.score !== undefined ? act.score : 'N/A'}
                    </span>
                    <span className="text-xs text-slate-400">/100</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-8 border border-slate-200 dark:border-slate-700/50 text-center">
            <Video className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No interview sessions recorded yet</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">Complete your first AI mock interview to see detailed session history and performance metrics.</p>
            <Link to="/mock-interview" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-colors">
              <Video className="w-4 h-4" /> Start Mock Interview
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
