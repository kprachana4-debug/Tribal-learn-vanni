from __future__ import annotations

import base64
import binascii
import logging
import os
import re
from typing import Literal

from google import genai
from google.genai import types
from pydantic import BaseModel, Field

logger = logging.getLogger("triballearn.gemini")

ALLOWED_AUDIO_MIME_TYPES = {
    "audio/webm",
    "audio/mp4",
    "audio/ogg",
    "audio/wav",
    "audio/mpeg",
    "audio/mp3",
    "audio/aac",
    "audio/flac",
}

VALID_SUBJECT_IDS = {
    "science",
    "math",
    "english",
    "kannada",
    "social",
    "evs",
    "gk",
    "computer",
}

SUBJECT_LABELS = {
    "science": "Science",
    "math": "Mathematics",
    "english": "English",
    "kannada": "Kannada",
    "social": "Social Studies",
    "evs": "Environmental Studies",
    "gk": "General Knowledge",
    "computer": "Computer Basics",
}


class GeminiServiceError(Exception):
    def __init__(
        self,
        status_code: int,
        error_code: str,
        message: str,
        extra: dict | None = None,
    ) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.error_code = error_code
        self.message = message
        self.extra = extra or {}


class BridgeContentSchema(BaseModel):
    question: str
    answer: str
    example: str


class AskResponseSchema(BaseModel):
    detectedLanguage: str = Field(
        description="The actual language detected in the student question."
    )
    understoodQuestion: str = Field(
        description="The student question clearly written in their selected or detected language."
    )
    questionMeaningInEnglish: str = Field(
        description="A short plain-English translation of what the student asked."
    )
    answeredInSelectedLanguage: bool = Field(
        description="True if the answer is genuinely written in the student's selected language; False if a Kannada or English fallback was used."
    )
    fallbackLanguageUsed: Literal["none", "kannada", "english"] = Field(
        description="Which fallback classroom language was used if the selected tribal language was not supported."
    )
    answerInSelectedLanguage: str = Field(
        description="Simple, child-friendly explanation in the selected language when supported, or clear fallback in Kannada/English."
    )
    villageExampleInSelectedLanguage: str = Field(
        description="Familiar everyday village, nature, or farming example in the same language."
    )
    kannadaBridge: BridgeContentSchema
    englishBridge: BridgeContentSchema
    confidenceNote: str = Field(
        description="Honest, kind note about dialect variations, transcription certainty, or fallback usage; empty string if high confidence."
    )
    suggestedSubjectId: Literal[
        "science",
        "math",
        "english",
        "kannada",
        "social",
        "evs",
        "gk",
        "computer",
    ]


class VoiceAskResponseSchema(AskResponseSchema):
    audioStatus: Literal["understood", "unclear_audio", "partial_confidence"] = Field(
        description=(
            "Set to 'unclear_audio' if the audio is silent, noise-only, cut off, or unintelligible; "
            "'partial_confidence' if some words are faint or guessed; 'understood' if clear."
        )
    )


class LocalizedTextSchema(BaseModel):
    en: str
    kn: str


class GeneratedQuizQuestionSchema(BaseModel):
    question: LocalizedTextSchema
    options: list[LocalizedTextSchema] = Field(min_length=4, max_length=4)
    correctIndex: int = Field(ge=0, le=3)
    explanation: LocalizedTextSchema


class QuizGenerationSchema(BaseModel):
    questions: list[GeneratedQuizQuestionSchema] = Field(min_length=1, max_length=8)


class TribalGeneratedQuizQuestionSchema(BaseModel):
    targetQuestion: str
    targetOptions: list[str] = Field(min_length=4, max_length=4)
    targetExplanation: str
    question: LocalizedTextSchema
    options: list[LocalizedTextSchema] = Field(min_length=4, max_length=4)
    correctIndex: int = Field(ge=0, le=3)
    explanation: LocalizedTextSchema


class TribalQuizGenerationSchema(BaseModel):
    questions: list[TribalGeneratedQuizQuestionSchema] = Field(min_length=1, max_length=8)


def is_ai_configured() -> bool:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    return bool(api_key and api_key != "MY_GEMINI_API_KEY")


def get_ai_client() -> genai.Client:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "MY_GEMINI_API_KEY":
        raise GeminiServiceError(
            status_code=503,
            error_code="AI_KEY_UNAVAILABLE",
            message="Gemini AI features require GEMINI_API_KEY configured on the backend server.",
        )
    return genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(
            api_version="v1beta",
            headers={"User-Agent": "aistudio-build"},
        ),
    )


