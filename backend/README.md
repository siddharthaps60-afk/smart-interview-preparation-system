# Smart Interview Preparation System (SIPS) — FastAPI Backend

Modular, production-ready Python backend powered by FastAPI, Motor (asynchronous MongoDB), Pydantic v2, and provider-independent AI integrations (OpenAI, Google Gemini, and Anthropic Claude).

---

## 1. System Requirements & Architecture

- **Runtime**: Python 3.12 (64-bit recommended)
- **Framework**: FastAPI + Uvicorn
- **Database**: MongoDB 6.0+ (Running locally or MongoDB Atlas)
- **Authentication**: JWT (JSON Web Tokens) with HS256 & Bcrypt password hashing
- **AI Integrations**: Provider-independent abstraction (`OpenAI`, `Google Gemini`, `Anthropic Claude`, or deterministic fallback)

---

## 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Ensure `.env` contains:

```env
MONGODB_URL=mongodb://localhost:27017
MONGODB_DB_NAME=sips_db
JWT_SECRET_KEY=change-this-to-a-long-random-secret-key-in-production
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=10080

# AI Provider API Keys (Configure at least one for live LLM generation; leave blank for deterministic dev fallback)
OPENAI_API_KEY=
GEMINI_API_KEY=
ANTHROPIC_API_KEY=

FRONTEND_URL=http://localhost:5173
MAX_UPLOAD_SIZE_MB=10
```

---

## 3. Installation & Virtual Environment Setup

### Windows (PowerShell):
```powershell
# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Upgrade pip & install dependencies
pip install --upgrade pip
pip install -r requirements.txt pytest
```

### macOS / Linux:
```bash
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt pytest
```

---

## 4. Running the Backend Server

With the virtual environment activated, run:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API Base URL: `http://localhost:8000`
- Interactive OpenAPI Docs (Swagger UI): `http://localhost:8000/docs`
- Redoc Documentation: `http://localhost:8000/redoc`
- Health check: `http://localhost:8000/health`

---

## 5. Running Automated Backend Tests

The project includes integration tests verifying registration, login, profile updates, mock interview creation, answer evaluation, job description matching, progressive coding assistance, and chatbot persistence:

```bash
pytest tests/test_api.py -v
```

---

## 6. API Route Overview

| Domain | Route | Method | Description |
|---|---|---|---|
| **Auth** | `/api/auth/register` | POST | Register new user with password hashing |
| | `/api/auth/login` | POST | Authenticate user & return JWT token |
| | `/api/auth/me` | GET | Retrieve authenticated user profile |
| | `/api/auth/forgot-password` | POST | Dispatch reset token |
| | `/api/auth/reset-password` | POST | Validate token & update password |
| **Users** | `/api/users/profile` | GET / PUT | Fetch or update user profile |
| **Interviews** | `/api/interviews/create` | POST | Create interview with AI/fallback questions |
| | `/api/interviews/` | GET | List authenticated user's interviews |
| | `/api/interviews/{id}` | GET | Retrieve specific interview session |
| | `/api/interviews/{id}/answer` | POST | Submit answer, evaluate, generate adaptive follow-up |
| | `/api/interviews/{id}/complete` | POST | Finalize interview, generate 7-day plan & role readiness |
| | `/api/interviews/{id}/result` | GET | Fetch completed assessment report |
| | `/api/interviews/{id}` | DELETE | Delete interview record |
| **Job Description** | `/api/job-description/analyze` | POST | Analyze JD & compute resume skill match |
| | `/api/job-description/generate-interview` | POST | Generate tailored interview from JD |
| **Resume** | `/api/resume/analyze` | POST | Multipart upload (PDF, DOCX) & ATS score analysis |
| **Chatbot** | `/api/chatbot/message` | POST | Context-aware coaching chat |
| | `/api/chatbot/history` | GET | Fetch conversation history |
| | `/api/chatbot/history` | DELETE | Clear conversation history |
| **Coding** | `/api/coding/problems` | GET | List available coding interview problems |
| | `/api/coding/submit` | POST | Submit solution & get test case results |
| | `/api/coding/hint` | POST | Progressive hints (small, strong, approach, complexity) |
| | `/api/coding/review` | POST | AI code review with time/space complexity analysis |
| **System Design** | `/api/system-design/problems` | GET | List system design problems |
| | `/api/system-design/submit` | POST | Evaluate architecture components & notes |
| **Progress** | `/api/progress` | GET | Aggregate metrics, scores, & recommendations |
| | `/api/progress/history` | GET | Recent completed interview history |
| | `/api/progress/skills` | GET | Breakdown of skill category scores |
| **Dashboard** | `/api/dashboard/stats` | GET | High-level statistics & streaks |
| | `/api/dashboard/activity` | GET | Recent user preparation activity |
| | `/api/dashboard/weekly` | GET | 7-day score trends |
