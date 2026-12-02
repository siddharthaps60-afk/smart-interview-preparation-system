from datetime import datetime, timedelta
from fastapi import APIRouter, Depends
from bson import ObjectId
from app.core.deps import get_current_user
from app.database.mongodb import get_db

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/stats")
async def dashboard_stats(user=Depends(get_current_user), db=Depends(get_db)):
    user_id_str = str(user["_id"])
    user_id_filter = [user_id_str]
    if ObjectId.is_valid(user_id_str):
        user_id_filter.append(ObjectId(user_id_str))

    pipeline = [
        {"$match": {"user_id": {"$in": user_id_filter}, "status": "completed"}},
    ]
    cursor = db.interviews.aggregate(pipeline)
    interviews = await cursor.to_list(length=100)

    count = len(interviews)
    avg_score = sum(i.get("overall_score", 0) for i in interviews) / count if count else 0

    tech_scores, comm_scores, conf_scores = [], [], []
    answered_questions_count = 0
    for iv in interviews:
        for a in iv.get("answers", []):
            if a.get("status") == "unanswered" or not a.get("answer", "").strip():
                continue
            answered_questions_count += 1
            f = a.get("feedback", {})
            if isinstance(f, dict):
                tech_scores.append(f.get("technical_score", 0))
                comm_scores.append(f.get("communication_score", 0))
                conf_scores.append(f.get("confidence_score", 0))

    tech = sum(tech_scores) / len(tech_scores) if tech_scores else 0
    comm = sum(comm_scores) / len(comm_scores) if comm_scores else 0
    conf = sum(conf_scores) / len(conf_scores) if conf_scores else 0

    # Streak: consecutive days with at least one interview
    dates = sorted(set(i["created_at"][:10] for i in interviews), reverse=True)
    streak = 0
    today = datetime.utcnow().date()
    for i, d in enumerate(dates):
        if datetime.fromisoformat(d).date() == today - timedelta(days=i):
            streak += 1
        else:
            break

    return {
        "interviews_completed": count,
        "average_score": round(avg_score) if count else 0,
        "technical_score": round(tech) if tech_scores else 0,
        "communication_score": round(comm) if comm_scores else 0,
        "confidence_score": round(conf) if conf_scores else 0,
        "questions_practiced": answered_questions_count,
        "current_streak": streak,
    }


@router.get("/activity")
async def recent_activity(user=Depends(get_current_user), db=Depends(get_db)):
    user_id_str = str(user["_id"])
    user_id_filter = [user_id_str]
    if ObjectId.is_valid(user_id_str):
        user_id_filter.append(ObjectId(user_id_str))

    cursor = db.interviews.find({"user_id": {"$in": user_id_filter}}).sort("created_at", -1).limit(5)
    items = []
    async for doc in cursor:
        cfg = doc.get("config", {}) or {}
        itype = cfg.get("interview_type", "Technical").title()
        irole = cfg.get("role", "Software Engineer")
        items.append({
            "id": str(doc["_id"]),
            "type": "Mock Interview",
            "title": f"{itype} - {irole}",
            "score": doc.get("overall_score", 0),
            "date": doc.get("created_at", "")[:10] or "Recent",
            "duration": f'{doc.get("duration_minutes", 30)} min',
        })
    return items


@router.get("/weekly")
async def weekly_scores(user=Depends(get_current_user), db=Depends(get_db)):
    """Return last 7 days of average scores."""
    user_id_str = str(user["_id"])
    user_id_filter = [user_id_str]
    if ObjectId.is_valid(user_id_str):
        user_id_filter.append(ObjectId(user_id_str))

    days = []
    for i in range(6, -1, -1):
        d = (datetime.utcnow() - timedelta(days=i)).strftime("%Y-%m-%d")
        day_name = (datetime.utcnow() - timedelta(days=i)).strftime("%a")
        cursor = db.interviews.find({
            "user_id": {"$in": user_id_filter},
            "status": "completed",
            "created_at": {"$regex": f"^{d}"},
        })
        scores = [doc.get("overall_score", 0) async for doc in cursor]
        avg = round(sum(scores) / len(scores)) if scores else 0
        days.append({"day": day_name, "score": avg})
    return days
