import type {
  Language,
  Lesson,
  QuizQuestion,
  StudentProgress,
  SubjectId,
} from '../types/learning';
import {
  enrichLessonsWithTranslations,
  enrichQuizzesWithTranslations,
  HERO_IMAGE_PATH,
  LESSONS,
  QUIZ_QUESTIONS,
  SUBJECTS,
} from '../data/educationalData';
import { getLessonLocalized } from '../data/languageHelpers';
import { EXTENDED_OFFLINE_QA } from '../data/offlineKnowledgeBase';

const DB_NAME = 'triballearn_vaani_offline_v1';
const DB_VERSION = 2;

const STORE_LESSONS = 'lessons';
const STORE_QUIZZES = 'quizzes';
const STORE_AI_QUIZZES = 'aiQuizzes';
const STORE_PROGRESS = 'progress';
const STORE_META = 'meta';
const STORE_AUDIO_CACHE = 'audioCache';

const PROGRESS_LOCAL_KEY = 'triballearn_vaani_progress_v1';
const OFFLINE_META_LOCAL_KEY = 'triballearn_vaani_offline_meta_v1';
const OFFLINE_ASSETS_CACHE = 'triballearn-offline-pack-v1';

export interface SavedAiQuizSet {
  id: string;
  subject: SubjectId | 'all';
  language: string;
  languageName?: string;
  createdAt: string;
  questions: QuizQuestion[];
}

export interface CachedAudioEntry {
  key: string;
  languageCode: string;
  lessonId?: string;
  mimeType: string;
  audioBase64: string;
  cachedAt: string;
}

export interface OfflinePackMeta {
  key: 'pack_status';
  downloaded: boolean;
  downloadedAt: string | null;
  lessonCount: number;
  quizCount: number;
  qaCount: number;
  assetsCached: boolean;
  cachedAudioCount?: number;
}

export interface DownloadProgressState {
  percent: number;
  stage: 'fetching' | 'lessons' | 'quizzes' | 'assets' | 'audio' | 'done';
  detail: string;
}

