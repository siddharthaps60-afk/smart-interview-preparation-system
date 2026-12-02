import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import DashboardLayout from './components/layout/DashboardLayout'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'

import DashboardPage from './pages/dashboard/DashboardPage'
import MockInterviewConfig from './pages/interview/MockInterviewConfig'
import MockInterviewSession from './pages/interview/MockInterviewSession'
import MockInterviewResult from './pages/interview/MockInterviewResult'
import InterviewLibraryPage from './pages/library/InterviewLibraryPage'
import PracticePage from './pages/practice/PracticePage'
import CodingInterviewPage from './pages/coding/CodingInterviewPage'
import SystemDesignPage from './pages/systemdesign/SystemDesignPage'
import ResumeAnalyzerPage from './pages/resume/ResumeAnalyzerPage'
import JobDescriptionPage from './pages/jobdescription/JobDescriptionPage'
import ProgressPage from './pages/progress/ProgressPage'
import InterviewHistoryPage from './pages/history/InterviewHistoryPage'
import ChatbotPage from './pages/chatbot/ChatbotPage'
import SettingsPage from './pages/settings/SettingsPage'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/mock-interview" element={<MockInterviewConfig />} />
              <Route path="/mock-interview/session" element={<MockInterviewSession />} />
              <Route path="/mock-interview/result" element={<MockInterviewResult />} />
              <Route path="/interview-library" element={<InterviewLibraryPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/coding" element={<CodingInterviewPage />} />
              <Route path="/system-design" element={<SystemDesignPage />} />
              <Route path="/resume-analyzer" element={<ResumeAnalyzerPage />} />
              <Route path="/job-description" element={<JobDescriptionPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/history" element={<InterviewHistoryPage />} />
              <Route path="/chatbot" element={<ChatbotPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
