import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Library } from 'lucide-react'
import InterviewCard from '../../components/common/InterviewCard'
import { interviewLibraryData } from '../../data/mockData'

const categories = ['All', 'HR', 'Behavioral', 'Technical', 'Coding', 'System Design', 'IT Roles', 'Company Preparation']
const difficulties = ['All', 'Easy', 'Medium', 'Hard']

export default function InterviewLibraryPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')

  const filtered = useMemo(() => {
    return interviewLibraryData.filter(item => {
      const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.role.toLowerCase().includes(search.toLowerCase())
      const matchCategory = category === 'All' || item.category === category
      const matchDifficulty = difficulty === 'All' || item.difficulty === difficulty
      return matchSearch && matchCategory && matchDifficulty
    })
  }, [search, category, difficulty])

  const handleStart = (interview) => {
    navigate('/mock-interview', {
      state: {
        preset: {
          role: interview.role || 'Software Engineer',
          type: (interview.category || 'technical').toLowerCase().replace(' ', '_'),
          difficulty: (interview.difficulty || 'medium').toLowerCase(),
          questionCount: interview.questions || 5,
        },
      },
    })
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
          <Library className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Interview Library</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Browse and start practice interviews</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700/50 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search interviews by title or role..."
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  category === cat
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="h-5 w-px bg-slate-200 dark:bg-slate-600 mx-1 hidden sm:block" />
          <div className="flex flex-wrap gap-2">
            {difficulties.map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  difficulty === d
                    ? 'bg-accent-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{filtered.length} interviews found</p>
        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-12 border border-slate-200 dark:border-slate-700/50 text-center">
            <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 dark:text-slate-400">No interviews match your filters. Try adjusting your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((interview) => (
              <InterviewCard key={interview.id} interview={interview} onStart={handleStart} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
