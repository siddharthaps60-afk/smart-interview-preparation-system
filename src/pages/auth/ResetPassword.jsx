import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Lock, ArrowLeft, CheckCircle } from 'lucide-react'
import AuthLayout from './AuthLayout'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import { authAPI } from '../../services/api'

export default function ResetPassword() {
  const navigate = useNavigate()
  const location = useLocation()
  const initialToken = location.state?.token || ''

  const [token, setToken] = useState(initialToken)
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const e = {}
    if (!token) e.token = 'Reset token is required'
    if (!formData.password) e.password = 'Password is required'
    else if (formData.password.length < 6) e.password = 'Password must be at least 6 characters'
    if (!formData.confirmPassword) e.confirmPassword = 'Please confirm your password'
    else if (formData.password !== formData.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setApiError('')
    try {
      await authAPI.resetPassword(token, formData.password)
      setSuccess(true)
      setTimeout(() => navigate('/login'), 2000)
    } catch (err) {
      // If token expired or simulated
      setApiError(err.response?.data?.detail || 'Reset token is invalid or expired. Try requesting a new link.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <AuthLayout title="Password updated" subtitle="Your password has been changed">
        <div className="text-center py-6">
          <div className="w-16 h-16 rounded-full bg-accent-100 dark:bg-accent-900/40 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-accent-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Password Updated!</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your password has been successfully reset. Redirecting to login...
          </p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Reset password" subtitle="Enter your reset token and new password">
      <form onSubmit={handleSubmit} className="space-y-4">
        {!initialToken && (
          <Input
            label="Reset Token"
            name="token"
            placeholder="Paste your reset token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            error={errors.token}
            required
          />
        )}
        <Input
          label="New Password"
          type="password"
          name="password"
          icon={Lock}
          placeholder="Enter new password (min. 6 characters)"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
          required
        />
        <Input
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          icon={Lock}
          placeholder="Re-enter new password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          error={errors.confirmPassword}
          required
        />
        {apiError && (
          <div className="px-4 py-2.5 rounded-xl bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 text-error-600 dark:text-error-400 text-sm">
            {apiError}
          </div>
        )}
        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Update Password
        </Button>
        <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400">
          <ArrowLeft className="w-4 h-4" /> Back to sign in
        </Link>
      </form>
    </AuthLayout>
  )
}
