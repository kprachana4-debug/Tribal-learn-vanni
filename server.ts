import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const ALLOWED_AUDIO_MIME_TYPES = new Set([
  'audio/webm',
  'audio/mp4',
  'audio/ogg',
  'audio/wav',
  'audio/mpeg',
  'audio/mp3',
  'audio/aac',
  'audio/flac',
]);

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function normalizeMimeType(rawMime: string | undefined): string {
  if (!rawMime || typeof rawMime !== 'string') return 'audio/webm';
  const base = rawMime.split(';')[0].trim().toLowerCase();
  if (base === 'audio/x-wav' || base === 'audio/wave') return 'audio/wav';
  if (base === 'audio/m4a' || base === 'audio/x-m4a') return 'audio/mp4';
  return ALLOWED_AUDIO_MIME_TYPES.has(base) ? base : 'audio/webm';
}

interface AskVaaniPayload {
  question?: string;
  questionText?: string;
  language?: string;
  audioBase64?: string;
  audioMimeType?: string;
  selectedLanguageCode?: string;
  selectedLanguageName?: string;
  selectedLanguageHint?: string;
  subject?: string;
}

const VALID_SUBJECT_IDS = new Set([
  'science',
  'math',
  'english',
  'kannada',
  'social',
  'evs',
  'gk',
  'computer',
]);

const SUBJECT_LABELS: Record<string, string> = {
  science: 'Science',
  math: 'Mathematics',
  english: 'English',
  kannada: 'Kannada',
  social: 'Social Studies',
  evs: 'Environmental Studies',
  gk: 'General Knowledge',
  computer: 'Computer Basics',
};

function getFastApiBaseUrl(): URL | null {
  const raw = process.env.FASTAPI_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed;
    }
  } catch {
    // Ignore invalid FASTAPI_URL
  }
  return null;
}

const QUIZ_GENERATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: {
            type: Type.OBJECT,
            properties: {
              en: { type: Type.STRING },
              kn: { type: Type.STRING },
            },
            required: ['en', 'kn'],
          },
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                en: { type: Type.STRING },
                kn: { type: Type.STRING },
              },
              required: ['en', 'kn'],
            },
          },
          correctIndex: { type: Type.INTEGER },
          explanation: {
            type: Type.OBJECT,
            properties: {
              en: { type: Type.STRING },
              kn: { type: Type.STRING },
            },
            required: ['en', 'kn'],
          },
        },
        required: ['question', 'options', 'correctIndex', 'explanation'],
      },
    },
  },
  required: ['questions'],
};

const TRIBAL_QUIZ_GENERATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          targetQuestion: { type: Type.STRING },
          targetOptions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          targetExplanation: { type: Type.STRING },
          question: {
            type: Type.OBJECT,
            properties: {
              en: { type: Type.STRING },
              kn: { type: Type.STRING },
            },
            required: ['en', 'kn'],
          },
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                en: { type: Type.STRING },
                kn: { type: Type.STRING },
              },
              required: ['en', 'kn'],
            },
          },
          correctIndex: { type: Type.INTEGER },
          explanation: {
            type: Type.OBJECT,
            properties: {
              en: { type: Type.STRING },
              kn: { type: Type.STRING },
            },
            required: ['en', 'kn'],
          },
        },
        required: [
          'targetQuestion',
          'targetOptions',
          'targetExplanation',
          'question',
          'options',
          'correctIndex',
          'explanation',
        ],
      },
    },
  },
  required: ['questions'],
};

const VAANI_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    detectedLanguage: {
      type: Type.STRING,
      description:
        'The actual language detected in the student question (e.g., Kannada, English, Santali, Gondi, Bhili).',
    },
    understoodQuestion: {
      type: Type.STRING,
      description:
        'The student question clearly written in their selected/detected language.',
    },
    questionMeaningInEnglish: {
      type: Type.STRING,
      description:
        'A short plain-English translation of what the student asked so they can confirm it was understood.',
    },
    answerInSelectedLanguage: {
      type: Type.STRING,
      description:
        'A warm, very simple educational explanation in the SAME mother tongue / selected language, using short clear sentences suitable for rural school children.',
    },
    villageExampleInSelectedLanguage: {
      type: Type.STRING,
      description:
        'A familiar everyday example from village life, nature, farming, water, or home surroundings in the SAME mother tongue / selected language.',
    },
    kannadaBridge: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING },
        answer: { type: Type.STRING },
        example: { type: Type.STRING },
      },
      required: ['question', 'answer', 'example'],
    },
    englishBridge: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING },
        answer: { type: Type.STRING },
        example: { type: Type.STRING },
      },
      required: ['question', 'answer', 'example'],
    },
    answeredInSelectedLanguage: {
      type: Type.BOOLEAN,
      description:
        'True if the answer is written in the student selected language; False if a Kannada or English fallback was used.',
    },
    fallbackLanguageUsed: {
      type: Type.STRING,
      description: 'One of: none, kannada, english',
    },
    confidenceNote: {
      type: Type.STRING,
      description:
        'An honest, child-friendly note if the spoken audio was faint, if a tribal dialect had mixed words, or if exact regional phrasing might vary across districts. Empty string if high confidence.',
    },
    suggestedSubjectId: {
      type: Type.STRING,
      description:
        'One of: science, math, english, kannada, social, evs, gk, computer',
    },
  },
  required: [
    'detectedLanguage',
    'understoodQuestion',
    'questionMeaningInEnglish',
    'answeredInSelectedLanguage',
    'fallbackLanguageUsed',
    'answerInSelectedLanguage',
    'villageExampleInSelectedLanguage',
    'kannadaBridge',
    'englishBridge',
    'confidenceNote',
    'suggestedSubjectId',
  ],
};

