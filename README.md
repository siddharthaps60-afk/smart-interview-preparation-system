# Smart Interview Preparation System (SIPS)

An AI-powered, full-stack web application designed to help students, freshers, and experienced IT professionals prepare for job interviews through mock interviews, coding challenges, system design workspaces, resume ATS analysis, job description alignment, progressive AI coaching, and personalized 7-day preparation roadmaps.

---

## Technology Stack

### Frontend
- **Framework**: React.js 18 (JavaScript ES6+, JSX only — zero TypeScript)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v7
- **Data Visualization**: Recharts (radar charts, area trend charts, line charts)
- **Icons**: Lucide React
- **HTTP Client**: Axios with centralized interceptors & JWT authentication
- **Browser APIs**: Web Speech API (SpeechRecognition & SpeechSynthesis), MediaDevices & MediaRecorder APIs

### Backend
- **Framework**: Python 3.12 + FastAPI
- **Server**: Uvicorn (ASGI)
- **Validation**: Pydantic v2 & Pydantic-Settings
- **Database**: MongoDB 6.0+ via Motor (asynchronous driver)
- **Security**: JWT tokens (HS256) & Bcrypt password hashing
- **File Processing**: PyPDF2 (PDF extraction) & Python-Docx (Word documents)
- **Testing**: Pytest

### AI Service Layer
- **Provider-Independent Abstraction**: Supports **OpenAI** (`gpt-4o-mini`), **Google Gemini** (`gemini-1.5-flash`), or **Anthropic Claude** (`claude-3-5-sonnet`) based on configured environment variables.
- **Development Fallback Mode**: When no external AI key is configured, the application operates deterministically with realistic domain responses, ensuring zero crashes and full offline usability.

---

## Key Features Across Phases

### Phase 1: Frontend UI & Core Experience
- Modern SaaS dashboard with light/dark theme toggle, quick action cards, weekly performance charts, and activity feeds.
- 12-item navigation (replaced Organization with dedicated AI Chatbot):
  1. Dashboard
  2. Mock Interview
  3. Interview Library
  4. Practice
  5. Coding Interview
  6. System Design
  7. Resume Analyzer
  8. Job Description
  9. Progress
  10. Interview History
  11. AI Chatbot
  12. Settings
- Form validation for Registration, Login, Forgot Password, and Reset Password.
- Searchable Interview Library with role presets and category filters.

### Phase 2: FastAPI, MongoDB & Centralized REST APIs
- Real JWT registration, login, token expiry, and user profile management.
- MongoDB document persistence for users, interviews, answers, resumes, job descriptions, coding sessions, system design sessions, and chat logs.
- Resume upload & ATS keyword parsing for PDF and DOCX files.
- Job description competency extraction and match percentage estimation against candidate skills.
- End-to-end integration with graceful fallback behavior if the backend is temporarily disconnected.

### Phase 3: Advanced AI Interview & Personalization
- **Conversational Adaptive Mock Interview**: Difficulty and questions dynamically adjust based on candidate answer quality.
- **Live Speech-to-Text & Text-to-Speech**: Speech recognition captures answers, and "Read Aloud" reads the question using Web Speech API synthesis.
- **Camera Preview**: MediaDevices video preview with record indicator and permission handling.
- **Detailed Evaluation Report**:
  - Score Breakdown across Technical Knowledge, Communication, Confidence, Problem Solving, Relevance, Clarity, and Structure.
  - Question-by-question analysis with submitted answer, strengths, weaknesses, and actionable suggestions.
  - **Role Readiness Index**: Weighted preparedness benchmark across Technical, Coding, Communication, and System Design with specific recommendations.
  - **Personalized 7-Day Preparation Plan**: Day-by-day interactive roadmap with checkable tasks, questions, coding drills, and communication exercises.
- **AI Coding Interview Coach**: Progressive hint levels (Small Nudge, Stronger Hint, Algorithmic Approach, Target Complexity) and automated time/space complexity review.
- **AI System Design Coach**: Component catalog selector, architectural notes, and automated scalability critique.
- **Context-Aware AI Chatbot**: Ingests user target role, recent scores, and identified weak areas to provide tailored coaching advice.

---

## Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (v22 installed)
- **Python**: 3.12 (64-bit)
- **MongoDB**: Community Server running on `localhost:27017`

---

### 2. Configure MongoDB
Ensure MongoDB is running on your machine:
```powershell
# Verify Windows service
Get-Service -Name *mongo*

# Or start MongoDB service if stopped
Start-Service MongoDB
```

---

### 3. Configure Backend Environment
Navigate to `backend/`:
```bash
cd backend
cp .env.example .env
```
Edit `backend/.env` with your settings:
```env
MONGODB_URL=mongodb://localhost:27017
MONGODB_DB_NAME=sips_db
JWT_SECRET_KEY=change-this-to-a-long-random-secret-key-in-production
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=10080

# Optional: Add your preferred AI key (OpenAI, Gemini, or Claude).
# If left empty, the system automatically uses the offline development fallback.
OPENAI_API_KEY=
GEMINI_API_KEY=
ANTHROPIC_API_KEY=

FRONTEND_URL=http://localhost:5173
MAX_UPLOAD_SIZE_MB=10
```

---

### 4. Run the FastAPI Backend
From the `backend/` directory:
```powershell
# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Run Uvicorn development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
Backend API will be live at `http://localhost:8000` (OpenAPI Swagger docs at `http://localhost:8000/docs`).

---

### 5. Run the React Frontend
In a new terminal, from the project root directory:
```powershell
npm run dev
```
Open your browser at `http://localhost:5173`.

---

### 6. Run Automated Backend Tests
From the project root:
```powershell
.\backend\venv\Scripts\pytest.exe backend\tests\test_api.py -v
```
All integration test suites test registration, authentication, mock interviews, coding hints, system design review, job description matching, and context-aware chatbot messaging.

---

## Project Structure

```
project/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/routes.py
│   │   │   ├── chatbot/routes.py
│   │   │   ├── coding/routes.py
│   │   │   ├── dashboard/routes.py
│   │   │   ├── interviews/routes.py
│   │   │   ├── job_description/routes.py
│   │   │   ├── progress/routes.py
│   │   │   ├── resume/routes.py
│   │   │   ├── system_design/routes.py
│   │   │   └── users/routes.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── deps.py
│   │   │   └── security.py
│   │   ├── database/
│   │   │   └── mongodb.py
│   │   ├── schemas/
│   │   │   └── schemas.py
│   │   ├── services/
│   │   │   ├── ai/provider.py
│   │   │   └── interview/engine.py
│   │   └── main.py
│   ├── tests/
│   │   └── test_api.py
│   ├── requirements.txt
│   ├── .env
│   ├── .env.example
│   └── README.md
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Chart.jsx
│   │   │   ├── ChatMessage.jsx
│   │   │   ├── DashboardCard.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── InterviewCard.jsx
│   │   │   ├── InterviewControls.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── QuestionCard.jsx
│   │   │   ├── ScoreCard.jsx
│   │   │   ├── Select.jsx
│   │   │   └── Timer.jsx
│   │   └── layout/
│   │       ├── DashboardLayout.jsx
│   │       ├── Header.jsx
│   │       └── Sidebar.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── ThemeContext.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── AuthLayout.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ResetPassword.jsx
│   │   ├── chatbot/
│   │   │   └── ChatbotPage.jsx
│   │   ├── coding/
│   │   │   └── CodingInterviewPage.jsx
│   │   ├── dashboard/
│   │   │   └── DashboardPage.jsx
│   │   ├── history/
│   │   │   └── InterviewHistoryPage.jsx
│   │   ├── interview/
│   │   │   ├── MockInterviewConfig.jsx
│   │   │   ├── MockInterviewResult.jsx
│   │   │   └── MockInterviewSession.jsx
│   │   ├── jobdescription/
│   │   │   └── JobDescriptionPage.jsx
│   │   ├── library/
│   │   │   └── InterviewLibraryPage.jsx
│   │   ├── practice/
│   │   │   └── PracticePage.jsx
│   │   ├── progress/
│   │   │   └── ProgressPage.jsx
│   │   ├── resume/
│   │   │   └── ResumeAnalyzerPage.jsx
│   │   ├── settings/
│   │   │   └── SettingsPage.jsx
│   │   └── systemdesign/
│   │       └── SystemDesignPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```
