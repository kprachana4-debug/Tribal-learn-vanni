from __future__ import annotations

import json
import os
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, Query, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from backend.gemini_service import (
    GeminiServiceError,
    answer_student_question,
    decode_validated_audio,
    generate_quiz_questions,
    is_ai_configured,
    process_voice_ask,
    synthesize_tts_audio,
    transcribe_audio_clip,
)

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
ROOT_DIR = BASE_DIR.parent
CURRICULUM_PATH = (BASE_DIR / "data" / "curriculum.json").resolve()
DIST_DIR = (ROOT_DIR / "dist").resolve()

allowed_origins_env = os.environ.get(
    "ALLOWED_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000",
)
ALLOWED_ORIGINS = [
    origin.strip() for origin in allowed_origins_env.split(",") if origin.strip()
]

app = FastAPI(
    title="TribalLearn Vaani API",
    description="Voice-first multilingual educational backend powered by FastAPI and Gemini.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.middleware("http")
async def add_permissions_policy_header(request: Request, call_next):
    response = await call_next(request)
    response.headers["Permissions-Policy"] = "microphone=*"
    return response


@app.exception_handler(GeminiServiceError)
async def handle_gemini_service_error(_request: Request, exc: GeminiServiceError):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "ok": False,
            "error": exc.error_code,
            "message": exc.message,
            **(exc.extra or {}),
        },
    )


@lru_cache(maxsize=1)
def load_curriculum() -> dict:
    with CURRICULUM_PATH.open("r", encoding="utf-8") as fh:
        return json.load(fh)


class AskRequest(BaseModel):
    question: str | None = Field(default=None, max_length=1500)
    questionText: str | None = Field(default=None, max_length=1500)
    language: str | None = Field(default=None, max_length=80)
    selectedLanguageCode: str | None = Field(default=None, max_length=40)
    selectedLanguageName: str | None = Field(default=None, max_length=80)
    selectedLanguageHint: str | None = Field(default="", max_length=160)
    subject: str | None = Field(default=None, max_length=40)
    audioBase64: str | None = None
    audioMimeType: str | None = Field(default="audio/webm", max_length=80)


class QuizRequest(BaseModel):
    subject: str = Field(default="science", max_length=40)
    language: str = Field(default="en", max_length=40)
    selectedLanguageCode: str | None = Field(default=None, max_length=40)
    selectedLanguageName: str | None = Field(default=None, max_length=80)
    count: int = Field(default=3, ge=1, le=6)
    topic: str | None = Field(default=None, max_length=120)


class TranscribeRequest(BaseModel):
    audioBase64: str
    audioMimeType: str | None = Field(default="audio/webm", max_length=80)
    selectedLanguageCode: str = Field(default="en", max_length=40)
    selectedLanguageName: str = Field(default="English", max_length=80)
    selectedLanguageHint: str = Field(default="", max_length=160)


class TtsRequest(BaseModel):
    text: str = Field(max_length=1500)
    languageCode: str = Field(max_length=16)


@app.get("/api/health")
def health_check():
    return {
        "ok": True,
        "status": "running",
        "service": "TribalLearn Vaani API",
        "engine": "fastapi",
        "aiConfigured": is_ai_configured(),
    }


@app.get("/api/lessons")
def get_lessons(
    subject: str | None = Query(default=None, max_length=40),
    search: str | None = Query(default=None, max_length=100),
):
    data = load_curriculum()
    subjects = data.get("subjects", [])
    lessons = data.get("lessons", [])

    if subject and subject.strip().lower() != "all":
        target = subject.strip().lower()
        lessons = [item for item in lessons if item.get("subject") == target]

    if search and search.strip():
        q = search.strip().lower()
        lessons = [
            item
            for item in lessons
            if q in item.get("title", {}).get("en", "").lower()
            or q in item.get("title", {}).get("kn", "").lower()
            or q in item.get("summary", {}).get("en", "").lower()
            or q in item.get("summary", {}).get("kn", "").lower()
        ]

    return {
        "ok": True,
        "count": len(lessons),
        "subjects": subjects,
        "lessons": lessons,
    }


def _resolve_language_fields(payload: AskRequest) -> tuple[str, str, str]:
    lang_code = (payload.selectedLanguageCode or payload.language or "kn").strip()
    lang_name = (payload.selectedLanguageName or "").strip()
    if not lang_name:
        code_map = {
            "en": "English",
            "kn": "Kannada",
            "sat": "Santali",
            "gon": "Gondi",
            "bhb": "Bhili",
            "other": "Other Tribal Language",
        }
        lang_name = code_map.get(lang_code.lower(), lang_code or "Kannada")
    hint = (payload.selectedLanguageHint or "").strip()
    return lang_code, lang_name, hint