def normalize_audio_mime_type(raw_mime: str | None) -> str:
    if not raw_mime or not isinstance(raw_mime, str):
        return "audio/webm"
    base = raw_mime.split(";")[0].strip().lower()
    if base in {"audio/x-wav", "audio/wave"}:
        return "audio/wav"
    if base in {"audio/m4a", "audio/x-m4a"}:
        return "audio/mp4"
    return base if base in ALLOWED_AUDIO_MIME_TYPES else "audio/webm"


def decode_validated_audio(audio_base64: str) -> bytes:
    cleaned = audio_base64.strip()
    if not cleaned:
        raise GeminiServiceError(400, "EMPTY_AUDIO", "Audio recording is required.")
    if len(cleaned) > 10_000_000:
        raise GeminiServiceError(
            413,
            "AUDIO_TOO_LARGE",
            "Recorded voice clip is too long. Please keep questions under 25 seconds.",
        )
    if not re.fullmatch(r"[A-Za-z0-9+/=]+", cleaned):
        raise GeminiServiceError(
            400, "INVALID_AUDIO", "Invalid audio payload received."
        )
    try:
        return base64.b64decode(cleaned, validate=True)
    except (binascii.Error, ValueError) as exc:
        raise GeminiServiceError(
            400, "INVALID_AUDIO", "Could not decode audio payload."
        ) from exc


def transcribe_audio_clip(
    *,
    audio_base64: str,
    audio_mime_type: str | None,
    selected_language_code: str,
    selected_language_name: str,
    selected_language_hint: str,
) -> str:
    client = get_ai_client()
    audio_bytes = decode_validated_audio(audio_base64)
    mime_type = normalize_audio_mime_type(audio_mime_type)
    audio_part = types.Part.from_bytes(data=audio_bytes, mime_type=mime_type)

    is_unspecified_other = (
        selected_language_code == "other"
        and selected_language_name.strip().lower() == "other tribal language"
    )
    language_line = (
        "Selected language: Auto-detect the student's spoken tribal or regional Indian language "
        "(e.g., Soliga, Kurukh, Kodava, Tulu, Mundari, Ho, Khasi, Gondi, Santali, Bhili, Kannada, Hindi, etc.)."
        if is_unspecified_other
        else f"Selected language: {selected_language_name} ({selected_language_code})."
    )

    prompt = (
        "Listen carefully to a rural school student asking an educational question.\n"
        f"{language_line}\n"
        f"Hint: {selected_language_hint}\n"
        "Instructions:\n"
        "1. Transcribe the exact spoken words as accurately as possible in the spoken language "
        "(use Kannada script for Kannada, English for English, and clear Devanagari, Ol Chiki, "
        "or readable Roman phonetic spelling for tribal languages like Santali, Gondi, Bhili, or other regional languages).\n"
        "2. Output ONLY the clean transcribed question text without extra commentary.\n"
        "3. If the audio is silent, noise-only, or genuinely unintelligible, reply with exactly: UNCLEAR_AUDIO"
    )

    try:
        resp = client.models.generate_content(
            model="gemini-3.5-transcribe",
            contents=[audio_part, prompt],
        )
    except Exception as primary_err:
        logger.warning(
            "gemini-3.5-transcribe failed (%s); falling back to gemini-4-hydrogen audio",
            type(primary_err).__name__,
        )
        try:
            resp = client.models.generate_content(
                model="gemini-4-hydrogen",
                contents=[audio_part, prompt],
            )
        except Exception as fallback_err:
            logger.error("Audio transcription failed: %s", type(fallback_err).__name__)
            raise GeminiServiceError(
                502,
                "TRANSCRIBE_FAILED",
                "Could not transcribe that voice recording right now. Please type your question in the box.",
            ) from fallback_err

    raw_transcript = (resp.text or "").strip()
    if not raw_transcript or "UNCLEAR_AUDIO" in raw_transcript:
        raise GeminiServiceError(
            422,
            "UNCLEAR_AUDIO",
            "Could not hear a clear question in that recording. Please speak closer to the microphone or type your question in the box.",
        )

    return raw_transcript[:1000]


