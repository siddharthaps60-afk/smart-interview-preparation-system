import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, ChevronRight, MessageSquare, Search, Filter } from 'lucide-react'
import { practiceCategories, practiceQuestions } from '../../data/mockData'
import QuestionCard from '../../components/common/QuestionCard'
import Button from '../../components/common/Button'

const tabs = [
  { key: 'technical', label: 'Technical', icon: '💻' },
  { key: 'behavioral', label: 'Behavioral', icon: '🧠' },
  { key: 'communication', label: 'Communication', icon: '🎤' },
]

export default function PracticePage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('technical')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState('all')

  const categories = practiceCategories[activeTab] || []
  const questions = (selectedCategory && practiceQuestions[selectedCategory]) || []

  const currentCatObj = categories.find((c) => c.id === selectedCategory)

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = !search ||
      q.question.toLowerCase().includes(search.toLowerCase()) ||
      (q.topic && q.topic.toLowerCase().includes(search.toLowerCase()))
    const matchesDiff = difficulty === 'all' || q.difficulty.toLowerCase() === difficulty.toLowerCase()
    return matchesSearch && matchesDiff
  })

  const handleBack = () => {
    setSelectedCategory(null)
    setSearch('')
    setDifficulty('all')
  }

  const getQuestionCount = (catId) => {
    return practiceQuestions[catId]?.length || 0
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Practice</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sharpen your skills with categorized technical questions and expert guidance
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800/50 rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); handleBack() }}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === tab.key
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            <span className="mr-1.5">{tab.icon}</span>{tab.label}
          </button>
        ))}
      </div>

      {!selectedCategory ? (
        /* Category Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {categories.map((cat) => {
            const count = getQuestionCount(cat.id)
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="group bg-white dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700/50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-left"
              >
                <div className="text-3xl mb-2">{cat.icon}</div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-tight">
                  {cat.name}
                </p>
                <p className="text-xs text-slate-400 mt-1">{count} questions</p>
              </button>
            )
          })}
        </div>
      ) : (
        /* Questions */
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button onClick={handleBack} className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary-600 dark:hover:text-primary-400">
              <ChevronRight className="w-4 h-4 rotate-180" /> Back to categories
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{currentCatObj?.icon}</span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{currentCatObj?.name} Questions</h2>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400">
                {questions.length} total
              </span>
            </div>
          </div>

          {/* Search & Difficulty Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search ${currentCatObj?.name || ''} questions or topics...`}
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              />
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {['all', 'easy', 'medium', 'hard'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setDifficulty(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                    difficulty === lvl
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {filteredQuestions.length > 0 ? (
            <div className="space-y-3">
              <p className="text-xs text-slate-400">
                Showing {filteredQuestions.length} of {questions.length} questions
              </p>
              {filteredQuestions.map((q, i) => (
                <QuestionCard key={q.id || i} question={q} index={i} total={filteredQuestions.length} />
              ))}
            </div>
          ) : questions.length > 0 ? (
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-8 border border-slate-200 dark:border-slate-700/50 text-center">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No questions match your filter</p>
              <p className="text-xs text-slate-400 mt-1 mb-3">Try adjusting your search keywords or difficulty filter.</p>
              <button
                onClick={() => { setSearch(''); setDifficulty('all') }}
                className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-12 border border-slate-200 dark:border-slate-700/50 text-center">
              <MessageSquare className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
              <p className="text-slate-500 dark:text-slate-400 mb-4">Questions for this category are coming soon.</p>
              <Button variant="primary" onClick={() => navigate('/mock-interview')}>Start a Mock Interview Instead</Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
