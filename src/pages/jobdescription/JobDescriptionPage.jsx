import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Briefcase, Sparkles, CheckCircle, XCircle, Target, ArrowRight } from 'lucide-react'
import Button from '../../components/common/Button'
import ProgressBar from '../../components/common/ProgressBar'
import { jobDescriptionAnalysisData } from '../../data/mockData'
import { jdAPI } from '../../services/api'

export default function JobDescriptionPage() {
  const navigate = useNavigate()
  const [jdText, setJdText] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [results, setResults] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const handleAnalyze = async () => {
    if (!jdText.trim()) return
    setAnalyzing(true)
    setErrorMessage('')
    try {
      const res = await jdAPI.analyze(jdText)
      const data = res.data
      setResults({
        jdId: data.jd_id,
        skillMatch: data.skill_match,
        matchedSkills: data.matched_skills || [],
        unmatchedSkills: data.unmatched_skills || [],
        requiredSkills: data.required_skills || [],
        preferredSkills: data.preferred_skills || [],
        experienceRequired: data.experience_required || 'Not specified',
        technologies: data.technologies || [],
        keywords: data.keywords || [],
        interviewTopics: data.interview_topics || [],
      })
    } catch {
      // Fallback to mock data if backend unavailable
      setResults({
        ...jobDescriptionAnalysisData,
        jdId: 'demo-jd-1',
      })
    } finally {
      setAnalyzing(false)
    }
  }

  const handleGenerateInterview = async () => {
    setGenerating(true)
    try {
      const res = await jdAPI.generateInterview({
        jd_id: results?.jdId,
        text: jdText,
        role: results?.keywords?.[0] || 'Software Engineer',
        difficulty: 'medium',
        question_count: 5,
      })
      navigate('/mock-interview/session', {
        state: {
          config: {
            ...res.data.config,
            type: 'technical',
            role: res.data.config.role || 'Software Engineer',
            duration: res.data.duration_minutes || 20,
          },
        },
      })
    } catch {
      // Fallback navigation
      navigate('/mock-interview', {
        state: {
          defaultRole: results?.keywords?.[0] || 'Software Engineer',
          fromJD: true,
        },
      })
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
          <Briefcase className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Job Description Analyzer</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Paste a job description to extract core competencies, match skills, and generate a tailored interview
          </p>
        </div>
      </div>

      {/* Input */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50 space-y-4">
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Paste Job Description</label>
        <textarea
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          placeholder="Paste the full job description here (minimum 50 characters)..."
          className="w-full min-h-[180px] p-4 text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-y"
        />
        {errorMessage && <p className="text-xs text-error-500">{errorMessage}</p>}
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-400">{jdText.length} characters</p>
          <Button variant="accent" icon={Sparkles} onClick={handleAnalyze} loading={analyzing} disabled={!jdText.trim() || jdText.length < 50}>
            {analyzing ? 'Analyzing...' : 'Analyze Job Description'}
          </Button>
        </div>
      </div>

      {results && (
        <div className="space-y-6 animate-fade-in">
          {/* Skill Match & Interview Generation */}
          <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center gap-6 shadow-sm">
            <div className="relative w-32 h-32 flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-white/20" />
              <div className="absolute inset-3 rounded-full bg-white/10 flex flex-col items-center justify-center backdrop-blur">
                <span className="text-4xl font-bold">{results.skillMatch}%</span>
                <span className="text-xs opacity-80">Skill Match</span>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-lg font-bold mb-1">Job Description Analyzed Successfully</h2>
              <p className="text-sm text-white/80 mb-4">
                You match {results.matchedSkills.length} of {results.matchedSkills.length + results.unmatchedSkills.length} key requirements. Generate an AI mock interview tailored directly to this job description.
              </p>
              <Button
                variant="secondary"
                size="md"
                className="bg-white text-primary-600 hover:bg-white/90 shadow-md font-semibold"
                icon={Target}
                onClick={handleGenerateInterview}
                loading={generating}
              >
                {generating ? 'Generating Interview...' : 'Generate Interview From Job Description'}
              </Button>
            </div>
          </div>

          {/* Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle className="w-5 h-5 text-accent-500" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Matched Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {results.matchedSkills.map((s, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent-100 dark:bg-accent-900/40 text-accent-700 dark:text-accent-400">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
              <div className="flex items-center gap-2 mb-3">
                <XCircle className="w-5 h-5 text-error-500" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Skills to Learn</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {results.unmatchedSkills.map((s, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-error-100 dark:bg-error-900/40 text-error-700 dark:text-error-400">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Required & Preferred */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Required Core Skills</h3>
              <ul className="space-y-1.5">
                {results.requiredSkills.map((s, i) => (
                  <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500" /> {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Preferred Qualifications</h3>
              <ul className="space-y-1.5">
                {results.preferredSkills.map((s, i) => (
                  <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-500" /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Experience Required</h3>
              <p className="text-lg font-bold text-primary-500">{results.experienceRequired}</p>
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Technologies Identified</h3>
              <div className="flex flex-wrap gap-1.5">
                {results.technologies.map((t, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">{t}</span>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Important Keywords</h3>
              <div className="flex flex-wrap gap-1.5">
                {results.keywords.map((k, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-xs bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400">{k}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Interview Topics */}
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/50">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Targeted Interview Topics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {results.interviewTopics.map((t, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                  <div className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-xs font-bold text-primary-600 dark:text-primary-400">
                    {i + 1}
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-200">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
