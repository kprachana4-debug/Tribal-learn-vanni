import type { Language } from '../types/learning';
import {
  buildTextAudioCacheKey,
  getCachedAudio,
  saveCachedAudio,
} from './offlineDb';

let activeAudioEl: HTMLAudioElement | null = null;
let activeAudioObjectUrl: string | null = null;
let activeExternalStopHook: (() => void) | null = null;

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function preloadBrowserVoices(): void {
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.getVoices();
}

export function subscribeVoicesChanged(callback: () => void): () => void {
  if (!isSpeechSynthesisSupported()) return () => {};
  const synth = window.speechSynthesis;
  const handler = () => callback();

  if (typeof synth.addEventListener === 'function') {
    synth.addEventListener('voiceschanged', handler);
    return () => synth.removeEventListener('voiceschanged', handler);
  }

  const prev = synth.onvoiceschanged;
  synth.onvoiceschanged = (ev) => {
    if (typeof prev === 'function') {
      prev.call(synth, ev);
    }
    handler();
  };
  return () => {
    if (synth.onvoiceschanged) {
      synth.onvoiceschanged = prev || null;
    }
  };
}

export interface DeviceVoiceInspection {
  available: boolean;
  matchedVoice: SpeechSynthesisVoice | null;
  matchedLang: string | null;
  matchedName: string | null;
  installedVoicesCount: number;
  installedLanguageCodes: string[];
}

const STRICT_LANGUAGE_VOICE_MATCHERS: Record<
  string,
  { prefixes: string[]; nameTokens: string[] }
> = {
  en: { prefixes: ['en-in', 'en-gb', 'en-us', 'en'], nameTokens: ['english'] },
  kn: { prefixes: ['kn-in', 'kn'], nameTokens: ['kannada'] },
  gon: { prefixes: ['gon-in', 'gon', 'esg', 'wsg'], nameTokens: ['gondi'] },
  sat: {
    prefixes: ['sat-in', 'sat'],
    nameTokens: ['santali', 'santhali', 'ol chiki'],
  },
  bhb: { prefixes: ['bhb-in', 'bhb', 'bhi'], nameTokens: ['bhili', 'bhil'] },
};

export function inspectDeviceTtsVoice(
  languageCode: string,
  languageDisplayName?: string
): DeviceVoiceInspection {
  if (!isSpeechSynthesisSupported()) {
    return {
      available: false,
      matchedVoice: null,
      matchedLang: null,
      matchedName: null,
      installedVoicesCount: 0,
      installedLanguageCodes: [],
    };
  }

  const voices = window.speechSynthesis.getVoices();
  const installedLanguageCodes = Array.from(
    new Set(voices.map((v) => v.lang).filter(Boolean))
  );
  if (voices.length === 0) {
    return {
      available: false,
      matchedVoice: null,
      matchedLang: null,
      matchedName: null,
      installedVoicesCount: 0,
      installedLanguageCodes: [],
    };
  }

  const codeLower = languageCode.toLowerCase().trim();
  const matcher = STRICT_LANGUAGE_VOICE_MATCHERS[codeLower];

  if (matcher) {
    for (const prefix of matcher.prefixes) {
      const exactOrRegion = voices.find((v) => {
        const vLang = v.lang.toLowerCase();
        return vLang === prefix || vLang.startsWith(`${prefix}-`) || vLang.startsWith(`${prefix}_`);
      });
      if (exactOrRegion) {
        return {
          available: true,
          matchedVoice: exactOrRegion,
          matchedLang: exactOrRegion.lang,
          matchedName: exactOrRegion.name,
          installedVoicesCount: voices.length,
          installedLanguageCodes,
        };
      }
    }

    const byName = voices.find((v) => {
      const nameLower = v.name.toLowerCase();
      return matcher.nameTokens.some((tok) => nameLower.includes(tok));
    });
    if (byName) {
      return {
        available: true,
        matchedVoice: byName,
        matchedLang: byName.lang,
        matchedName: byName.name,
        installedVoicesCount: voices.length,
        installedLanguageCodes,
      };
    }

    return {
      available: false,
      matchedVoice: null,
      matchedLang: null,
      matchedName: null,
      installedVoicesCount: voices.length,
      installedLanguageCodes,
    };
  }

  // Custom / "other" tribal language: strictly match custom code slug or display name, never fallback to en/kn/hi
  const cleanName = (languageDisplayName || '').toLowerCase().trim();
  const customSlug = codeLower.replace(/^custom-/, '');
  const matchCustom = voices.find((v) => {
    const vLang = v.lang.toLowerCase();
    const vName = v.name.toLowerCase();
    if (
      customSlug &&
      customSlug !== 'other' &&
      (vLang === customSlug ||
        vLang.startsWith(`${customSlug}-`) ||
        vName.includes(customSlug))
    ) {
      return true;
    }
    if (
      cleanName &&
      cleanName !== 'other tribal language' &&
      cleanName.length >= 3 &&
      vName.includes(cleanName)
    ) {
      return true;
    }
    return false;
  });

  if (matchCustom) {
    return {
      available: true,
      matchedVoice: matchCustom,
      matchedLang: matchCustom.lang,
      matchedName: matchCustom.name,
      installedVoicesCount: voices.length,
      installedLanguageCodes,
    };
  }

  return {
    available: false,
    matchedVoice: null,
    matchedLang: null,
    matchedName: null,
    installedVoicesCount: voices.length,
    installedLanguageCodes,
  };
}

export function hasNativeBrowserVoice(language: Language): boolean {
  return inspectDeviceTtsVoice(language).available;
}

export interface TtsAvailability {
  available: boolean;
  mode: 'browser' | 'server' | 'unsupported' | 'offline_unavailable';
  hasBrowserVoice: boolean;
  matchedVoiceLang?: string | null;
  reason?: string;
}

