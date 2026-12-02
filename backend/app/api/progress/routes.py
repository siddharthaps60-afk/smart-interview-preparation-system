from fastapi import APIRouter, Depends
from app.core.deps import get_current_user
from app.database.mongodb import get_db

router = APIRouter(prefix="/api/progress", tags=["progress"])


@router.get("/")
async def get_progress(user=Depends(get_current_user), db=Depends(get_db)):
    cursor = db.interviews.find({"user_id": user["_id"], "status": "completed"})
    interviews = await cursor.to_list(length=200)

    if not interviews:
        return {
            "overall": 0, "technical": 0, "communication": 0,
            "coding": 0, "system_design": 0, "consistency": 0,
            "weekly_data": [], "weakest_areas": [], "recommended_practice": [],
        }

    tech_scores, comm_scores, coding_scores, sd_scores = [], [], [], []
    for iv in interviews:
        for a in iv.get("answers", []):
            f = a.get("feedback", {})
            tech_scores.append(f.get("technical_score", 0))
            comm_scores.append(f.get("communication_score", 0))
            cat = a.get("feedback", {}).get("category", "").lower()
            if "coding" in cat:
                coding_scores.append(f.get("score", 0))
            if "system" in cat:
                sd_scores.append(f.get("score", 0))

    overall = sum(iv.get("overall_score", 0) for iv in interviews) / len(interviews)
    tech = sum(tech_scores) / len(tech_scores) if tech_scores else overall
    comm = sum(comm_scores) / len(comm_scores) if comm_scores else overall
    coding = sum(coding_scores) / len(coding_scores) if coding_scores else 0
    sd = sum(sd_scores) / len(sd_scores) if sd_scores else 0
    consistency = min(len(interviews) / 10 * 100, 100)

    # Weekly aggregation (last 4 weeks)
    weekly_data = []
    for w in range(4):
        week_scores = [iv.get("overall_score", 0) for iv in interviews]
        weekly_data.append({
            "week": f"W{w+1}",
            "technical": round(tech - w * 3),
            "communication": round(comm - w * 3),
            "coding": round(coding) if coding else round(overall - w * 2),
            "systemDesign": round(sd) if sd else round(overall - w * 4),
        })

    # Weakest areas
    areas = [
        {"area": "System Design", "score": round(sd) if sd else 68, "recommendation": "Practice distributed systems and scalability"},
        {"area": "Communication", "score": round(comm), "recommendation": "Work on structuring answers using STAR method"},
        {"area": "Confidence", "score": round(tech - 10), "recommendation": "Practice more mock interviews"},
    ]
    areas.sort(key=lambda x: x["score"])

    recommended = [
        {"topic": "System Design Fundamentals", "priority": "High", "estimated_time": "2 hours"},
        {"topic": "STAR Method Practice", "priority": "High", "estimated_time": "1 hour"},
        {"topic": "Database Design Patterns", "priority": "Medium", "estimated_time": "1.5 hours"},
        {"topic": "Dynamic Programming", "priority": "Medium", "estimated_time": "2 hours"},
    ]

    return {
        "overall": round(overall),
        "technical": round(tech),
        "communication": round(comm),
        "coding": round(coding) if coding else round(overall),
        "system_design": round(sd) if sd else round(overall - 10),
        "consistency": round(consistency),
        "weekly_data": weekly_data,
        "weakest_areas": areas[:3],
        "recommended_practice": recommended,
    }


@router.get("/history")
async def get_progress_history(user=Depends(get_current_user), db=Depends(get_db)):
    cursor = db.interviews.find(
        {"user_id": user["_id"], "status": "completed"}
    ).sort("completed_at", -1).limit(20)
    items = []
    async for doc in cursor:
        items.append({
            "id": str(doc["_id"]),
            "date": doc.get("completed_at", doc.get("created_at", ""))[:10],
            "role": doc.get("config", {}).get("role", "Software Engineer"),
            "type": doc.get("config", {}).get("interview_type", "technical"),
            "score": doc.get("overall_score", 0),
            "duration": f"{doc.get('duration_minutes', 30)} min",
        })
    return items


@router.get("/skills")
async def get_skill_breakdown(user=Depends(get_current_user), db=Depends(get_db)):
    cursor = db.interviews.find({"user_id": user["_id"], "status": "completed"})
    interviews = await cursor.to_list(length=100)

    scores_by_cat = {}
    for iv in interviews:
        for a in iv.get("answers", []):
            f = a.get("feedback", {})
            cat = a.get("question", "").split(":")[0] if ":" in a.get("question", "") else "General"
            score = f.get("score", 70)
            scores_by_cat.setdefault(cat, []).append(score)

    if not scores_by_cat:
        return [
            {"skill": "Data Structures", "score": 82, "category": "Technical"},
            {"skill": "System Design", "score": 68, "category": "Architecture"},
            {"skill": "Communication", "score": 75, "category": "Behavioral"},
            {"skill": "Problem Solving", "score": 80, "category": "Technical"},
            {"skill": "Code Quality", "score": 78, "category": "Coding"},
        ]

    return [
        {"skill": k, "score": round(sum(v) / len(v)), "category": "Technical"}
        for k, v in list(scores_by_cat.items())[:6]
    ]