@app.post("/api/ask")
@app.post("/api/ask-vaani")
def ask_endpoint(payload: AskRequest):
    question = (payload.questionText or payload.question or "").strip()
    lang_code, lang_name, lang_hint = _resolve_language_fields(payload)
    return answer_student_question(
        question_text=question,
        selected_language_code=lang_code,
        selected_language_name=lang_name,
        selected_language_hint=lang_hint,
        subject=payload.subject,
        audio_base64=payload.audioBase64,
        audio_mime_type=payload.audioMimeType,
    )


def _resolve_language_values(
    selected_language_code: str | None,
    language: str | None,
    selected_language_name: str | None,
    selected_language_hint: str | None,
) -> tuple[str, str, str]:
    lang_code = (selected_language_code or language or "kn").strip()[:40]
    lang_name = (selected_language_name or "").strip()[:80]
    if not lang_name:
        code_map = {
            "en": "English",
            "kn": "Kannada",
            "sat": "Santali",
            "gon": "Gondi",
            "bhb": "Bhili",
            "other": "Other Tribal Language",
        }
        lang_name = code_map.get(lang_code.lower(), lang_code or "Kannada")
    hint = (selected_language_hint or "").strip()[:160]
    return lang_code, lang_name, hint


@app.post("/api/voice-ask")
async def voice_ask_endpoint(
    request: Request,
    audio: UploadFile | None = File(default=None),
    language: str | None = Form(default=None),
    selectedLanguageCode: str | None = Form(default=None),
    selectedLanguageName: str | None = Form(default=None),
    selectedLanguageHint: str | None = Form(default=""),
    subject: str | None = Form(default=None),
    generateAudio: str | None = Form(default="true"),
):
    content_type = (request.headers.get("content-type") or "").lower()
    if "application/json" in content_type:
        body = await request.json()
        if not isinstance(body, dict):
            raise GeminiServiceError(400, "INVALID_REQUEST", "Invalid JSON payload.")
        raw_b64 = str(body.get("audioBase64") or "")
        audio_bytes = decode_validated_audio(raw_b64)
        mime_type = str(body.get("audioMimeType") or "audio/webm")
        lang_code, lang_name, lang_hint = _resolve_language_values(
            body.get("selectedLanguageCode"),
            body.get("language"),
            body.get("selectedLanguageName"),
            body.get("selectedLanguageHint"),
        )
        subj = body.get("subject")
        gen_audio = body.get("generateAudio", True) is not False
    else:
        if audio is None:
            raise GeminiServiceError(
                400,
                "EMPTY_AUDIO",
                "Recorded audio file is required.",
                extra={"audioStatus": "missing_audio", "retryRecommended": True},
            )
        audio_bytes = await audio.read(10_000_001)
        mime_type = audio.content_type or "audio/webm"
        lang_code, lang_name, lang_hint = _resolve_language_values(
            selectedLanguageCode,
            language,
            selectedLanguageName,
            selectedLanguageHint,
        )
        subj = subject
        gen_audio = str(generateAudio or "true").lower() not in {"false", "0", "no"}

    return process_voice_ask(
        audio_bytes=audio_bytes,
        audio_mime_type=mime_type,
        selected_language_code=lang_code,
        selected_language_name=lang_name,
        selected_language_hint=lang_hint,
        subject=subj,
        generate_audio=gen_audio,
    )


@app.post("/api/quiz")
def quiz_endpoint(payload: QuizRequest):
    return generate_quiz_questions(
        subject=payload.subject,
        language=payload.language,
        selected_language_code=payload.selectedLanguageCode,
        selected_language_name=payload.selectedLanguageName,
        count=payload.count,
        topic=payload.topic,
    )


@app.post("/api/transcribe")
def transcribe_endpoint(payload: TranscribeRequest):
    transcript = transcribe_audio_clip(
        audio_base64=payload.audioBase64,
        audio_mime_type=payload.audioMimeType,
        selected_language_code=payload.selectedLanguageCode.strip(),
        selected_language_name=payload.selectedLanguageName.strip(),
        selected_language_hint=(payload.selectedLanguageHint or "").strip(),
    )
    return {"ok": True, "transcript": transcript}


@app.post("/api/tts")
def tts_endpoint(payload: TtsRequest):
    return synthesize_tts_audio(
        text=payload.text,
        language_code=payload.languageCode.strip(),
    )


# Serve built Vite SPA when running standalone via Docker
if DIST_DIR.is_dir():
    assets_dir = (DIST_DIR / "assets").resolve()
    if assets_dir.is_dir():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    @app.get("/{full_path:path}")
    def serve_spa(full_path: str):
        if full_path.startswith("api/"):
            return JSONResponse(
                status_code=404,
                content={"error": "NOT_FOUND", "message": "API endpoint not found."},
            )
        candidate = (DIST_DIR / full_path).resolve()
        if (
            full_path
            and candidate.is_file()
            and str(candidate).startswith(str(DIST_DIR) + os.sep)
        ):
            return FileResponse(str(candidate))
        return FileResponse(str(DIST_DIR / "index.html"))