const DEFAULT_META: OfflinePackMeta = {
  key: 'pack_status',
  downloaded: false,
  downloadedAt: null,
  lessonCount: LESSONS.length,
  quizCount: QUIZ_QUESTIONS.length,
  qaCount: EXTENDED_OFFLINE_QA.length,
  assetsCached: false,
  cachedAudioCount: 0,
};

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openOfflineDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_LESSONS)) {
          db.createObjectStore(STORE_LESSONS, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_QUIZZES)) {
          db.createObjectStore(STORE_QUIZZES, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_AI_QUIZZES)) {
          db.createObjectStore(STORE_AI_QUIZZES, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
          db.createObjectStore(STORE_PROGRESS, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(STORE_META)) {
          db.createObjectStore(STORE_META, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(STORE_AUDIO_CACHE)) {
          db.createObjectStore(STORE_AUDIO_CACHE, { keyPath: 'key' });
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

async function idbGetAll<T>(storeName: string): Promise<T[]> {
  const db = await openOfflineDb();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () =>
        resolve(Array.isArray(req.result) ? (req.result as T[]) : []);
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

async function idbGet<T>(storeName: string, key: string): Promise<T | null> {
  const db = await openOfflineDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPutMany<T>(storeName: string, items: T[]): Promise<boolean> {
  const db = await openOfflineDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      for (const item of items) {
        store.put(item);
      }
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

async function idbPut<T>(storeName: string, item: T): Promise<boolean> {
  return idbPutMany(storeName, [item]);
}

export function buildLessonAudioCacheKey(
  lessonId: string,
  languageCode: string
): string {
  return `lesson:${lessonId}:${languageCode.toLowerCase()}`;
}

export function buildTextAudioCacheKey(
  text: string,
  languageCode: string
): string {
  const normalized = text.trim();
  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i++) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `text:${languageCode.toLowerCase()}:${(hash >>> 0).toString(36)}:${normalized.length}`;
}

export async function saveCachedAudio(
  entry: Omit<CachedAudioEntry, 'cachedAt'>
): Promise<boolean> {
  if (!entry.key || !entry.audioBase64) return false;
  const saved = await idbPut<CachedAudioEntry>(STORE_AUDIO_CACHE, {
    ...entry,
    cachedAt: new Date().toISOString(),
  });
  if (saved && typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('vaani-audio-cache-updated'));
  }
  return saved;
}

export async function getCachedAudio(
  key: string
): Promise<CachedAudioEntry | null> {
  if (!key) return null;
  return idbGet<CachedAudioEntry>(STORE_AUDIO_CACHE, key);
}

export async function getCachedAudioCount(): Promise<number> {
  const all = await idbGetAll<CachedAudioEntry>(STORE_AUDIO_CACHE);
  return all.length;
}

export function getStoredOfflineMetaSync(): OfflinePackMeta {
  if (typeof window === 'undefined') return DEFAULT_META;
  try {
    const raw = window.localStorage.getItem(OFFLINE_META_LOCAL_KEY);
    if (!raw) return DEFAULT_META;
    const parsed = JSON.parse(raw) as Partial<OfflinePackMeta>;
    return {
      ...DEFAULT_META,
      ...parsed,
      key: 'pack_status',
    };
  } catch {
    return DEFAULT_META;
  }
}

function saveMetaToLocalStorage(meta: OfflinePackMeta): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(OFFLINE_META_LOCAL_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage errors
  }
}

export async function getOfflinePackMeta(): Promise<OfflinePackMeta> {
  const stored = await idbGet<OfflinePackMeta>(STORE_META, 'pack_status');
  if (stored) {
    saveMetaToLocalStorage(stored);
    return stored;
  }
  return getStoredOfflineMetaSync();
}

export async function saveOfflineLessons(lessons: Lesson[]): Promise<void> {
  if (!Array.isArray(lessons) || lessons.length === 0) return;
  await idbPutMany(STORE_LESSONS, enrichLessonsWithTranslations(lessons));
}

export async function getOfflineLessons(): Promise<Lesson[]> {
  const stored = await idbGetAll<Lesson>(STORE_LESSONS);
  if (stored.length > 0) {
    return enrichLessonsWithTranslations(stored).sort((a, b) => {
      if (a.subject === b.subject) return a.order - b.order;
      return a.subject.localeCompare(b.subject);
    });
  }
  return LESSONS;
}

export async function saveOfflineQuizzes(quizzes: QuizQuestion[]): Promise<void> {
  if (!Array.isArray(quizzes) || quizzes.length === 0) return;
  await idbPutMany(STORE_QUIZZES, enrichQuizzesWithTranslations(quizzes));
}

export async function getOfflineQuizzes(): Promise<QuizQuestion[]> {
  const stored = await idbGetAll<QuizQuestion>(STORE_QUIZZES);
  return stored.length > 0 ? enrichQuizzesWithTranslations(stored) : QUIZ_QUESTIONS;
}

export async function saveGeneratedAiQuizSet(
  subject: SubjectId | 'all',
  language: string,
  questions: QuizQuestion[],
  languageName?: string
): Promise<SavedAiQuizSet> {
  const record: SavedAiQuizSet = {
    id: `saved-ai-${subject}-${language}-${Date.now()}`,
    subject,
    language,
    languageName,
    createdAt: new Date().toISOString(),
    questions,
  };
  await idbPut(STORE_AI_QUIZZES, record);
  return record;
}

export async function getSavedAiQuizSets(): Promise<SavedAiQuizSet[]> {
  const all = await idbGetAll<SavedAiQuizSet>(STORE_AI_QUIZZES);
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveProgressToIdb(
  progress: StudentProgress
): Promise<void> {
  await idbPut(STORE_PROGRESS, {
    key: 'student_progress',
    updatedAt: new Date().toISOString(),
    data: progress,
  });
}

export async function loadProgressFromIdb(): Promise<StudentProgress | null> {
  const record = await idbGet<{
    key: string;
    data?: StudentProgress;
  }>(STORE_PROGRESS, 'student_progress');
  if (record?.data) return record.data;

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(PROGRESS_LOCAL_KEY);
      if (raw) return JSON.parse(raw) as StudentProgress;
    } catch {
      // Ignore parse errors
    }
  }
  return null;
}

export async function ensureOfflineSeeded(): Promise<void> {
  const existingLessons = await idbGetAll<Lesson>(STORE_LESSONS);
  if (
    existingLessons.length === 0 ||
    existingLessons.some((l) => !l.translations?.gon)
  ) {
    await saveOfflineLessons(LESSONS);
  }
  const existingQuizzes = await idbGetAll<QuizQuestion>(STORE_QUIZZES);
  if (
    existingQuizzes.length === 0 ||
    existingQuizzes.some((q) => !q.translations?.gon)
  ) {
    await saveOfflineQuizzes(QUIZ_QUESTIONS);
  }
}

function collectRuntimeAssetUrls(): string[] {
  const urls = new Set<string>([
    '/',
    '/index.html',
    '/manifest.json',
    '/icon.svg',
    '/pwa-192x192.png',
    '/pwa-512x512.png',
    '/pwa-maskable-512x512.png',
    '/apple-touch-icon.png',
    HERO_IMAGE_PATH,
    ...SUBJECTS.map((s) => s.imageSrc),
  ]);

  if (typeof window === 'undefined') return Array.from(urls);

  const origin = window.location.origin;

  // Include active stylesheets and module scripts loaded in DOM
  if (typeof document !== 'undefined') {
    document
      .querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href]')
      .forEach((link) => {
        try {
          const parsed = new URL(link.href, origin);
          if (parsed.origin === origin && !parsed.pathname.startsWith('/api/')) {
            urls.add(parsed.pathname + parsed.search);
          }
        } catch {
          // Ignore invalid href
        }
      });

    document.querySelectorAll<HTMLScriptElement>('script[src]').forEach((scr) => {
      try {
        const parsed = new URL(scr.src, origin);
        if (parsed.origin === origin && !parsed.pathname.startsWith('/api/')) {
          urls.add(parsed.pathname + parsed.search);
        }
      } catch {
        // Ignore invalid src
      }
    });
  }

  // Include already-fetched same-origin JS/CSS/font resources from Performance API
  if (typeof performance !== 'undefined' && typeof performance.getEntriesByType === 'function') {
    const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    for (const entry of entries) {
      try {
        const parsed = new URL(entry.name, origin);
        if (
          parsed.origin === origin &&
          !parsed.pathname.startsWith('/api/') &&
          !parsed.pathname.includes('service-worker')
        ) {
          urls.add(parsed.pathname + parsed.search);
        }
      } catch {
        // Ignore malformed URLs
      }
    }
  }

  return Array.from(urls);
}

async function cacheOfflineAssets(): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return false;
  }
  const urlsToCache = collectRuntimeAssetUrls();

  try {
    const cache = await window.caches.open(OFFLINE_ASSETS_CACHE);
    const batchSize = 8;
    for (let i = 0; i < urlsToCache.length; i += batchSize) {
      const slice = urlsToCache.slice(i, i + batchSize);
      await Promise.allSettled(
        slice.map(async (url) => {
          try {
            const response = await fetch(url, { cache: 'reload' });
            if (response.ok) {
              await cache.put(url, response.clone());
            }
          } catch {
            // Ignore individual offline asset miss
          }
        })
      );
    }
    return true;
  } catch {
    return false;
  }
}