export function getTtsAvailability(
  languageCode: string,
  isOnline: boolean,
  uiLang: Language = 'en',
  languageDisplayName?: string
): TtsAvailability {
  const deviceInspection = inspectDeviceTtsVoice(
    languageCode,
    languageDisplayName
  );
  if (deviceInspection.available) {
    return {
      available: true,
      mode: 'browser',
      hasBrowserVoice: true,
      matchedVoiceLang: deviceInspection.matchedLang,
    };
  }

  if (languageCode !== 'en' && languageCode !== 'kn') {
    return {
      available: false,
      mode: 'unsupported',
      hasBrowserVoice: false,
      matchedVoiceLang: null,
      reason:
        uiLang === 'kn'
          ? 'ಈ ಬುಡಕಟ್ಟು ಭಾಷೆಗೆ ನೇರ ಧ್ವನಿ ಓದು ಅಥವಾ ಆಫ್‌ಲೈನ್ ಸಾಧನದ ಧ್ವನಿ ಈ ಫೋನ್‌ನಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ.'
          : 'No compatible offline or server voice is available for this tribal language on this device.',
    };
  }

  if (isOnline) {
    return {
      available: true,
      mode: 'server',
      hasBrowserVoice: false,
      matchedVoiceLang: languageCode === 'kn' ? 'kn-IN' : 'en-IN',
    };
  }

  return {
    available: false,
    mode: 'offline_unavailable',
    hasBrowserVoice: false,
    matchedVoiceLang: null,
    reason:
      languageCode === 'kn'
        ? uiLang === 'kn'
          ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಪ್ಯಾಕ್ ಈ ಸಾಧನದಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ — ಪಠ್ಯವನ್ನು ಓದಬಹುದು.'
          : 'No offline Kannada voice is installed on this device — you can read the text.'
        : uiLang === 'kn'
          ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಇಂಗ್ಲಿಷ್ ಧ್ವನಿ ಪ್ಯಾಕ್ ಈ ಸಾಧನದಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ — ಪಠ್ಯವನ್ನು ಓದಬಹುದು.'
          : 'No offline English voice is installed on this device — you can read the text.',
  };
}

export interface LessonVoiceSupportInfo {
  available: boolean;
  source: 'cached_audio' | 'device_tts' | 'server_tts' | 'unavailable';
  matchedVoiceLang: string | null;
  matchedVoiceName: string | null;
  installedLanguageCodes: string[];
  statusLabel: string;
  unavailableReason: string;
}

export function inspectLessonVoiceSupport(params: {
  selectedLanguageCode: string;
  selectedLanguageName: string;
  hasCachedLessonAudio: boolean;
  isOnline: boolean;
  uiLang: Language;
}): LessonVoiceSupportInfo {
  const {
    selectedLanguageCode,
    selectedLanguageName,
    hasCachedLessonAudio,
    isOnline,
    uiLang,
  } = params;

  const device = inspectDeviceTtsVoice(
    selectedLanguageCode,
    selectedLanguageName
  );
  const canUseCached =
    hasCachedLessonAudio &&
    (selectedLanguageCode === 'en' || selectedLanguageCode === 'kn');

  if (canUseCached) {
    return {
      available: true,
      source: 'cached_audio',
      matchedVoiceLang: selectedLanguageCode === 'kn' ? 'kn-IN' : 'en-IN',
      matchedVoiceName: 'Downloaded Lesson Audio',
      installedLanguageCodes: device.installedLanguageCodes,
      statusLabel:
        uiLang === 'kn'
          ? `ಡೌನ್‌ಲೋಡ್ ಮಾಡಿದ ಆಫ್‌ಲೈನ್ ಧ್ವನಿ ಸಿದ್ಧ (${selectedLanguageCode === 'kn' ? 'kn-IN' : 'en-IN'})`
          : `Offline Lesson Audio Ready (${selectedLanguageCode === 'kn' ? 'kn-IN' : 'en-IN'})`,
      unavailableReason: '',
    };
  }

  if (device.available) {
    return {
      available: true,
      source: 'device_tts',
      matchedVoiceLang: device.matchedLang,
      matchedVoiceName: device.matchedName,
      installedLanguageCodes: device.installedLanguageCodes,
      statusLabel:
        uiLang === 'kn'
          ? `ಆಫ್‌ಲೈನ್ ಸಾಧನದ ಧ್ವನಿ ಸಿದ್ಧ (${device.matchedLang || selectedLanguageCode})`
          : `Offline Device Voice Ready (${device.matchedLang || selectedLanguageCode})`,
      unavailableReason: '',
    };
  }

  if (
    isOnline &&
    (selectedLanguageCode === 'en' || selectedLanguageCode === 'kn')
  ) {
    return {
      available: true,
      source: 'server_tts',
      matchedVoiceLang: selectedLanguageCode === 'kn' ? 'kn-IN' : 'en-IN',
      matchedVoiceName: 'Online Vaani Voice',
      installedLanguageCodes: device.installedLanguageCodes,
      statusLabel:
        uiLang === 'kn'
          ? `ಆನ್‌ಲೈನ್ ಧ್ವನಿ ಸಿದ್ಧ (${selectedLanguageCode === 'kn' ? 'kn-IN' : 'en-IN'})`
          : `Online Voice Ready (${selectedLanguageCode === 'kn' ? 'kn-IN' : 'en-IN'})`,
      unavailableReason: '',
    };
  }

  const isTribal =
    selectedLanguageCode !== 'en' && selectedLanguageCode !== 'kn';
  const unavailableReason = isTribal
    ? uiLang === 'kn'
      ? `${selectedLanguageName} ಭಾಷೆಗೆ ಈ ಫೋನ್‌ನಲ್ಲಿ ಆಫ್‌ಲೈನ್ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ನೀವು ಪಾಠವನ್ನು ಓದಬಹುದು ಅಥವಾ ಕೆಳಗಿನ ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್ ಸೇತುವನ್ನು ಬಳಸಬಹುದು.`
      : `Offline voice playback is unavailable for ${selectedLanguageName} — no compatible ${selectedLanguageName} TTS voice is installed on this device. You can read the lesson below or open the Classroom Bridge.`
    : isOnline
      ? uiLang === 'kn'
        ? 'ಧ್ವನಿ ಸಿದ್ಧಪಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — ಪಾಠವನ್ನು ಕೆಳಗೆ ಓದಬಹುದು.'
        : 'Voice playback is unavailable right now — you can read the lesson below.'
      : selectedLanguageCode === 'kn'
        ? uiLang === 'kn'
          ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ (ಈ ಫೋನ್‌ನಲ್ಲಿ ಕನ್ನಡ TTS ಧ್ವನಿ ಅಥವಾ ಉಳಿಸಿದ ಆಡಿಯೋ ಇಲ್ಲ). ನೀವು ಪಾಠವನ್ನು ಓದಬಹುದು.'
          : 'Kannada voice playback is unavailable offline because no Kannada TTS voice is installed on this device and this lesson audio was not cached yet. You can read the lesson below.'
        : uiLang === 'kn'
          ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಇಂಗ್ಲಿಷ್ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ (ಈ ಫೋನ್‌ನಲ್ಲಿ ಇಂಗ್ಲಿಷ್ TTS ಧ್ವನಿ ಅಥವಾ ಉಳಿಸಿದ ಆಡಿಯೋ ಇಲ್ಲ). ನೀವು ಪಾಠವನ್ನು ಓದಬಹುದು.'
          : 'English voice playback is unavailable offline because no English TTS voice is installed on this device and this lesson audio was not cached yet. You can read the lesson below.';

  return {
    available: false,
    source: 'unavailable',
    matchedVoiceLang: null,
    matchedVoiceName: null,
    installedLanguageCodes: device.installedLanguageCodes,
    statusLabel:
      uiLang === 'kn'
        ? 'ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ — ಪಠ್ಯ ಓದಬಹುದು'
        : 'Voice unavailable — read lesson text',
    unavailableReason,
  };
}

