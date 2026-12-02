from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId

from app.core.deps import get_current_user
from app.database.mongodb import get_db
from app.schemas.schemas import (
    CreateInterviewRequest, SubmitAnswerRequest, SkipQuestionRequest,
    InterviewSessionOut, AnswerFeedback, InterviewResultOut,
)
from app.services.interview.engine import generate_questions, evaluate_answer, build_adaptive_follow_up, generate_final_report

router = APIRouter(prefix="/api/interviews", tags=["interviews"])


@router.post("/create", response_model=InterviewSessionOut)
async def create_interview(body: CreateInterviewRequest, user=Depends(get_current_user), db=Depends(get_db)):
    # Optionally pull resume / JD text
    resume_text = None
    jd_text = None
    if body.resume_id:
        resume_doc = await db.resumes.find_one({"_id": body.resume_id, "user_id": user["_id"]})
        if resume_doc:
            resume_text = resume_doc.get("raw_text", "")
    if body.job_description_id:
        jd_doc = await db.job_descriptions.find_one({"_id": body.job_description_id, "user_id": user["_id"]})
        if jd_doc:
            jd_text = jd_doc.get("text", "")

    questions = await generate_questions(
        role=body.role,
        experience=body.experience.value,
        difficulty=body.difficulty.value,
        interview_type=body.interview_type.value,
        question_count=body.question_count,
        options=body.options.model_dump(),
        resume_text=resume_text,
        job_description_text=jd_text,
    )

    question_docs = []
    for i, q in enumerate(questions):
        qid = str(ObjectId())
        question_docs.append({
            "id": qid,
            "question": q["question"],
            "category": q.get("category", "Technical"),
            "difficulty": q.get("difficulty", body.difficulty.value),
            "order": i,
        })

    session_id = str(ObjectId())
    session_doc = {
        "_id": session_id,
        "user_id": user["_id"],
        "status": "in_progress",
        "config": body.model_dump(),
        "questions": question_docs,
        "answers": [],
        "created_at": datetime.utcnow().isoformat(),
        "duration_minutes": body.duration_minutes,
    }
    await db.interviews.insert_one(session_doc)

    return InterviewSessionOut(
        id=session_id,
        status="in_progress",
        config=body.model_dump(),
        questions=question_docs,
        created_at=session_doc["created_at"],
        duration_minutes=body.duration_minutes,
    )


@router.get("", include_in_schema=False)
@router.get("/")
async def list_interviews(user=Depends(get_current_user), db=Depends(get_db)):
    user_id_str = str(user["_id"])
    user_id_filter = [user_id_str]
    if ObjectId.is_valid(user_id_str):
        user_id_filter.append(ObjectId(user_id_str))

    cursor = db.interviews.find({"user_id": {"$in": user_id_filter}}).sort("created_at", -1)
    items = []
    async for doc in cursor:
        cfg = doc.get("config", {}) or {}
        items.append({
            "id": str(doc["_id"]),
            "date": doc.get("created_at", "")[:10] or doc.get("completed_at", "")[:10] or "Recent",
            "type": cfg.get("interview_type", "technical"),
            "role": cfg.get("role", "Software Engineer"),
            "difficulty": cfg.get("difficulty", "medium"),
            "score": doc.get("overall_score"),
            "duration": f'{doc.get("duration_minutes", 30)} min',
            "status": doc.get("status", "in_progress"),
        })
    return items


