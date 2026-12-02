from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId

from app.core.deps import get_current_user
from app.database.mongodb import get_db
from app.schemas.schemas import JobDescriptionRequest, GenerateInterviewFromJDRequest, InterviewSessionOut
from app.services.ai.provider import generate_json
from app.services.interview.engine import generate_questions

router = APIRouter(prefix="/api/job-description", tags=["job-description"])

JD_PROMPT = """You are an expert technical recruiter and job description analyzer.
Analyze the job description below and return ONLY valid JSON with this structure:
{
  "required_skills": ["..."],
  "preferred_skills": ["..."],
  "technologies": ["..."],
  "experience_required": "e.g. 3-5 years",
  "keywords": ["..."],
  "interview_topics": ["..."]
}"""


@router.post("/analyze")
async def analyze_jd(body: JobDescriptionRequest, user=Depends(get_current_user), db=Depends(get_db)):
    if len(body.text) < 50:
        raise HTTPException(status_code=400, detail="Job description too short")

    result = await generate_json(JD_PROMPT, f"Job description:\n{body.text[:4000]}")

    # If resume provided, compute skill match
    matched, unmatched = [], []
    user_skills = []
    if body.resume_id:
        resume_doc = await db.resumes.find_one({"_id": body.resume_id, "user_id": user["_id"]})
        if resume_doc:
            user_skills = resume_doc.get("analysis", {}).get("skills", [])

    required = result.get("required_skills", [])
    if user_skills:
        for s in required:
            if s.lower() in [u.lower() for u in user_skills]:
                matched.append(s)
            else:
                unmatched.append(s)
    else:
        # Without a resume, use a default skill set for demo
        demo_skills = ["Java", "SQL", "Git", "REST APIs", "JavaScript", "React", "Node.js", "Python"]
        for s in required:
            if s.lower() in [d.lower() for d in demo_skills]:
                matched.append(s)
            else:
                unmatched.append(s)

    match_pct = (len(matched) / len(required) * 100) if required else 0

    jd_id = str(ObjectId())
    await db.job_descriptions.insert_one({
        "_id": jd_id,
        "user_id": user["_id"],
        "text": body.text[:10000],
        "analysis": result,
        "skill_match": round(match_pct),
        "created_at": datetime.utcnow().isoformat(),
    })

    return {
        "jd_id": jd_id,
        "required_skills": required,
        "preferred_skills": result.get("preferred_skills", []),
        "technologies": result.get("technologies", []),
        "experience_required": result.get("experience_required", "Not specified"),
        "keywords": result.get("keywords", []),
        "interview_topics": result.get("interview_topics", []),
        "skill_match": round(match_pct),
        "matched_skills": matched,
        "unmatched_skills": unmatched,
    }


@router.post("/generate-interview", response_model=InterviewSessionOut)
async def generate_interview_from_jd(
    body: GenerateInterviewFromJDRequest,
    user=Depends(get_current_user),
    db=Depends(get_db),
):
    jd_text = body.text or ""
    role = body.role or "Software Engineer"
    if body.jd_id:
        jd_doc = await db.job_descriptions.find_one({"_id": body.jd_id, "user_id": user["_id"]})
        if jd_doc:
            jd_text = jd_doc.get("text", "")
            analysis = jd_doc.get("analysis", {})
            if analysis.get("interview_topics"):
                role = analysis.get("keywords", [role])[0] if analysis.get("keywords") else role

    questions_data = await generate_questions(
        role=role,
        experience="intermediate",
        difficulty=body.difficulty.value,
        interview_type="technical",
        question_count=body.question_count,
        options={"use_job_description": True, "technical": True, "behavioral": True, "coding": False, "follow_up": True},
        job_description_text=jd_text,
    )

    question_docs = []
    for i, q in enumerate(questions_data):
        qid = str(ObjectId())
        question_docs.append({
            "id": qid,
            "question": q["question"],
            "category": q.get("category", "Technical"),
            "difficulty": q.get("difficulty", body.difficulty.value),
            "order": i,
        })

    session_id = str(ObjectId())
    config_data = {
        "interview_type": "technical",
        "role": role,
        "experience": "intermediate",
        "difficulty": body.difficulty.value,
        "question_count": body.question_count,
        "duration_minutes": 30,
        "options": {"use_job_description": True, "technical": True, "behavioral": True, "coding": False, "follow_up": True},
        "job_description_id": body.jd_id,
    }
    session_doc = {
        "_id": session_id,
        "user_id": user["_id"],
        "status": "in_progress",
        "config": config_data,
        "questions": question_docs,
        "answers": [],
        "created_at": datetime.utcnow().isoformat(),
        "duration_minutes": 30,
    }
    await db.interviews.insert_one(session_doc)

    return InterviewSessionOut(
        id=session_id,
        status="in_progress",
        config=config_data,
        questions=question_docs,
        created_at=session_doc["created_at"],
        duration_minutes=30,
    )