function cleanupActiveAudio(): void {
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.currentTime = 0;
    activeAudioEl = null;
  }
  if (activeAudioObjectUrl) {
    URL.revokeObjectURL(activeAudioObjectUrl);
    activeAudioObjectUrl = null;
  }
}

export function stopSpeaking(): void {
  if (activeExternalStopHook) {
    const hook = activeExternalStopHook;
    activeExternalStopHook = null;
    try {
      hook();
    } catch {
      // Ignore cleanup errors
    }
  }
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
  cleanupActiveAudio();
}

export function speakText(
  text: string,
  language: string,
  options?: {
    rate?: number;
    cacheKey?: string;
    lessonId?: string;
    languageName?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (reason?: string) => void;
  }
): void {
  if (!text.trim()) {
    options?.onError?.('Empty text');
    return;
  }

  stopSpeaking();

  const deviceVoice = inspectDeviceTtsVoice(language, options?.languageName);
  const useBrowserVoice =
    isSpeechSynthesisSupported() && deviceVoice.available;

  if (useBrowserVoice && deviceVoice.matchedVoice) {
    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang =
      language === 'kn' ? 'kn-IN' : language === 'en' ? 'en-IN' : language;
    utterance.lang = deviceVoice.matchedVoice.lang || targetLang;
    utterance.voice = deviceVoice.matchedVoice;
    utterance.rate = options?.rate ?? 0.92;
    utterance.pitch = 1;

    utterance.onstart = () => options?.onStart?.();
    utterance.onend = () => options?.onEnd?.();
    utterance.onerror = () => {
      void tryCachedOrServerTts(text, language, options);
    };

    window.speechSynthesis.speak(utterance);
    return;
  }

  void tryCachedOrServerTts(text, language, options);
}

async function tryCachedOrServerTts(
  text: string,
  language: string,
  options?: {
    rate?: number;
    cacheKey?: string;
    lessonId?: string;
    languageName?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (reason?: string) => void;
  }
): Promise<void> {
  const textKey = buildTextAudioCacheKey(text, language);
  const cached =
    (options?.cacheKey ? await getCachedAudio(options.cacheKey) : null) ||
    (await getCachedAudio(textKey));

  if (cached?.audioBase64) {
    await playBase64Audio(
      cached.audioBase64,
      cached.mimeType || 'audio/wav',
      options
    );
    return;
  }

  if (language !== 'en' && language !== 'kn') {
    options?.onError?.(
      'No compatible offline device voice is available for this language on this device.'
    );
    return;
  }

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    options?.onError?.(
      language === 'kn'
        ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಧ್ವನಿ ಪ್ಲೇಬ್ಯಾಕ್‌ಗೆ ಸಾಧನದ ಧ್ವನಿ ಅಥವಾ ಉಳಿಸಿದ ಆಡಿಯೋ ಅಗತ್ಯವಿದೆ.'
        : 'Read-aloud requires an offline device voice or cached lesson audio.'
    );
    return;
  }

  await playServerTts(text, language, options);
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export async function playBase64Audio(
  base64: string,
  mimeType = 'audio/wav',
  options?: {
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (reason?: string) => void;
  }
): Promise<void> {
  if (!base64) {
    options?.onError?.('No audio data available.');
    return;
  }

  stopSpeaking();

  try {
    const blob = base64ToBlob(base64, mimeType);
    const objectUrl = URL.createObjectURL(blob);
    const audio = new Audio(objectUrl);
    audio.playbackRate = options?.rate
      ? Math.max(0.75, Math.min(1.15, options.rate))
      : 1;

    activeAudioObjectUrl = objectUrl;
    activeAudioEl = audio;

    audio.onended = () => {
      if (activeAudioEl === audio) cleanupActiveAudio();
      options?.onEnd?.();
    };
    audio.onerror = () => {
      if (activeAudioEl === audio) cleanupActiveAudio();
      options?.onError?.('Could not play generated answer audio.');
    };

    options?.onStart?.();
    await audio.play();
  } catch (err) {
    cleanupActiveAudio();
    const msg = err instanceof Error ? err.message : '';
    if (
      msg.toLowerCase().includes('notallowed') ||
      msg.toLowerCase().includes('interact')
    ) {
      options?.onError?.('Tap Play Answer Audio to listen.');
    } else {
      options?.onError?.('Could not play generated answer audio.');
    }
  }
}

