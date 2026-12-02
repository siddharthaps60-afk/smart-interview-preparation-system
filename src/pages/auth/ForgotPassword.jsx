import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import AuthLayout from './AuthLayout'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import { authAPI } from '../../services/api'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [token, setToken] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) { setError('Email is required'); return }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Invalid email format'); return }
    setError('')
    setLoading(true)
    try {
      const res = await authAPI.forgotPassword(email)
      if (res.data?.reset_token) {
        setToken(res.data.reset_token)
      }
      setSent(true)
    } catch {
      setSent(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Forgot password" subtitle="Enter your email to receive a reset link">
      {sent ? (
        <div className="text-center py-6">
          <div className="w-16 h-16 rounded-full bg-accent-100 dark:bg-accent-900/40 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-accent-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Check your email</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            If an account exists for <span className="font-semibold text-slate-700 dark:text-slate-200">{email}</span>, a reset link has been dispatched.
          </p>
          <Button
            variant="primary"
            className="w-full"
            onClick={() => navigate('/reset-password', { state: { token, email } })}
          >
            Proceed to Reset Password
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Email"
            type="email"
            name="email"
            icon={Mail}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
            required
          />
          <Button type="submit" size="lg" className="w-full" loading={loading}>
            Send Reset Link
          </Button>
          <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400">
            <ArrowLeft className="w-4 h-4" /> Back to sign in
          </Link>
        </form>
      )}
    </AuthLayout>
  )
}