def answer_student_question(
    *,
    question_text: str,
    selected_language_code: str,
    selected_language_name: str,
    selected_language_hint: str,
    subject: str | None = None,
    audio_base64: str | None = None,
    audio_mime_type: str | None = None,
) -> dict:
    client = get_ai_client()
    clean_question = question_text.strip()[:1000]
    clean_subject = (subject or "").strip().lower()
    if clean_subject not in VALID_SUBJECT_IDS:
        clean_subject = ""

    transcribed_speech = ""
    audio_note = ""
    if audio_base64:
        transcribed_speech = transcribe_audio_clip(
            audio_base64=audio_base64,
            audio_mime_type=audio_mime_type,
            selected_language_code=selected_language_code,
            selected_language_name=selected_language_name,
            selected_language_hint=selected_language_hint,
        )
        if selected_language_code not in {"en", "kn"}:
            audio_note = (
                f"Spoken voice in {selected_language_name} was transcribed experimentally via AI audio recognition. "
                "Confirm the transcribed words match what you said, or edit your question."
            )

    final_prompt = transcribed_speech or clean_question
    if not final_prompt:
        raise GeminiServiceError(
            400,
            "EMPTY_INPUT",
            "Please speak or type a question before submitting.",
        )

    is_experimental_tribal = selected_language_code not in {"en", "kn"}
    subject_context = (
        f"Subject focus selected by student: {SUBJECT_LABELS[clean_subject]} ({clean_subject})."
        if clean_subject
        else "Infer the closest school subject from: science, math, english, kannada, social, evs, gk, computer."
    )

    is_unspecified_other = (
        selected_language_code == "other"
        and selected_language_name.strip().lower() == "other tribal language"
    )
    language_directive = (
        'The student picked "Other Tribal Language" without typing a specific name; identify the actual language/dialect from their question (detectedLanguage) and respond in that same language if possible.'
        if is_unspecified_other
        else f'The student selected "{selected_language_name}" (code: "{selected_language_code}").'
    )
    target_reply_label = (
        "detected language"
        if is_unspecified_other
        else f'selected language "{selected_language_name}"'
    )

    system_instruction = f"""You are Vaani, a warm, patient, encouraging school teacher for tribal and rural children in India.
Your task:
1. Understand the student's question (whether typed or transcribed from speech).
2. Identify what language the student used (detectedLanguage). {language_directive}
3. Respond in the student's {target_reply_label} whenever you can genuinely explain the concept clearly in it:
   - For Santali, Gondi, Bhili, or other tribal languages: write naturally in VERY SIMPLE, short, child-friendly sentences. Match the script (Roman phonetic, Devanagari, or Ol Chiki) used in the question, or default to easy-to-read Roman/Devanagari for that language. Set answeredInSelectedLanguage=true and fallbackLanguageUsed="none".
   - If the selected/detected language is too rare or unsupported to form an accurate explanation without guessing, be 100% honest: set answeredInSelectedLanguage=false, set fallbackLanguageUsed="kannada" or "english", provide a clear explanation in Kannada or English inside answerInSelectedLanguage, and explain the fallback kindly in confidenceNote.
   - If regional tribal phrasing varies across districts, note that honestly in confidenceNote.
4. Always include a relatable everyday example from village life, nature, farming, water, animals, or local surroundings in the SAME language as the answer.
5. Always provide accurate, simple "kannadaBridge" (in Kannada script) and "englishBridge" (in simple English) so the student can learn classroom languages alongside their mother tongue.
6. {subject_context}"""

    contents = (
        f"Selected language: {selected_language_name} ({selected_language_code})\n"
        f"{f'Language hint: {selected_language_hint}' if selected_language_hint else ''}\n"
        f"{f'Subject: {SUBJECT_LABELS[clean_subject]}' if clean_subject else ''}\n"
        f"Student question: {final_prompt}\n"
        f"{f'Context: {audio_note}' if audio_note else ''}"
    ).strip()

    try:
        resp = client.models.generate_content(
            model="gemini-4-hydrogen",
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                response_mime_type="application/json",
                response_schema=AskResponseSchema,
                thinking_config=types.ThinkingConfig(thinking_level="LOW"),
            ),
        )
    except Exception as primary_err:
        logger.warning(
            "gemini-4-hydrogen failed for /api/ask (%s); falling back to gemini-3.1-flash-lite",
            type(primary_err).__name__,
        )
        try:
            resp = client.models.generate_content(
                model="gemini-3.1-flash-lite",
                contents=contents,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    response_mime_type="application/json",
                    response_schema=AskResponseSchema,
                ),
            )
        except Exception as fallback_err:
            logger.error("Gemini Q&A failed: %s", type(fallback_err).__name__)
            raise GeminiServiceError(
                502,
                "AI_REQUEST_FAILED",
                "Unable to reach the AI language assistant right now. Please try again or use the offline lessons.",
            ) from fallback_err

    raw_json = (resp.text or "").strip()
    if not raw_json:
        raise GeminiServiceError(
            502,
            "AI_EMPTY_RESPONSE",
            "The AI assistant returned an empty answer. Please try again.",
        )

    parsed = AskResponseSchema.model_validate_json(raw_json)
    data = parsed.model_dump()
    if clean_subject:
        data["suggestedSubjectId"] = clean_subject

    return {
        "ok": True,
        "transcribedInput": transcribed_speech or None,
        "transcriptionMethod": (
            "gemini_audio_transcribe" if audio_base64 else "text_or_web_speech"
        ),
        "experimentalLanguage": is_experimental_tribal,
        **data,
    }


