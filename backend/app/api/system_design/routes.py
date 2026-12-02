from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId

from app.core.deps import get_current_user
from app.database.mongodb import get_db
from app.schemas.schemas import SubmitDesignRequest, DesignFeedbackOut
from app.services.ai.provider import generate_json

router = APIRouter(prefix="/api/system-design", tags=["system-design"])

SD_PROBLEMS = {
    "1": "Design a URL Shortener",
    "2": "Design a Food Delivery System",
    "3": "Design a Chat Application",
    "4": "Design a Video Streaming Platform",
    "5": "Design an Online Interview Platform",
}

SD_PROMPT = """You are an expert system design interviewer.
Evaluate the candidate's system design submission and return ONLY valid JSON:
{
  "completeness": 0-100,
  "scalability": 0-100,
  "trade_offs": 0-100,
  "feedback": "...",
  "suggestions": ["..."]
}"""


@router.get("/problems")
async def list_problems(user=Depends(get_current_user)):
    return [{"id": k, "title": v} for k, v in SD_PROBLEMS.items()]


@router.post("/submit", response_model=DesignFeedbackOut)
async def submit_design(body: SubmitDesignRequest, user=Depends(get_current_user), db=Depends(get_db)):
    if body.problem_id not in SD_PROBLEMS:
        raise HTTPException(status_code=404, detail="Problem not found")

    title = SD_PROBLEMS[body.problem_id]
    prompt = f"""
    Problem: {title}
    Candidate's notes: {body.notes}
    Components listed: {', '.join(body.components)}
    """

    result = await generate_json(SD_PROMPT, prompt)

    session_id = str(ObjectId())
    await db.system_design_sessions.insert_one({
        "_id": session_id,
        "user_id": user["_id"],
        "problem_id": body.problem_id,
        "problem_title": title,
        "notes": body.notes,
        "components": body.components,
        "feedback": result,
        "created_at": datetime.utcnow().isoformat(),
    })

    return DesignFeedbackOut(
        session_id=session_id,
        completeness=result.get("completeness", 75),
        scalability=result.get("scalability", 68),
        trade_offs=result.get("trade_offs", 62),
        feedback=result.get("feedback", "Good start. Consider adding caching and discussing trade-offs."),
        suggestions=result.get("suggestions", ["Add caching strategy", "Discuss database sharding"]),
    )
