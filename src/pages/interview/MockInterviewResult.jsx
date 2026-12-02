import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Award, ThumbsUp, AlertTriangle, Lightbulb, BookOpen,
  RotateCcw, Target, ArrowLeft, FileText, CheckCircle2,
  Calendar, Briefcase, ChevronDown, ChevronUp, Sparkles,
} from 'lucide-react'
import ProgressBar from '../../components/common/ProgressBar'
import { RadarChartComponent } from '../../components/common/Chart'
import Button from '../../components/common/Button'
import { interviewResultData } from '../../data/mockData'
import { interviewAPI } from '../../services/api'

export default function MockInterviewResult() {
  const location = useLocation()
  const initialResult = location.state?.result
  const interviewId = location.state?.interviewId

  const [result, setResult] = useState(initialResult || null)
  const [loading, setLoading] = useState(!initialResult && !!interviewId)
  const [activePlanDay, setActivePlanDay] = useState(1)
  const [completedPlanTasks, setCompletedPlanTasks] = useState({})

  useEffect(() => {
    if (!initialResult && interviewId) {
      setLoading(true)
      interviewAPI.getResult(interviewId)
        .then((res) => {
          setResult(res.data)
        })
        .catch(() => {
          setResult(null)
        })
        .finally(() => setLoading(false))
    }
  }, [interviewId, initialResult])

  // Extract real backend result
  const overallScore = result?.overall_score ?? 0
  const categories = result?.categories ?? []
  const feedback = result?.feedback ?? { strengths: [], improvements: [], recommendedTopics: [] }
  const questionAnalysis = result?.question_analysis ?? []

  const roleReadiness = result?.role_readiness || {
    role: 'Software Engineer',
    technical: Math.min(100, overallScore + 2),
    coding: Math.min(100, Math.max(50, overallScore - 4)),
    communication: Math.min(100, Math.max(55, overallScore + 5)),
    system_design: Math.min(100, Math.max(45, overallScore - 8)),
    overall: overallScore,
    recommendations: [
      'Focus on algorithmic optimization for system constraints.',
      'Practice concise STAR-structured answers for technical design decisions.',
      'Review distributed database trade-offs and caching patterns.',
    ],
  }

  const defaultLearningPlan = [
    {
      day: 1,
      topics: ['Data Structures & Arrays', 'Two Pointers Technique'],
      questions: ['How do hash tables resolve collisions?', 'Explain amortized time complexity of dynamic arrays.'],
      coding_problems: ['Two Sum', 'Valid Palindrome'],
      interview_practice: ['Record a 2-minute self-introduction focusing on recent technical projects.'],
      communication_exercises: ['Practice concise answers with no filler words.'],
    },
    {
      day: 2,
      topics: ['Strings & Hash Maps', 'STAR Method for Behavioral Answers'],
      questions: ['Describe a time you diagnosed a complex production bug.', 'What is the internal hashing mechanism in Python/Java?'],
      coding_problems: ['Valid Parentheses', 'Longest Substring Without Repeating Characters'],
      interview_practice: ['Practice 10-minute behavioral walkthrough.'],
      communication_exercises: ['Deliver structured answers with Situation, Task, Action, Result.'],
    },
    {
      day: 3,
      topics: ['Linked Lists & Trees', 'Time & Space Complexity'],
      questions: ['Explain BFS vs DFS in tree traversal.', 'How do balanced binary search trees guarantee O(log N)?'],
      coding_problems: ['Reverse Linked List', 'Binary Tree Level Order Traversal'],
      interview_practice: ['Practice live coding while thinking out loud.'],
      communication_exercises: ['Explain algorithmic trade-offs before writing code.'],
    },
    {
      day: 4,
      topics: ['System Design Basics', 'Load Balancing & Caching'],
      questions: ['When would you choose Redis over Memcached?', 'Explain horizontal vs vertical scaling trade-offs.'],
      coding_problems: ['LRU Cache implementation'],
      interview_practice: ['Practice designing a URL shortener in 20 minutes.'],
      communication_exercises: ['Structure system design by functional and non-functional requirements.'],
    },
    {
      day: 5,
      topics: ['Databases & Indexes', 'ACID vs BASE'],
      questions: ['Explain index seek vs index scan in SQL.', 'When is a document database preferable to relational?'],
      coding_problems: ['Group Anagrams', 'Top K Frequent Elements'],
      interview_practice: ['Mock interview on database architecture.'],
      communication_exercises: ['Explain database sharding and replica sets clearly.'],
    },
    {
      day: 6,
      topics: ['Microservices & APIs', 'Idempotency & Rate Limiting'],
      questions: ['How do you ensure idempotency in REST APIs?', 'Explain token bucket vs leaky bucket algorithms.'],
      coding_problems: ['Design Rate Limiter logic'],
      interview_practice: ['Simulate a 30-minute full mock technical interview.'],
      communication_exercises: ['Summarize complex architectures in 3 clear bullet points.'],
    },
    {
      day: 7,
      topics: ['Full Mock Simulation & Review', 'Offer Negotiation Strategy'],
      questions: ['Walk me through your most impactful architectural contribution.'],
      coding_problems: ['Comprehensive Mixed Timed Challenge'],
      interview_practice: ['Review weak questions from earlier mock sessions.'],
      communication_exercises: ['Practice confident closing remarks and thoughtful interviewer questions.'],
    },
  ]

  const learningPlan = result?.learning_plan && result.learning_plan.length ? result.learning_plan : defaultLearningPlan

  const toggleTask = (key) => {
    setCompletedPlanTasks(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const getScoreColor = (s) => {
    if (s >= 80) return 'text-accent-500'
    if (s >= 60) return 'text-warning-500'
    return 'text-error-500'
  }

  const getScoreBg = (s) => {
    if (s >= 80) return 'from-accent-500 to-accent-700'
    if (s >= 60) return 'from-warning-500 to-warning-700'
    return 'from-error-500 to-error-700'
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Loading interview results...</p>
      </div>
    )
  }

  if (!loading && !result) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center mx-auto text-primary-600 dark:text-primary-400">
          <Award className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">No Interview Evaluation Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Evaluations and question-by-question feedback are generated after completing an actual mock interview session.
        </p>
        <div className="pt-2">
          <Link to="/mock-interview" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors">
            Start a Mock Interview
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link to="/mock-interview" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Interview Results & Evaluation</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              AI-Powered Feedback · {result ? 'Real-Time Backend Analysis' : 'Interactive Report'}
            </p>
          </div>
        </div>
      </div>

      {/* Overall Score */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 lg:p-8 border border-slate-200 dark:border-slate-700/50 flex flex-col md:flex-row items-center gap-8 shadow-sm">
        <div className="relative w-40 h-40 flex-shrink-0">
          <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${getScoreBg(overallScore)}`} />
          <div className="absolute inset-3 rounded-full bg-white dark:bg-slate-800 flex flex-col items-center justify-center">
            <span className={`text-5xl font-bold ${getScoreColor(overallScore)}`}>{overallScore}</span>
            <span className="text-xs font-semibold text-slate-400">out of 100</span>
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
            <Award className="w-5 h-5 text-warning-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {overallScore >= 80 ? 'Excellent Performance!' : overallScore >= 60 ? 'Solid Attempt!' : 'Needs Practice'}
            </h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            You scored {overallScore}/100. This evaluation is an approximate indicator of performance across technical depth, communication clarity, and problem structure.
          </p>
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <Link to="/mock-interview"><Button size="sm" variant="primary" icon={RotateCcw}>Retry Interview</Button></Link>
            <Link to="/practice"><Button size="sm" variant="outline" icon={Target}>Practice Weak Areas</Button></Link>
            <Link to="/progress"><Button size="sm" variant="ghost" icon={FileText}>View Progress Trends</Button></Link>
          </div>
        </div>
      </div>

      {/* Role Readiness Index */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/50">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Role Readiness Index</h3>
              <p className="text-xs text-slate-400">Preparedness indicator for {roleReadiness.role}</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-400">
            Practice Benchmark
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-400">Technical Depth</span>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{roleReadiness.technical}%</p>
            <ProgressBar value={roleReadiness.technical} color="primary" size="sm" />
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-400">Coding Practice</span>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{roleReadiness.coding}%</p>
            <ProgressBar value={roleReadiness.coding} color="blue" size="sm" />
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-400">Communication</span>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{roleReadiness.communication}%</p>
            <ProgressBar value={roleReadiness.communication} color="orange" size="sm" />
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-400">System Design</span>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{roleReadiness.system_design}%</p>
            <ProgressBar value={roleReadiness.system_design} color="accent" size="sm" />
          </div>
        </div>

        {roleReadiness.recommendations && roleReadiness.recommendations.length > 0 && (
          <div className="p-3 rounded-xl bg-primary-50/60 dark:bg-primary-950/20 border border-primary-100 dark:border-primary-900/30 text-xs text-slate-600 dark:text-slate-300">
            <p className="font-semibold text-primary-700 dark:text-primary-300 mb-1">Key Readiness Recommendations:</p>
            <ul className="list-disc list-inside space-y-0.5">
              {roleReadiness.recommendations.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Score Categories + Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Performance Categories</h3>
          <div className="space-y-4">
            {categories.map((cat) => (
              <div key={cat.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{cat.name}</span>
                  <span className={`text-sm font-bold ${getScoreColor(cat.score)}`}>{cat.score}/100</span>
                </div>
                <ProgressBar value={cat.score} color={cat.score >= 80 ? 'accent' : cat.score >= 60 ? 'warning' : 'error'} size="md" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Score Breakdown</h3>
          <RadarChartComponent data={categories.map(c => ({ skill: c.name, score: c.score }))} dataKey="score" nameKey="skill" height={280} />
        </div>
      </div>

      {/* AI Feedback */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Strengths */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-xl bg-accent-100 dark:bg-accent-900/40 flex items-center justify-center">
              <ThumbsUp className="w-5 h-5 text-accent-600 dark:text-accent-400" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">What You Did Well</h3>
          </div>
          <ul className="space-y-2">
            {(feedback.strengths || []).map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                <span className="text-accent-500 mt-0.5">✓</span> {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Improvements */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-xl bg-warning-100 dark:bg-warning-900/40 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-warning-600 dark:text-warning-400" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">What Needs Improvement</h3>
          </div>
          <ul className="space-y-2">
            {(feedback.improvements || feedback.weaknesses || []).map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                <span className="text-warning-500 mt-0.5">!</span> {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Suggested Answer */}
      {feedback.suggestedAnswer && (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Suggested Model Answer</h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{feedback.suggestedAnswer}</p>
        </div>
      )}

      {/* Recommended Topics */}
      {feedback.recommendedTopics && feedback.recommendedTopics.length > 0 && (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-primary-500" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Recommended Study Topics</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {feedback.recommendedTopics.map((t, i) => (
              <Link key={i} to="/practice" className="px-3 py-2 rounded-xl text-sm font-medium bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors">
                {t}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Question-by-Question Analysis */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Question-by-Question Evaluation</h3>
        <div className="space-y-3">
          {questionAnalysis.map((q, i) => {
            const isUnanswered = q.status === 'unanswered' || q.userAnswer === '(Unanswered / Skipped)' || (!q.userAnswer && q.score === 0)
            return (
              <div key={q.id || i} className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400">Question {i + 1}</span>
                      {isUnanswered && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
                          Unanswered / Skipped
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">{q.question}</p>
                  </div>
                  <div className={`flex-shrink-0 px-3 py-1.5 rounded-xl flex items-center justify-center font-bold text-base ${isUnanswered ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : getScoreColor(q.score)}`}>
                    {isUnanswered ? '0/100' : `${q.score}/100`}
                  </div>
                </div>

                <div className="mb-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                  <p className="text-xs font-semibold text-slate-400 mb-1">Your Submitted Answer</p>
                  {isUnanswered ? (
                    <p className="text-sm italic text-slate-400 dark:text-slate-500">No answer submitted for this question.</p>
                  ) : (
                    <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{q.userAnswer}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-accent-50 dark:bg-accent-950/20">
                    <p className="text-xs font-semibold text-accent-600 dark:text-accent-400 mb-1">Strength</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {isUnanswered ? 'None (Question not attempted)' : (q.strength || 'Good technical effort')}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-warning-50 dark:bg-warning-950/20">
                    <p className="text-xs font-semibold text-warning-600 dark:text-warning-400 mb-1">Weakness</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {isUnanswered ? 'Question was skipped or unanswered.' : (q.weakness || 'Could provide more depth')}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/20">
                    <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 mb-1">Actionable Suggestion</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {q.suggestion || 'Review core technical concepts and practice answering in structured bullet points.'}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Personalized 7-Day Preparation Plan */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/50 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Personalized 7-Day Preparation Plan</h3>
              <p className="text-xs text-slate-400">Targeted study roadmap derived from your performance & identified gaps</p>
            </div>
          </div>
        </div>

        {/* Day selector tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {learningPlan.map((p, idx) => {
            const dayNum = p.day || idx + 1
            return (
              <button
                key={dayNum}
                onClick={() => setActivePlanDay(dayNum)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activePlanDay === dayNum
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Day {dayNum}
              </button>
            )
          })}
        </div>

        {/* Selected day content */}
        {(() => {
          const currentPlan = learningPlan.find(p => (p.day || 1) === activePlanDay) || learningPlan[0]
          if (!currentPlan) return null
          return (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Day {currentPlan.day || activePlanDay} Schedule
                </span>
              </div>

              {currentPlan.topics && currentPlan.topics.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Topics to Master:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {currentPlan.topics.map((top, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                        {top}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {currentPlan.questions && currentPlan.questions.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Target Technical Questions:</p>
                  <ul className="space-y-1">
                    {currentPlan.questions.map((q, i) => {
                      const key = `d${activePlanDay}-q-${i}`
                      return (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={!!completedPlanTasks[key]}
                            onChange={() => toggleTask(key)}
                            className="mt-0.5 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
                          />
                          <span className={completedPlanTasks[key] ? 'line-through text-slate-400' : ''}>{q}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {currentPlan.coding_problems && currentPlan.coding_problems.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Coding Exercises:</p>
                  <ul className="space-y-1">
                    {currentPlan.coding_problems.map((cp, i) => {
                      const key = `d${activePlanDay}-cp-${i}`
                      return (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={!!completedPlanTasks[key]}
                            onChange={() => toggleTask(key)}
                            className="mt-0.5 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
                          />
                          <span className={completedPlanTasks[key] ? 'line-through text-slate-400' : ''}>{cp}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {currentPlan.communication_exercises && currentPlan.communication_exercises.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Communication Drills:</p>
                  <ul className="space-y-1">
                    {currentPlan.communication_exercises.map((ce, i) => {
                      const key = `d${activePlanDay}-ce-${i}`
                      return (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={!!completedPlanTasks[key]}
                            onChange={() => toggleTask(key)}
                            className="mt-0.5 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
                          />
                          <span className={completedPlanTasks[key] ? 'line-through text-slate-400' : ''}>{ce}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
            </div>
          )
        })()}
      </div>

      {/* Bottom actions */}
      <div className="flex flex-wrap gap-3 justify-center pt-2">
        <Link to="/dashboard"><Button variant="ghost" icon={ArrowLeft}>Back to Dashboard</Button></Link>
        <Link to="/mock-interview"><Button variant="primary" icon={RotateCcw}>Start New Mock Interview</Button></Link>
        <Link to="/practice"><Button variant="accent" icon={Target}>Practice Weak Areas</Button></Link>
      </div>
    </div>
  )
}
