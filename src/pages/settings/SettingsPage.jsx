import { useState } from 'react'
import { Settings as SettingsIcon, User, Bell, Palette, Shield, Key, GraduationCap, Lock } from 'lucide-react'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Select from '../../components/common/Select'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

const tabs = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'account', label: 'Account', icon: Shield },
  { key: 'appearance', label: 'Appearance', icon: Palette },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'preferences', label: 'Interview Preferences', icon: GraduationCap },
  { key: 'privacy', label: 'Privacy', icon: Lock },
  { key: 'password', label: 'Change Password', icon: Key },
]

export default function SettingsPage() {
  const { user, updateProfile } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'Software Engineer',
  })
  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    interviewReminders: true,
    progressReports: true,
    productNews: false,
  })
  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    shareStats: false,
    cameraAccess: true,
  })
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    updateProfile(formData)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const ToggleRow = ({ label, description, value, onChange }) => (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700/30 last:border-0">
      <div>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-accent-500' : 'bg-slate-300 dark:bg-slate-600'}`}
      >
        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
    </div>
  )

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
          <SettingsIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Settings</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your account and preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-2 border border-slate-200 dark:border-slate-700/50 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/50">
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Profile</h2>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold">
                    {formData.name.charAt(0) || 'S'}
                  </div>
                  <Button variant="outline" size="sm">Change Avatar</Button>
                </div>
                <Input label="Full Name" name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                <Input label="Email" name="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                <Select label="Target Role" name="role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} options={['Software Engineer', 'Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Data Scientist', 'DevOps Engineer'].map(r => ({ value: r, label: r }))} />
                <div className="flex items-center gap-3 pt-2">
                  <Button variant="primary" onClick={handleSave}>Save Changes</Button>
                  {saved && <span className="text-sm text-accent-500 font-medium animate-fade-in">Saved successfully!</span>}
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Account</h2>
                <Input label="Email" name="email" type="email" value={formData.email} disabled />
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Account ID</p>
                  <p className="text-xs text-slate-400 mt-1">{user?.id || 'usr_001'}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Member Since</p>
                  <p className="text-xs text-slate-400 mt-1">{user?.joinedAt || '2024-06-15'}</p>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Appearance</h2>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Theme</p>
                  <div className="flex gap-3">
                    <button onClick={() => theme !== 'light' && toggleTheme()} className={`flex-1 p-4 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/20' : 'border-slate-200 dark:border-slate-700'}`}>
                      <div className="h-16 rounded-lg bg-white border border-slate-200 mb-2" />
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Light</p>
                    </button>
                    <button onClick={() => theme !== 'dark' && toggleTheme()} className={`flex-1 p-4 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/20' : 'border-slate-200 dark:border-slate-700'}`}>
                      <div className="h-16 rounded-lg bg-slate-900 border border-slate-700 mb-2" />
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Dark</p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Notifications</h2>
                <ToggleRow label="Email Updates" description="Receive emails about your account" value={notifications.emailUpdates} onChange={(v) => setNotifications({ ...notifications, emailUpdates: v })} />
                <ToggleRow label="Interview Reminders" description="Get reminded about scheduled interviews" value={notifications.interviewReminders} onChange={(v) => setNotifications({ ...notifications, interviewReminders: v })} />
                <ToggleRow label="Progress Reports" description="Weekly summary of your progress" value={notifications.progressReports} onChange={(v) => setNotifications({ ...notifications, progressReports: v })} />
                <ToggleRow label="Product News" description="Updates about new features" value={notifications.productNews} onChange={(v) => setNotifications({ ...notifications, productNews: v })} />
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Interview Preferences</h2>
                <Select label="Default Interview Type" name="defaultType" options={[{ value: 'technical', label: 'Technical' }, { value: 'hr', label: 'HR / Behavioral' }, { value: 'coding', label: 'Coding' }, { value: 'system_design', label: 'System Design' }]} placeholder="Select type" />
                <Select label="Default Difficulty" name="defaultDifficulty" options={[{ value: 'easy', label: 'Easy' }, { value: 'medium', label: 'Medium' }, { value: 'hard', label: 'Hard' }]} placeholder="Select difficulty" />
                <Select label="Default Duration" name="defaultDuration" options={[{ value: '10', label: '10 minutes' }, { value: '20', label: '20 minutes' }, { value: '30', label: '30 minutes' }, { value: '45', label: '45 minutes' }]} placeholder="Select duration" />
                <Button variant="primary" onClick={handleSave}>Save Preferences</Button>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Privacy</h2>
                <ToggleRow label="Profile Visible" description="Make your profile visible to others" value={privacy.profileVisible} onChange={(v) => setPrivacy({ ...privacy, profileVisible: v })} />
                <ToggleRow label="Share Statistics" description="Allow sharing of anonymous stats" value={privacy.shareStats} onChange={(v) => setPrivacy({ ...privacy, shareStats: v })} />
                <ToggleRow label="Camera Access" description="Allow camera during interviews" value={privacy.cameraAccess} onChange={(v) => setPrivacy({ ...privacy, cameraAccess: v })} />
              </div>
            )}

            {activeTab === 'password' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Change Password</h2>
                <Input label="Current Password" name="currentPassword" type="password" placeholder="Enter current password" />
                <Input label="New Password" name="newPassword" type="password" placeholder="Enter new password" />
                <Input label="Confirm New Password" name="confirmPassword" type="password" placeholder="Re-enter new password" />
                <Button variant="primary" onClick={handleSave}>Update Password</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
