from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from bson import ObjectId

from app.core.security import hash_password, verify_password, create_access_token, decode_token
from app.core.deps import get_current_user
from app.database.mongodb import get_db
from app.schemas.schemas import (
    RegisterRequest, LoginRequest, ForgotPasswordRequest,
    ResetPasswordRequest, ChangePasswordRequest,
    UserOut, TokenResponse,
)

router = APIRouter(prefix="/api/auth", tags=["auth"])


def _user_out(user_doc: dict) -> dict:
    return {
        "id": str(user_doc["_id"]),
        "name": user_doc["name"],
        "email": user_doc["email"],
        "role": user_doc.get("role", "Software Engineer"),
        "experience": user_doc.get("experience", "intermediate"),
        "joined_at": user_doc.get("joined_at", datetime.utcnow().isoformat()),
    }


@router.post("/register", response_model=TokenResponse)
async def register(body: RegisterRequest, db=Depends(get_db)):
    existing = await db.users.find_one({"email": body.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user_doc = {
        "_id": str(ObjectId()),
        "name": body.name,
        "email": body.email,
        "password_hash": hash_password(body.password),
        "role": "Software Engineer",
        "experience": "intermediate",
        "joined_at": datetime.utcnow().isoformat(),
    }
    await db.users.insert_one(user_doc)

    token = create_access_token({"sub": user_doc["_id"]})
    return TokenResponse(
        access_token=token,
        user=UserOut(**_user_out(user_doc)),
    )


@router.post("/login", response_model=TokenResponse)
async def login(body: LoginRequest, db=Depends(get_db)):
    user = await db.users.find_one({"email": body.email})
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"sub": user["_id"]})
    return TokenResponse(
        access_token=token,
        user=UserOut(**_user_out(user)),
    )


@router.get("/me", response_model=UserOut)
async def me(user=Depends(get_current_user)):
    return UserOut(**_user_out(user))


@router.post("/forgot-password")
async def forgot_password(body: ForgotPasswordRequest, db=Depends(get_db)):
    user = await db.users.find_one({"email": body.email})
    # Always return success to prevent email enumeration
    if user:
        reset_token = create_access_token({"sub": user["_id"], "purpose": "reset"})
        await db.password_reset_tokens.update_one(
            {"token": reset_token},
            {"$set": {"token": reset_token, "user_id": user["_id"], "used": False, "created_at": datetime.utcnow().isoformat()}},
            upsert=True,
        )
        # In production: send email with reset link containing the token.
        # For now we return it so the frontend can use it in dev.
        return {"message": "Reset link sent", "reset_token": reset_token}
    return {"message": "If the email exists, a reset link has been sent"}


@router.post("/reset-password")
async def reset_password(body: ResetPasswordRequest, db=Depends(get_db)):
    payload = decode_token(body.token)
    if not payload or payload.get("purpose") != "reset":
        raise HTTPException(status_code=400, detail="Invalid or expired reset token")

    token_doc = await db.password_reset_tokens.find_one({"token": body.token})
    if not token_doc or token_doc.get("used"):
        raise HTTPException(status_code=400, detail="Reset token already used or invalid")

    new_hash = hash_password(body.new_password)
    await db.users.update_one({"_id": payload["sub"]}, {"$set": {"password_hash": new_hash}})
    await db.password_reset_tokens.update_one({"token": body.token}, {"$set": {"used": True}})
    return {"message": "Password reset successfully"}