async function precachePriorityLessonAudio(
  lessons: Lesson[],
  selectedLanguageCode: string
): Promise<number> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return 0;
  }
  const targetLang: Language | null =
    selectedLanguageCode === 'kn'
      ? 'kn'
      : selectedLanguageCode === 'en'
        ? 'en'
        : null;
  if (!targetLang) return 0;

  try {
    const healthCtrl = new AbortController();
    const healthTimer = window.setTimeout(() => healthCtrl.abort(), 2000);
    const healthRes = await fetch('/api/health', { signal: healthCtrl.signal });
    window.clearTimeout(healthTimer);
    if (!healthRes.ok) return 0;
    const healthData = (await healthRes.json()) as { aiConfigured?: boolean };
    if (!healthData?.aiConfigured) return 0;
  } catch {
    return 0;
  }

  // Pick first lesson from up to 3 subjects to keep offline download crisp & fast
  const pickedLessons: Lesson[] = [];
  const seenSubjects = new Set<string>();
  for (const lesson of lessons) {
    if (!seenSubjects.has(lesson.subject)) {
      seenSubjects.add(lesson.subject);
      pickedLessons.push(lesson);
    }
    if (pickedLessons.length >= 3) break;
  }

  let cachedNow = 0;
  for (const lesson of pickedLessons) {
    const cacheKey = buildLessonAudioCacheKey(lesson.id, targetLang);
    const existing = await getCachedAudio(cacheKey);
    if (existing?.audioBase64) continue;

    const localized = getLessonLocalized(lesson, targetLang, targetLang);
    const spokenText = `${localized.title}. ${localized.simpleExplanation} ${localized.dailyExample}`;
    try {
      const ctrl = new AbortController();
      const timer = window.setTimeout(() => ctrl.abort(), 4000);
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: spokenText, languageCode: targetLang }),
        signal: ctrl.signal,
      });
      window.clearTimeout(timer);
      if (!resp.ok) continue;
      const data = (await resp.json()) as {
        audioBase64?: string;
        mimeType?: string;
      };
      if (data.audioBase64) {
        const mimeType = data.mimeType || 'audio/wav';
        await saveCachedAudio({
          key: cacheKey,
          languageCode: targetLang,
          lessonId: lesson.id,
          mimeType,
          audioBase64: data.audioBase64,
        });
        await saveCachedAudio({
          key: buildTextAudioCacheKey(spokenText, targetLang),
          languageCode: targetLang,
          lessonId: lesson.id,
          mimeType,
          audioBase64: data.audioBase64,
        });
        cachedNow++;
      }
    } catch {
      // Skip slow/unavailable TTS cleanly
    }
  }
  return cachedNow;
}