const VOICE_ASK_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    ...VAANI_RESPONSE_SCHEMA.properties,
    audioStatus: {
      type: Type.STRING,
      description:
        "One of: 'understood', 'unclear_audio', 'partial_confidence'. Use 'unclear_audio' if silent, noise-only, clipped, or unintelligible.",
    },
  },
  required: [...VAANI_RESPONSE_SCHEMA.required, 'audioStatus'],
};

const uploadVoiceAudio = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

async function synthesizeGeminiTtsAudio(params: {
  ai: GoogleGenAI;
  text: string;
  languageCode: 'en' | 'kn';
}): Promise<{ audioBase64: string; mimeType: string } | null> {
  const { ai, text, languageCode } = params;
  const cleanText = text.trim().slice(0, 1200);
  if (!cleanText) return null;

  const makeTtsRequest = async (includeSpeechMetadata: boolean) =>
    ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            includeSpeechMetadata
              ? {
                  text: cleanText,
                  speechMetadata: {
                    style:
                      languageCode === 'kn'
                        ? 'Warm, slow, clear Indian teacher speaking Kannada gently to a young student'
                        : 'Warm, slow, clear Indian teacher speaking simple English gently to a young student',
                  },
                }
              : {
                  text:
                    languageCode === 'kn'
                      ? `Read aloud slowly and clearly in Kannada: ${cleanText}`
                      : `Read aloud slowly and clearly in simple Indian English: ${cleanText}`,
                },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

  let ttsResp;
  try {
    ttsResp = await makeTtsRequest(true);
  } catch (firstErr) {
    console.warn(
      '[synthesizeGeminiTtsAudio] Retrying without speechMetadata:',
      firstErr instanceof Error ? firstErr.message : firstErr
    );
    ttsResp = await makeTtsRequest(false);
  }

  const base64Audio =
    ttsResp.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) return null;

  return {
    audioBase64: base64Audio,
    mimeType: 'audio/wav',
  };
}

