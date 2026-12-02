from datetime import datetime
from fastapi import APIRouter, Depends
from bson import ObjectId

from app.core.deps import get_current_user
from app.database.mongodb import get_db
from app.schemas.schemas import ChatMessageRequest
from app.services.ai.provider import generate

router = APIRouter(prefix="/api/chatbot", tags=["chatbot"])

SYSTEM_PROMPT = """You are the AI assistant for the Smart Interview Preparation System platform.
You help users with:
- How to start mock interviews
- Understanding their scores and progress
- Interview preparation tips
- Resume and job description analysis
- Coding and system design practice
- General career guidance in IT/software engineering

Be concise, friendly, and actionable. Keep responses under 200 words."""


@router.post("/message")
async def chat(body: ChatMessageRequest, user=Depends(get_current_user), db=Depends(get_db)):
    # Build context from DB and user request
    last_interview = await db.interviews.find_one(
        {"user_id": user["_id"], "status": "completed"},
        sort=[("created_at", -1)],
    )
    user_context_info = []
    user_context_info.append(f"User: {user.get('name', 'Candidate')} (Target Role: {user.get('role', 'Software Engineer')})")
    if last_interview:
        user_context_info.append(f"Recent Interview Score: {last_interview.get('overall_score', 'N/A')}/100")
        report = last_interview.get("report") or {}
        if report.get("weaknesses"):
            user_context_info.append(f"Identified Weaknesses: {', '.join(report.get('weaknesses', [])[:3])}")
        if report.get("recommended_topics"):
            user_context_info.append(f"Recommended Topics: {', '.join(report.get('recommended_topics', [])[:3])}")

    if body.context:
        for k, v in body.context.items():
            user_context_info.append(f"{k}: {v}")

    context_str = "\n".join(user_context_info)

    # Load conversation history
    history = []
    if body.session_id:
        cursor = db.chat_history.find({
            "user_id": user["_id"],
            "session_id": body.session_id,
        }).sort("created_at", 1).limit(10)
        async for doc in cursor:
            history.append({"role": "user" if doc["is_user"] else "assistant", "content": doc["message"]})

    # Build context
    history_text = "\n".join(f'{h["role"]}: {h["content"]}' for h in history[-6:])
    prompt = f"User Profile & Context:\n{context_str}\n\nConversation so far:\n{history_text}\n\nUser: {body.message}"

    reply = await generate(SYSTEM_PROMPT, prompt, json_mode=False)

    session_id = body.session_id or str(ObjectId())

    # Store both messages
    docs = [
        {"_id": str(ObjectId()), "user_id": user["_id"], "session_id": session_id, "message": body.message, "is_user": True, "created_at": datetime.utcnow().isoformat()},
        {"_id": str(ObjectId()), "user_id": user["_id"], "session_id": session_id, "message": reply, "is_user": False, "created_at": datetime.utcnow().isoformat()},
    ]
    await db.chat_history.insert_many(docs)

    return {"reply": reply, "session_id": session_id}


@router.get("/history")
async def chat_history(user=Depends(get_current_user), db=Depends(get_db)):
    cursor = db.chat_history.find({"user_id": user["_id"]}).sort("created_at", 1).limit(50)
    items = []
    async for doc in cursor:
        items.append({
            "id": str(doc["_id"]),
            "message": doc["message"],
            "is_user": doc["is_user"],
            "session_id": doc["session_id"],
            "created_at": doc["created_at"],
        })
    return items


@router.delete("/history")
async def clear_chat_history(user=Depends(get_current_user), db=Depends(get_db)):
    result = await db.chat_history.delete_many({"user_id": user["_id"]})
    return {"message": "Chat history cleared", "deleted_count": result.deleted_count}