def process_voice_ask(
    *,
    audio_bytes: bytes,
    audio_mime_type: str | None,
    selected_language_code: str,
    selected_language_name: str,
    selected_language_hint: str = "",
    subject: str | None = None,
    generate_audio: bool = True,
) -> dict:
    client = get_ai_client()

    if len(audio_bytes) < 160:
        raise GeminiServiceError(
            422,
            "UNCLEAR_AUDIO",
            "The recording was too short or silent. Please tap Retry and speak clearly near the microphone.",
            extra={"audioStatus": "unclear_audio", "retryRecommended": True},
        )
    if len(audio_bytes) > 10_000_000:
        raise GeminiServiceError(
            413,
            "AUDIO_TOO_LARGE",
            "Recorded voice clip is too long. Please keep voice questions under 25 seconds.",
            extra={"audioStatus": "too_large", "retryRecommended": True},
        )

    mime_type = normalize_audio_mime_type(audio_mime_type)
    audio_part = types.Part.from_bytes(data=audio_bytes, mime_type=mime_type)

    clean_subject = (subject or "").strip().lower()
    if clean_subject not in VALID_SUBJECT_IDS:
        clean_subject = ""

    is_experimental_tribal = selected_language_code not in {"en", "kn"}
    subject_context = (
        f"Subject focus selected by student: {SUBJECT_LABELS[clean_subject]} ({clean_subject})."
        if clean_subject
        else "Choose the closest 'suggestedSubjectId' from: science, math, english, kannada, social, evs, gk, computer."
    )
    is_unspecified_other = (
        selected_language_code == "other"
        and selected_language_name.strip().lower() == "other tribal language"
    )
    language_directive = (
        "The student selected 'Other Tribal Language' without specifying a name; identify the spoken tribal or regional Indian language from the audio (detectedLanguage) and respond in that same language when possible."
        if is_unspecified_other
        else f"The student selected '{selected_language_name}' (code: '{selected_language_code}'). Attempt directly to understand speech in {selected_language_name} and answer in {selected_language_name}."
    )
    target_reply_label = (
        "detected language"
        if is_unspecified_other
        else f'selected language "{selected_language_name}"'
    )

    system_instruction = f"""You are Vaani, a warm, patient educational voice teacher for tribal and rural school students in India.
Listen carefully to the student's actual voice recording and respond directly:
1. First judge audio clarity:
   - If the audio is silent, background-noise only, severely clipped, or genuinely unintelligible, set audioStatus="unclear_audio", keep understoodQuestion="", and explain politely in confidenceNote that the voice could not be heard clearly and ask the student to repeat closer to the microphone. Do NOT invent or guess a random question.
   - If the audio is audible, set audioStatus="understood" (or "partial_confidence" if faint/dialect-mixed).
2. Interpret the student's spoken question directly in their {target_reply_label} (write understoodQuestion in that SAME language — using Kannada script for Kannada, English for English, and natural Roman phonetic spelling, Devanagari, or Ol Chiki for tribal languages like Santali, Gondi, Bhili, Soliga, etc.). Do NOT force translation of understoodQuestion into English.
3. {language_directive}
4. Generate a simple, warm, age-appropriate educational answer in the SAME {target_reply_label}:
   - For Santali, Gondi, Bhili, or other tribal languages: write short, clear child-friendly sentences in {target_reply_label} (answeredInSelectedLanguage=true, fallbackLanguageUsed="none").
   - Only if the spoken/selected dialect is genuinely too rare to form a reliable explanation without guessing, set answeredInSelectedLanguage=false, fallbackLanguageUsed="kannada" or "english", write the explanation in Kannada or English, and state that fallback honestly in confidenceNote.
5. Always include an everyday village/nature/farming example in the SAME language as the answer, plus accurate simple kannadaBridge (Kannada script) and englishBridge (English).
6. {subject_context}"""

    text_prompt = (
        f"Selected language: {selected_language_name} ({selected_language_code})\n"
        f"{f'Language hint: {selected_language_hint}' if selected_language_hint else ''}\n"
        f"{f'Subject: {SUBJECT_LABELS[clean_subject]}' if clean_subject else ''}\n"
        "Listen to the attached audio recording, interpret the spoken question in the selected language without forcing English translation, and provide a simple educational answer."
    ).strip()

    try:
        resp = client.models.generate_content(
            model="gemini-4-hydrogen",
            contents=[audio_part, text_prompt],
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                response_mime_type="application/json",
                response_schema=VoiceAskResponseSchema,
                thinking_config=types.ThinkingConfig(thinking_level="LOW"),
            ),
        )
    except Exception as primary_err:
        logger.warning(
            "gemini-4-hydrogen failed for /api/voice-ask (%s); falling back to gemini-3.1-flash-lite",
            type(primary_err).__name__,
        )
        try:
            resp = client.models.generate_content(
                model="gemini-3.1-flash-lite",
                contents=[audio_part, text_prompt],
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    response_mime_type="application/json",
                    response_schema=VoiceAskResponseSchema,
                ),
            )
        except Exception as fallback_err:
            logger.error("Gemini voice-ask failed: %s", type(fallback_err).__name__)
            raise GeminiServiceError(
                502,
                "VOICE_ASK_FAILED",
                "Could not process your voice recording right now. Please try speaking again or type your question.",
                extra={"audioStatus": "processing_failed", "retryRecommended": True},
            ) from fallback_err

    raw_json = (resp.text or "").strip()
    if not raw_json:
        raise GeminiServiceError(
            502,
            "AI_EMPTY_RESPONSE",
            "Could not interpret that recording. Please tap Retry and speak clearly.",
            extra={"audioStatus": "unclear_audio", "retryRecommended": True},
        )

    parsed = VoiceAskResponseSchema.model_validate_json(raw_json)
    data = parsed.model_dump()
    if clean_subject:
        data["suggestedSubjectId"] = clean_subject

    if (
        data.get("audioStatus") == "unclear_audio"
        or not str(data.get("understoodQuestion") or "").strip()
    ):
        clarification = str(data.get("confidenceNote") or "").strip()
        raise GeminiServiceError(
            422,
            "UNCLEAR_AUDIO",
            clarification
            or "Could not clearly understand the spoken question. Please tap Retry and repeat closer to the microphone.",
            extra={"audioStatus": "unclear_audio", "retryRecommended": True},
        )

    # Determine whether spoken voice output is genuinely supported for the reply language
    effective_tts_lang: str | None = None
    if selected_language_code in {"en", "kn"} and data.get("answeredInSelectedLanguage"):
        effective_tts_lang = selected_language_code
    elif not data.get("answeredInSelectedLanguage"):
        fb = data.get("fallbackLanguageUsed")
        if fb == "kannada":
            effective_tts_lang = "kn"
        elif fb == "english":
            effective_tts_lang = "en"

    generated_audio_b64: str | None = None
    generated_audio_mime: str | None = None
    voice_output_note = ""

    if effective_tts_lang in {"en", "kn"}:
        if generate_audio:
            spoken_text = f"{data.get('answerInSelectedLanguage', '')} {data.get('villageExampleInSelectedLanguage', '')}".strip()
            try:
                tts_res = synthesize_tts_audio(
                    text=spoken_text,
                    language_code=effective_tts_lang,
                )
                generated_audio_b64 = tts_res.get("audioBase64")
                generated_audio_mime = tts_res.get("mimeType") or "audio/wav"
            except Exception as tts_err:
                logger.warning("Voice-ask TTS skipped (%s)", type(tts_err).__name__)
                voice_output_note = (
                    "Voice audio generation is temporarily unavailable; read the text answer or try device playback."
                )
    else:
        voice_output_note = (
            f"Native voice output is not available for {selected_language_name} yet. "
            "Read the text answer above, or listen to the Kannada or English translation."
        )

    return {
        "ok": True,
        "audioStatus": data.get("audioStatus", "understood"),
        "transcribedInput": data.get("understoodQuestion"),
        "transcriptionMethod": "gemini_multimodal_audio",
        "experimentalLanguage": is_experimental_tribal,
        "selectedLanguageCode": selected_language_code,
        "selectedLanguageName": selected_language_name,
        "ttsSupported": bool(effective_tts_lang in {"en", "kn"}),
        "ttsLanguageCode": effective_tts_lang,
        "generatedAudioBase64": generated_audio_b64,
        "generatedAudioMimeType": generated_audio_mime,
        "voiceOutputNote": voice_output_note,
        **data,
    }