async function playServerTts(
  text: string,
  language: Language,
  options?: {
    rate?: number;
    cacheKey?: string;
    lessonId?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (reason?: string) => void;
  }
): Promise<void> {
  try {
    options?.onStart?.();
    const resp = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, languageCode: language }),
    });

    if (!resp.ok) {
      const errData = (await resp.json().catch(() => ({}))) as {
        message?: string;
      };
      options?.onError?.(
        errData.message || 'Voice output is unavailable on this device.'
      );
      return;
    }

    const data = (await resp.json()) as {
      audioBase64?: string;
      mimeType?: string;
    };
    if (!data.audioBase64) {
      options?.onError?.('No audio returned.');
      return;
    }

    const mimeType = data.mimeType || 'audio/wav';
    // Cache fetched TTS audio into IndexedDB so it plays offline later
    const textKey = buildTextAudioCacheKey(text, language);
    void saveCachedAudio({
      key: textKey,
      languageCode: language,
      lessonId: options?.lessonId,
      mimeType,
      audioBase64: data.audioBase64,
    });
    if (options?.cacheKey) {
      void saveCachedAudio({
        key: options.cacheKey,
        languageCode: language,
        lessonId: options?.lessonId,
        mimeType,
        audioBase64: data.audioBase64,
      });
    }

    const blob = base64ToBlob(data.audioBase64, mimeType);
    const objectUrl = URL.createObjectURL(blob);
    const audio = new Audio(objectUrl);
    audio.playbackRate = options?.rate
      ? Math.max(0.75, Math.min(1.15, options.rate))
      : 1;

    activeAudioObjectUrl = objectUrl;
    activeAudioEl = audio;

    audio.onended = () => {
      if (activeAudioEl === audio) cleanupActiveAudio();
      options?.onEnd?.();
    };
    audio.onerror = () => {
      if (activeAudioEl === audio) cleanupActiveAudio();
      options?.onError?.('Could not play spoken audio.');
    };

    await audio.play();
  } catch (err) {
    cleanupActiveAudio();
    const msg = err instanceof Error ? err.message : '';
    if (
      msg.toLowerCase().includes('notallowed') ||
      msg.toLowerCase().includes('interact')
    ) {
      options?.onError?.('Tap the Listen button again to allow audio playback.');
    } else {
      options?.onError?.('Voice output is unavailable on this device.');
    }
  }
}

export type LessonPlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused';

export interface LessonSpeechController {
  play: () => Promise<void>;
  pause: () => void;
  resume: () => void;
  replay: () => Promise<void>;
  stop: () => void;
  setRate: (rate: number) => void;
}

