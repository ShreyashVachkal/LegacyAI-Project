# app/main.py

import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import requests

from app.api.upload import router as upload_router
from app.api import dependency

from dotenv import load_dotenv
load_dotenv()

# configure root logger; other modules will obtain child loggers
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)

# reduce verbosity of third-party libraries to keep output clean
for noisy in [
    "sentence_transformers",
    "sentence_transformers.SentenceTransformer",
    "transformers",
    "huggingface_hub",
    "httpx",
    "uvicorn",
    "asyncio",
    "urllib3",
]:
    logging.getLogger(noisy).setLevel(logging.WARNING)

# developers can raise verbosity to DEBUG by setting the root logger manually
logging.getLogger().setLevel(logging.INFO)  # default, can be overridden externally


app = FastAPI(title="COBOL RAG Service")
app.include_router(upload_router,prefix="/api")
app.include_router(dependency.router, prefix="/api")

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for debugging purposes
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def log_requests(request: Request, call_next):
    logging.info(f"Incoming request: {request.method} {request.url}")
    response = await call_next(request)
    logging.info(f"Response status: {response.status_code}")
    return response

@app.get("/healthz")
def health_check():
    """Simple health check endpoint."""
    return {"status": "ok"}