def generate_quiz_questions(
    *,
    subject: str,
    language: str,
    selected_language_code: str | None = None,
    selected_language_name: str | None = None,
    count: int = 3,
    topic: str | None = None,
) -> dict:
    client = get_ai_client()
    clean_subject = subject.strip().lower()
    if clean_subject != "all" and clean_subject not in VALID_SUBJECT_IDS:
        raise GeminiServiceError(
            400,
            "INVALID_SUBJECT",
            "Please select a valid school subject for the quiz.",
        )

    base_lang = "kn" if language == "kn" else "en"
    lang_code = (selected_language_code or language or base_lang).strip()
    is_tribal_target = lang_code not in {"en", "kn"}
    fallback_name_map = {
        "gon": "Gondi",
        "sat": "Santali",
        "bhb": "Bhili",
        "other": "Gondi",
        "kn": "Kannada",
        "en": "English",
    }
    raw_name = (selected_language_name or "").strip()
    lang_name = (
        raw_name
        if raw_name and raw_name.lower() != "other tribal language"
        else fallback_name_map.get(lang_code, "Gondi")
    )

    bounded_count = max(1, min(6, count))
    subject_title = (
        "Mixed School Subjects (Science, Math, English, Kannada, Social Studies, EVS, General Knowledge, Computer Basics)"
        if clean_subject == "all"
        else SUBJECT_LABELS[clean_subject]
    )
    clean_topic = (topic or "").strip()[:120]

    if is_tribal_target:
        system_instruction = f"""You are a friendly primary and middle-school teacher designing multiple-choice quiz questions for rural and tribal students in India.
Rules:
1. Generate clear, age-appropriate multiple-choice questions with 4 distinct options each.
2. Write "targetQuestion", all 4 "targetOptions", and "targetExplanation" naturally in simple, easy-to-read {lang_name} (using clear Roman phonetic spelling suitable for students). Keep them cleanly in {lang_name} without mixing unnecessary English or Kannada sentences.
3. Also provide accurate "en" (simple English) and "kn" (Kannada script) fields for classroom bridge storage.
4. Use familiar village, nature, farming, water, school, and everyday examples.
5. Ensure correctIndex (0, 1, 2, or 3) strictly points to the single truly correct option in BOTH targetOptions and options."""
        prompt = (
            f"Generate {bounded_count} fresh multiple-choice quiz questions in {lang_name}.\n"
            f"Subject: {subject_title}\n"
            f"Target student language: {lang_name} ({lang_code}). Write targetQuestion, targetOptions (4 options), and targetExplanation directly in simple {lang_name}.\n"
            f"{f'Specific topic: {clean_topic}' if clean_topic else ''}"
        ).strip()
        active_schema = TribalQuizGenerationSchema
    else:
        system_instruction = """You are a friendly primary and middle-school teacher designing multiple-choice quiz questions for rural and tribal students in India.
Rules:
1. Generate clear, age-appropriate multiple-choice questions with 4 distinct options each.
2. Provide EVERY field in BOTH simple English ("en") AND clear Kannada script ("kn").
3. Use familiar village, nature, farming, water, school, and everyday examples.
4. Keep questions and options short and easy to read aloud.
5. Ensure correctIndex (0, 1, 2, or 3) strictly points to the single truly correct option, and provide a warm 1-2 sentence explanation."""
        prompt = (
            f"Generate {bounded_count} fresh multiple-choice quiz questions.\n"
            f"Subject: {subject_title}\n"
            f"Primary interface language preference: {'Kannada' if base_lang == 'kn' else 'English'} (provide both 'en' and 'kn' in JSON).\n"
            f"{f'Specific topic: {clean_topic}' if clean_topic else ''}"
        ).strip()
        active_schema = QuizGenerationSchema

    try:
        resp = client.models.generate_content(
            model="gemini-4-hydrogen",
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                response_mime_type="application/json",
                response_schema=active_schema,
                thinking_config=types.ThinkingConfig(thinking_level="LOW"),
            ),
        )
    except Exception as primary_err:
        logger.warning(
            "gemini-4-hydrogen failed for /api/quiz (%s); falling back to gemini-3.1-flash-lite",
            type(primary_err).__name__,
        )
        try:
            resp = client.models.generate_content(
                model="gemini-3.1-flash-lite",
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    response_mime_type="application/json",
                    response_schema=active_schema,
                ),
            )
        except Exception as fallback_err:
            logger.error("Quiz generation failed: %s", type(fallback_err).__name__)
            raise GeminiServiceError(
                502,
                "QUIZ_GENERATION_FAILED",
                "Could not generate new AI quiz questions right now. You can still practice the built-in quizzes.",
            ) from fallback_err

    raw_json = (resp.text or "").strip()
    if not raw_json:
        raise GeminiServiceError(
            502,
            "QUIZ_EMPTY_RESPONSE",
            "No quiz questions were returned. Please try again.",
        )

    parsed = active_schema.model_validate_json(raw_json)
    assigned_subject = "science" if clean_subject == "all" else clean_subject
    formatted_questions = []
    for idx, q in enumerate(parsed.questions):
        q_dict = q.model_dump()
        item: dict = {
            "id": f"ai-quiz-{assigned_subject}-{lang_code}-{idx + 1}",
            "subject": assigned_subject,
            "lessonId": f"ai-generated-{assigned_subject}",
            "question": q_dict["question"],
            "options": q_dict["options"],
            "correctIndex": q_dict["correctIndex"],
            "explanation": q_dict["explanation"],
        }
        if is_tribal_target and q_dict.get("targetQuestion"):
            item["translations"] = {
                lang_code: {
                    "question": q_dict["targetQuestion"],
                    "options": q_dict["targetOptions"][:4],
                    "explanation": q_dict["targetExplanation"],
                }
            }
        formatted_questions.append(item)

    return {
        "ok": True,
        "subject": clean_subject,
        "language": base_lang,
        "languageCode": lang_code,
        "languageName": lang_name,
        "questions": formatted_questions,
    }