function splitTextIntoSpeechChunks(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const rawParts = cleaned
    .split(/(?<=[.!?।])\s+|\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (rawParts.length > 0) return rawParts;
  return [cleaned];
}

export function createLessonSpeechController(params: {
  lessonId: string;
  text: string;
  languageCode: string;
  languageName: string;
  rate?: number;
  isOnline: boolean;
  onStatusChange: (status: LessonPlaybackStatus) => void;
  onSourceUsed?: (source: 'cached_audio' | 'device_tts' | 'server_tts') => void;
  onError?: (reason: string) => void;
}): LessonSpeechController {
  let currentRate = params.rate ?? 0.95;
  let status: LessonPlaybackStatus = 'idle';
  let activeMode: 'audio' | 'synth' | null = null;
  let chunks: string[] = [];
  let chunkIndex = 0;
  let isDisposed = false;
  let audioEl: HTMLAudioElement | null = null;
  let audioUrl: string | null = null;
  let synthSessionId = 0;

  const setStatus = (next: LessonPlaybackStatus) => {
    status = next;
    if (!isDisposed) {
      params.onStatusChange(next);
    }
  };

  const cleanupLocalAudio = () => {
    if (audioEl) {
      audioEl.onended = null;
      audioEl.onerror = null;
      audioEl.pause();
      audioEl.currentTime = 0;
      audioEl = null;
    }
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      audioUrl = null;
    }
  };

  const internalStop = () => {
    synthSessionId++;
    activeMode = null;
    chunkIndex = 0;
    if (isSpeechSynthesisSupported()) {
      window.speechSynthesis.cancel();
    }
    cleanupLocalAudio();
    if (activeExternalStopHook === internalStop) {
      activeExternalStopHook = null;
    }
    setStatus('idle');
  };

  const speakNextChunk = (
    voice: SpeechSynthesisVoice | null,
    langTag: string,
    sessionId: number
  ) => {
    if (isDisposed || sessionId !== synthSessionId || activeMode !== 'synth') {
      return;
    }
    if (chunkIndex >= chunks.length) {
      internalStop();
      return;
    }

    const phrase = chunks[chunkIndex];
    const utt = new SpeechSynthesisUtterance(phrase);
    utt.lang = voice?.lang || langTag;
    if (voice) utt.voice = voice;
    utt.rate = currentRate;
    utt.pitch = 1;

    utt.onend = () => {
      if (isDisposed || sessionId !== synthSessionId) return;
      if (status === 'paused') return;
      chunkIndex++;
      speakNextChunk(voice, langTag, sessionId);
    };

    utt.onerror = () => {
      if (isDisposed || sessionId !== synthSessionId) return;
      if (status === 'paused') return;
      internalStop();
      params.onError?.('Device voice playback stopped unexpectedly.');
    };

    window.speechSynthesis.speak(utt);
  };

  const playFromAudioBase64 = async (
    base64: string,
    mimeType: string,
    sourceLabel: 'cached_audio' | 'server_tts'
  ): Promise<boolean> => {
    try {
      cleanupLocalAudio();
      const blob = base64ToBlob(base64, mimeType);
      const url = URL.createObjectURL(blob);
      const el = new Audio(url);
      el.playbackRate = Math.max(0.75, Math.min(1.15, currentRate));
      audioUrl = url;
      audioEl = el;
      activeMode = 'audio';
      activeExternalStopHook = internalStop;

      el.onended = () => {
        internalStop();
      };
      el.onerror = () => {
        internalStop();
        params.onError?.('Could not play lesson audio.');
      };

      await el.play();
      params.onSourceUsed?.(sourceLabel);
      setStatus('playing');
      return true;
    } catch {
      internalStop();
      params.onError?.('Tap Play again to allow audio playback.');
      return false;
    }
  };

  const startPlayback = async () => {
    if (!params.text.trim()) {
      params.onError?.('No lesson text available to read.');
      return;
    }

    // Stop any other active speech in the app before starting
    stopSpeaking();
    isDisposed = false;
    setStatus('loading');

    const langLower = params.languageCode.toLowerCase();
    const isStandardLang = langLower === 'en' || langLower === 'kn';
    const lessonKey = `lesson:${params.lessonId}:${langLower}`;
    const textKey = buildTextAudioCacheKey(params.text, langLower);

    // 1. Check cached lesson audio in IndexedDB first (works 100% offline!)
    if (isStandardLang) {
      const cached =
        (await getCachedAudio(lessonKey)) || (await getCachedAudio(textKey));
      if (cached?.audioBase64) {
        await playFromAudioBase64(
          cached.audioBase64,
          cached.mimeType || 'audio/wav',
          'cached_audio'
        );
        return;
      }
    }

    // 2. Check genuine offline OS/browser voice matching selected language code
    const deviceVoice = inspectDeviceTtsVoice(
      params.languageCode,
      params.languageName
    );
    if (deviceVoice.available && deviceVoice.matchedVoice) {
      activeExternalStopHook = internalStop;
      activeMode = 'synth';
      chunks = splitTextIntoSpeechChunks(params.text);
      chunkIndex = 0;
      synthSessionId++;
      const sessionId = synthSessionId;
      params.onSourceUsed?.('device_tts');
      setStatus('playing');
      speakNextChunk(
        deviceVoice.matchedVoice,
        deviceVoice.matchedLang || params.languageCode,
        sessionId
      );
      return;
    }

    // 3. Fallback to server TTS ONLY when online AND language is English or Kannada
    if (params.isOnline && isStandardLang) {
      try {
        const resp = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: params.text,
            languageCode: langLower,
          }),
        });
        if (!resp.ok) {
          const errJson = (await resp.json().catch(() => ({}))) as {
            message?: string;
          };
          setStatus('idle');
          params.onError?.(
            errJson.message || 'Voice playback is unavailable on this device.'
          );
          return;
        }
        const data = (await resp.json()) as {
          audioBase64?: string;
          mimeType?: string;
        };
        if (!data.audioBase64) {
          setStatus('idle');
          params.onError?.('No audio was returned.');
          return;
        }
        const mime = data.mimeType || 'audio/wav';
        void saveCachedAudio({
          key: lessonKey,
          languageCode: langLower,
          lessonId: params.lessonId,
          mimeType: mime,
          audioBase64: data.audioBase64,
        });
        void saveCachedAudio({
          key: textKey,
          languageCode: langLower,
          lessonId: params.lessonId,
          mimeType: mime,
          audioBase64: data.audioBase64,
        });
        await playFromAudioBase64(data.audioBase64, mime, 'server_tts');
        return;
      } catch {
        setStatus('idle');
        params.onError?.('Could not load online lesson audio.');
        return;
      }
    }

    // 4. Honest unavailable fallback (never claims tribal language works or falls back to English)
    setStatus('idle');
    const unavailableMsg =
      !isStandardLang
        ? `Offline voice playback is unavailable for ${params.languageName} — no compatible voice is installed on this device.`
        : params.isOnline
          ? 'No compatible device voice or speech service is available.'
          : 'No offline voice pack or cached audio found for this language on your device.';
    params.onError?.(unavailableMsg);
  };

  return {
    play: async () => {
      if (status === 'paused') {
        if (activeMode === 'audio' && audioEl) {
          try {
            await audioEl.play();
            setStatus('playing');
          } catch {
            params.onError?.('Could not resume audio playback.');
          }
          return;
        }
        if (activeMode === 'synth' && isSpeechSynthesisSupported()) {
          setStatus('playing');
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          } else {
            const dev = inspectDeviceTtsVoice(
              params.languageCode,
              params.languageName
            );
            synthSessionId++;
            speakNextChunk(
              dev.matchedVoice,
              dev.matchedLang || params.languageCode,
              synthSessionId
            );
          }
          return;
        }
      }
      await startPlayback();
    },
    pause: () => {
      if (status !== 'playing') return;
      if (activeMode === 'audio' && audioEl) {
        audioEl.pause();
        setStatus('paused');
        return;
      }
      if (activeMode === 'synth' && isSpeechSynthesisSupported()) {
        setStatus('paused');
        try {
          window.speechSynthesis.pause();
        } catch {
          window.speechSynthesis.cancel();
        }
      }
    },
    resume: () => {
      if (status !== 'paused') return;
      if (activeMode === 'audio' && audioEl) {
        void audioEl.play().then(() => setStatus('playing')).catch(() => {
          params.onError?.('Could not resume audio.');
        });
        return;
      }
      if (activeMode === 'synth' && isSpeechSynthesisSupported()) {
        setStatus('playing');
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          // Android WebView safety check: if speechSynthesis doesn't resume speaking, restart current chunk
          window.setTimeout(() => {
            if (status === 'playing' && !window.speechSynthesis.speaking) {
              const dev = inspectDeviceTtsVoice(
                params.languageCode,
                params.languageName
              );
              window.speechSynthesis.cancel();
              synthSessionId++;
              speakNextChunk(
                dev.matchedVoice,
                dev.matchedLang || params.languageCode,
                synthSessionId
              );
            }
          }, 180);
        } else {
          const dev = inspectDeviceTtsVoice(
            params.languageCode,
            params.languageName
          );
          synthSessionId++;
          speakNextChunk(
            dev.matchedVoice,
            dev.matchedLang || params.languageCode,
            synthSessionId
          );
        }
      }
    },
    replay: async () => {
      if (activeMode === 'audio' && audioEl) {
        try {
          audioEl.currentTime = 0;
          await audioEl.play();
          setStatus('playing');
          return;
        } catch {
          // Fall through to full restart
        }
      }
      await startPlayback();
    },
    stop: () => {
      internalStop();
    },
    setRate: (rate: number) => {
      currentRate = rate;
      if (activeMode === 'audio' && audioEl) {
        audioEl.playbackRate = Math.max(0.75, Math.min(1.15, rate));
      }
    },
  };
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

export interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function createVoiceRecognizer(
  locale: string,
  handlers: {
    onStart?: () => void;
    onInterim?: (transcript: string) => void;
    onFinal: (transcript: string) => void;
    onError: (errorCode: string) => void;
    onEnd: () => void;
  }
): SpeechRecognitionInstance | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return null;

  const recognition = new Ctor();
  recognition.lang = locale;
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  let deliveredFinal = false;
  let lastHeardTranscript = '';

  recognition.onstart = () => {
    handlers.onStart?.();
  };

  recognition.onresult = (event) => {
    const finalParts: string[] = [];
    const allParts: string[] = [];

    for (let i = 0; i < event.results.length; i++) {
      const result = event.results[i];
      const text = (result[0]?.transcript || '').trim();
      if (!text) continue;

      // Guard against Android Chrome repeating identical consecutive segments
      if (allParts[allParts.length - 1] !== text) {
        allParts.push(text);
      }
      if (result.isFinal && finalParts[finalParts.length - 1] !== text) {
        finalParts.push(text);
      }
    }

    const combined = allParts.join(' ').trim();
    const finalText = finalParts.join(' ').trim();

    if (combined) {
      lastHeardTranscript = combined;
    }
    if (!finalText && combined && handlers.onInterim) {
      handlers.onInterim(combined);
    }
    if (finalText && !deliveredFinal) {
      deliveredFinal = true;
      handlers.onFinal(finalText);
    }
  };

  recognition.onerror = (event) => {
    handlers.onError(event.error);
  };

  recognition.onend = () => {
    // Android Chrome sometimes ends recognition after an interim result without marking isFinal=true
    if (!deliveredFinal && lastHeardTranscript) {
      deliveredFinal = true;
      handlers.onFinal(lastHeardTranscript);
    }
    handlers.onEnd();
  };

  return recognition;
}

export interface TribalVoiceRecognizerHandle {
  stop: () => void;
  abort: () => void;
  getActiveLocale: () => string;
}

export function createTribalAwareVoiceRecognizer(options: {
  primaryLocale: string;
  fallbackLocales?: string[];
  onStart?: (activeLocale: string, isFallback: boolean) => void;
  onFallbackLocale?: (usedLocale: string, failedLocale: string) => void;
  onInterim?: (transcript: string, activeLocale: string) => void;
  onFinal: (transcript: string, activeLocale: string, usedFallback: boolean) => void;
  onError: (errorCode: string, activeLocale: string) => void;
  onEnd: () => void;
}): TribalVoiceRecognizerHandle | null {
  if (!isSpeechRecognitionSupported()) return null;

  const uniqueQueue: string[] = [];
  for (const loc of [options.primaryLocale, ...(options.fallbackLocales || [])]) {
    const clean = loc.trim();
    if (clean && !uniqueQueue.includes(clean)) {
      uniqueQueue.push(clean);
    }
  }
  if (uniqueQueue.length === 0) {
    uniqueQueue.push('en-IN');
  }

  let localeIndex = 0;
  let activeInstance: SpeechRecognitionInstance | null = null;
  let stoppedManually = false;
  let completed = false;
  let retryingFallback = false;

  const startAttempt = (idx: number): boolean => {
    const currentLocale = uniqueQueue[idx];
    const isFallback = idx > 0;
    let attemptGotResult = false;
    let switchingToFallback = false;

    const instance = createVoiceRecognizer(currentLocale, {
      onStart: () => {
        options.onStart?.(currentLocale, isFallback);
      },
      onInterim: (text) => {
        attemptGotResult = true;
        options.onInterim?.(text, currentLocale);
      },
      onFinal: (text) => {
        attemptGotResult = true;
        completed = true;
        options.onFinal(text, currentLocale, isFallback);
      },
      onError: (errorCode) => {
        const shouldTryFallback =
          !stoppedManually &&
          !completed &&
          !attemptGotResult &&
          (errorCode === 'language-not-supported' ||
            errorCode === 'service-not-allowed') &&
          idx + 1 < uniqueQueue.length;

        if (shouldTryFallback) {
          switchingToFallback = true;
          retryingFallback = true;
          const nextLocale = uniqueQueue[idx + 1];
          localeIndex = idx + 1;
          options.onFallbackLocale?.(nextLocale, currentLocale);
          try {
            instance?.abort();
          } catch {
            // Ignore abort errors
          }
          window.setTimeout(() => {
            retryingFallback = false;
            if (!stoppedManually && !completed) {
              const started = startAttempt(idx + 1);
              if (!started) {
                options.onError(errorCode, currentLocale);
                options.onEnd();
              }
            }
          }, 40);
          return;
        }

        if (!completed) {
          options.onError(errorCode, currentLocale);
        }
      },
      onEnd: () => {
        if (switchingToFallback || retryingFallback) return;
        options.onEnd();
      },
    });

    if (!instance) return false;
    activeInstance = instance;

    try {
      instance.start();
      return true;
    } catch {
      if (idx + 1 < uniqueQueue.length && !stoppedManually) {
        const nextLocale = uniqueQueue[idx + 1];
        localeIndex = idx + 1;
        options.onFallbackLocale?.(nextLocale, currentLocale);
        return startAttempt(idx + 1);
      }
      return false;
    }
  };

  const started = startAttempt(0);
  if (!started) return null;

  return {
    stop: () => {
      stoppedManually = true;
      try {
        activeInstance?.stop();
      } catch {
        // Ignore stop errors
      }
    },
    abort: () => {
      stoppedManually = true;
      try {
        activeInstance?.abort();
      } catch {
        // Ignore abort errors
      }
    },
    getActiveLocale: () => uniqueQueue[localeIndex] || options.primaryLocale,
  };
}

