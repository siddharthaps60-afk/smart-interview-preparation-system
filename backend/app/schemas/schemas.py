from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List, Any
from datetime import datetime
from enum import Enum


# ─── Enums ───────────────────────────────────────────────────────────────────

class InterviewType(str, Enum):
    hr = "hr"
    technical = "technical"
    coding = "coding"
    system_design = "system_design"
    mixed = "mixed"


class ExperienceLevel(str, Enum):
    fresher = "fresher"
    entry = "entry"
    intermediate = "intermediate"
    experienced = "experienced"


class Difficulty(str, Enum):
    easy = "easy"
    medium = "medium"
    hard = "hard"


class InterviewStatus(str, Enum):
    in_progress = "in_progress"
    completed = "completed"
    abandoned = "abandoned"


class CodingLanguage(str, Enum):
    python = "python"
    java = "java"
    cpp = "cpp"
    javascript = "javascript"


# ─── Auth ────────────────────────────────────────────────────────────────────

class RegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(..., min_length=6, max_length=128)


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=6, max_length=128)


# ─── User ────────────────────────────────────────────────────────────────────

class UserOut(BaseModel):
    id: str
    name: str
    email: str
    role: Optional[str] = "Software Engineer"
    experience: Optional[str] = "intermediate"
    joined_at: str

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class UpdateProfileRequest(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    role: Optional[str] = None
    experience: Optional[str] = None


# ─── Interview ───────────────────────────────────────────────────────────────

class InterviewOptions(BaseModel):
    use_resume: bool = False
    use_job_description: bool = False
    technical: bool = True
    behavioral: bool = True
    coding: bool = False
    follow_up: bool = True


class CreateInterviewRequest(BaseModel):
    interview_type: InterviewType = InterviewType.technical
    role: str = "Software Engineer"
    experience: ExperienceLevel = ExperienceLevel.intermediate
    difficulty: Difficulty = Difficulty.medium
    question_count: int = Field(5, ge=1, le=20)
    duration_minutes: int = Field(30, ge=5, le=120)
    options: InterviewOptions = InterviewOptions()
    resume_id: Optional[str] = None
    job_description_id: Optional[str] = None


class QuestionOut(BaseModel):
    id: str
    question: str
    category: str
    difficulty: str
    order: int


class InterviewSessionOut(BaseModel):
    id: str
    status: InterviewStatus
    config: dict
    questions: List[QuestionOut]
    created_at: str
    duration_minutes: int


class SubmitAnswerRequest(BaseModel):
    question_id: str
    answer: str


class SkipQuestionRequest(BaseModel):
    question_id: str


class AnswerFeedback(BaseModel):
    model_config = ConfigDict(protected_namespaces=())

    question_id: str
    score: int
    technical_score: int
    communication_score: int
    confidence_score: int
    strengths: List[str]
    weaknesses: List[str]
    suggestions: List[str]
    model_answer: Optional[str] = None
    next_question: Optional[str] = None
    next_question_category: Optional[str] = None
    follow_up_required: bool = False
    adaptive_reason: Optional[str] = None


class InterviewResultOut(BaseModel):
    model_config = ConfigDict(protected_namespaces=())

    interview_id: str
    overall_score: int
    technical_score: int
    communication_score: int
    confidence_score: int
    problem_solving_score: int
    categories: List[dict]
    feedback: dict
    question_analysis: List[dict]
    completed_at: str
    role_readiness: Optional[dict] = None
    learning_plan: Optional[List[dict]] = None


class InterviewListItem(BaseModel):
    id: str
    interview_type: str
    role: str
    difficulty: str
    score: Optional[int] = None
    status: str
    duration_minutes: int
    created_at: str


# ─── Dashboard ───────────────────────────────────────────────────────────────

class DashboardStats(BaseModel):
    interviews_completed: int
    average_score: float
    technical_score: float
    communication_score: float
    confidence_score: float
    questions_practiced: int
    current_streak: int


# ─── Progress ────────────────────────────────────────────────────────────────

class ProgressOut(BaseModel):
    overall: float
    technical: float
    communication: float
    coding: float
    system_design: float
    consistency: float
    weekly_data: List[dict]
    weakest_areas: List[dict]
    recommended_practice: List[dict]


# ─── Resume ──────────────────────────────────────────────────────────────────

class ResumeAnalysisOut(BaseModel):
    resume_id: str
    ats_score: int
    skills: List[str]
    missing_skills: List[str]
    structure: dict
    experience: dict
    projects: dict
    education: dict
    recommendations: List[str]
    raw_text_preview: Optional[str] = None


# ─── Job Description ─────────────────────────────────────────────────────────

class JobDescriptionRequest(BaseModel):
    text: str = Field(..., min_length=50)
    resume_id: Optional[str] = None


class JobDescriptionAnalysisOut(BaseModel):
    jd_id: str
    required_skills: List[str]
    preferred_skills: List[str]
    technologies: List[str]
    experience_required: str
    keywords: List[str]
    interview_topics: List[str]
    skill_match: int
    matched_skills: List[str]
    unmatched_skills: List[str]


class GenerateInterviewFromJDRequest(BaseModel):
    jd_id: Optional[str] = None
    text: Optional[str] = None
    role: Optional[str] = "Software Engineer"
    difficulty: Difficulty = Difficulty.medium
    question_count: int = Field(5, ge=1, le=20)


# ─── Chatbot ─────────────────────────────────────────────────────────────────

class ChatMessageRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)
    session_id: Optional[str] = None
    context: Optional[dict] = None


class ChatMessageOut(BaseModel):
    reply: str
    session_id: str


# ─── Coding ──────────────────────────────────────────────────────────────────

class SubmitCodeRequest(BaseModel):
    problem_id: str
    language: CodingLanguage
    code: str = Field(..., max_length=50000)


class CodeResultOut(BaseModel):
    session_id: str
    status: str
    passed: int
    total: int
    test_results: List[dict]
    feedback: Optional[str] = None


class CodeHintRequest(BaseModel):
    problem_id: str
    hint_level: str = "small"  # "small", "strong", "approach", "complexity"
    current_code: Optional[str] = None


class CodeHintOut(BaseModel):
    hint_level: str
    hint: str
    concept: Optional[str] = None


class CodeReviewRequest(BaseModel):
    problem_id: str
    language: CodingLanguage
    code: str


class CodeReviewOut(BaseModel):
    time_complexity: str
    space_complexity: str
    strengths: List[str]
    bugs_or_edge_cases: List[str]
    optimization_suggestions: List[str]


# ─── System Design ───────────────────────────────────────────────────────────

class SubmitDesignRequest(BaseModel):
    problem_id: str
    notes: str
    components: List[str]


class DesignFeedbackOut(BaseModel):
    session_id: str
    completeness: int
    scalability: int
    trade_offs: int
    feedback: str
    suggestions: List[str]
