from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from resume import router as resume_router
from cover import router as cover_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume_router)
app.include_router(cover_router)