function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext || win.webkitAudioContext || null;
}

export function isAudioClipRecordingSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    (typeof MediaRecorder !== 'undefined' || getAudioContextCtor() !== null)
  );
}

export type MicPermissionState = 'granted' | 'denied' | 'prompt' | 'unsupported';

export async function checkMicrophonePermission(): Promise<MicPermissionState> {
  if (
    typeof window === 'undefined' ||
    typeof navigator === 'undefined' ||
    (!navigator.mediaDevices?.getUserMedia && !isSpeechRecognitionSupported())
  ) {
    return 'unsupported';
  }
  try {
    if (navigator.permissions?.query) {
      const status = await navigator.permissions.query({
        name: 'microphone' as PermissionName,
      });
      if (
        status.state === 'granted' ||
        status.state === 'denied' ||
        status.state === 'prompt'
      ) {
        return status.state;
      }
    }
  } catch {
    // Some mobile/Safari browsers throw on permissions.query({ name: 'microphone' })
  }
  return 'prompt';
}

export async function requestMicrophoneAccess(): Promise<{
  granted: boolean;
  state: MicPermissionState;
  errorMessage?: string;
}> {
  if (typeof window !== 'undefined' && !window.isSecureContext) {
    return {
      granted: false,
      state: 'unsupported',
      errorMessage: 'Microphone access requires HTTPS or localhost.',
    };
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    return {
      granted: false,
      state: isSpeechRecognitionSupported() ? 'prompt' : 'unsupported',
      errorMessage: isSpeechRecognitionSupported()
        ? 'Tap Speak to allow microphone access.'
        : 'Microphone access is not supported in this browser.',
    };
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
    return { granted: true, state: 'granted' };
  } catch (err) {
    const name = err instanceof Error ? err.name : '';
    const msg = err instanceof Error ? err.message : '';

    if (
      name === 'NotAllowedError' ||
      name === 'PermissionDeniedError' ||
      name === 'SecurityError' ||
      msg.toLowerCase().includes('permission') ||
      msg.toLowerCase().includes('denied')
    ) {
      return {
        granted: false,
        state: 'denied',
        errorMessage:
          'Microphone permission was not granted. Please allow microphone access in your browser site settings and try again, or type your question below.',
      };
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      return {
        granted: false,
        state: 'unsupported',
        errorMessage:
          'No microphone was detected on this device. You can upload an audio clip or type your question.',
      };
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return {
        granted: false,
        state: 'denied',
        errorMessage:
          'Your microphone is currently in use by another app or tab. Close the other app and try again.',
      };
    }
    return {
      granted: false,
      state: 'denied',
      errorMessage:
        'Could not access the microphone. Check browser permissions or type your question below.',
    };
  }
}

export interface AudioClipRecorderHandle {
  stop: () => void;
  cancel: () => void;
}

function selectPreferredAudioMimeType(): string {
  if (
    typeof MediaRecorder === 'undefined' ||
    typeof MediaRecorder.isTypeSupported !== 'function'
  ) {
    return '';
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
    'audio/mp4',
  ];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}