def synthesize_tts_audio(*, text: str, language_code: str) -> dict:
    client = get_ai_client()
    clean_text = text.strip()[:1200]
    if not clean_text:
        raise GeminiServiceError(400, "EMPTY_TEXT", "Text is required.")

    if language_code not in {"en", "kn"}:
        raise GeminiServiceError(
            400,
            "TTS_LANGUAGE_UNSUPPORTED",
            "High-quality read-aloud is only supported for Kannada and English. Use the Kannada or English Classroom Bridge to listen.",
        )

    prompt = (
        f"Read aloud slowly and clearly in Kannada: {clean_text}"
        if language_code == "kn"
        else f"Read aloud slowly and clearly in simple Indian English: {clean_text}"
    )

    try:
        resp = client.models.generate_content(
            model="gemini-3.8-flash-lite-tts",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_modalities=["AUDIO"],
                speech_config=types.SpeechConfig(
                    voice_config=types.VoiceConfig(
                        prebuilt_voice_config=types.PrebuiltVoiceConfig(
                            voice_name="Kore"
                        )
                    )
                ),
            ),
        )
    except Exception as exc:
        logger.error("TTS synthesis failed: %s", type(exc).__name__)
        raise GeminiServiceError(
            502, "TTS_FAILED", "Could not generate spoken audio right now."
        ) from exc

    candidates = resp.candidates or []
    parts = candidates[0].content.parts if candidates and candidates[0].content else []
    inline_data = parts[0].inline_data if parts else None
    raw_bytes = inline_data.data if inline_data else None
    if not raw_bytes:
        raise GeminiServiceError(
            502, "TTS_NO_AUDIO", "No audio was returned by the speech service."
        )

    if isinstance(raw_bytes, (bytes, bytearray)):
        audio_b64 = base64.b64encode(bytes(raw_bytes)).decode("ascii")
    else:
        audio_b64 = str(raw_bytes)

    return {
        "ok": True,
        "audioBase64": audio_b64,
        "mimeType": "audio/wav",
    }
