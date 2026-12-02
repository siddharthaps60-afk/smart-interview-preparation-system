import { useState, useEffect } from 'react'
import { TrendingUp, Target, Flame, Award } from 'lucide-react'
import DashboardCard from '../../components/common/DashboardCard'
import ScoreCard from '../../components/common/ScoreCard'
import ProgressBar from '../../components/common/ProgressBar'
import { LineChartComponent, AreaChartComponent, RadarChartComponent } from '../../components/common/Chart'
import { progressData as fallbackProgress, monthlyImprovement } from '../../data/mockData'
import { progressAPI } from '../../services/api'

export default function ProgressPage() {
  const [data, setData] = useState({
    overall: 0,
    technical: 0,
    communication: 0,
    coding: 0,
    systemDesign: 0,
    consistency: 0,
    weeklyData: [],
    weakestAreas: [],
    recommendedPractice: [],
  })
  const [hasInterviews, setHasInterviews] = useState(false)

  useEffect(() => {
    progressAPI.get()
      .then((res) => {
        if (res.data) {
          const hasData = res.data.overall > 0 || (Array.isArray(res.data.weekly_data) && res.data.weekly_data.length > 0)
          setHasInterviews(hasData)
          setData({
            overall: res.data.overall || 0,
            technical: res.data.technical || 0,
            communication: res.data.communication || 0,
            coding: res.data.coding || 0,
            systemDesign: res.data.system_design || 0,
            consistency: res.data.consistency || 0,
            weeklyData: Array.isArray(res.data.weekly_data) ? res.data.weekly_data : [],
            weakestAreas: Array.isArray(res.data.weakest_areas) ? res.data.weakest_areas : [],
            recommendedPractice: Array.isArray(res.data.recommended_practice)
              ? res.data.recommended_practice.map(rp => ({
                  topic: rp.topic,
                  priority: rp.priority,
                  estimatedTime: rp.estimated_time || '1.5 hours',
                }))
              : [],
          })
        }
      })
      .catch(() => {})
  }, [])

  const { overall, technical, communication, coding, systemDesign, consistency, weeklyData, weakestAreas, recommendedPractice } = data

  const radarData = [
    { skill: 'Technical', score: technical },
    { skill: 'Communication', score: communication },
    { skill: 'Coding', score: coding },
    { skill: 'System Design', score: systemDesign },
    { skill: 'Consistency', score: consistency },
  ]

  const weeklyLines = [
    { key: 'technical', color: '#3385ff' },
    { key: 'communication', color: '#f59e0b' },
    { key: 'coding', color: '#10b981' },
    { key: 'systemDesign', color: '#ef4444' },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Progress & Performance Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Track your interview preparation journey and skill progression</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <DashboardCard title="Overall Score" value={hasInterviews ? `${overall}%` : 'N/A'} icon={Award} color="primary" />
        <DashboardCard title="Technical" value={hasInterviews ? `${technical}%` : 'N/A'} icon={Target} color="blue" />
        <DashboardCard title="Communication" value={hasInterviews ? `${communication}%` : 'N/A'} icon={TrendingUp} color="orange" />
        <DashboardCard title="Coding" value={hasInterviews ? `${coding}%` : 'N/A'} icon={Target} color="accent" />
        <DashboardCard title="System Design" value={hasInterviews ? `${systemDesign}%` : 'N/A'} icon={Target} color="warning" />
        <DashboardCard title="Consistency" value={hasInterviews ? `${consistency}%` : '0%'} icon={Flame} color="primary" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Weekly Score Trends</h3>
          <LineChartComponent
            data={weeklyData.length > 0 ? weeklyData : [
              { week: 'W1', technical: 0, communication: 0, coding: 0, systemDesign: 0 },
              { week: 'W2', technical: 0, communication: 0, coding: 0, systemDesign: 0 },
              { week: 'W3', technical: 0, communication: 0, coding: 0, systemDesign: 0 },
              { week: 'W4', technical: 0, communication: 0, coding: 0, systemDesign: 0 },
            ]}
            xKey="week"
            lines={weeklyLines}
            height={260}
          />
        </div>
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Skill Performance Breakdown</h3>
          <RadarChartComponent data={radarData} dataKey="score" nameKey="skill" height={260} />
        </div>
      </div>

      {/* Monthly Improvement */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Monthly Improvement Rate</h3>
        <AreaChartComponent
          data={hasInterviews ? monthlyImprovement : [
            { month: 'W1', score: 0 },
            { month: 'W2', score: 0 },
            { month: 'W3', score: 0 },
            { month: 'W4', score: 0 },
          ]}
          xKey="month"
          yKey="score"
          color="#10b981"
          height={220}
        />
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <ScoreCard title="Technical" score={hasInterviews ? technical : 'N/A'} color="blue" />
        <ScoreCard title="Communication" score={hasInterviews ? communication : 'N/A'} color="orange" />
        <ScoreCard title="Coding" score={hasInterviews ? coding : 'N/A'} color="accent" />
        <ScoreCard title="System Design" score={hasInterviews ? systemDesign : 'N/A'} color="warning" />
        <ScoreCard title="Consistency" score={hasInterviews ? consistency : 0} color="primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Weakest Areas */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Your Weakest Areas</h3>
          {weakestAreas.length > 0 ? (
            <div className="space-y-4">
              {weakestAreas.map((area, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{area.area}</span>
                    <span className={`text-sm font-bold ${area.score >= 70 ? 'text-warning-500' : 'text-error-500'}`}>{area.score}/100</span>
                  </div>
                  <ProgressBar value={area.score} color={area.score >= 70 ? 'warning' : 'error'} size="sm" />
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{area.recommendation}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-slate-400 dark:text-slate-500 text-sm">
              Complete mock interviews to generate diagnostic reports on your skill weaknesses.
            </div>
          )}
        </div>

        {/* Recommended Practice */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Recommended Next Practice</h3>
          {recommendedPractice.length > 0 ? (
            <div className="space-y-3">
              {recommendedPractice.map((rec, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    rec.priority === 'High' ? 'bg-error-100 dark:bg-error-900/40 text-error-600 dark:text-error-400' : 'bg-warning-100 dark:bg-warning-900/40 text-warning-600 dark:text-warning-400'
                  }`}>
                    <Target className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{rec.topic}</p>
                    <p className="text-xs text-slate-400">{rec.priority} Priority · {rec.estimatedTime}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-slate-400 dark:text-slate-500 text-sm">
              Recommendations will appear after your first interview evaluation.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