async function readRawRequestBody(req: express.Request): Promise<Buffer> {
  return new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    const maxBytes = 12 * 1024 * 1024;
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function startServer() {
  const app = express();
  app.use((_req, res, next) => {
    res.setHeader('Permissions-Policy', 'microphone=*');
    next();
  });

  // Proxy /api/* to the Python FastAPI backend when FASTAPI_URL is configured (e.g. Docker Compose)
  // Runs before express.json() so multipart/form-data audio uploads pass through intact.
  const fastApiBase = getFastApiBaseUrl();
  if (fastApiBase) {
    app.use('/api', async (req, res) => {
      try {
        const targetUrl = new URL(req.originalUrl, fastApiBase);
        const headers: Record<string, string> = {};
        if (typeof req.headers['content-type'] === 'string') {
          headers['content-type'] = req.headers['content-type'];
        }
        const init: RequestInit = {
          method: req.method,
          headers,
        };
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          const rawBody = await readRawRequestBody(req);
          init.body = new Uint8Array(rawBody);
        }
        const upstream = await fetch(targetUrl, init);
        const contentType = upstream.headers.get('content-type') || 'application/json';
        const bodyText = await upstream.text();
        res.status(upstream.status).type(contentType).send(bodyText);
      } catch (proxyErr) {
        console.error(
          '[FastAPI Proxy] Error:',
          proxyErr instanceof Error ? proxyErr.message : proxyErr
        );
        res.status(502).json({
          error: 'BACKEND_UNAVAILABLE',
          message: 'Could not reach the Python FastAPI backend service.',
        });
      }
    });
  }

  app.use(express.json({ limit: '12mb' }));

  app.get('/api/health', (_req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const aiConfigured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
    res.json({
      ok: true,
      status: 'running',
      service: 'TribalLearn Vaani API',
      engine: 'express-runtime',
      aiConfigured,
    });
  });

  app.get('/api/lessons', (req, res) => {
    try {
      const curriculumPath = path.resolve(
        __dirname,
        'backend',
        'data',
        'curriculum.json'
      );
      const raw = fs.readFileSync(curriculumPath, 'utf-8');
      const parsed = JSON.parse(raw) as {
        subjects?: unknown[];
        lessons?: Array<{
          subject?: string;
          title?: { en?: string; kn?: string };
          summary?: { en?: string; kn?: string };
        }>;
      };
      const subjects = Array.isArray(parsed.subjects) ? parsed.subjects : [];
      let lessons = Array.isArray(parsed.lessons) ? parsed.lessons : [];

      const subjectFilter =
        typeof req.query.subject === 'string'
          ? req.query.subject.trim().toLowerCase()
          : '';
      if (subjectFilter && subjectFilter !== 'all') {
        lessons = lessons.filter((l) => l.subject === subjectFilter);
      }

      const searchFilter =
        typeof req.query.search === 'string'
          ? req.query.search.trim().toLowerCase()
          : '';
      if (searchFilter) {
        lessons = lessons.filter(
          (l) =>
            (l.title?.en || '').toLowerCase().includes(searchFilter) ||
            (l.title?.kn || '').toLowerCase().includes(searchFilter) ||
            (l.summary?.en || '').toLowerCase().includes(searchFilter) ||
            (l.summary?.kn || '').toLowerCase().includes(searchFilter)
        );
      }

      res.json({
        ok: true,
        count: lessons.length,
        subjects,
        lessons,
      });
    } catch {
      res.status(500).json({
        error: 'LESSONS_LOAD_FAILED',
        message: 'Could not load lessons from curriculum store.',
      });
    }
  });

  async function transcribeAudioClip(params: {
    ai: GoogleGenAI;
    audioBase64: string;
    audioMimeType: string;
    selectedLanguageCode: string;
    selectedLanguageName: string;
    selectedLanguageHint: string;
  }): Promise<
    | { ok: true; transcript: string }
    | { ok: false; status: number; error: string; message: string }
  > {
    const {
      ai,
      audioBase64,
      audioMimeType,
      selectedLanguageCode,
      selectedLanguageName,
      selectedLanguageHint,
    } = params;

    if (
      audioBase64.length > 10_000_000 ||
      !/^[A-Za-z0-9+/=]+$/.test(audioBase64)
    ) {
      return {
        ok: false,
        status: audioBase64.length > 10_000_000 ? 413 : 400,
        error:
          audioBase64.length > 10_000_000 ? 'AUDIO_TOO_LARGE' : 'INVALID_AUDIO',
        message:
          audioBase64.length > 10_000_000
            ? 'Recorded voice clip is too long. Please keep questions under 25 seconds.'
            : 'Invalid audio payload received.',
      };
    }

    const audioPart = {
      inlineData: {
        mimeType: audioMimeType,
        data: audioBase64,
      },
    };

    const isUnspecifiedOther =
      selectedLanguageCode === 'other' &&
      selectedLanguageName.toLowerCase() === 'other tribal language';

    const transcribePrompt = `Listen carefully to a rural school student asking an educational question.
${isUnspecifiedOther ? 'Selected language: Auto-detect the student\'s spoken tribal or regional Indian language (e.g., Soliga, Kurukh, Kodava, Tulu, Mundari, Ho, Khasi, Gondi, Santali, Bhili, Kannada, Hindi, etc.).' : `Selected language: ${selectedLanguageName} (${selectedLanguageCode}).`}
Hint: ${selectedLanguageHint}
Instructions:
1. Transcribe the exact spoken words as accurately as possible in the spoken language (use Kannada script for Kannada, English for English, and clear Devanagari, Ol Chiki, or readable Roman phonetic spelling for tribal languages like Santali, Gondi, Bhili, or other regional languages).
2. Output ONLY the clean transcribed question text without extra commentary.
3. If the audio is silent, noise-only, or genuinely unintelligible, reply with exactly: UNCLEAR_AUDIO`;

    let transcribeResp;
    try {
      transcribeResp = await ai.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: {
          parts: [audioPart, { text: transcribePrompt }],
        },
      });
    } catch (transcribeErr) {
      console.warn(
        '[transcribeAudioClip] gemini-3.5-transcribe unavailable, retrying with gemini-4-hydrogen audio:',
        transcribeErr instanceof Error ? transcribeErr.message : transcribeErr
      );
      transcribeResp = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [audioPart, { text: transcribePrompt }],
        },
      });
    }

    const rawTranscript = (transcribeResp.text || '').trim();
    if (!rawTranscript || rawTranscript.includes('UNCLEAR_AUDIO')) {
      return {
        ok: false,
        status: 422,
        error: 'UNCLEAR_AUDIO',
        message:
          'Could not hear a clear question in that recording. Please speak closer to the microphone or type your question in the box.',
      };
    }

    return { ok: true, transcript: rawTranscript.slice(0, 1000) };
  }

  app.post('/api/transcribe', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'AI_KEY_UNAVAILABLE',
        message:
          'Voice transcription requires a configured GEMINI_API_KEY on the server.',
      });
      return;
    }

    const body = req.body as AskVaaniPayload;
    const audioBase64 =
      typeof body.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    if (!audioBase64) {
      res.status(400).json({
        error: 'EMPTY_AUDIO',
        message: 'Audio recording is required.',
      });
      return;
    }

    try {
      const result = await transcribeAudioClip({
        ai,
        audioBase64,
        audioMimeType: normalizeMimeType(body.audioMimeType),
        selectedLanguageCode:
          typeof body.selectedLanguageCode === 'string'
            ? body.selectedLanguageCode.trim().slice(0, 40)
            : 'en',
        selectedLanguageName:
          typeof body.selectedLanguageName === 'string'
            ? body.selectedLanguageName.trim().slice(0, 80)
            : 'English',
        selectedLanguageHint:
          typeof body.selectedLanguageHint === 'string'
            ? body.selectedLanguageHint.trim().slice(0, 160)
            : '',
      });

      if (!result.ok) {
        res.status(result.status).json({
          error: result.error,
          message: result.message,
        });
        return;
      }

      res.json({ ok: true, transcript: result.transcript });
    } catch (err) {
      const errMessage = err instanceof Error ? err.message : 'Unknown transcription error';
      console.error('[/api/transcribe] Error:', errMessage);
      res.status(502).json({
        error: 'TRANSCRIBE_FAILED',
        message:
          'Could not transcribe that voice recording right now. Please type your question in the box.',
      });
    }
  });

  const handleAskRequest = async (
    req: express.Request,
    res: express.Response
  ) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'AI_KEY_UNAVAILABLE',
        message:
          'AI voice understanding requires a configured GEMINI_API_KEY on the server.',
      });
      return;
    }

    const body = req.body as AskVaaniPayload;
    const rawQ =
      typeof body.questionText === 'string'
        ? body.questionText
        : typeof body.question === 'string'
          ? body.question
          : '';
    const questionText = rawQ.trim().slice(0, 1000);
    const audioBase64 =
      typeof body.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const audioMimeType = normalizeMimeType(body.audioMimeType);
    const selectedLanguageCode =
      typeof body.selectedLanguageCode === 'string'
        ? body.selectedLanguageCode.trim().slice(0, 40)
        : typeof body.language === 'string'
          ? body.language.trim().slice(0, 40)
          : 'kn';
    const selectedLanguageName =
      typeof body.selectedLanguageName === 'string' &&
      body.selectedLanguageName.trim()
        ? body.selectedLanguageName.trim().slice(0, 80)
        : selectedLanguageCode === 'en'
          ? 'English'
          : selectedLanguageCode === 'kn'
            ? 'Kannada'
            : selectedLanguageCode;
    const selectedLanguageHint =
      typeof body.selectedLanguageHint === 'string'
        ? body.selectedLanguageHint.trim().slice(0, 160)
        : '';
    const rawSubject =
      typeof body.subject === 'string'
        ? body.subject.trim().toLowerCase()
        : '';
    const cleanSubject = VALID_SUBJECT_IDS.has(rawSubject) ? rawSubject : '';

    if (!questionText && !audioBase64) {
      res.status(400).json({
        error: 'EMPTY_INPUT',
        message: 'Please speak or type a question before submitting.',
      });
      return;
    }

    try {
      let transcribedSpeech = '';
      let audioDetectionNote = '';

      if (audioBase64) {
        const result = await transcribeAudioClip({
          ai,
          audioBase64,
          audioMimeType,
          selectedLanguageCode,
          selectedLanguageName,
          selectedLanguageHint,
        });
        if (!result.ok) {
          res.status(result.status).json({
            error: result.error,
            message: result.message,
          });
          return;
        }
        transcribedSpeech = result.transcript;
        audioDetectionNote =
          selectedLanguageCode !== 'en' && selectedLanguageCode !== 'kn'
            ? `Spoken voice in ${selectedLanguageName} was transcribed experimentally via AI audio recognition. Confirm the transcribed words match what you said, or tap Edit Question to adjust.`
            : '';
      }

      const finalStudentPrompt = transcribedSpeech || questionText;
      const isExperimentalTribal =
        selectedLanguageCode !== 'en' && selectedLanguageCode !== 'kn';
      const subjectContext = cleanSubject
        ? `Subject focus selected by student: ${SUBJECT_LABELS[cleanSubject]} (${cleanSubject}).`
        : 'Choose the closest "suggestedSubjectId" from: science, math, english, kannada, social, evs, gk, computer.';

      const isUnspecifiedOther =
        selectedLanguageCode === 'other' &&
        selectedLanguageName.toLowerCase() === 'other tribal language';
      const languageDirective = isUnspecifiedOther
        ? 'The student picked "Other Tribal Language" without typing a specific name; identify the actual language/dialect from their question (detectedLanguage) and respond in that same language if possible.'
        : `The student selected "${selectedLanguageName}" (code: "${selectedLanguageCode}").`;

      const systemInstruction = `You are Vaani, a warm, patient, encouraging school teacher for tribal and rural children in India.
Your task:
1. Understand the student's question (whether typed or transcribed from speech).
2. Identify what language the student used (detectedLanguage). ${languageDirective}
3. Respond in the student's ${isUnspecifiedOther ? 'detected' : `selected language "${selectedLanguageName}"`} whenever you can genuinely explain the concept clearly in it:
   - For Santali, Gondi, Bhili, or other tribal languages: write naturally in VERY SIMPLE, short, child-friendly sentences matching the script of the question (or readable Roman/Devanagari), with answeredInSelectedLanguage=true and fallbackLanguageUsed="none".
   - If the selected/detected language is too rare or unsupported to form an accurate explanation without guessing, set answeredInSelectedLanguage=false, fallbackLanguageUsed="kannada" or "english", provide a clear explanation in Kannada or English inside answerInSelectedLanguage, and note this kindly in confidenceNote.
4. Always include a relatable everyday example from village life, nature, farming, water, animals, or local surroundings in the SAME language.
5. Always provide accurate, simple "kannadaBridge" (in clear Kannada script) and "englishBridge" (in clear simple English).
6. ${subjectContext}`;

      const askContents = `Selected language: ${selectedLanguageName} (${selectedLanguageCode})
${cleanSubject ? `Subject: ${SUBJECT_LABELS[cleanSubject]}` : ''}
Student question: ${finalStudentPrompt}
${audioDetectionNote ? `Context: ${audioDetectionNote}` : ''}`;

      let aiResponse;
      try {
        aiResponse = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: askContents,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: VAANI_RESPONSE_SCHEMA,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
      } catch (primaryErr) {
        console.warn(
          '[/api/ask] gemini-4-hydrogen failed, falling back to gemini-3.1-flash-lite:',
          primaryErr instanceof Error ? primaryErr.message : primaryErr
        );
        aiResponse = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: askContents,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: VAANI_RESPONSE_SCHEMA,
          },
        });
      }

      const rawJson = (aiResponse.text || '').trim();
      if (!rawJson) {
        throw new Error('Empty response from Gemini');
      }

      const parsed = JSON.parse(rawJson) as Record<string, unknown>;
      if (cleanSubject) {
        parsed.suggestedSubjectId = cleanSubject;
      }
      res.json({
        ok: true,
        transcribedInput: transcribedSpeech || null,
        transcriptionMethod: audioBase64
          ? 'gemini_audio_transcribe'
          : 'text_or_web_speech',
        experimentalLanguage: isExperimentalTribal,
        ...parsed,
      });
    } catch (err) {
      const errMessage = err instanceof Error ? err.message : 'Unknown AI error';
      console.error('[/api/ask] Error:', errMessage);
      res.status(502).json({
        error: 'AI_REQUEST_FAILED',
        message:
          'Unable to reach the AI language assistant right now. Please try again or use the offline lessons.',
      });
    }
  };

  app.post('/api/ask', handleAskRequest);
  app.post('/api/ask-vaani', handleAskRequest);

  app.post(
    '/api/voice-ask',
    (req, res, next) => {
      if (req.is('multipart/form-data')) {
        uploadVoiceAudio.single('audio')(req, res, (err) => {
          if (err) {
            res.status(400).json({
              ok: false,
              error: 'AUDIO_UPLOAD_ERROR',
              audioStatus: 'upload_error',
              retryRecommended: true,
              message: 'Recorded audio file is missing or exceeds 10 MB.',
            });
            return;
          }
          next();
        });
        return;
      }
      next();
    },
    async (req, res) => {
      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          ok: false,
          error: 'AI_KEY_UNAVAILABLE',
          audioStatus: 'unavailable',
          message:
            'AI voice understanding requires a configured GEMINI_API_KEY on the server.',
        });
        return;
      }

      const body = (req.body || {}) as Record<string, unknown>;
      let audioBase64 = '';
      let audioMimeType = 'audio/webm';

      if (req.file) {
        if (req.file.size < 160) {
          res.status(422).json({
            ok: false,
            error: 'UNCLEAR_AUDIO',
            audioStatus: 'unclear_audio',
            retryRecommended: true,
            message:
              'The recording was too short or silent. Please tap Retry and speak clearly near the microphone.',
          });
          return;
        }
        audioBase64 = req.file.buffer.toString('base64');
        audioMimeType = normalizeMimeType(req.file.mimetype);
      } else {
        const rawB64 =
          typeof body.audioBase64 === 'string' ? body.audioBase64.trim() : '';
        if (!rawB64) {
          res.status(400).json({
            ok: false,
            error: 'EMPTY_AUDIO',
            audioStatus: 'missing_audio',
            retryRecommended: true,
            message: 'Recorded audio file is required.',
          });
          return;
        }
        if (rawB64.length > 10_000_000 || !/^[A-Za-z0-9+/=]+$/.test(rawB64)) {
          res.status(rawB64.length > 10_000_000 ? 413 : 400).json({
            ok: false,
            error: rawB64.length > 10_000_000 ? 'AUDIO_TOO_LARGE' : 'INVALID_AUDIO',
            audioStatus: 'invalid_audio',
            retryRecommended: true,
            message:
              rawB64.length > 10_000_000
                ? 'Recorded voice clip is too long. Please keep voice questions under 25 seconds.'
                : 'Invalid audio payload received.',
          });
          return;
        }
        audioBase64 = rawB64;
        audioMimeType = normalizeMimeType(
          typeof body.audioMimeType === 'string' ? body.audioMimeType : undefined
        );
      }

      const selectedLanguageCode =
        typeof body.selectedLanguageCode === 'string' && body.selectedLanguageCode.trim()
          ? body.selectedLanguageCode.trim().slice(0, 40)
          : typeof body.language === 'string' && body.language.trim()
            ? body.language.trim().slice(0, 40)
            : 'kn';
      const fallbackNames: Record<string, string> = {
        en: 'English',
        kn: 'Kannada',
        sat: 'Santali',
        gon: 'Gondi',
        bhb: 'Bhili',
        other: 'Other Tribal Language',
      };
      const selectedLanguageName =
        typeof body.selectedLanguageName === 'string' && body.selectedLanguageName.trim()
          ? body.selectedLanguageName.trim().slice(0, 80)
          : fallbackNames[selectedLanguageCode.toLowerCase()] || selectedLanguageCode;
      const selectedLanguageHint =
        typeof body.selectedLanguageHint === 'string'
          ? body.selectedLanguageHint.trim().slice(0, 160)
          : '';
      const rawSubject =
        typeof body.subject === 'string' ? body.subject.trim().toLowerCase() : '';
      const cleanSubject = VALID_SUBJECT_IDS.has(rawSubject) ? rawSubject : '';
      const generateAudio =
        body.generateAudio !== false &&
        String(body.generateAudio ?? 'true').toLowerCase() !== 'false';

      const isExperimentalTribal =
        selectedLanguageCode !== 'en' && selectedLanguageCode !== 'kn';
      const subjectContext = cleanSubject
        ? `Subject focus selected by student: ${SUBJECT_LABELS[cleanSubject]} (${cleanSubject}).`
        : 'Choose the closest "suggestedSubjectId" from: science, math, english, kannada, social, evs, gk, computer.';
      const isUnspecifiedOther =
        selectedLanguageCode === 'other' &&
        selectedLanguageName.toLowerCase() === 'other tribal language';
      const languageDirective = isUnspecifiedOther
        ? 'The student selected "Other Tribal Language" without specifying a name; identify the spoken tribal or regional Indian language from the audio (detectedLanguage) and respond in that same language when possible.'
        : `The student selected "${selectedLanguageName}" (code: "${selectedLanguageCode}"). Attempt directly to understand speech in ${selectedLanguageName} and answer in ${selectedLanguageName}.`;
      const targetReplyLabel = isUnspecifiedOther
        ? 'detected language'
        : `selected language "${selectedLanguageName}"`;

      const systemInstruction = `You are Vaani, a warm, patient educational voice teacher for tribal and rural school students in India.
Listen carefully to the student's actual voice recording and respond directly:
1. First judge audio clarity:
   - If the audio is silent, background-noise only, severely clipped, or genuinely unintelligible, set audioStatus="unclear_audio", keep understoodQuestion="", and explain politely in confidenceNote that the voice could not be heard clearly and ask the student to repeat closer to the microphone. Do NOT invent or guess a random question.
   - If the audio is audible, set audioStatus="understood" (or "partial_confidence" if faint/dialect-mixed).
2. Interpret the student's spoken question directly in their ${targetReplyLabel} (write understoodQuestion in that SAME language — using Kannada script for Kannada, English for English, and natural Roman phonetic spelling, Devanagari, or Ol Chiki for tribal languages like Santali, Gondi, Bhili, Soliga, etc.). Do NOT force translation of understoodQuestion into English.
3. ${languageDirective}
4. Generate a simple, warm, age-appropriate educational answer in the SAME ${targetReplyLabel}:
   - For Santali, Gondi, Bhili, or other tribal languages: write short, clear child-friendly sentences in ${targetReplyLabel} (answeredInSelectedLanguage=true, fallbackLanguageUsed="none").
   - Only if the spoken/selected dialect is genuinely too rare to form a reliable explanation without guessing, set answeredInSelectedLanguage=false, fallbackLanguageUsed="kannada" or "english", write the explanation in Kannada or English, and state that fallback honestly in confidenceNote.
5. Always include an everyday village/nature/farming example in the SAME language as the answer, plus accurate simple kannadaBridge (Kannada script) and englishBridge (English).
6. ${subjectContext}`;

      const audioPart = {
        inlineData: {
          mimeType: audioMimeType,
          data: audioBase64,
        },
      };
      const textPrompt = [
        `Selected language: ${selectedLanguageName} (${selectedLanguageCode})`,
        selectedLanguageHint ? `Language hint: ${selectedLanguageHint}` : '',
        cleanSubject ? `Subject: ${SUBJECT_LABELS[cleanSubject]}` : '',
        'Listen to the attached audio recording, interpret the spoken question in the selected language without forcing English translation, and provide a simple educational answer.',
      ]
        .filter(Boolean)
        .join('\n');

      try {
        let aiResponse;
        try {
          aiResponse = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: { parts: [audioPart, { text: textPrompt }] },
            config: {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema: VOICE_ASK_RESPONSE_SCHEMA,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            },
          });
        } catch (primaryErr) {
          console.warn(
            '[/api/voice-ask] gemini-4-hydrogen failed, falling back to gemini-3.1-flash-lite:',
            primaryErr instanceof Error ? primaryErr.message : primaryErr
          );
          aiResponse = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: { parts: [audioPart, { text: textPrompt }] },
            config: {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema: VOICE_ASK_RESPONSE_SCHEMA,
            },
          });
        }

        const rawJson = (aiResponse.text || '').trim();
        if (!rawJson) {
          res.status(502).json({
            ok: false,
            error: 'AI_EMPTY_RESPONSE',
            audioStatus: 'unclear_audio',
            retryRecommended: true,
            message: 'Could not interpret that recording. Please tap Retry and speak clearly.',
          });
          return;
        }

        const parsed = JSON.parse(rawJson) as Record<string, unknown>;
        if (cleanSubject) {
          parsed.suggestedSubjectId = cleanSubject;
        }

        const understoodQ =
          typeof parsed.understoodQuestion === 'string'
            ? parsed.understoodQuestion.trim()
            : '';
        if (parsed.audioStatus === 'unclear_audio' || !understoodQ) {
          const clarification =
            typeof parsed.confidenceNote === 'string' && parsed.confidenceNote.trim()
              ? parsed.confidenceNote.trim()
              : 'Could not clearly understand the spoken question. Please tap Retry and repeat closer to the microphone.';
          res.status(422).json({
            ok: false,
            error: 'UNCLEAR_AUDIO',
            audioStatus: 'unclear_audio',
            retryRecommended: true,
            message: clarification,
          });
          return;
        }

        // Only synthesize TTS audio when reply language is English or Kannada
        let effectiveTtsLang: 'en' | 'kn' | null = null;
        if (
          (selectedLanguageCode === 'en' || selectedLanguageCode === 'kn') &&
          parsed.answeredInSelectedLanguage !== false
        ) {
          effectiveTtsLang = selectedLanguageCode;
        } else if (parsed.answeredInSelectedLanguage === false) {
          if (parsed.fallbackLanguageUsed === 'kannada') effectiveTtsLang = 'kn';
          else if (parsed.fallbackLanguageUsed === 'english') effectiveTtsLang = 'en';
        }

        let generatedAudioBase64: string | null = null;
        let generatedAudioMimeType: string | null = null;
        let voiceOutputNote = '';

        if (effectiveTtsLang) {
          if (generateAudio) {
            const spokenText = `${String(parsed.answerInSelectedLanguage || '')} ${String(
              parsed.villageExampleInSelectedLanguage || ''
            )}`.trim();
            try {
              const ttsAudio = await synthesizeGeminiTtsAudio({
                ai,
                text: spokenText,
                languageCode: effectiveTtsLang,
              });
              if (ttsAudio) {
                generatedAudioBase64 = ttsAudio.audioBase64;
                generatedAudioMimeType = ttsAudio.mimeType;
              }
            } catch (ttsErr) {
              console.warn(
                '[/api/voice-ask] Optional TTS generation skipped:',
                ttsErr instanceof Error ? ttsErr.message : ttsErr
              );
              voiceOutputNote =
                'Voice audio generation is temporarily unavailable; read the text answer or use device playback.';
            }
          }
        } else {
          voiceOutputNote = `Native voice output is not available for ${selectedLanguageName} yet. Read the text answer above, or listen to the Kannada or English translation.`;
        }

        res.json({
          ok: true,
          audioStatus:
            typeof parsed.audioStatus === 'string' ? parsed.audioStatus : 'understood',
          transcribedInput: understoodQ,
          transcriptionMethod: 'gemini_multimodal_audio',
          experimentalLanguage: isExperimentalTribal,
          selectedLanguageCode,
          selectedLanguageName,
          ttsSupported: Boolean(effectiveTtsLang),
          ttsLanguageCode: effectiveTtsLang,
          generatedAudioBase64,
          generatedAudioMimeType,
          voiceOutputNote,
          ...parsed,
        });
      } catch (err) {
        const errMessage = err instanceof Error ? err.message : 'Unknown voice error';
        console.error('[/api/voice-ask] Error:', errMessage);
        res.status(502).json({
          ok: false,
          error: 'VOICE_ASK_FAILED',
          audioStatus: 'processing_failed',
          retryRecommended: true,
          message:
            'Could not process your voice recording right now. Please try speaking again or type your question.',
        });
      }
    }
  );

  app.post('/api/quiz', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'AI_KEY_UNAVAILABLE',
        message: 'AI quiz generation requires a configured GEMINI_API_KEY on the server.',
      });
      return;
    }

    const body = req.body as {
      subject?: string;
      language?: string;
      selectedLanguageCode?: string;
      selectedLanguageName?: string;
      count?: number;
      topic?: string;
    };
    const rawSubject =
      typeof body.subject === 'string' ? body.subject.trim().toLowerCase() : 'science';
    if (rawSubject !== 'all' && !VALID_SUBJECT_IDS.has(rawSubject)) {
      res.status(400).json({
        error: 'INVALID_SUBJECT',
        message: 'Please select a valid school subject for the quiz.',
      });
      return;
    }

    const lang = body.language === 'kn' ? 'kn' : 'en';
    const selectedLanguageCode =
      typeof body.selectedLanguageCode === 'string' &&
      body.selectedLanguageCode.trim()
        ? body.selectedLanguageCode.trim()
        : lang;
    const isTribalTarget =
      selectedLanguageCode !== 'en' && selectedLanguageCode !== 'kn';
    const fallbackNameMap: Record<string, string> = {
      gon: 'Gondi',
      sat: 'Santali',
      bhb: 'Bhili',
      other: 'Gondi',
      kn: 'Kannada',
      en: 'English',
    };
    const rawLangName =
      typeof body.selectedLanguageName === 'string'
        ? body.selectedLanguageName.trim()
        : '';
    const selectedLanguageName =
      rawLangName &&
      rawLangName.toLowerCase() !== 'other tribal language'
        ? rawLangName
        : fallbackNameMap[selectedLanguageCode] || 'Gondi';

    const rawCount = typeof body.count === 'number' ? Math.round(body.count) : 3;
    const boundedCount = Math.max(1, Math.min(6, rawCount));
    const cleanTopic =
      typeof body.topic === 'string' ? body.topic.trim().slice(0, 120) : '';
    const subjectTitle =
      rawSubject === 'all'
        ? 'Mixed School Subjects (Science, Math, English, Kannada, Social Studies, EVS, General Knowledge, Computer Basics)'
        : SUBJECT_LABELS[rawSubject];

    const systemInstruction = isTribalTarget
      ? `You are a friendly primary and middle-school teacher designing multiple-choice quiz questions for rural and tribal students in India.
Rules:
1. Generate clear, age-appropriate multiple-choice questions with 4 distinct options each.
2. Write "targetQuestion", all 4 "targetOptions", and "targetExplanation" naturally in simple, easy-to-read ${selectedLanguageName} (using clear Roman phonetic spelling suitable for students). Keep them cleanly in ${selectedLanguageName} without mixing unnecessary English or Kannada sentences.
3. Also provide accurate "en" (simple English) and "kn" (Kannada script) fields for classroom bridge storage.
4. Use familiar village, nature, farming, water, school, and everyday examples.
5. Ensure correctIndex (0, 1, 2, or 3) strictly points to the single truly correct option in BOTH targetOptions and options.`
      : `You are a friendly primary and middle-school teacher designing multiple-choice quiz questions for rural and tribal students in India.
Rules:
1. Generate clear, age-appropriate multiple-choice questions with 4 distinct options each.
2. Provide EVERY field in BOTH simple English ("en") AND clear Kannada script ("kn").
3. Use familiar village, nature, farming, water, school, and everyday examples.
4. Keep questions and options short and easy to read aloud.
5. Ensure correctIndex (0, 1, 2, or 3) strictly points to the single truly correct option, and provide a warm 1-2 sentence explanation.`;

    const prompt = isTribalTarget
      ? `Generate ${boundedCount} fresh multiple-choice quiz questions in ${selectedLanguageName}.
Subject: ${subjectTitle}
Target student language: ${selectedLanguageName} (${selectedLanguageCode}). Write targetQuestion, targetOptions (4 options), and targetExplanation directly in simple ${selectedLanguageName}.
${cleanTopic ? `Specific topic: ${cleanTopic}` : ''}`
      : `Generate ${boundedCount} fresh multiple-choice quiz questions.
Subject: ${subjectTitle}
Primary interface language preference: ${lang === 'kn' ? 'Kannada' : 'English'} (provide both 'en' and 'kn' in JSON).
${cleanTopic ? `Specific topic: ${cleanTopic}` : ''}`;

    const activeSchema = isTribalTarget
      ? TRIBAL_QUIZ_GENERATION_SCHEMA
      : QUIZ_GENERATION_SCHEMA;

    try {
      let quizResp;
      try {
        quizResp = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: activeSchema,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
      } catch (primaryErr) {
        console.warn(
          '[/api/quiz] gemini-4-hydrogen failed, falling back to gemini-3.1-flash-lite:',
          primaryErr instanceof Error ? primaryErr.message : primaryErr
        );
        quizResp = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: activeSchema,
          },
        });
      }

      const rawJson = (quizResp.text || '').trim();
      if (!rawJson) {
        throw new Error('Empty quiz response');
      }
      const parsed = JSON.parse(rawJson) as {
        questions?: Array<{
          targetQuestion?: string;
          targetOptions?: string[];
          targetExplanation?: string;
          question: { en: string; kn: string };
          options: Array<{ en: string; kn: string }>;
          correctIndex: number;
          explanation: { en: string; kn: string };
        }>;
      };
      const assignedSubject = rawSubject === 'all' ? 'science' : rawSubject;
      const questions = (parsed.questions || []).map((q, idx) => {
        const baseItem = {
          id: `ai-quiz-${assignedSubject}-${selectedLanguageCode}-${idx + 1}-${Date.now()}`,
          subject: assignedSubject,
          lessonId: `ai-generated-${assignedSubject}`,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        };
        if (
          isTribalTarget &&
          q.targetQuestion &&
          Array.isArray(q.targetOptions) &&
          q.targetOptions.length >= 4 &&
          q.targetExplanation
        ) {
          return {
            ...baseItem,
            translations: {
              [selectedLanguageCode]: {
                question: q.targetQuestion,
                options: q.targetOptions.slice(0, 4),
                explanation: q.targetExplanation,
              },
            },
          };
        }
        return baseItem;
      });
      res.json({
        ok: true,
        subject: rawSubject,
        language: lang,
        languageCode: selectedLanguageCode,
        languageName: selectedLanguageName,
        questions,
      });
    } catch (err) {
      console.error(
        '[/api/quiz] Error:',
        err instanceof Error ? err.message : err
      );
      res.status(502).json({
        error: 'QUIZ_GENERATION_FAILED',
        message:
          'Could not generate new AI quiz questions right now. You can still practice the built-in quizzes.',
      });
    }
  });

  app.post('/api/tts', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'AI_KEY_UNAVAILABLE',
        message: 'Server TTS requires a configured GEMINI_API_KEY.',
      });
      return;
    }

    const { text, languageCode } = req.body as {
      text?: string;
      languageCode?: string;
    };

    const cleanText = typeof text === 'string' ? text.trim().slice(0, 1200) : '';
    if (!cleanText) {
      res.status(400).json({ error: 'EMPTY_TEXT', message: 'Text is required.' });
      return;
    }

    // Only synthesize for languages genuinely supported by Gemini TTS
    if (languageCode !== 'en' && languageCode !== 'kn') {
      res.status(400).json({
        error: 'TTS_LANGUAGE_UNSUPPORTED',
        message:
          'High-quality read-aloud is only supported for Kannada and English. Use the Kannada or English Classroom Bridge to listen.',
      });
      return;
    }

    try {
      const ttsAudio = await synthesizeGeminiTtsAudio({
        ai,
        text: cleanText,
        languageCode,
      });

      if (!ttsAudio) {
        res.status(502).json({
          error: 'TTS_NO_AUDIO',
          message: 'No audio was returned by the speech service.',
        });
        return;
      }

      res.json({
        ok: true,
        audioBase64: ttsAudio.audioBase64,
        mimeType: ttsAudio.mimeType,
      });
    } catch (err) {
      const errMessage = err instanceof Error ? err.message : 'Unknown TTS error';
      console.error('[/api/tts] Error:', errMessage);
      res.status(502).json({
        error: 'TTS_FAILED',
        message: 'Could not generate spoken audio right now.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(
        express.static(distDir, {
          setHeaders: (res, filePath) => {
            if (filePath.endsWith('service-worker.js')) {
              res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            } else if (filePath.endsWith('manifest.json')) {
              res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
            }
          },
        })
      );
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TribalLearn Vaani server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