function encodeWavMono16k(
  chunks: Float32Array[],
  inputSampleRate: number
): Blob {
  let totalLength = 0;
  for (const chunk of chunks) {
    totalLength += chunk.length;
  }
  const merged = new Float32Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }

  const targetRate = Math.min(16000, Math.max(8000, inputSampleRate));
  let samples = merged;
  if (inputSampleRate > targetRate) {
    const ratio = inputSampleRate / targetRate;
    const newLength = Math.max(1, Math.floor(merged.length / ratio));
    const downsampled = new Float32Array(newLength);
    for (let i = 0; i < newLength; i++) {
      const start = Math.floor(i * ratio);
      const end = Math.min(merged.length, Math.floor((i + 1) * ratio));
      let sum = 0;
      let count = 0;
      for (let j = start; j < end; j++) {
        sum += merged[j];
        count++;
      }
      downsampled[i] = count > 0 ? sum / count : merged[start] || 0;
    }
    samples = downsampled;
  }

  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeString = (pos: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(pos + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let dataOffset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(
      dataOffset,
      clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff,
      true
    );
    dataOffset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function readBlobAsBase64(
  blob: Blob,
  mimeType: string,
  handlers: {
    onRecorded: (audioBase64: string, mimeType: string, audioBlob: Blob) => void;
    onError: (message: string) => void;
  }
): void {
  if (blob.size < 160) {
    handlers.onError('RECORDING_TOO_SHORT');
    return;
  }

  const reader = new FileReader();
  reader.onloadend = () => {
    const result = typeof reader.result === 'string' ? reader.result : '';
    const base64 = result.includes(',') ? result.split(',')[1] : '';
    if (!base64) {
      handlers.onError('Could not process recorded audio.');
      return;
    }
    handlers.onRecorded(base64, mimeType, blob);
  };
  reader.onerror = () => {
    handlers.onError('Could not read recorded audio.');
  };
  reader.readAsDataURL(blob);
}

function startWavWebAudioFallback(
  stream: MediaStream,
  handlers: {
    onRecorded: (audioBase64: string, mimeType: string, audioBlob: Blob) => void;
    onError: (message: string) => void;
  }
): AudioClipRecorderHandle | null {
  const Ctor = getAudioContextCtor();
  if (!Ctor) {
    stream.getTracks().forEach((track) => track.stop());
    handlers.onError('Audio recording is not supported in this browser.');
    return null;
  }

  const audioCtx = new Ctor();
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }

  const source = audioCtx.createMediaStreamSource(stream);
  const processor = audioCtx.createScriptProcessor(4096, 1, 1);
  const muteGain = audioCtx.createGain();
  muteGain.gain.value = 0;

  const pcmChunks: Float32Array[] = [];
  let finished = false;

  processor.onaudioprocess = (event) => {
    if (finished) return;
    const channelData = event.inputBuffer.getChannelData(0);
    pcmChunks.push(new Float32Array(channelData));
  };

  source.connect(processor);
  processor.connect(muteGain);
  muteGain.connect(audioCtx.destination);

  const cleanup = () => {
    try {
      processor.disconnect();
      source.disconnect();
      muteGain.disconnect();
    } catch {
      // Ignore disconnect errors
    }
    stream.getTracks().forEach((track) => track.stop());
    void audioCtx.close().catch(() => {});
  };

  return {
    stop: () => {
      if (finished) return;
      finished = true;
      const sampleRate = audioCtx.sampleRate || 16000;
      cleanup();
      const wavBlob = encodeWavMono16k(pcmChunks, sampleRate);
      readBlobAsBase64(wavBlob, 'audio/wav', handlers);
    },
    cancel: () => {
      if (finished) return;
      finished = true;
      cleanup();
    },
  };
}

export async function startAudioClipRecording(handlers: {
  onRecorded: (audioBase64: string, mimeType: string, audioBlob: Blob) => void;
  onError: (message: string) => void;
}): Promise<AudioClipRecorderHandle | null> {
  if (typeof window !== 'undefined' && !window.isSecureContext) {
    handlers.onError('Microphone access requires HTTPS or localhost.');
    return null;
  }

  if (!isAudioClipRecordingSupported()) {
    handlers.onError('Audio recording is not supported in this browser.');
    return null;
  }

  try {
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
    } catch (constraintErr) {
      const name = constraintErr instanceof Error ? constraintErr.name : '';
      if (
        name === 'NotAllowedError' ||
        name === 'PermissionDeniedError' ||
        name === 'SecurityError' ||
        name === 'NotFoundError' ||
        name === 'DevicesNotFoundError' ||
        name === 'NotReadableError' ||
        name === 'TrackStartError'
      ) {
        throw constraintErr;
      }
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    }

    if (typeof MediaRecorder === 'undefined') {
      return startWavWebAudioFallback(stream, handlers);
    }

    try {
      const preferredMime = selectPreferredAudioMimeType();
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      const chunks: BlobPart[] = [];
      let cancelled = false;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (cancelled) return;

        const mimeType = recorder.mimeType || preferredMime || 'audio/webm';
        const blob = new Blob(chunks, { type: mimeType });
        readBlobAsBase64(blob, mimeType, handlers);
      };

      recorder.onerror = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (!cancelled) {
          handlers.onError('Microphone recording failed. Please try again.');
        }
      };

      try {
        // Pass 250ms timeslice for reliable chunk flushing on Android Chrome/WebViews
        recorder.start(250);
      } catch {
        recorder.start();
      }

      return {
        stop: () => {
          if (recorder.state !== 'inactive') {
            recorder.stop();
          }
        },
        cancel: () => {
          cancelled = true;
          if (recorder.state !== 'inactive') {
            recorder.stop();
          } else {
            stream.getTracks().forEach((track) => track.stop());
          }
        },
      };
    } catch {
      // Fallback to Web Audio WAV recorder if MediaRecorder initialization fails
      return startWavWebAudioFallback(stream, handlers);
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    const name = err instanceof Error ? err.name : '';
    if (
      name === 'NotAllowedError' ||
      name === 'PermissionDeniedError' ||
      name === 'SecurityError' ||
      msg.toLowerCase().includes('permission') ||
      msg.toLowerCase().includes('denied')
    ) {
      handlers.onError('PERMISSION_DENIED');
    } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      handlers.onError(
        'No microphone was detected on this device. You can upload an audio clip or type your question.'
      );
    } else if (name === 'NotReadableError' || name === 'TrackStartError') {
      handlers.onError(
        'Your microphone is currently in use by another app or tab. Close the other app and try again.'
      );
    } else {
      handlers.onError('Could not access device microphone.');
    }
    return null;
  }
}
