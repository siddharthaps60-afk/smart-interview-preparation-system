import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.database.mongodb import connect_db, close_db

settings = get_settings()
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_db()
    logger.info("MongoDB connected")
    yield
    await close_db()
    logger.info("MongoDB disconnected")


app = FastAPI(
    title="Smart Interview Preparation System API",
    version="1.0.0",
    lifespan=lifespan,
)

allowed_origins = [
    settings.frontend_url.rstrip("/"),
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
from app.api.auth.routes import router as auth_router
from app.api.users.routes import router as users_router
from app.api.interviews.routes import router as interviews_router
from app.api.resume.routes import router as resume_router
from app.api.job_description.routes import router as jd_router
from app.api.chatbot.routes import router as chatbot_router
from app.api.coding.routes import router as coding_router
from app.api.system_design.routes import router as sd_router
from app.api.dashboard.routes import router as dashboard_router
from app.api.progress.routes import router as progress_router

app.include_router(auth_router)
app.include_router(users_router)
app.include_router(interviews_router)
app.include_router(resume_router)
app.include_router(jd_router)
app.include_router(chatbot_router)
app.include_router(coding_router)
app.include_router(sd_router)
app.include_router(dashboard_router)
app.include_router(progress_router)


@app.get("/")
async def root():
    return {"message": "Smart Interview Preparation System API", "version": "1.0.0"}


@app.get("/health")
async def health():
    return {"status": "healthy"}
