import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Video, Settings2, Sparkles } from 'lucide-react'
import Select from '../../components/common/Select'
import Button from '../../components/common/Button'
import {
  interviewTypes, targetRoles, experienceLevels,
  difficultyLevels, questionCounts, durationOptions,
} from '../../data/mockData'

const optionButtonClass = (active) =>
  `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
    active
      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20'
      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
  }`

const toggleButtonClass = (active) =>
  `flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
    active
      ? 'bg-accent-500 text-white shadow-md shadow-accent-500/20'
      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
  }`

export default function MockInterviewConfig() {
  const navigate = useNavigate()
  const location = useLocation()
  const preset = location.state?.preset

  const [config, setConfig] = useState({
    type: preset?.type || 'technical',
    role: preset?.role || 'Software Engineer',
    experience: 'intermediate',
    difficulty: preset?.difficulty || 'medium',
    questionCount: preset?.questionCount || 5,
    duration: 20,
    options: {
      useResume: false,
      useJobDescription: false,
      technical: true,
      behavioral: true,
      coding: false,
      followUp: true,
    },
  })

  useEffect(() => {
    if (preset) {
      setConfig(prev => ({
        ...prev,
        type: preset.type || prev.type,
        role: preset.role || prev.role,
        difficulty: preset.difficulty || prev.difficulty,
        questionCount: preset.questionCount || prev.questionCount,
      }))
    }
  }, [preset])

  const handleStart = () => {
    navigate('/mock-interview/session', { state: { config } })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
          <Video className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Mock Interview</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Configure your interview session</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/50 space-y-6">
        {/* Interview Type */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Interview Type</label>
          <div className="flex flex-wrap gap-2">
            {interviewTypes.map((t) => (
              <button
                key={t.value}
                onClick={() => setConfig({ ...config, type: t.value })}
                className={optionButtonClass(config.type === t.value)}
              >
                <span className="mr-1.5">{t.icon}</span>{t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Role & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Target Role"
            name="role"
            value={config.role}
            onChange={(e) => setConfig({ ...config, role: e.target.value })}
            options={targetRoles.map(r => ({ value: r, label: r }))}
            placeholder="Select a role"
          />
          <Select
            label="Experience Level"
            name="experience"
            value={config.experience}
            onChange={(e) => setConfig({ ...config, experience: e.target.value })}
            options={experienceLevels}
          />
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Difficulty</label>
          <div className="flex flex-wrap gap-2">
            {difficultyLevels.map((d) => (
              <button
                key={d.value}
                onClick={() => setConfig({ ...config, difficulty: d.value })}
                className={optionButtonClass(config.difficulty === d.value)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question Count & Duration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Number of Questions</label>
            <div className="flex flex-wrap gap-2">
              {questionCounts.map((q) => (
                <button
                  key={q}
                  onClick={() => setConfig({ ...config, questionCount: q })}
                  className={optionButtonClass(config.questionCount === q)}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Duration</label>
            <div className="flex flex-wrap gap-2">
              {durationOptions.map((d) => (
                <button
                  key={d}
                  onClick={() => setConfig({ ...config, duration: d })}
                  className={optionButtonClass(config.duration === d)}
                >
                  {d} min
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Options */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Additional Options</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <button onClick={() => setConfig({ ...config, options: { ...config.options, useResume: !config.options.useResume } })} className={toggleButtonClass(config.options.useResume)}>
              <Sparkles className="w-4 h-4" /> Use my resume
            </button>
            <button onClick={() => setConfig({ ...config, options: { ...config.options, useJobDescription: !config.options.useJobDescription } })} className={toggleButtonClass(config.options.useJobDescription)}>
              <Sparkles className="w-4 h-4" /> Use job description
            </button>
            <button onClick={() => setConfig({ ...config, options: { ...config.options, technical: !config.options.technical } })} className={toggleButtonClass(config.options.technical)}>
              Technical questions
            </button>
            <button onClick={() => setConfig({ ...config, options: { ...config.options, behavioral: !config.options.behavioral } })} className={toggleButtonClass(config.options.behavioral)}>
              Behavioral questions
            </button>
            <button onClick={() => setConfig({ ...config, options: { ...config.options, coding: !config.options.coding } })} className={toggleButtonClass(config.options.coding)}>
              Coding questions
            </button>
            <button onClick={() => setConfig({ ...config, options: { ...config.options, followUp: !config.options.followUp } })} className={toggleButtonClass(config.options.followUp)}>
              Follow-up questions
            </button>
          </div>
        </div>
      </div>

      {/* Summary & Start */}
      <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Settings2 className="w-6 h-6" />
          <div>
            <p className="font-bold text-lg">{config.role} · {config.difficulty}</p>
            <p className="text-sm text-white/80">{config.questionCount} questions · {config.duration} min · {interviewTypes.find(t => t.value === config.type)?.label}</p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="xl"
          onClick={handleStart}
          className="bg-white text-primary-600 hover:bg-white/90"
        >
          Start Interview →
        </Button>
      </div>
    </div>
  )
}