@router.get("/{interview_id}", response_model=InterviewSessionOut)
async def get_interview(interview_id: str, user=Depends(get_current_user), db=Depends(get_db)):
    doc = await db.interviews.find_one({"_id": interview_id, "user_id": user["_id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="Interview not found")
    return InterviewSessionOut(
        id=str(doc["_id"]),
        status=doc["status"],
        config=doc["config"],
        questions=doc["questions"],
        created_at=doc["created_at"],
        duration_minutes=doc["duration_minutes"],
    )


@router.post("/{interview_id}/answer", response_model=AnswerFeedback)
async def submit_answer(interview_id: str, body: SubmitAnswerRequest, user=Depends(get_current_user), db=Depends(get_db)):
    doc = await db.interviews.find_one({"_id": interview_id, "user_id": user["_id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="Interview not found")
    if doc["status"] != "in_progress":
        raise HTTPException(status_code=400, detail="Interview is not in progress")

    # Reject empty or whitespace-only answers
    cleaned_answer = (body.answer or "").strip()
    if not cleaned_answer:
        raise HTTPException(status_code=422, detail="Answer cannot be empty or whitespace only")

    question = next((q for q in doc["questions"] if q["id"] == body.question_id), None)
    if not question:
        raise HTTPException(status_code=404, detail="Question not found")

    # Prevent duplicate submission for an already-answered question
    already_answered = any(
        a.get("question_id") == body.question_id and a.get("status") != "unanswered" and a.get("answer", "").strip()
        for a in doc.get("answers", [])
    )
    if already_answered:
        raise HTTPException(status_code=400, detail="This question has already been answered")

    feedback = await evaluate_answer(
        question=question["question"],
        answer=cleaned_answer,
        role=doc["config"]["role"],
        difficulty=doc["config"]["difficulty"],
    )

    previous_scores = [
        a["feedback"]["score"] for a in doc.get("answers", [])
        if isinstance(a.get("feedback"), dict) and a.get("status") != "unanswered"
    ]
    follow_up = None
    if doc.get("config", {}).get("options", {}).get("follow_up", True):
        follow_up = await build_adaptive_follow_up(
            question=question["question"],
            answer=cleaned_answer,
            score=feedback.get("score", 60),
            role=doc["config"]["role"],
            difficulty=doc["config"]["difficulty"],
            previous_scores=previous_scores,
        )

    answer_doc = {
        "question_id": body.question_id,
        "question": question["question"],
        "answer": cleaned_answer,
        "status": "answered",
        "feedback": feedback,
        "submitted_at": datetime.utcnow().isoformat(),
    }

    # If there was a previous skipped placeholder, pull it first
    await db.interviews.update_one(
        {"_id": interview_id},
        {"$pull": {"answers": {"question_id": body.question_id}}}
    )
    await db.interviews.update_one(
        {"_id": interview_id},
        {"$push": {"answers": answer_doc}, "$set": {"last_follow_up": follow_up}},
    )

    return AnswerFeedback(
        question_id=body.question_id,
        score=feedback["score"],
        technical_score=feedback["technical_score"],
        communication_score=feedback["communication_score"],
        confidence_score=feedback["confidence_score"],
        strengths=feedback.get("strengths", []),
        weaknesses=feedback.get("weaknesses", []),
        suggestions=feedback.get("suggestions", []),
        model_answer=feedback.get("model_answer"),
        next_question=follow_up.get("question") if follow_up else None,
        next_question_category=follow_up.get("category") if follow_up else None,
        follow_up_required=bool(follow_up),
        adaptive_reason=follow_up.get("reason") if follow_up else None,
    )


@router.post("/{interview_id}/skip")
async def skip_question(interview_id: str, body: SkipQuestionRequest, user=Depends(get_current_user), db=Depends(get_db)):
    doc = await db.interviews.find_one({"_id": interview_id, "user_id": user["_id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="Interview not found")
    if doc["status"] != "in_progress":
        raise HTTPException(status_code=400, detail="Interview is not in progress")

    question = next((q for q in doc["questions"] if q["id"] == body.question_id), None)
    if not question:
        raise HTTPException(status_code=404, detail="Question not found")

    skip_doc = {
        "question_id": body.question_id,
        "question": question["question"],
        "answer": "",
        "status": "unanswered",
        "feedback": {
            "score": 0,
            "technical_score": 0,
            "communication_score": 0,
            "confidence_score": 0,
            "relevance": 0,
            "accuracy": 0,
            "clarity": 0,
            "structure": 0,
            "completeness": 0,
            "strengths": [],
            "weaknesses": ["Question was skipped without an answer."],
            "suggestions": ["Attempt an answer using technical fundamentals or the STAR method."],
            "model_answer": "",
        },
        "submitted_at": datetime.utcnow().isoformat(),
    }

    # Pull existing record for this question if any, and append skipped entry
    await db.interviews.update_one(
        {"_id": interview_id},
        {"$pull": {"answers": {"question_id": body.question_id}}}
    )
    await db.interviews.update_one(
        {"_id": interview_id},
        {"$push": {"answers": skip_doc}}
    )

    return {"status": "skipped", "question_id": body.question_id}


@router.post("/{interview_id}/complete", response_model=InterviewResultOut)
async def complete_interview(interview_id: str, user=Depends(get_current_user), db=Depends(get_db)):
    doc = await db.interviews.find_one({"_id": interview_id, "user_id": user["_id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="Interview not found")

    # Idempotent check: If already completed, return existing saved result
    if doc.get("status") == "completed" and "saved_result" in doc:
        sr = doc["saved_result"]
        return InterviewResultOut(**sr)

    answers = doc.get("answers", [])
    questions = doc.get("questions", [])

    # Map answers by question_id
    answers_by_qid = {a["question_id"]: a for a in answers}

    # Build question_analysis for ALL interview questions
    question_analysis = []
    answered_items = []

    for q in questions:
        a = answers_by_qid.get(q["id"])
        if a and a.get("status") != "unanswered" and a.get("answer", "").strip():
            f = a.get("feedback", {})
            answered_items.append(a)
            question_analysis.append({
                "id": q["id"],
                "question": q["question"],
                "userAnswer": a["answer"],
                "score": f.get("score", 0),
                "status": "answered",
                "strength": f.get("strengths", ["Clear explanation"])[0] if f.get("strengths") else "Good response",
                "weakness": f.get("weaknesses", ["None"])[0] if f.get("weaknesses") else "Minor areas to expand",
                "suggestion": f.get("suggestions", ["Keep practicing"])[0] if f.get("suggestions") else "Review core concepts",
            })
        else:
            # Unanswered or skipped question
            question_analysis.append({
                "id": q["id"],
                "question": q["question"],
                "userAnswer": "(Unanswered / Skipped)",
                "score": 0,
                "status": "unanswered",
                "strength": "None (Question not attempted)",
                "weakness": "Question was skipped or unanswered.",
                "suggestion": "Review this question and practice structuring an answer with key principles.",
            })

    # If any answers exist, generate final report; otherwise zero scores
    if answered_items:
        report = await generate_final_report(doc.get("config", {}), answered_items)
        scores = [a["feedback"] for a in answered_items]
        n = len(scores)
        overall = report.get("overall_score", 0)
        tech = report.get("technical_score", 0)
        comm = report.get("communication_score", 0)
        conf = report.get("confidence_score", 0)
        problem_solving = report.get("problem_solving_score", 0)
    else:
        report = {
            "overall_score": 0,
            "technical_score": 0,
            "communication_score": 0,
            "confidence_score": 0,
            "problem_solving_score": 0,
            "strengths": ["Session initiated"],
            "weaknesses": ["No questions were answered during this session."],
            "suggested_answers": [],
            "recommended_topics": ["Review foundational topics before attempting interview"],
            "role_readiness": {"role": doc.get("config", {}).get("role", "Software Engineer"), "overall": 0},
            "learning_plan": [],
        }
        overall = tech = comm = conf = problem_solving = 0
        n = 0

    categories = [
        {"name": "Technical Knowledge", "score": tech},
        {"name": "Communication", "score": comm},
        {"name": "Confidence", "score": conf},
        {"name": "Problem Solving", "score": problem_solving},
        {"name": "Relevance", "score": sum(s.get("relevance", 0) for s in scores) // n if n else 0},
        {"name": "Clarity", "score": sum(s.get("clarity", 0) for s in scores) // n if n else 0},
        {"name": "Structure", "score": sum(s.get("structure", 0) for s in scores) // n if n else 0},
    ] if answered_items else [
        {"name": "Technical Knowledge", "score": 0},
        {"name": "Communication", "score": 0},
        {"name": "Confidence", "score": 0},
        {"name": "Problem Solving", "score": 0},
        {"name": "Relevance", "score": 0},
        {"name": "Clarity", "score": 0},
        {"name": "Structure", "score": 0},
    ]

    feedback = {
        "strengths": report.get("strengths", [])[:4],
        "improvements": report.get("weaknesses", [])[:4],
        "suggestedAnswer": report.get("suggested_answers", [""])[0] if report.get("suggested_answers") else "",
        "recommendedTopics": report.get("recommended_topics", [])[:4],
    }

    completed_at = datetime.utcnow().isoformat()
    result_data = {
        "interview_id": interview_id,
        "overall_score": overall,
        "technical_score": tech,
        "communication_score": comm,
        "confidence_score": conf,
        "problem_solving_score": problem_solving,
        "categories": categories,
        "feedback": feedback,
        "question_analysis": question_analysis,
        "completed_at": completed_at,
        "role_readiness": report.get("role_readiness"),
        "learning_plan": report.get("learning_plan"),
    }

    await db.interviews.update_one(
        {"_id": interview_id},
        {"$set": {
            "status": "completed",
            "overall_score": overall,
            "completed_at": completed_at,
            "report": report,
            "role_readiness": report.get("role_readiness"),
            "learning_plan": report.get("learning_plan"),
            "saved_result": result_data,
        }},
    )

    return InterviewResultOut(**result_data)


@router.get("/{interview_id}/result", response_model=InterviewResultOut)
async def get_result(interview_id: str, user=Depends(get_current_user), db=Depends(get_db)):
    doc = await db.interviews.find_one({"_id": interview_id, "user_id": user["_id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="Interview not found")
    if doc["status"] != "completed":
        raise HTTPException(status_code=400, detail="Interview not yet completed")

    if "saved_result" in doc:
        return InterviewResultOut(**doc["saved_result"])

    # Fallback to reconstructing if saved_result missing
    report = doc.get("report", {})
    return InterviewResultOut(
        interview_id=interview_id,
        overall_score=doc.get("overall_score", 0),
        technical_score=report.get("technical_score", 0),
        communication_score=report.get("communication_score", 0),
        confidence_score=report.get("confidence_score", 0),
        problem_solving_score=report.get("problem_solving_score", 0),
        categories=doc.get("categories", []),
        feedback=report,
        question_analysis=doc.get("question_analysis", []),
        completed_at=doc.get("completed_at", ""),
        role_readiness=doc.get("role_readiness"),
        learning_plan=doc.get("learning_plan"),
    )


@router.delete("/{interview_id}")
async def delete_interview(interview_id: str, user=Depends(get_current_user), db=Depends(get_db)):
    # Build robust identifier filters matching both string and ObjectId formats
    id_filter = [interview_id]
    if ObjectId.is_valid(interview_id):
        id_filter.append(ObjectId(interview_id))

    user_id_str = str(user["_id"])
    user_id_filter = [user_id_str]
    if ObjectId.is_valid(user_id_str):
        user_id_filter.append(ObjectId(user_id_str))

    # Check if the interview exists in the database
    existing = await db.interviews.find_one({"_id": {"$in": id_filter}})
    if not existing:
        raise HTTPException(status_code=404, detail="Interview not found")

    # Enforce ownership check so users cannot delete another user's interview
    existing_user_id = str(existing.get("user_id", ""))
    if existing_user_id not in [str(u) for u in user_id_filter]:
        raise HTTPException(status_code=403, detail="You do not have permission to delete this interview")

    # Delete the interview from MongoDB
    result = await db.interviews.delete_one({"_id": existing["_id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=500, detail="Failed to delete interview record from database")

    return {
        "status": "success",
        "message": "Interview deleted successfully",
        "id": interview_id,
    }