export async function downloadLessonsForOffline(options?: {
  selectedLanguageCode?: string;
  uiLang?: Language;
  onProgress?: (progress: DownloadProgressState) => void;
}): Promise<{
  ok: boolean;
  meta: OfflinePackMeta;
  usedServerRefresh: boolean;
}> {
  const uiLang: Language = options?.uiLang || 'en';
  const selectedLanguageCode = options?.selectedLanguageCode || uiLang;
  const emit = (progress: DownloadProgressState) => {
    options?.onProgress?.(progress);
  };

  emit({
    percent: 12,
    stage: 'fetching',
    detail:
      uiLang === 'kn'
        ? 'ಪಾಠಗಳ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...'
        : 'Checking latest lessons...',
  });

  let lessonsToSave: Lesson[] = LESSONS;
  let usedServerRefresh = false;

  if (typeof navigator === 'undefined' || navigator.onLine) {
    try {
      const resp = await fetch('/api/lessons');
      if (resp.ok) {
        const data = (await resp.json()) as {
          ok?: boolean;
          lessons?: Lesson[];
        };
        if (
          data?.ok &&
          Array.isArray(data.lessons) &&
          data.lessons.length > 0
        ) {
          lessonsToSave = data.lessons;
          usedServerRefresh = true;
        }
      }
    } catch {
      // Fallback to bundled curriculum if server unreachable
    }
  }

  emit({
    percent: 34,
    stage: 'lessons',
    detail:
      uiLang === 'kn'
        ? `${lessonsToSave.length} ಪಾಠಗಳನ್ನು ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತಿದೆ...`
        : `Saving ${lessonsToSave.length} lessons across 8 subjects...`,
  });

  const enrichedLessons = enrichLessonsWithTranslations(lessonsToSave);
  await saveOfflineLessons(enrichedLessons);

  emit({
    percent: 56,
    stage: 'quizzes',
    detail:
      uiLang === 'kn'
        ? `${QUIZ_QUESTIONS.length} ಆಫ್‌ಲೈನ್ ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಉಳಿಸಲಾಗುತ್ತಿದೆ...`
        : `Saving ${QUIZ_QUESTIONS.length} offline quizzes...`,
  });

  await saveOfflineQuizzes(QUIZ_QUESTIONS);

  emit({
    percent: 76,
    stage: 'assets',
    detail:
      uiLang === 'kn'
        ? 'ಚಿತ್ರಗಳು, ಶೈಲಿಗಳು ಮತ್ತು ಆ್ಯಪ್ ಕಡತಗಳನ್ನು ಸಂಗ್ರಹಿಸಲಾಗುತ್ತಿದೆ...'
        : 'Caching app interface, styles, scripts, and images...',
  });

  const assetsCached = await cacheOfflineAssets();

  emit({
    percent: 90,
    stage: 'audio',
    detail:
      uiLang === 'kn'
        ? 'ಲಭ್ಯವಿರುವ ಪಾಠದ ಧ್ವನಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...'
        : 'Preparing offline lesson audio where available...',
  });

  await precachePriorityLessonAudio(enrichedLessons, selectedLanguageCode);
  const cachedAudioCount = await getCachedAudioCount();

  const meta: OfflinePackMeta = {
    key: 'pack_status',
    downloaded: true,
    downloadedAt: new Date().toISOString(),
    lessonCount: lessonsToSave.length,
    quizCount: QUIZ_QUESTIONS.length,
    qaCount: EXTENDED_OFFLINE_QA.length,
    assetsCached,
    cachedAudioCount,
  };

  await idbPut(STORE_META, meta);
  saveMetaToLocalStorage(meta);
  window.dispatchEvent(
    new CustomEvent<OfflinePackMeta>('vaani-offline-pack-updated', {
      detail: meta,
    })
  );

  emit({
    percent: 100,
    stage: 'done',
    detail:
      uiLang === 'kn'
        ? 'ಆಫ್‌ಲೈನ್ ಕಲಿಕೆ ಪ್ಯಾಕ್ ಸಿದ್ಧವಾಗಿದೆ!'
        : 'Offline study pack ready!',
  });

  return { ok: true, meta, usedServerRefresh };
}
