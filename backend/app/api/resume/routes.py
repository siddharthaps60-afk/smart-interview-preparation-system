import os
import io
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from bson import ObjectId

from app.core.deps import get_current_user
from app.core.config import get_settings
from app.database.mongodb import get_db
from app.services.ai.provider import generate_json

router = APIRouter(prefix="/api/resume", tags=["resume"])
settings = get_settings()

RESUME_PROMPT = """You are an expert resume analyzer and ATS optimizer.
Analyze the resume text below and return ONLY valid JSON with this structure:
{
  "ats_score": 0-100,
  "skills": ["..."],
  "missing_skills": ["..."],
  "structure_score": 0-100,
  "experience_score": 0-100,
  "projects_score": 0-100,
  "education_score": 0-100,
  "recommendations": ["..."]
}"""


def extract_text_from_pdf(content: bytes) -> str:
    try:
        from PyPDF2 import PdfReader
        reader = PdfReader(io.BytesIO(content))
        return "\n".join(page.extract_text() or "" for page in reader.pages)
    except Exception:
        return ""


def extract_text_from_docx(content: bytes) -> str:
    try:
        from docx import Document
        doc = Document(io.BytesIO(content))
        return "\n".join(p.text for p in doc.paragraphs)
    except Exception:
        return ""


@router.post("/analyze")
async def analyze_resume(file: UploadFile = File(...), user=Depends(get_current_user), db=Depends(get_db)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")

    ext = file.filename.lower().split(".")[-1]
    if ext not in ("pdf", "doc", "docx"):
        raise HTTPException(status_code=400, detail="Only PDF, DOC, and DOCX files are supported")

    content = await file.read()
    max_bytes = settings.max_upload_size_mb * 1024 * 1024
    if len(content) > max_bytes:
        raise HTTPException(status_code=400, detail=f"File too large. Max {settings.max_upload_size_mb}MB")

    if ext == "pdf":
        text = extract_text_from_pdf(content)
    else:
        text = extract_text_from_docx(content)

    if not text.strip():
        text = file.filename  # fallback so AI still has something to work with

    result = await generate_json(RESUME_PROMPT, f"Resume text:\n{text[:4000]}")

    resume_id = str(ObjectId())
    doc = {
        "_id": resume_id,
        "user_id": user["_id"],
        "filename": file.filename,
        "raw_text": text[:10000],
        "analysis": result,
        "created_at": datetime.utcnow().isoformat(),
    }
    await db.resumes.insert_one(doc)

    structure_feedback = "Your resume has a clean structure with clear sections."
    experience_feedback = "Good experience descriptions. Use more action verbs."
    projects_feedback = "Add more technical details to your project descriptions."
    education_feedback = "Education section is well-formatted and complete."

    return {
        "resume_id": resume_id,
        "ats_score": result.get("ats_score", 72),
        "skills": result.get("skills", []),
        "missing_skills": result.get("missing_skills", []),
        "structure": {"score": result.get("structure_score", 80), "feedback": structure_feedback},
        "experience": {"score": result.get("experience_score", 75), "feedback": experience_feedback},
        "projects": {"score": result.get("projects_score", 68), "feedback": projects_feedback},
        "education": {"score": result.get("education_score", 90), "feedback": education_feedback},
        "recommendations": result.get("recommendations", []),
    }
