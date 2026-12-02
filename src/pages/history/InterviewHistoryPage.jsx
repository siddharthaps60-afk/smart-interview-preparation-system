import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { History, Eye, RotateCcw, Trash2, Search, AlertCircle, CheckCircle2, RefreshCw, Filter } from 'lucide-react'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import { interviewAPI } from '../../services/api'

export default function InterviewHistoryPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [deleteId, setDeleteId] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const [deleteSuccess, setDeleteSuccess] = useState('')
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchHistory = useCallback(async () => {
    setLoading(true)
    try {
      const res = await interviewAPI.list()
      if (Array.isArray(res.data)) {
        setHistory(res.data)
      } else {
        setHistory([])
      }
    } catch {
      setHistory([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchHistory()
  }, [fetchHistory])

  const filtered = history.filter((item) => {
    const matchesSearch =
      (item.type || '').toLowerCase().includes(search.toLowerCase()) ||
      (item.role || '').toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'completed' && item.status === 'completed') ||
      (statusFilter === 'in_progress' && item.status !== 'completed')

    const matchesType =
      typeFilter === 'all' ||
      (item.type || '').toLowerCase() === typeFilter.toLowerCase()

    return matchesSearch && matchesStatus && matchesType
  })

  const targetInterview = history.find((item) => item.id === deleteId)

  const handleDelete = async () => {
    if (!deleteId) return
    setIsDeleting(true)
    setDeleteError('')

    try {
      // If it's a numeric mock id or demo id that is only client-side, delete locally
      const isLocalOnly = typeof deleteId === 'number' || String(deleteId).startsWith('demo-')
      if (!isLocalOnly) {
        await interviewAPI.delete(deleteId)
      }

      // Remove from state only after deletion succeeds
      setHistory((prev) => prev.filter((item) => item.id !== deleteId))
      setDeleteSuccess('Interview record permanently deleted.')
      setDeleteId(null)

      // Invalidate related dashboard statistics
      window.dispatchEvent(new CustomEvent('sips_interview_updated'))

      setTimeout(() => setDeleteSuccess(''), 4000)
    } catch (err) {
      const detail =
        err.response?.data?.detail ||
        err.message ||
        'Failed to delete interview record. Please check your network and try again.'
      setDeleteError(detail)
    } finally {
      setIsDeleting(false)
    }
  }

  const getScoreColor = (s) => (s >= 80 ? 'text-accent-500' : s >= 60 ? 'text-warning-500' : 'text-error-500')

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
            <History className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Interview History</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Review your past interview sessions & evaluations</p>
          </div>
        </div>

        <button
          onClick={fetchHistory}
          disabled={loading}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 transition-all active:scale-95 disabled:opacity-50"
          title="Refresh interview list from server"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Success Notification Banner */}
      {deleteSuccess && (
        <div className="flex items-center gap-2 p-3.5 rounded-xl bg-accent-50 dark:bg-accent-950/40 border border-accent-200 dark:border-accent-800/60 text-accent-700 dark:text-accent-300 text-sm animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{deleteSuccess}</span>
        </div>
      )}

      {/* Filters & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by role or category..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by interview type"
            className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          >
            <option value="all">All Types</option>
            <option value="technical">Technical</option>
            <option value="behavioral">Behavioral</option>
            <option value="system_design">System Design</option>
            <option value="coding">Coding</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by interview status"
            className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="in_progress">In Progress</option>
          </select>
        </div>
      </div>

      {/* Empty State */}
      {!loading && filtered.length === 0 && (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-12 border border-slate-200 dark:border-slate-700/50 text-center">
          <History className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <p className="text-base font-semibold text-slate-700 dark:text-slate-200">No interview sessions found</p>
          <p className="text-xs text-slate-400 mt-1 mb-4">
            {search || statusFilter !== 'all' || typeFilter !== 'all'
              ? 'No sessions match your filter criteria.'
              : 'Complete mock interviews to build your interview track record and analytics.'}
          </p>
          <Button variant="primary" onClick={() => navigate('/mock-interview')}>Start a Mock Interview</Button>
        </div>
      )}

      {/* Table (desktop) */}
      {filtered.length > 0 && (
        <div className="hidden md:block bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700/50">
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Date</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Type</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Role</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Score</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Duration</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Status</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-slate-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 dark:border-slate-700/30 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{item.date}</td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200 capitalize">{item.type}</td>
                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{item.role}</td>
                  <td className="px-5 py-4">
                    <span className={`text-sm font-bold ${item.score !== undefined && item.score !== null ? getScoreColor(item.score) : 'text-slate-400'}`}>
                      {item.score !== undefined && item.score !== null ? `${item.score}/100` : 'In Progress'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{item.duration}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${item.status === 'completed' ? 'bg-accent-100 dark:bg-accent-900/40 text-accent-700 dark:text-accent-400' : 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-400'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1 justify-end">
                      <button
                        onClick={() => navigate('/mock-interview/result', { state: { interviewId: item.id } })}
                        className="p-2 rounded-lg text-slate-400 hover:bg-primary-100 dark:hover:bg-primary-900/40 hover:text-primary-600 transition-colors"
                        title="View Report"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => navigate('/mock-interview', { state: { config: { role: item.role, type: item.type } } })}
                        className="p-2 rounded-lg text-slate-400 hover:bg-accent-100 dark:hover:bg-accent-900/40 hover:text-accent-600 transition-colors"
                        title="Retry"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setDeleteId(item.id)
                          setDeleteError('')
                        }}
                        className="p-2 rounded-lg text-slate-400 hover:bg-error-100 dark:hover:bg-error-900/40 hover:text-error-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Cards (mobile) */}
      {filtered.length > 0 && (
        <div className="md:hidden space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="bg-white dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 capitalize">{item.type}</span>
                <span className={`text-sm font-bold ${item.score !== undefined && item.score !== null ? getScoreColor(item.score) : 'text-slate-400'}`}>
                  {item.score !== undefined && item.score !== null ? `${item.score}/100` : 'In Progress'}
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{item.role}</p>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                <span>{item.date}</span>
                <span>{item.duration}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/50">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-accent-100 dark:bg-accent-900/40 text-accent-700 dark:text-accent-400">
                  {item.status}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => navigate('/mock-interview/result', { state: { interviewId: item.id } })}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600"
                    title="View Report"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigate('/mock-interview', { state: { config: { role: item.role, type: item.type } } })}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-accent-600"
                    title="Retry"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setDeleteId(item.id)
                      setDeleteError('')
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-error-600"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <Modal
          open={!!deleteId}
          isOpen={!!deleteId}
          onClose={() => {
            if (!isDeleting) {
              setDeleteId(null)
              setDeleteError('')
            }
          }}
          title="Delete Interview Record"
        >
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Are you sure you want to permanently delete this interview session? This will remove the interview and update your dashboard statistics.
            </p>

            {targetInterview && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                <p><span className="text-slate-400">Role:</span> <span className="font-semibold text-slate-700 dark:text-slate-200">{targetInterview.role}</span></p>
                <p><span className="text-slate-400">Type:</span> <span className="font-semibold text-slate-700 dark:text-slate-200 capitalize">{targetInterview.type}</span></p>
                <p><span className="text-slate-400">Date:</span> <span className="text-slate-600 dark:text-slate-300">{targetInterview.date}</span></p>
                <p><span className="text-slate-400">Score:</span> <span className="font-semibold text-slate-700 dark:text-slate-200">{targetInterview.score !== null && targetInterview.score !== undefined ? `${targetInterview.score}/100` : 'In Progress'}</span></p>
              </div>
            )}

            {deleteError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-error-50 dark:bg-error-950/40 border border-error-200 dark:border-error-800/60 text-error-700 dark:text-error-300 text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{deleteError}</span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setDeleteId(null)
                  setDeleteError('')
                }}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={handleDelete}
                loading={isDeleting}
                disabled={isDeleting}
              >
                Delete Interview
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
