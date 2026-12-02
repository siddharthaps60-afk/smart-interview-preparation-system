from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from app.core.config import get_settings

settings = get_settings()

_client: AsyncIOMotorClient = None
_db: AsyncIOMotorDatabase = None


async def connect_db():
    global _client, _db
    _client = AsyncIOMotorClient(settings.mongodb_url)
    _db = _client[settings.mongodb_db_name]
    # Create indexes on startup
    await _db.users.create_index("email", unique=True)
    await _db.interviews.create_index("user_id")
    await _db.chat_history.create_index("user_id")
    await _db.coding_sessions.create_index("user_id")
    await _db.system_design_sessions.create_index("user_id")
    await _db.resumes.create_index("user_id")
    await _db.job_descriptions.create_index("user_id")
    await _db.password_reset_tokens.create_index("token", unique=True)


async def close_db():
    global _client
    if _client:
        _client.close()


def get_db() -> AsyncIOMotorDatabase:
    global _client, _db
    if _db is None:
        _client = AsyncIOMotorClient(settings.mongodb_url)
        _db = _client[settings.mongodb_db_name]
    return _db
