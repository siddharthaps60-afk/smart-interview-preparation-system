from fastapi import APIRouter, Depends, HTTPException
from app.core.deps import get_current_user
from app.database.mongodb import get_db
from app.schemas.schemas import UpdateProfileRequest, UserOut
from datetime import datetime

router = APIRouter(prefix="/api/users", tags=["users"])


def _user_out(doc):
    return {
        "id": str(doc["_id"]),
        "name": doc["name"],
        "email": doc["email"],
        "role": doc.get("role", "Software Engineer"),
        "experience": doc.get("experience", "intermediate"),
        "joined_at": doc.get("joined_at", ""),
    }


@router.get("/profile", response_model=UserOut)
async def get_profile(user=Depends(get_current_user)):
    return UserOut(**_user_out(user))


@router.put("/profile", response_model=UserOut)
async def update_profile(body: UpdateProfileRequest, user=Depends(get_current_user), db=Depends(get_db)):
    updates = {}
    if body.name:
        updates["name"] = body.name
    if body.role:
        updates["role"] = body.role
    if body.experience:
        updates["experience"] = body.experience

    if updates:
        await db.users.update_one({"_id": user["_id"]}, {"$set": updates})
        user.update(updates)

    return UserOut(**_user_out(user))
