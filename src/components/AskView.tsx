import { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Square,
  Send,
  BookOpen,
  AlertCircle,
  Languages,
  Plus,
  X,
  VolumeX,
  CheckCircle2,
  Info,
  Loader2,
  Pencil,
  Upload,
  WifiOff,
  Volume2,
  RotateCcw,
} from 'lucide-react';
import type { Language, SubjectId } from '../types/learning';
import { SUBJECTS, SUBJECT_MAP } from '../data/educationalData';
import { findOfflineAnswer } from '../data/offlineKnowledgeBase';
import { UI_STRINGS, t } from '../data/uiStrings';
import {
  resolveSpeechProfileForLanguage,
  type MotherTongueOption,
} from '../data/languagesConfig';
import {
  checkMicrophonePermission,
  createTribalAwareVoiceRecognizer,
  getTtsAvailability,
  isAudioClipRecordingSupported,
  isSpeechRecognitionSupported,
  playBase64Audio,
  preloadBrowserVoices,
  requestMicrophoneAccess,
  startAudioClipRecording,
  stopSpeaking,
  subscribeVoicesChanged,
  type AudioClipRecorderHandle,
  type MicPermissionState,
  type TribalVoiceRecognizerHandle,
} from '../utils/speech';
import { SpeakButton } from './SpeakButton';

interface AskViewProps {
  language: Language;
  selectedLangCode: string;
  availableLanguages: MotherTongueOption[];
  onSelectLanguageCode: (code: string) => void;
  onAddCustomLanguage: (name: string, nativeLabel: string, hint: string) => void;
  onRemoveCustomLanguage: (code: string) => void;
  activeSpeechId: string | null;
  setActiveSpeechId: (id: string | null) => void;
  onQuestionAsked: () => void;
  onAudioPlayed: () => void;
  onOpenSubject: (subject: SubjectId) => void;
  isOnline: boolean;
}

interface BridgeContent {
  question: string;
  answer: string;
  example: string;
}

interface VaaniResponseRecord {
  id: string;
  selectedLanguageCode: string;
  selectedLanguageName: string;
  isExperimental: boolean;
  isOfflineLibraryResponse?: boolean;
  ttsSupportedNatively: boolean;
  ttsLanguageCode?: string | null;
  generatedAudioBase64?: string | null;
  generatedAudioMimeType?: string | null;
  voiceOutputNote?: string;
  audioStatus?: string;
  transcribedFromVoice: boolean;
  detectedLanguage: string;
  understoodQuestion: string;
  questionMeaningInEnglish: string;
  answerInSelectedLanguage: string;
  villageExampleInSelectedLanguage: string;
  kannadaBridge: BridgeContent;
  englishBridge: BridgeContent;
  confidenceNote: string;
  suggestedSubjectId: SubjectId;
}

const MAX_RECORDING_SECONDS = 25;

const VALID_SUBJECT_IDS = new Set<SubjectId>([
  'science',
  'math',
  'english',
  'kannada',
  'social',
  'evs',
  'gk',
  'computer',
]);

function normalizeSubjectId(raw: string | undefined): SubjectId {
  if (raw && VALID_SUBJECT_IDS.has(raw as SubjectId)) {
    return raw as SubjectId;
  }
  return 'science';
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function AskView({
  language,
  selectedLangCode,
  availableLanguages,
  onSelectLanguageCode,
  onAddCustomLanguage,
  onRemoveCustomLanguage,
  activeSpeechId,
  setActiveSpeechId,
  onQuestionAsked,
  onAudioPlayed,
  onOpenSubject,
  isOnline,
}: AskViewProps) {
  const [otherLanguageInput, setOtherLanguageInput] = useState('');
  const [selectedAskSubject, setSelectedAskSubject] = useState<
    SubjectId | 'general'
  >('general');
  const [queryText, setQueryText] = useState('');
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  // Browser Web Speech Recognition state (English, Kannada, and experimental tribal phonetic fallback)
  const [isWebSpeechListening, setIsWebSpeechListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [activeSpeechLocale, setActiveSpeechLocale] = useState<string | null>(
    null
  );
  const [speechFallbackNote, setSpeechFallbackNote] = useState<string | null>(
    null
  );
  const recognizerRef = useRef<TribalVoiceRecognizerHandle | null>(null);

  // Microphone audio clip recording state (Santali, Gondi, Bhili, Other, & fallback browsers)
  const [isRecordingClip, setIsRecordingClip] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const clipRecorderRef = useRef<AudioClipRecorderHandle | null>(null);
  const recordingTimerRef = useRef<number | null>(null);

  // Permission, transcribing, voice-answering, loading & error state
  const [micPermission, setMicPermission] =
    useState<MicPermissionState>('prompt');
  const [isRequestingMic, setIsRequestingMic] = useState(false);
  const [voiceStage, setVoiceStage] = useState<
    'idle' | 'recording' | 'processing' | 'unclear'
  >('idle');
  const [unclearAudioMessage, setUnclearAudioMessage] = useState<string | null>(
    null
  );
  const [playbackHint, setPlaybackHint] = useState<string | null>(null);
  const [voiceCapturedNotice, setVoiceCapturedNotice] = useState(false);
  const [voiceCapturedSource, setVoiceCapturedSource] = useState<string | null>(
    null
  );
  const [offerBrowserDictationFallback, setOfferBrowserDictationFallback] =
    useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState<
    'thinking' | 'voice_answering' | 'transcribing'
  >('thinking');
  const [statusError, setStatusError] = useState<string | null>(null);
  const [voicesVersion, setVoicesVersion] = useState(0);

  // Answers history + optional translation toggle per answer
  const [history, setHistory] = useState<VaaniResponseRecord[]>([]);
  const [activeTranslation, setActiveTranslation] = useState<'kn' | 'en' | null>(
    null
  );

  // Add custom tribal language panel
  const [showAddLanguage, setShowAddLanguage] = useState(false);
  const [newLangName, setNewLangName] = useState('');
  const [newLangNative, setNewLangNative] = useState('');
  const [newLangHint, setNewLangHint] = useState('');

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const audioFileInputRef = useRef<HTMLInputElement | null>(null);
  const baseTextRef = useRef<string>('');
  const isStartingMicRef = useRef<boolean>(false);
  const originatedFromVoiceRef = useRef<boolean>(false);

  const selectedMotherTongue =
    availableLanguages.find((l) => l.code === selectedLangCode) ||
    availableLanguages[0];

  const isOtherSelected = Boolean(selectedMotherTongue.isOtherOption);
  const speechProfile = resolveSpeechProfileForLanguage(
    selectedMotherTongue,
    otherLanguageInput
  );
  const effectiveLanguageName = isOtherSelected
    ? otherLanguageInput.trim() || 'Other Tribal Language'
    : selectedMotherTongue.name.en;
  const effectiveLanguageDisplay = isOtherSelected
    ? otherLanguageInput.trim() || t(selectedMotherTongue.name, language)
    : t(selectedMotherTongue.name, language);

  const webSpeechApiAvailable = isSpeechRecognitionSupported();
  const audioRecordingAvailable = isAudioClipRecordingSupported();
  const isExperimentalLang = Boolean(selectedMotherTongue.isExperimental);

  const usesNativeWebSpeech =
    !isExperimentalLang &&
    selectedMotherTongue.browserSpeechSupported &&
    webSpeechApiAvailable;
  const usesDirectVoiceAsk = audioRecordingAvailable && isOnline;
  const usesExperimentalAudioAi =
    isExperimentalLang && audioRecordingAvailable && isOnline;
  const usesExperimentalBrowserSpeech =
    isOnline &&
    isExperimentalLang &&
    webSpeechApiAvailable &&
    !usesExperimentalAudioAi;
  const canTryBrowserSpeech =
    webSpeechApiAvailable &&
    (usesNativeWebSpeech || (isOnline && isExperimentalLang));
  const isAnyVoiceModeAvailable =
    usesDirectVoiceAsk ||
    usesNativeWebSpeech ||
    usesExperimentalBrowserSpeech;
  const isListeningOrRecording = isWebSpeechListening || isRecordingClip;

  // Keep voicesVersion referenced so reactive TTS checks stay current when OS voices load
  void voicesVersion;
  const ttsKn = getTtsAvailability('kn', isOnline, language);
  const ttsEn = getTtsAvailability('en', isOnline, language);
  const ttsSelected = getTtsAvailability(
    selectedMotherTongue.code,
    isOnline,
    language,
    effectiveLanguageName
  );

  const clearRecordingTimer = () => {
    if (recordingTimerRef.current !== null) {
      window.clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
  };

  useEffect(() => {
    preloadBrowserVoices();
    const unsubscribeVoices = subscribeVoicesChanged(() => {
      setVoicesVersion((v) => v + 1);
    });

    let active = true;
    let permStatus: PermissionStatus | null = null;

    void checkMicrophonePermission().then((state) => {
      if (active) setMicPermission(state);
    });

    if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'microphone' as PermissionName })
        .then((status) => {
          if (!active) return;
          permStatus = status;
          status.onchange = () => {
            if (
              active &&
              (status.state === 'granted' ||
                status.state === 'denied' ||
                status.state === 'prompt')
            ) {
              setMicPermission(status.state);
            }
          };
        })
        .catch(() => {
          // Ignore browsers that do not support permissions.query for microphone
        });
    }

    return () => {
      active = false;
      unsubscribeVoices();
      if (permStatus) permStatus.onchange = null;
      recognizerRef.current?.abort();
      clipRecorderRef.current?.cancel();
      clearRecordingTimer();
    };
  }, []);

  useEffect(() => {
    if (isWebSpeechListening) {
      recognizerRef.current?.abort();
      setIsWebSpeechListening(false);
      setInterimText('');
      setActiveSpeechLocale(null);
    }
    if (isRecordingClip) {
      clipRecorderRef.current?.cancel();
      clipRecorderRef.current = null;
      clearRecordingTimer();
      setIsRecordingClip(false);
      setRecordingSeconds(0);
    }
    setVoiceCapturedNotice(false);
    setVoiceCapturedSource(null);
    setSpeechFallbackNote(null);
    setOfferBrowserDictationFallback(false);
    setVoiceStage('idle');
    setUnclearAudioMessage(null);
    setPlaybackHint(null);
    originatedFromVoiceRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLangCode]);

  const resolveOfflineAnswer = (cleanText: string): boolean => {
    const match = findOfflineAnswer(
      cleanText,
      selectedAskSubject === 'general' ? undefined : selectedAskSubject
    );

    if (!match.matched || !match.entry) {
      setStatusError(
        language === 'kn'
          ? 'Internet is unavailable. This question requires online AI. (ಇಂಟರ್ನೆಟ್ ಲಭ್ಯವಿಲ್ಲ. ಈ ಪ್ರಶ್ನೆಗೆ ಆನ್‌ಲೈನ್ AI ಅಗತ್ಯವಿದೆ.)'
          : 'Internet is unavailable. This question requires online AI.'
      );
      return false;
    }

    const entry = match.entry;
    const isTribalSelected =
      selectedMotherTongue.code !== 'en' && selectedMotherTongue.code !== 'kn';
    const localTribalTranslation = isTribalSelected
      ? entry.translations?.[selectedMotherTongue.code]
      : undefined;

    if (localTribalTranslation) {
      const tribalTtsAvail = getTtsAvailability(
        selectedMotherTongue.code,
        false,
        language,
        effectiveLanguageName
      );
      const record: VaaniResponseRecord = {
        id: `vaani-offline-${Date.now()}`,
        selectedLanguageCode: selectedMotherTongue.code,
        selectedLanguageName: effectiveLanguageName,
        isExperimental: Boolean(selectedMotherTongue.isExperimental),
        isOfflineLibraryResponse: true,
        ttsSupportedNatively: tribalTtsAvail.available,
        ttsLanguageCode: selectedMotherTongue.code,
        transcribedFromVoice: false,
        detectedLanguage: `${effectiveLanguageDisplay} — Offline Library`,
        understoodQuestion: cleanText,
        questionMeaningInEnglish: entry.question.en,
        answerInSelectedLanguage: localTribalTranslation.answer,
        villageExampleInSelectedLanguage: localTribalTranslation.dailyExample,
        kannadaBridge: {
          question: entry.question.kn,
          answer: entry.answer.kn,
          example: entry.dailyExample.kn,
        },
        englishBridge: {
          question: entry.question.en,
          answer: entry.answer.en,
          example: entry.dailyExample.en,
        },
        voiceOutputNote: tribalTtsAvail.available
          ? undefined
          : tribalTtsAvail.reason,
        confidenceNote:
          language === 'kn'
            ? `ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದಿರುವುದರಿಂದ ಆನ್‌ಲೈನ್ AI ಬಳಸದೆ ಸ್ಥಳೀಯ ಆಫ್‌ಲೈನ್ ಶಾಲಾ ಗ್ರಂಥಾಲಯದಿಂದ ${effectiveLanguageDisplay} ಉತ್ತರವನ್ನು ತೋರಿಸಲಾಗಿದೆ.`
            : `Answered from the local ${effectiveLanguageName} offline school library (no online AI required).`,
        suggestedSubjectId: entry.subject,
      };

      setHistory((prev) => [record, ...prev]);
      setActiveTranslation(null);
      setQueryText('');
      setInterimText('');
      onQuestionAsked();
      return true;
    }

    const targetLang: Language =
      selectedMotherTongue.code === 'kn'
        ? 'kn'
        : selectedMotherTongue.code === 'en'
          ? 'en'
          : language;

    const record: VaaniResponseRecord = {
      id: `vaani-offline-${Date.now()}`,
      selectedLanguageCode: targetLang,
      selectedLanguageName: targetLang === 'kn' ? 'Kannada' : 'English',
      isExperimental: false,
      isOfflineLibraryResponse: true,
      ttsSupportedNatively: true,
      transcribedFromVoice: false,
      detectedLanguage:
        targetLang === 'kn'
          ? 'ಕನ್ನಡ — Offline Library'
          : 'English — Offline Library',
      understoodQuestion: cleanText,
      questionMeaningInEnglish: entry.question.en,
      answerInSelectedLanguage: entry.answer[targetLang],
      villageExampleInSelectedLanguage: entry.dailyExample[targetLang],
      kannadaBridge: {
        question: entry.question.kn,
        answer: entry.answer.kn,
        example: entry.dailyExample.kn,
      },
      englishBridge: {
        question: entry.question.en,
        answer: entry.answer.en,
        example: entry.dailyExample.en,
      },
      confidenceNote: isTribalSelected
        ? language === 'kn'
          ? `ಇಂಟರ್ನೆಟ್ ಲಭ್ಯವಿಲ್ಲದ ಕಾರಣ ${effectiveLanguageDisplay} AI ಅನುವಾದ ಸದ್ಯಕ್ಕೆ ಲಭ್ಯವಿಲ್ಲ. ಆಫ್‌ಲೈನ್ ಶಾಲಾ ಪಾಠಪುಸ್ತಕದಿಂದ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ವಿವರಣೆಯನ್ನು ತೋರಿಸಲಾಗಿದೆ.`
          : `Internet is unavailable for ${effectiveLanguageName} AI translation. Showing the matching explanation from the offline English & Kannada school library instead.`
        : language === 'kn'
          ? 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಆಫ್‌ಲೈನ್ ಶಾಲಾ ಪ್ರಶ್ನೋತ್ತರ ಪಾಠಪುಸ್ತಕದಿಂದ ಉತ್ತರವನ್ನು ತೋರಿಸಲಾಗಿದೆ (AI ಅಲ್ಲ).'
          : 'Answered from the offline school Q&A library (no online AI required).',
      suggestedSubjectId: entry.subject,
    };

    setHistory((prev) => [record, ...prev]);
    setActiveTranslation(null);
    setQueryText('');
    setInterimText('');
    onQuestionAsked();
    return true;
  };

  const callAskVaaniApi = async (payload: {
    questionText?: string;
    audioBase64?: string;
    audioMimeType?: string;
    fromVoice?: boolean;
  }) => {
    const cleanText = (payload.questionText || '').trim();
    if (!cleanText && !payload.audioBase64) return;

    const wasFromVoice = Boolean(payload.audioBase64 || payload.fromVoice);
    originatedFromVoiceRef.current = false;
    setVoiceCapturedNotice(false);
    setVoiceCapturedSource(null);
    setOfferBrowserDictationFallback(false);
    setUnclearAudioMessage(null);
    setPlaybackHint(null);
    setStatusError(null);

    // Offline Mode: use local knowledge base directly instead of attempting online AI
    if (!isOnline) {
      if (payload.audioBase64) {
        setStatusError(
          language === 'kn'
            ? 'ಇಂಟರ್ನೆಟ್ ಲಭ್ಯವಿಲ್ಲ. ಧ್ವನಿ ಲಿಪ್ಯಂತರಕ್ಕೆ ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ — ದಯವಿಟ್ಟು ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.'
            : 'Internet is unavailable. Voice clip transcription requires online AI — please type your question above.'
        );
        return;
      }
      resolveOfflineAnswer(cleanText);
      return;
    }

    setPendingQuestion(cleanText || null);
    setIsLoading(true);
    setLoadingStage(payload.audioBase64 ? 'transcribing' : 'thinking');

    try {
      const resp = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: cleanText || undefined,
          questionText: cleanText || undefined,
          language: selectedMotherTongue.code,
          subject:
            selectedAskSubject === 'general' ? undefined : selectedAskSubject,
          audioBase64: payload.audioBase64,
          audioMimeType: payload.audioMimeType,
          selectedLanguageCode: selectedMotherTongue.code,
          selectedLanguageName: effectiveLanguageName,
          selectedLanguageHint: selectedMotherTongue.scriptHint.en,
        }),
      });

      const data = (await resp.json().catch(() => ({}))) as Record<
        string,
        unknown
      >;

      if (!resp.ok || !data.ok) {
        const msg =
          typeof data.message === 'string'
            ? data.message
            : language === 'kn'
              ? 'AI ಸಹಾಯಕ ಸದ್ಯಕ್ಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಆಫ್‌ಲೈನ್ ಪಾಠಗಳನ್ನು ನೋಡಿ.'
              : 'The AI teacher is temporarily unavailable. Please try again in a moment or open the offline lessons below.';
        setStatusError(msg);
        return;
      }

      const record: VaaniResponseRecord = {
        id: `vaani-${Date.now()}`,
        selectedLanguageCode: selectedMotherTongue.code,
        selectedLanguageName: effectiveLanguageName,
        isExperimental: Boolean(selectedMotherTongue.isExperimental),
        ttsSupportedNatively:
          selectedMotherTongue.capabilities.ttsOutput === 'native',
        transcribedFromVoice: wasFromVoice,
        detectedLanguage:
          typeof data.detectedLanguage === 'string'
            ? data.detectedLanguage
            : effectiveLanguageName,
        understoodQuestion:
          typeof data.transcribedInput === 'string' &&
          data.transcribedInput.trim()
            ? data.transcribedInput.trim()
            : typeof data.understoodQuestion === 'string' &&
                data.understoodQuestion.trim()
              ? data.understoodQuestion.trim()
              : cleanText,
        questionMeaningInEnglish:
          typeof data.questionMeaningInEnglish === 'string'
            ? data.questionMeaningInEnglish
            : '',
        answerInSelectedLanguage:
          typeof data.answerInSelectedLanguage === 'string'
            ? data.answerInSelectedLanguage
            : '',
        villageExampleInSelectedLanguage:
          typeof data.villageExampleInSelectedLanguage === 'string'
            ? data.villageExampleInSelectedLanguage
            : '',
        kannadaBridge: (data.kannadaBridge as BridgeContent) || {
          question: '',
          answer: '',
          example: '',
        },
        englishBridge: (data.englishBridge as BridgeContent) || {
          question: '',
          answer: '',
          example: '',
        },
        confidenceNote:
          typeof data.confidenceNote === 'string' && data.confidenceNote.trim()
            ? data.confidenceNote.trim()
            : data.answeredInSelectedLanguage === false
              ? language === 'kn'
                ? `${effectiveLanguageDisplay} ನೇರ ವಿವರಣೆಗೆ ಬೆಂಬಲ ಸೀಮಿತವಾಗಿರುವುದರಿಂದ ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳ ಉತ್ತರವನ್ನು ನೀಡಲಾಗಿದೆ.`
                : `Direct explanation in ${effectiveLanguageDisplay} is limited, so a clear classroom fallback answer is shown below.`
              : '',
        suggestedSubjectId: normalizeSubjectId(
          typeof data.suggestedSubjectId === 'string'
            ? data.suggestedSubjectId
            : undefined
        ),
      };

      setHistory((prev) => [record, ...prev]);
      setActiveTranslation(null);
      setQueryText('');
      setInterimText('');
      onQuestionAsked();
    } catch {
      if (cleanText) {
        resolveOfflineAnswer(cleanText);
      } else {
        setStatusError(
          language === 'kn'
            ? 'ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
            : 'Internet is unavailable. This question requires online AI.'
        );
      }
    } finally {
      setIsLoading(false);
      setPendingQuestion(null);
    }
  };

  const playGeneratedResponseAudio = async (
    recordId: string,
    audioBase64: string,
    audioMimeType: string
  ) => {
    setPlaybackHint(null);
    let playbackStarted = false;
    await playBase64Audio(audioBase64, audioMimeType || 'audio/wav', {
      onStart: () => {
        playbackStarted = true;
        setActiveSpeechId(recordId);
        onAudioPlayed();
      },
      onEnd: () => {
        setActiveSpeechId(null);
      },
      onError: (reason) => {
        setActiveSpeechId(null);
        if (!playbackStarted) {
          setPlaybackHint(
            reason ||
              (language === 'kn'
                ? 'ಉತ್ತರದ ಧ್ವನಿ ಕೇಳಲು ಕೆಳಗಿನ "Play Answer Audio" ಬಟನ್ ಒತ್ತಿ.'
                : 'Tap Play Answer Audio below to listen.')
          );
        }
      },
    });
  };

  const submitVoiceAskAudio = async (
    audioBlob: Blob,
    audioMimeType: string
  ) => {
    if (!isOnline) {
      setVoiceStage('idle');
      setStatusError(
        language === 'kn'
          ? 'ಇಂಟರ್ನೆಟ್ ಲಭ್ಯವಿಲ್ಲ. ಧ್ವನಿ ಪ್ರಶ್ನೆಗೆ ಆನ್‌ಲೈನ್ AI ಅಗತ್ಯವಿದೆ — ದಯವಿಟ್ಟು ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.'
          : 'Internet is unavailable. Voice questions require online AI — please type your question above to use the offline school library.'
      );
      window.setTimeout(() => inputRef.current?.focus(), 40);
      return;
    }

    setVoiceStage('processing');
    setUnclearAudioMessage(null);
    setPlaybackHint(null);
    setStatusError(null);
    setOfferBrowserDictationFallback(false);
    setVoiceCapturedNotice(false);
    setVoiceCapturedSource(null);
    setPendingQuestion(null);
    setIsLoading(true);
    setLoadingStage('voice_answering');

    try {
      const ext = audioMimeType.includes('mp4')
        ? 'm4a'
        : audioMimeType.includes('ogg')
          ? 'ogg'
          : audioMimeType.includes('mpeg')
            ? 'mp3'
            : audioMimeType.includes('wav')
              ? 'wav'
              : 'webm';

      const formData = new FormData();
      formData.append('audio', audioBlob, `voice-question.${ext}`);
      formData.append('selectedLanguageCode', selectedMotherTongue.code);
      formData.append('selectedLanguageName', effectiveLanguageName);
      formData.append('selectedLanguageHint', selectedMotherTongue.scriptHint.en);
      if (selectedAskSubject !== 'general') {
        formData.append('subject', selectedAskSubject);
      }
      formData.append('generateAudio', 'true');

      const resp = await fetch('/api/voice-ask', {
        method: 'POST',
        body: formData,
      });

      const data = (await resp.json().catch(() => ({}))) as Record<
        string,
        unknown
      >;

      if (
        resp.status === 422 ||
        data.audioStatus === 'unclear_audio' ||
        data.error === 'UNCLEAR_AUDIO'
      ) {
        setVoiceStage('unclear');
        setUnclearAudioMessage(
          typeof data.message === 'string' && data.message.trim()
            ? data.message.trim()
            : language === 'kn'
              ? 'ಧ್ವನಿ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೈಕ್ ಹತ್ತಿರ ಹಿಡಿದು ಮತ್ತೆ ಮಾತನಾಡಿ.'
              : 'Could not hear your question clearly. Please tap Retry and speak closer to the microphone.'
        );
        return;
      }

      if (!resp.ok || !data.ok) {
        setVoiceStage('idle');
        setOfferBrowserDictationFallback(webSpeechApiAvailable);
        setStatusError(
          typeof data.message === 'string' && data.message.trim()
            ? data.message.trim()
            : language === 'kn'
              ? 'ಧ್ವನಿ ಪ್ರಶ್ನೆಯನ್ನು ಸಂಸ್ಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.'
              : 'Could not process your voice recording right now. Please try speaking again or type your question.'
        );
        return;
      }

      const generatedAudioBase64 =
        typeof data.generatedAudioBase64 === 'string' &&
        data.generatedAudioBase64.trim()
          ? data.generatedAudioBase64.trim()
          : null;
      const generatedAudioMimeType =
        typeof data.generatedAudioMimeType === 'string' &&
        data.generatedAudioMimeType.trim()
          ? data.generatedAudioMimeType.trim()
          : 'audio/wav';
      const ttsLanguageCode =
        data.ttsLanguageCode === 'kn' || data.ttsLanguageCode === 'en'
          ? data.ttsLanguageCode
          : null;

      const understoodQuestion =
        typeof data.understoodQuestion === 'string' &&
        data.understoodQuestion.trim()
          ? data.understoodQuestion.trim()
          : typeof data.transcribedInput === 'string'
            ? data.transcribedInput.trim()
            : '';

      const record: VaaniResponseRecord = {
        id: `vaani-voice-${Date.now()}`,
        selectedLanguageCode: selectedMotherTongue.code,
        selectedLanguageName: effectiveLanguageName,
        isExperimental: Boolean(selectedMotherTongue.isExperimental),
        ttsSupportedNatively: Boolean(data.ttsSupported),
        ttsLanguageCode,
        generatedAudioBase64,
        generatedAudioMimeType,
        voiceOutputNote:
          typeof data.voiceOutputNote === 'string' ? data.voiceOutputNote : '',
        audioStatus:
          typeof data.audioStatus === 'string' ? data.audioStatus : 'understood',
        transcribedFromVoice: true,
        detectedLanguage:
          typeof data.detectedLanguage === 'string' && data.detectedLanguage.trim()
            ? data.detectedLanguage.trim()
            : effectiveLanguageName,
        understoodQuestion,
        questionMeaningInEnglish:
          typeof data.questionMeaningInEnglish === 'string'
            ? data.questionMeaningInEnglish
            : '',
        answerInSelectedLanguage:
          typeof data.answerInSelectedLanguage === 'string'
            ? data.answerInSelectedLanguage
            : '',
        villageExampleInSelectedLanguage:
          typeof data.villageExampleInSelectedLanguage === 'string'
            ? data.villageExampleInSelectedLanguage
            : '',
        kannadaBridge: (data.kannadaBridge as BridgeContent) || {
          question: '',
          answer: '',
          example: '',
        },
        englishBridge: (data.englishBridge as BridgeContent) || {
          question: '',
          answer: '',
          example: '',
        },
        confidenceNote:
          typeof data.confidenceNote === 'string' && data.confidenceNote.trim()
            ? data.confidenceNote.trim()
            : data.answeredInSelectedLanguage === false
              ? language === 'kn'
                ? `${effectiveLanguageDisplay} ನೇರ ವಿವರಣೆಗೆ ಬೆಂಬಲ ಸೀಮಿತವಾಗಿರುವುದರಿಂದ ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳ ಉತ್ತರವನ್ನು ನೀಡಲಾಗಿದೆ.`
                : `Direct explanation in ${effectiveLanguageDisplay} is limited, so a clear fallback answer is shown below.`
              : '',
        suggestedSubjectId: normalizeSubjectId(
          typeof data.suggestedSubjectId === 'string'
            ? data.suggestedSubjectId
            : undefined
        ),
      };

      setHistory((prev) => [record, ...prev]);
      setActiveTranslation(null);
      setQueryText('');
      setInterimText('');
      setVoiceStage('idle');
      onQuestionAsked();

      if (generatedAudioBase64) {
        void playGeneratedResponseAudio(
          record.id,
          generatedAudioBase64,
          generatedAudioMimeType
        );
      }
    } catch {
      setVoiceStage('idle');
      setStatusError(
        language === 'kn'
          ? 'ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
          : 'Could not reach the voice AI server. Please check your internet and try again.'
      );
    } finally {
      setIsLoading(false);
      setPendingQuestion(null);
    }
  };

  const stopClipRecordingAndSubmit = () => {
    clearRecordingTimer();
    setIsRecordingClip(false);
    setRecordingSeconds(0);
    setVoiceStage('processing');
    clipRecorderRef.current?.stop();
    clipRecorderRef.current = null;
  };

  const cancelClipRecording = () => {
    clearRecordingTimer();
    setIsRecordingClip(false);
    setRecordingSeconds(0);
    setVoiceStage('idle');
    clipRecorderRef.current?.cancel();
    clipRecorderRef.current = null;
  };

  const handleRequestMicrophoneAccess = async () => {
    setStatusError(null);
    setUnclearAudioMessage(null);
    setIsRequestingMic(true);
    try {
      const result = await requestMicrophoneAccess();
      setMicPermission(result.state);
      if (!result.granted && result.errorMessage) {
        setStatusError(result.errorMessage);
      }
    } finally {
      setIsRequestingMic(false);
    }
  };

  const beginVoiceAskRecording = async () => {
    if (isRecordingClip) {
      stopClipRecordingAndSubmit();
      return;
    }
    if (isStartingMicRef.current || isLoading) return;
    isStartingMicRef.current = true;

    try {
      stopSpeaking();
      setActiveSpeechId(null);
      baseTextRef.current = queryText.trim();
      setVoiceCapturedNotice(false);
      setVoiceCapturedSource(null);
      setOfferBrowserDictationFallback(false);
      setUnclearAudioMessage(null);
      setPlaybackHint(null);
      setStatusError(null);

      const handle = await startAudioClipRecording({
        onRecorded: (_audioBase64, audioMimeType, audioBlob) => {
          void submitVoiceAskAudio(audioBlob, audioMimeType);
        },
        onError: (errMsg) => {
          clearRecordingTimer();
          setIsRecordingClip(false);
          setRecordingSeconds(0);
          clipRecorderRef.current = null;
          if (errMsg === 'PERMISSION_DENIED') {
            setVoiceStage('idle');
            setMicPermission('denied');
            setStatusError(t(UI_STRINGS.ask.micPermissionDenied, language));
          } else if (errMsg === 'RECORDING_TOO_SHORT') {
            setVoiceStage('unclear');
            setUnclearAudioMessage(
              language === 'kn'
                ? 'ರೆಕಾರ್ಡಿಂಗ್ ತುಂಬಾ ಚಿಕ್ಕದಾಗಿತ್ತು. ದಯವಿಟ್ಟು Retry ಒತ್ತಿ ಸ್ವಲ್ಪ ಹೊತ್ತು ಮಾತನಾಡಿ.'
                : 'The recording was too short or silent. Tap Retry Voice Question and hold for 1–2 seconds while speaking.'
            );
          } else {
            setVoiceStage('idle');
            setStatusError(errMsg);
          }
        },
      });

      if (!handle) {
        setVoiceStage('idle');
        return;
      }

      setMicPermission('granted');
      clipRecorderRef.current = handle;
      setIsRecordingClip(true);
      setVoiceStage('recording');
      setRecordingSeconds(0);
      clearRecordingTimer();

      recordingTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } finally {
      isStartingMicRef.current = false;
    }
  };

  const startBrowserSpeechRecognition = async (
    allowAudioClipFallback: boolean
  ) => {
    if (isWebSpeechListening) {
      recognizerRef.current?.stop();
      setIsWebSpeechListening(false);
      setActiveSpeechLocale(null);
      return;
    }

    if (!webSpeechApiAvailable) {
      if (allowAudioClipFallback && audioRecordingAvailable && isOnline) {
        await beginVoiceAskRecording();
      } else {
        setStatusError(
          language === 'kn'
            ? `ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ${effectiveLanguageDisplay} ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.`
            : `Speech recognition is not supported in this browser for ${effectiveLanguageDisplay}. Please type your question in the box above.`
        );
        window.setTimeout(() => inputRef.current?.focus(), 40);
      }
      return;
    }

    baseTextRef.current = queryText.trim();
    setInterimText('');
    setVoiceCapturedNotice(false);
    setVoiceCapturedSource(null);
    setSpeechFallbackNote(null);
    setOfferBrowserDictationFallback(false);
    setUnclearAudioMessage(null);
    setStatusError(null);

    const handle = createTribalAwareVoiceRecognizer({
      primaryLocale: speechProfile.primaryLocale,
      fallbackLocales: speechProfile.fallbackLocales,
      onStart: (locale, isFallback) => {
        setMicPermission('granted');
        setIsWebSpeechListening(true);
        setActiveSpeechLocale(locale);
        if (isFallback || isExperimentalLang) {
          setSpeechFallbackNote(
            isFallback
              ? language === 'kn'
                ? `${effectiveLanguageDisplay} (${speechProfile.primaryLocale}) ನೇರ ಧ್ವನಿ ಈ ಸಾಧನದಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ — ಪ್ರಾಯೋಗಿಕ ${locale} ಧ್ವನಿ ಫಾಲ್‌ಬ್ಯಾಕ್ ಬಳಸಲಾಗುತ್ತಿದೆ.`
                : `Browser speech for ${effectiveLanguageDisplay} (${speechProfile.primaryLocale}) is unavailable on this device — using experimental fallback (${locale}).`
              : language === 'kn'
                ? `${effectiveLanguageDisplay} (${locale}) ಪ್ರಾಯೋಗಿಕ ಧ್ವನಿ ಆಲಿಸುವಿಕೆ — ಮಾತನಾಡಿದ ನಂತರ ತಪ್ಪುಗಳಿದ್ದರೆ ಪಠ್ಯವನ್ನು ತಿದ್ದಿ.`
                : `Listening with experimental speech language ${locale} for ${effectiveLanguageDisplay}. Review and edit the recognized text afterward.`
          );
        }
      },
      onFallbackLocale: (usedLocale, failedLocale) => {
        setActiveSpeechLocale(usedLocale);
        setSpeechFallbackNote(
          language === 'kn'
            ? `${effectiveLanguageDisplay} (${failedLocale}) ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ — ಪ್ರಾಯೋಗಿಕ ಫಾಲ್‌ಬ್ಯಾಕ್ ${usedLocale} ಬಳಸಲಾಗುತ್ತಿದೆ.`
            : `${effectiveLanguageDisplay} (${failedLocale}) is not natively supported by this browser — switched to experimental fallback (${usedLocale}).`
        );
      },
      onInterim: (text, locale) => {
        setMicPermission('granted');
        setActiveSpeechLocale(locale);
        setInterimText(text);
      },
      onFinal: (finalTranscript, locale, usedFallback) => {
        setMicPermission('granted');
        setInterimText('');
        setActiveSpeechLocale(null);
        const clean = finalTranscript.trim();
        if (clean) {
          const combined = [baseTextRef.current, clean]
            .filter(Boolean)
            .join(' ');
          originatedFromVoiceRef.current = true;
          setQueryText(combined);
          setVoiceCapturedNotice(true);
          setVoiceCapturedSource(
            isExperimentalLang || usedFallback
              ? `${locale}${usedFallback ? ' experimental fallback' : ' experimental'}`
              : locale
          );
          window.setTimeout(() => {
            inputRef.current?.focus();
          }, 40);
        }
      },
      onError: (code, failedLocale) => {
        setIsWebSpeechListening(false);
        setInterimText('');
        setActiveSpeechLocale(null);

        if (code === 'not-allowed') {
          setMicPermission('denied');
          setStatusError(t(UI_STRINGS.ask.micPermissionDenied, language));
          return;
        }
        if (code === 'audio-capture') {
          setStatusError(
            language === 'kn'
              ? 'ಮೈಕ್ರೊಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ ಅಥವಾ ಬೇರೆ ಆ್ಯಪ್ ಬಳಸುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.'
              : 'No working microphone was detected or it is busy in another app. You can type your question in the box above.'
          );
          window.setTimeout(() => inputRef.current?.focus(), 40);
          return;
        }
        if (code === 'no-speech') {
          setStatusError(
            language === 'kn'
              ? 'ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಮಾತನಾಡಿ ಅಥವಾ ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.'
              : 'No speech was heard. Tap Speak again and speak clearly, or type your question in the box above.'
          );
          return;
        }
        if (
          allowAudioClipFallback &&
          (code === 'service-not-allowed' ||
            code === 'network' ||
            code === 'language-not-supported') &&
          audioRecordingAvailable &&
          isOnline
        ) {
          void beginVoiceAskRecording();
          return;
        }
        if (code === 'network' && !isOnline) {
          setStatusError(
            language === 'kn'
              ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.'
              : 'Browser speech recognition requires internet on this device. Please type your question in the text box above.'
          );
          window.setTimeout(() => inputRef.current?.focus(), 40);
          return;
        }
        if (code === 'language-not-supported' || code === 'service-not-allowed') {
          setStatusError(
            language === 'kn'
              ? `ಈ ಸಾಧನದಲ್ಲಿ ${effectiveLanguageDisplay} (${failedLocale}) ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.`
              : `Speech recognition is not supported for ${effectiveLanguageDisplay} (${failedLocale}) on this browser/device. Please type your question in the box above.`
          );
          window.setTimeout(() => inputRef.current?.focus(), 40);
          return;
        }
        if (code !== 'aborted') {
          setStatusError(
            language === 'kn'
              ? 'ಧ್ವನಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.'
              : 'Speech recognition could not capture your voice. Please try again or type your question in the box above.'
          );
          window.setTimeout(() => inputRef.current?.focus(), 40);
        }
      },
      onEnd: () => {
        setIsWebSpeechListening(false);
        setInterimText('');
        setActiveSpeechLocale(null);
      },
    });

    if (!handle) {
      if (allowAudioClipFallback && audioRecordingAvailable && isOnline) {
        await beginVoiceAskRecording();
      } else {
        setStatusError(t(UI_STRINGS.ask.micUnavailable, language));
        window.setTimeout(() => inputRef.current?.focus(), 40);
      }
      return;
    }

    recognizerRef.current = handle;
    setActiveSpeechLocale(handle.getActiveLocale());
    setIsWebSpeechListening(true);
  };

  const handleToggleVoiceInput = async () => {
    setStatusError(null);
    setUnclearAudioMessage(null);

    if (isRecordingClip) {
      stopClipRecordingAndSubmit();
      return;
    }

    if (isWebSpeechListening) {
      recognizerRef.current?.stop();
      setIsWebSpeechListening(false);
      setActiveSpeechLocale(null);
      return;
    }

    if (!isOnline) {
      if (!isExperimentalLang && selectedMotherTongue.browserSpeechSupported && webSpeechApiAvailable) {
        await startBrowserSpeechRecognition(false);
        return;
      }
      setStatusError(
        language === 'kn'
          ? `ಇಂಟರ್ನೆಟ್ ಲಭ್ಯವಿಲ್ಲ. ${effectiveLanguageDisplay} ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಗೆ ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ — ದಯವಿಟ್ಟು ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.`
          : `Internet is unavailable. Tribal-language speech recognition requires internet — please type your ${effectiveLanguageDisplay} question in the box above.`
      );
      window.setTimeout(() => inputRef.current?.focus(), 40);
      return;
    }

    if (!isAnyVoiceModeAvailable) {
      setStatusError(t(UI_STRINGS.ask.micUnavailable, language));
      window.setTimeout(() => inputRef.current?.focus(), 40);
      return;
    }

    if (usesDirectVoiceAsk) {
      await beginVoiceAskRecording();
      return;
    }

    if (canTryBrowserSpeech) {
      await startBrowserSpeechRecognition(false);
    }
  };

  useEffect(() => {
    if (isRecordingClip && recordingSeconds >= MAX_RECORDING_SECONDS) {
      stopClipRecordingAndSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRecordingClip, recordingSeconds]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryText.trim() || isLoading || isRecordingClip) {
      return;
    }
    void callAskVaaniApi({
      questionText: queryText,
      fromVoice: originatedFromVoiceRef.current,
    });
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (queryText.trim() && !isLoading && !isRecordingClip) {
        void callAskVaaniApi({
          questionText: queryText,
          fromVoice: originatedFromVoiceRef.current,
        });
      }
    }
  };

  const handleAddCustomLanguage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLangName.trim()) return;
    onAddCustomLanguage(newLangName, newLangNative, newLangHint);
    setNewLangName('');
    setNewLangNative('');
    setNewLangHint('');
    setShowAddLanguage(false);
  };

  const handleAudioFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > 6 * 1024 * 1024) {
      setStatusError(
        language === 'kn'
          ? 'ಆಡಿಯೋ ಫೈಲ್ 6 MB ಗಿಂತ ಚಿಕ್ಕದಾಗಿರಬೇಕು.'
          : 'Audio file must be smaller than 6 MB.'
      );
      return;
    }

    void submitVoiceAskAudio(file, file.type || 'audio/wav');
  };

  const handleEditQuestion = (text: string) => {
    setQueryText(text);
    inputRef.current?.focus();
    inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const latest = history[0] || null;

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          {language === 'kn'
            ? 'ವಾಣಿಯನ್ನು ಪ್ರಶ್ನೆ ಕೇಳಿ'
            : 'Ask Vaani Your Question'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1">
          {language === 'kn'
            ? 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆರಿಸಿ, ಕೆಳಗೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ ಕಳುಹಿಸಿ.'
            : 'Pick your language and type or speak your school question below.'}
        </p>
      </div>

      {/* Main Question Box & Compact Language Selector (Above the Fold on Mobile & Desktop) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5">
        {/* Compact Language Row */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-slate-900">
              {language === 'kn' ? 'ಭಾಷೆ ಆರಿಸಿ:' : 'Answer Language:'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {isRecordingClip ? (
                <span className="text-xs sm:text-sm font-semibold text-rose-700 tabular-nums">
                  {language === 'kn' ? 'ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ' : 'Recording'}{' '}
                  {formatSeconds(recordingSeconds)} /{' '}
                  {formatSeconds(MAX_RECORDING_SECONDS)}
                </span>
              ) : isAnyVoiceModeAvailable && micPermission === 'granted' ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'kn' ? 'ಮೈಕ್ ಸಿದ್ಧವಾಗಿದೆ' : 'Mic Ready'}
                  </span>
                </span>
              ) : isAnyVoiceModeAvailable ? (
                <button
                  type="button"
                  disabled={isRequestingMic}
                  onClick={() => void handleRequestMicrophoneAccess()}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-xl bg-teal-50 border border-teal-300 text-teal-900 hover:bg-teal-100 text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  <Mic className="w-3.5 h-3.5 shrink-0 text-teal-700" aria-hidden="true" />
                  <span>
                    {isRequestingMic
                      ? language === 'kn'
                        ? 'ಅನುಮತಿ ಕೇಳುತ್ತಿದೆ...'
                        : 'Requesting...'
                      : micPermission === 'denied'
                        ? language === 'kn'
                          ? 'ಮೈಕ್ ಅನುಮತಿ ಪರಿಶೀಲಿಸಿ'
                          : 'Retry Mic Access'
                        : language === 'kn'
                          ? 'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಸಿ'
                          : 'Allow Microphone'}
                  </span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => setShowAddLanguage((v) => !v)}
                className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-teal-50 hover:border-teal-300 text-xs font-semibold text-slate-800 cursor-pointer"
              >
                {showAddLanguage ? (
                  <>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{language === 'kn' ? 'ಮುಚ್ಚಿ' : 'Close'}</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {language === 'kn' ? 'ಭಾಷೆ ಸೇರಿಸಿ' : 'Add Language'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            role="radiogroup"
            aria-label="Select question language"
            className="flex flex-wrap gap-2"
          >
            {availableLanguages.map((langOpt) => {
              const active = langOpt.code === selectedMotherTongue.code;
              return (
                <div key={langOpt.code} className="inline-flex items-center">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      onSelectLanguageCode(langOpt.code);
                      setStatusError(null);
                    }}
                    className={`min-h-[42px] px-3.5 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-teal-400 hover:bg-teal-50/50'
                    }`}
                  >
                    {langOpt.nativeLabel}
                  </button>
                  {langOpt.isCustom ? (
                    <button
                      type="button"
                      onClick={() => onRemoveCustomLanguage(langOpt.code)}
                      aria-label={`Remove ${langOpt.name.en}`}
                      className="ml-1 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Input for "Other Tribal Language" */}
        {isOtherSelected ? (
          <div className="bg-teal-50/60 border border-teal-200 rounded-xl p-3.5 space-y-1.5">
            <label
              htmlFor="other-tribal-language-name"
              className="block text-xs sm:text-sm font-semibold text-teal-950"
            >
              {language === 'kn'
                ? 'ನಿಮ್ಮ ಬುಡಕಟ್ಟು ಭಾಷೆಯ ಹೆಸರು (ಐಚ್ಛಿಕ — ಅಥವಾ ನೇರವಾಗಿ ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ):'
                : 'Your tribal language name (optional — or tap Speak directly):'}
            </label>
            <input
              id="other-tribal-language-name"
              type="text"
              value={otherLanguageInput}
              onChange={(e) => setOtherLanguageInput(e.target.value)}
              placeholder={
                language === 'kn'
                  ? 'ಉದಾ: ಸೋಲಿಗ, ಕುರುಖ್, ಕೊಡವ, ತುಳು...'
                  : 'e.g. Soliga, Kurukh, Kodava, Tulu, Mundari...'
              }
              className="w-full sm:max-w-md min-h-[44px] px-3.5 py-2 rounded-xl border border-teal-300 bg-white text-slate-900 text-sm focus:border-teal-700 focus:outline-none"
            />
          </div>
        ) : null}

        {/* Add Custom Language Form */}
        {showAddLanguage ? (
          <form
            onSubmit={handleAddCustomLanguage}
            className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
          >
            <p className="text-xs sm:text-sm font-semibold text-slate-800">
              {language === 'kn'
                ? 'ಹೊಸ ಬುಡಕಟ್ಟು ಭಾಷೆಯನ್ನು ಪಟ್ಟಿಯಲ್ಲಿ ಉಳಿಸಿ:'
                : 'Save a new tribal language to the selector list:'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                required
                value={newLangName}
                onChange={(e) => setNewLangName(e.target.value)}
                placeholder="Language name (e.g. Soliga)"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
              />
              <input
                type="text"
                value={newLangNative}
                onChange={(e) => setNewLangNative(e.target.value)}
                placeholder="Local script label (optional)"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
              />
              <input
                type="text"
                value={newLangHint}
                onChange={(e) => setNewLangHint(e.target.value)}
                placeholder="Script / region note (optional)"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 cursor-pointer"
            >
              {language === 'kn' ? 'ಭಾಷೆ ಉಳಿಸಿ' : 'Save Language'}
            </button>
          </form>
        ) : null}

        {/* Question Form: Large Text Box + Microphone + Send Button */}
        <form onSubmit={handleFormSubmit} className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="ask-question-input"
              className="block text-sm font-semibold text-slate-900"
            >
              {language === 'kn'
                ? `${effectiveLanguageDisplay} ಭಾಷೆಯಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆ:`
                : `Your Question (${effectiveLanguageDisplay}):`}
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="ask-subject-select" className="sr-only">
                {language === 'kn' ? 'ವಿಷಯ ಆರಿಸಿ' : 'Select Subject'}
              </label>
              <select
                id="ask-subject-select"
                value={selectedAskSubject}
                onChange={(e) =>
                  setSelectedAskSubject(e.target.value as SubjectId | 'general')
                }
                disabled={isLoading}
                className="min-h-[36px] px-3 py-1 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-medium text-slate-800 focus:border-teal-700 focus:outline-none cursor-pointer"
              >
                <option value="general">
                  {language === 'kn'
                    ? 'ವಿಷಯ: ಸ್ವಯಂ ಗುರುತಿಸಿ'
                    : 'Subject: Auto-detect'}
                </option>
                {SUBJECTS.map((subj) => (
                  <option key={subj.id} value={subj.id}>
                    {t(subj.name, language)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {isWebSpeechListening ? (
            <div
              role="status"
              aria-live="polite"
              className="space-y-1.5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-xs sm:text-sm font-semibold text-rose-800">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {language === 'kn'
                    ? `${effectiveLanguageDisplay} (${activeSpeechLocale || speechProfile.primaryLocale})${isExperimentalLang ? ' ಪ್ರಾಯೋಗಿಕ' : ''} ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ`
                    : `Listening in ${effectiveLanguageDisplay} (${activeSpeechLocale || speechProfile.primaryLocale})${isExperimentalLang ? ' · Experimental' : ''}... Speak now`}
                </span>
              </div>
              {speechFallbackNote ? (
                <p className="text-xs text-amber-800 px-1">{speechFallbackNote}</p>
              ) : null}
            </div>
          ) : isRecordingClip ? (
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-xs sm:text-sm font-semibold text-rose-800 tabular-nums"
            >
              <span
                className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse shrink-0"
                aria-hidden="true"
              />
              <span>
                {language === 'kn'
                  ? `ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ... ${formatSeconds(recordingSeconds)} / ${formatSeconds(MAX_RECORDING_SECONDS)} — ಮುಗಿದ ನಂತರ ನಿಲ್ಲಿಸಿ`
                  : `Recording ${effectiveLanguageDisplay}${isExperimentalLang ? ' (Experimental)' : ''}... ${formatSeconds(recordingSeconds)} / ${formatSeconds(MAX_RECORDING_SECONDS)} — tap Stop & Send Voice`}
              </span>
            </div>
          ) : voiceStage === 'processing' || (isLoading && loadingStage === 'voice_answering') ? (
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-xs sm:text-sm font-semibold text-teal-900"
            >
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
              <span>
                {language === 'kn'
                  ? `${effectiveLanguageDisplay} ಧ್ವನಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ಉತ್ತರ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...`
                  : `Processing your ${effectiveLanguageDisplay} voice and answering...`}
              </span>
            </div>
          ) : null}

          <textarea
            ref={inputRef}
            id="ask-question-input"
            rows={3}
            disabled={isLoading || isRecordingClip}
            value={
              isWebSpeechListening && interimText
                ? [baseTextRef.current, interimText].filter(Boolean).join(' ')
                : queryText
            }
            onChange={(e) => {
              const nextVal = e.target.value;
              setQueryText(nextVal);
              if (!nextVal.trim()) {
                originatedFromVoiceRef.current = false;
                if (voiceCapturedNotice) setVoiceCapturedNotice(false);
                setVoiceCapturedSource(null);
              }
            }}
            onKeyDown={handleTextareaKeyDown}
            placeholder={
              language === 'kn'
                ? 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಕೇಳಿ... (Ask your question here...)'
                : 'Ask your question here...'
            }
            className={`w-full min-h-[104px] px-4 py-3.5 rounded-xl border-2 text-slate-900 placeholder:text-slate-500 text-base sm:text-lg leading-relaxed focus:bg-white focus:border-teal-700 focus:outline-none disabled:opacity-60 resize-y ${
              isListeningOrRecording
                ? 'border-rose-400 bg-rose-50/30'
                : 'border-slate-300 bg-slate-50'
            }`}
          />

          {voiceCapturedNotice &&
          queryText.trim() &&
          !isListeningOrRecording &&
          !isLoading ? (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950">
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {language === 'kn'
                    ? `ನಿಮ್ಮ ಧ್ವನಿ ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಪಠ್ಯವಾಗಿದೆ${voiceCapturedSource ? ` (${voiceCapturedSource})` : ''} — ತಪ್ಪುಗಳಿದ್ದರೆ ತಿದ್ದಿ Send ಒತ್ತಿ.`
                    : `Recognized speech placed in the editable box above${voiceCapturedSource ? ` (${voiceCapturedSource})` : ''} — fix any mistakes, then tap Send.`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  originatedFromVoiceRef.current = false;
                  setQueryText('');
                  setVoiceCapturedNotice(false);
                  setVoiceCapturedSource(null);
                  setSpeechFallbackNote(null);
                  inputRef.current?.focus();
                }}
                className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 cursor-pointer"
              >
                {language === 'kn' ? 'ತೆರವುಗೊಳಿಸಿ' : 'Clear'}
              </button>
            </div>
          ) : null}

          {/* Action Row: Primary Voice Recording + Optional Browser Dictate + Audio Upload + Send Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!isAnyVoiceModeAvailable || isLoading}
                onClick={() => void handleToggleVoiceInput()}
                aria-pressed={isListeningOrRecording}
                className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-xl font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  !isAnyVoiceModeAvailable
                    ? 'bg-slate-100 text-slate-500 border border-slate-200 cursor-not-allowed'
                    : isListeningOrRecording
                      ? 'bg-rose-600 text-white hover:bg-rose-700 cursor-pointer active:scale-[0.98]'
                      : 'bg-teal-700 text-white hover:bg-teal-800 cursor-pointer active:scale-[0.98]'
                }`}
              >
                {voiceStage === 'processing' || (isLoading && loadingStage === 'voice_answering') ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'kn'
                        ? 'ಧ್ವನಿ ಪರಿಶೀಲಿಸುತ್ತಿದೆ...'
                        : 'Processing Voice...'}
                    </span>
                  </>
                ) : isRecordingClip ? (
                  <>
                    <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'kn'
                        ? 'ನಿಲ್ಲಿಸಿ ಮತ್ತು ಕಳುಹಿಸಿ'
                        : 'Stop & Send Voice'}
                    </span>
                  </>
                ) : isWebSpeechListening ? (
                  <>
                    <MicOff className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{t(UI_STRINGS.ask.listeningNow, language)}</span>
                  </>
                ) : !isAnyVoiceModeAvailable ? (
                  <>
                    <MicOff className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>
                      {isExperimentalLang
                        ? language === 'kn'
                          ? 'ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ (ಪ್ರಾಯೋಗಿಕ)'
                          : 'Voice Unavailable (Experimental)'
                        : language === 'kn'
                          ? 'ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ'
                          : 'Voice Unavailable'}
                    </span>
                  </>
                ) : isExperimentalLang ? (
                  <>
                    <Mic className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'kn'
                        ? 'ಮಾತನಾಡಿ (ಪ್ರಾಯೋಗಿಕ)'
                        : 'Speak (Experimental)'}
                    </span>
                  </>
                ) : (
                  <>
                    <Mic className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{t(UI_STRINGS.ask.tapToSpeak, language)}</span>
                  </>
                )}
              </button>

              {usesDirectVoiceAsk &&
              webSpeechApiAvailable &&
              !isRecordingClip ? (
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void startBrowserSpeechRecognition(false)}
                  aria-pressed={isWebSpeechListening}
                  title={`Browser speech dictation (${speechProfile.primaryLocale})`}
                  className={`min-h-[52px] px-4 rounded-xl border inline-flex items-center justify-center gap-2 text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                    isWebSpeechListening
                      ? 'bg-rose-600 border-rose-600 text-white hover:bg-rose-700'
                      : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-teal-50 hover:border-teal-300'
                  }`}
                >
                  {isWebSpeechListening ? (
                    <>
                      <MicOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop Dictation'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 shrink-0 text-teal-700" aria-hidden="true" />
                      <span>
                        {isExperimentalLang
                          ? language === 'kn'
                            ? 'ಬ್ರೌಸರ್ ಧ್ವನಿ (ಪ್ರಾಯೋಗಿಕ)'
                            : 'Browser Mic (Experimental)'
                          : language === 'kn'
                            ? 'ಬ್ರೌಸರ್ ಡಿಕ್ಟೇಟ್'
                            : 'Browser Dictate'}
                      </span>
                    </>
                  )}
                </button>
              ) : null}

              {isRecordingClip ? (
                <button
                  type="button"
                  onClick={cancelClipRecording}
                  aria-label={
                    language === 'kn' ? 'ರೆಕಾರ್ಡಿಂಗ್ ರದ್ದುಮಾಡಿ' : 'Cancel recording'
                  }
                  className="min-h-[52px] min-w-[48px] px-3 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              ) : (
                <>
                  <input
                    ref={audioFileInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={handleAudioFileUpload}
                    className="hidden"
                    aria-label="Upload audio question"
                  />
                  <button
                    type="button"
                    disabled={!isOnline || isLoading || isWebSpeechListening}
                    onClick={() => audioFileInputRef.current?.click()}
                    title={
                      !isOnline
                        ? 'Audio question requires internet'
                        : language === 'kn'
                          ? 'ಆಡಿಯೋ ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ'
                          : 'Upload audio clip'
                    }
                    className="min-h-[52px] px-4 rounded-xl border border-slate-300 bg-slate-50 text-slate-700 hover:bg-teal-50 hover:border-teal-300 inline-flex items-center justify-center gap-2 text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'kn' ? 'ಆಡಿಯೋ ಫೈಲ್' : 'Audio File'}
                    </span>
                  </button>
                </>
              )}
            </div>

            <button
              type="submit"
              disabled={!queryText.trim() || isLoading || isRecordingClip}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-xl bg-slate-900 text-white font-semibold text-base hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isLoading && loadingStage !== 'voice_answering' ? (
                <Loader2 className="w-5 h-5 animate-spin shrink-0" aria-hidden="true" />
              ) : (
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isLoading && loadingStage !== 'voice_answering'
                  ? language === 'kn'
                    ? 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...'
                    : 'Sending...'
                  : language === 'kn'
                    ? 'ಕಳುಹಿಸಿ'
                    : 'Send'}
              </span>
            </button>
          </div>
        </form>

        {/* Unclear Audio Retry Banner */}
        {voiceStage === 'unclear' && unclearAudioMessage ? (
          <div
            role="alert"
            className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-300 text-sm text-amber-950"
          >
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-3 flex-1">
              <p className="font-semibold">{unclearAudioMessage}</p>
              <div className="flex flex-wrap items-center gap-2.5">
                {isOnline && audioRecordingAvailable ? (
                  <button
                    type="button"
                    disabled={isLoading || isRecordingClip}
                    onClick={() => void beginVoiceAskRecording()}
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 text-white hover:bg-teal-800 text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'kn'
                        ? 'ಮತ್ತೆ ಧ್ವನಿ ಕೇಳಿ (Retry)'
                        : 'Retry Voice Question'}
                    </span>
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setVoiceStage('idle');
                    setUnclearAudioMessage(null);
                    inputRef.current?.focus();
                  }}
                  className="inline-flex items-center min-h-[42px] px-4 py-2 rounded-xl border border-amber-300 bg-white text-slate-900 hover:bg-amber-100/60 text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  {language === 'kn'
                    ? 'ಬದಲಿಗೆ ಟೈಪ್ ಮಾಡಿ'
                    : 'Type Question Instead'}
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {/* Status / Error Message */}
        {statusError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950"
          >
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <p className="font-medium">{statusError}</p>
              <div className="flex flex-wrap items-center gap-3">
                {isOnline && audioRecordingAvailable ? (
                  <button
                    type="button"
                    disabled={isLoading || isRecordingClip}
                    onClick={() => void beginVoiceAskRecording()}
                    className="text-xs font-semibold text-teal-800 underline hover:text-teal-950 cursor-pointer"
                  >
                    {language === 'kn'
                      ? 'ಮತ್ತೆ ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಮಾಡಿ →'
                      : 'Retry microphone →'}
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => inputRef.current?.focus()}
                  className="text-xs font-semibold text-slate-900 underline hover:text-teal-900 cursor-pointer"
                >
                  {language === 'kn'
                    ? 'ಪ್ರಶ್ನೆ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ →'
                    : 'Type in the question box above →'}
                </button>
                {offerBrowserDictationFallback && webSpeechApiAvailable ? (
                  <button
                    type="button"
                    onClick={() => void startBrowserSpeechRecognition(false)}
                    className="text-xs font-semibold text-teal-800 underline hover:text-teal-950 cursor-pointer"
                  >
                    {language === 'kn'
                      ? 'ಬ್ರೌಸರ್ ಧ್ವನಿ (ಪ್ರಾಯೋಗಿಕ) ಪ್ರಯತ್ನಿಸಿ →'
                      : 'Try browser dictation instead →'}
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => onOpenSubject('science')}
                  className="text-xs font-semibold text-teal-800 underline hover:text-teal-950 cursor-pointer"
                >
                  {language === 'kn'
                    ? 'ಆಫ್‌ಲೈನ್ ಪಾಠಗಳನ್ನು ತೆರೆಯಿರಿ →'
                    : 'Browse offline bilingual lessons instead →'}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      {/* Answer Card / Loading Card (Immediately below Speak & Send buttons) */}
      {isLoading ? (
        <section
          aria-live="polite"
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4"
        >
          {pendingQuestion ? (
            <div className="border-b border-slate-100 pb-4">
              <p className="text-xs font-semibold text-slate-500 mb-1">
                {language === 'kn' ? 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ:' : 'Your Question:'}
              </p>
              <p className="text-base sm:text-lg font-bold text-slate-900">
                {pendingQuestion}
              </p>
            </div>
          ) : null}
          <div className="flex items-center justify-center gap-3 py-4 text-center">
            <Loader2
              className="w-6 h-6 text-teal-700 animate-spin shrink-0"
              aria-hidden="true"
            />
            <p className="text-base font-semibold text-slate-900">
              {loadingStage === 'voice_answering' || loadingStage === 'transcribing'
                ? language === 'kn'
                  ? `ನಿಮ್ಮ ${effectiveLanguageDisplay} ಧ್ವನಿಯನ್ನು ಕೇಳಿ ಉತ್ತರ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...`
                  : `Listening to your ${effectiveLanguageDisplay} voice and preparing an answer...`
                : language === 'kn'
                  ? `${effectiveLanguageDisplay} ಭಾಷೆಯಲ್ಲಿ ಸರಳ ಉತ್ತರವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...`
                  : `Generating a simple answer in ${effectiveLanguageDisplay}...`}
            </p>
          </div>
        </section>
      ) : latest ? (
        <section
          aria-live="polite"
          className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-6"
        >
          {/* Submitted / Transcribed Question & Detected Language */}
          <header className="space-y-2 border-b border-slate-100 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="font-semibold text-teal-800">
                  {language === 'kn' ? 'ಭಾಷೆ:' : 'Language:'}{' '}
                  {latest.detectedLanguage}
                  {latest.isExperimental ? ' (Experimental)' : ''}
                </span>
                {latest.audioStatus === 'partial_confidence' ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-amber-800">
                      {language === 'kn'
                        ? 'ಧ್ವನಿ ಸ್ವಲ್ಪ ಅಸ್ಪಷ್ಟ — ಪ್ರಶ್ನೆ ಪರಿಶೀಲಿಸಿ'
                        : 'Faint/Mixed Audio — Check Question'}
                    </span>
                  </>
                ) : null}
                {latest.isOfflineLibraryResponse ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-amber-800">
                      {language === 'kn'
                        ? 'ಆಫ್‌ಲೈನ್ ಶಾಲಾ ಗ್ರಂಥಾಲಯ (AI ಅಲ್ಲ)'
                        : 'Offline School Library (No AI)'}
                    </span>
                  </>
                ) : null}
                <span aria-hidden="true">·</span>
                <span>{t(SUBJECT_MAP[latest.suggestedSubjectId].name, language)}</span>
              </div>

              <button
                type="button"
                onClick={() => handleEditQuestion(latest.understoodQuestion)}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-teal-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {language === 'kn' ? 'ಪ್ರಶ್ನೆ ತಿದ್ದಿ' : 'Edit Question'}
                </span>
              </button>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">
                {latest.transcribedFromVoice
                  ? language === 'kn'
                    ? 'ಧ್ವನಿಯಿಂದ ಅರ್ಥಮಾಡಿಕೊಂಡ ಪ್ರಶ್ನೆ:'
                    : 'Your Spoken Question (Understood):'
                  : language === 'kn'
                    ? 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ:'
                    : 'Your Question:'}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {latest.understoodQuestion}
              </h2>
              {latest.questionMeaningInEnglish &&
              latest.selectedLanguageCode !== 'en' ? (
                <p className="text-sm text-slate-500">
                  Meaning: {latest.questionMeaningInEnglish}
                </p>
              ) : null}
            </div>
          </header>

          {/* Honest Dialect / Confidence Note */}
          {latest.confidenceNote ? (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
              <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{latest.confidenceNote}</span>
            </div>
          ) : null}

          {/* Simple Answer in Selected Language */}
          <div className="space-y-4">
            <p className="text-lg sm:text-xl text-slate-900 leading-relaxed">
              {latest.answerInSelectedLanguage}
            </p>

            {latest.villageExampleInSelectedLanguage ? (
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 sm:p-5 space-y-1">
                <p className="text-xs sm:text-sm font-semibold text-amber-900">
                  {t(UI_STRINGS.learn.villageExampleTitle, language)}
                </p>
                <p className="text-base text-slate-800 leading-relaxed">
                  {latest.villageExampleInSelectedLanguage}
                </p>
              </div>
            ) : null}
          </div>

          {/* Read Aloud / Generated Audio Playback (only when an appropriate voice is available) */}
          {(() => {
            const effectiveReadLang =
              latest.ttsLanguageCode || latest.selectedLanguageCode || null;
            const effectiveTtsInfo = effectiveReadLang
              ? getTtsAvailability(
                  effectiveReadLang,
                  isOnline,
                  language,
                  latest.selectedLanguageName
                )
              : null;
            const hasGeneratedAudio = Boolean(latest.generatedAudioBase64);
            const canSpeakSelected =
              hasGeneratedAudio ||
              (latest.ttsSupportedNatively && Boolean(effectiveTtsInfo?.available));
            const canSpeakKnBridge =
              Boolean(latest.kannadaBridge.answer?.trim()) && ttsKn.available;
            const canSpeakEnBridge =
              Boolean(latest.englishBridge.answer?.trim()) && ttsEn.available;
            const isPlayingGeneratedAudio =
              hasGeneratedAudio && activeSpeechId === latest.id;

            return (
              <div className="space-y-3">
                {!latest.ttsSupportedNatively ? (
                  <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
                    <VolumeX className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {latest.voiceOutputNote
                        ? latest.voiceOutputNote
                        : canSpeakKnBridge || canSpeakEnBridge
                          ? language === 'kn'
                            ? `${latest.selectedLanguageName} (ಪ್ರಾಯೋಗಿಕ) ಗೆ ನೇರ ಧ್ವನಿ ಓದು ಲಭ್ಯವಿಲ್ಲ — ಲಭ್ಯವಿರುವ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್ ಬಟನ್ ಒತ್ತಿ ಕೇಳಿ.`
                            : `Read-aloud is not available in ${latest.selectedLanguageName} (Experimental). You can listen in Kannada or English below.`
                          : language === 'kn'
                            ? `${latest.selectedLanguageName} (ಪ್ರಾಯೋಗಿಕ) ಗೆ ಧ್ವನಿ ಓದು ಲಭ್ಯವಿಲ್ಲ ಮತ್ತು ಈ ಸಾಧನದಲ್ಲಿ ಆಫ್‌ಲೈನ್ ಧ್ವನಿ ಕಂಡುಬಂದಿಲ್ಲ — ಮೇಲಿನ ಪಠ್ಯ ಉತ್ತರವನ್ನು ಓದಬಹುದು.`
                            : `Read-aloud is not available in ${latest.selectedLanguageName} (Experimental) or offline on this device. You can read the text explanation above.`}
                    </span>
                  </div>
                ) : !canSpeakSelected ? (
                  <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
                    <VolumeX className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {effectiveTtsInfo?.reason ||
                        (effectiveReadLang === 'kn' ? ttsKn.reason : ttsEn.reason)}
                    </span>
                  </div>
                ) : latest.voiceOutputNote ? (
                  <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
                    <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{latest.voiceOutputNote}</span>
                  </div>
                ) : null}

                {playbackHint ? (
                  <p className="text-xs font-medium text-teal-900">
                    {playbackHint}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-2.5">
                  {hasGeneratedAudio && latest.generatedAudioBase64 ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (isPlayingGeneratedAudio) {
                          stopSpeaking();
                          setActiveSpeechId(null);
                        } else {
                          void playGeneratedResponseAudio(
                            latest.id,
                            latest.generatedAudioBase64 || '',
                            latest.generatedAudioMimeType || 'audio/wav'
                          );
                        }
                      }}
                      aria-pressed={isPlayingGeneratedAudio}
                      className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        isPlayingGeneratedAudio
                          ? 'bg-amber-600 text-white hover:bg-amber-700'
                          : 'bg-teal-700 text-white hover:bg-teal-800'
                      }`}
                    >
                      {isPlayingGeneratedAudio ? (
                        <>
                          <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                          <span>
                            {language === 'kn' ? 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ' : 'Stop Audio'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>
                            {language === 'kn'
                              ? 'ಉತ್ತರದ ಧ್ವನಿ ಕೇಳಿ'
                              : 'Play Answer Audio'}
                          </span>
                        </>
                      )}
                    </button>
                  ) : canSpeakSelected && effectiveReadLang ? (
                    <SpeakButton
                      id={latest.id}
                      text={`${latest.answerInSelectedLanguage} ${latest.villageExampleInSelectedLanguage}`}
                      language={effectiveReadLang}
                      languageName={latest.selectedLanguageName}
                      variant="primary"
                      activeSpeechId={activeSpeechId}
                      setActiveSpeechId={setActiveSpeechId}
                      label={t(UI_STRINGS.ask.readAloud, language)}
                      onPlayed={onAudioPlayed}
                    />
                  ) : !latest.ttsSupportedNatively ? (
                    <>
                      {canSpeakKnBridge ? (
                        <SpeakButton
                          id={`direct-kn-${latest.id}`}
                          text={`${latest.kannadaBridge.answer} ${latest.kannadaBridge.example}`}
                          language="kn"
                          variant="primary"
                          activeSpeechId={activeSpeechId}
                          setActiveSpeechId={setActiveSpeechId}
                          label={
                            language === 'kn'
                              ? 'ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ'
                              : 'Listen in Kannada'
                          }
                          onPlayed={onAudioPlayed}
                        />
                      ) : null}
                      {canSpeakEnBridge ? (
                        <SpeakButton
                          id={`direct-en-${latest.id}`}
                          text={`${latest.englishBridge.answer} ${latest.englishBridge.example}`}
                          language="en"
                          variant="secondary"
                          activeSpeechId={activeSpeechId}
                          setActiveSpeechId={setActiveSpeechId}
                          label={
                            language === 'kn'
                              ? 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೇಳಿ'
                              : 'Listen in English'
                          }
                          onPlayed={onAudioPlayed}
                        />
                      ) : null}
                    </>
                  ) : null}

                  <button
                    type="button"
                    onClick={() =>
                      setActiveTranslation((prev) => (prev === 'kn' ? null : 'kn'))
                    }
                    aria-pressed={activeTranslation === 'kn'}
                    className={`inline-flex items-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      activeTranslation === 'kn'
                        ? 'bg-teal-50 border-teal-300 text-teal-900'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {activeTranslation === 'kn'
                        ? language === 'kn'
                          ? 'ಕನ್ನಡ ಅನುವಾದ ಮರೆಮಾಡಿ'
                          : 'Hide Kannada Translation'
                        : language === 'kn'
                          ? 'ಕನ್ನಡದಲ್ಲಿ ಓದಿ'
                          : 'Translate to Kannada'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveTranslation((prev) => (prev === 'en' ? null : 'en'))
                    }
                    aria-pressed={activeTranslation === 'en'}
                    className={`inline-flex items-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      activeTranslation === 'en'
                        ? 'bg-teal-50 border-teal-300 text-teal-900'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {activeTranslation === 'en'
                        ? language === 'kn'
                          ? 'ಇಂಗ್ಲಿಷ್ ಅನುವಾದ ಮರೆಮಾಡಿ'
                          : 'Hide English Translation'
                        : language === 'kn'
                          ? 'ಇಂಗ್ಲಿಷ್‌ಗೆ ಅನುವಾದಿಸಿ'
                          : 'Translate to English'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenSubject(latest.suggestedSubjectId)}
                    className="inline-flex items-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-teal-50 text-teal-900 border border-teal-200 hover:bg-teal-100 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t(SUBJECT_MAP[latest.suggestedSubjectId].name, language)}{' '}
                      {language === 'kn' ? 'ಪಾಠಗಳು' : 'Lessons'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Optional Translated Explanation */}
          {activeTranslation ? (
            <div className="border border-slate-200 rounded-2xl bg-slate-50 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  {activeTranslation === 'kn'
                    ? 'ಕನ್ನಡ ಅನುವಾದ (Kannada Explanation)'
                    : 'English Translation'}
                </h3>
                {(activeTranslation === 'kn' ? ttsKn.available : ttsEn.available) ? (
                  <SpeakButton
                    id={`translate-${activeTranslation}-${latest.id}`}
                    text={
                      activeTranslation === 'kn'
                        ? `${latest.kannadaBridge.answer} ${latest.kannadaBridge.example}`
                        : `${latest.englishBridge.answer} ${latest.englishBridge.example}`
                    }
                    language={activeTranslation}
                    variant="compact"
                    activeSpeechId={activeSpeechId}
                    setActiveSpeechId={setActiveSpeechId}
                    label={
                      activeTranslation === 'kn'
                        ? 'ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ'
                        : 'Listen in English'
                    }
                    onPlayed={onAudioPlayed}
                  />
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'kn'
                        ? 'ಈ ಸಾಧನದಲ್ಲಿ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ'
                        : 'Voice unavailable offline'}
                    </span>
                  </span>
                )}
              </div>

              {activeTranslation === 'kn' ? (
                <>
                  <p className="text-sm sm:text-base font-semibold text-slate-900">
                    {latest.kannadaBridge.question}
                  </p>
                  <p className="text-base text-slate-800 leading-relaxed">
                    {latest.kannadaBridge.answer}
                  </p>
                  {latest.kannadaBridge.example ? (
                    <p className="text-sm text-slate-700 bg-white border border-slate-200 rounded-xl p-3.5">
                      <strong className="text-amber-900">ಉದಾಹರಣೆ: </strong>
                      {latest.kannadaBridge.example}
                    </p>
                  ) : null}
                </>
              ) : (
                <>
                  <p className="text-sm sm:text-base font-semibold text-slate-900">
                    {latest.englishBridge.question}
                  </p>
                  <p className="text-base text-slate-800 leading-relaxed">
                    {latest.englishBridge.answer}
                  </p>
                  {latest.englishBridge.example ? (
                    <p className="text-sm text-slate-700 bg-white border border-slate-200 rounded-xl p-3.5">
                      <strong className="text-amber-900">Example: </strong>
                      {latest.englishBridge.example}
                    </p>
                  ) : null}
                </>
              )}
            </div>
          ) : null}
        </section>
      ) : null}

      {/* Sample Questions & Honest Speech Engine Notes (Below Answer Card) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
        {!isOnline ? (
          <div
            role="note"
            className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950"
          >
            <WifiOff className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {language === 'kn'
                ? 'ಆಫ್‌ಲೈನ್ ಮೋಡ್: ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದಿರುವುದರಿಂದ ಆನ್‌ಲೈನ್ AI ಮತ್ತು ಬುಡಕಟ್ಟು ಧ್ವನಿ ಲಿಪ್ಯಂತರ ಲಭ್ಯವಿಲ್ಲ. ಸಾಮಾನ್ಯ ಶಾಲಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸ್ಥಳೀಯ ಆಫ್‌ಲೈನ್ ಪ್ರಶ್ನೋತ್ತರ ಪಾಠಪುಸ್ತಕ ಬಳಸಲಾಗುತ್ತದೆ.'
                : 'Offline Mode active: Online AI answers and tribal-language voice transcription require internet. Questions are checked against the local offline school knowledge base (English, Kannada, and saved tribal lessons) first.'}
            </span>
          </div>
        ) : isExperimentalLang ? (
          <div
            role="note"
            className="flex items-start gap-2.5 p-3 rounded-xl bg-teal-50/70 border border-teal-200 text-xs sm:text-sm text-teal-950"
          >
            <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {usesExperimentalAudioAi && webSpeechApiAvailable
                ? language === 'kn'
                  ? `${effectiveLanguageDisplay} ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಪ್ರಾಯೋಗಿಕವಾಗಿದೆ: "ಮಾತನಾಡಿ (ಪ್ರಾಯೋಗಿಕ)" (AI ಆಡಿಯೋ) ಅಥವಾ "ಬ್ರೌಸರ್ ಧ್ವನಿ (${speechProfile.primaryLocale})" ಬಳಸಿ — ನಂತರ ಪಠ್ಯ ತಪ್ಪುಗಳನ್ನು ತಿದ್ದಿ Send ಒತ್ತಿ.`
                  : `Experimental voice input for ${effectiveLanguageDisplay}: use Speak (Experimental) or Browser Mic (${speechProfile.primaryLocale} with regional fallback). Recognized words stay editable before sending.`
                : usesExperimentalAudioAi
                  ? language === 'kn'
                    ? `${effectiveLanguageDisplay} ಗಾಗಿ ಮೈಕ್ ಧ್ವನಿ ಇನ್‌ಪುಟ್ (ಪ್ರಾಯೋಗಿಕ AI ಲಿಪ್ಯಂತರ) ಸಕ್ರಿಯವಾಗಿದೆ — Speak ಒತ್ತಿ ಮಾತನಾಡಿ, ಪಠ್ಯ ತಿದ್ದಿ, Send ಒತ್ತಿ.`
                    : `Experimental AI audio input is enabled for ${effectiveLanguageDisplay} — tap Speak (Experimental), review/edit the text, then tap Send.`
                  : usesExperimentalBrowserSpeech
                    ? language === 'kn'
                      ? `${effectiveLanguageDisplay} ಗಾಗಿ ಪ್ರಾಯೋಗಿಕ ಬ್ರೌಸರ್ ಧ್ವನಿ (${speechProfile.primaryLocale} / ಫಾಲ್‌ಬ್ಯಾಕ್) ಲಭ್ಯವಿದೆ — ಪಠ್ಯ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು.`
                      : `Experimental browser speech input (${speechProfile.primaryLocale} with regional fallback) is available for ${effectiveLanguageDisplay} — review and edit text before sending.`
                    : language === 'kn'
                      ? `ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ${effectiveLanguageDisplay} ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ — ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.`
                      : `Speech recognition is not supported on this device/browser for ${effectiveLanguageDisplay} — please type your question in the text box above.`}
            </span>
          </div>
        ) : !webSpeechApiAvailable ? (
          <div
            role="note"
            className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950"
          >
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {audioRecordingAvailable
                ? language === 'kn'
                  ? 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನೇರ ಸ್ಪೀಚ್ ಎಂಜಿನ್ ಲಭ್ಯವಿಲ್ಲ — ಮೈಕ್ ರೆಕಾರ್ಡಿಂಗ್ ಅಥವಾ ಟೈಪಿಂಗ್ ಬಳಸಿ.'
                  : 'Live browser dictation is unavailable here — tap Speak to record audio or type your question above.'
                : language === 'kn'
                  ? 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.'
                  : 'Voice input is unavailable in this browser. Please type your question above.'}
            </span>
          </div>
        ) : null}

        <div>
          <p className="text-xs sm:text-sm font-semibold text-slate-600 mb-2.5">
            {!isOnline
              ? language === 'kn'
                ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೇಳಬಹುದಾದ ಶಾಲಾ ಪ್ರಶ್ನೆಗಳು:'
                : 'Offline School Q&A Topics (Work Without Internet):'
              : language === 'kn'
                ? `${effectiveLanguageDisplay} ಮಾದರಿ ಪ್ರಶ್ನೆಗಳು:`
                : `Try asking in ${effectiveLanguageDisplay}:`}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {(!isOnline &&
            isExperimentalLang &&
            selectedMotherTongue.code !== 'gon' &&
            selectedMotherTongue.code !== 'sat' &&
            selectedMotherTongue.code !== 'bhb'
              ? availableLanguages[language === 'kn' ? 1 : 0].sampleQuestions
              : selectedMotherTongue.sampleQuestions
            ).map((sample, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isLoading || isRecordingClip}
                onClick={() => void callAskVaaniApi({ questionText: sample.text })}
                className="p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-left transition-colors cursor-pointer disabled:opacity-50 space-y-1"
              >
                <p className="text-sm font-semibold text-slate-900 leading-snug">
                  {sample.text}
                </p>
                {sample.meaningEn !== sample.text ? (
                  <p className="text-xs text-slate-500">{sample.meaningEn}</p>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Capabilities Summary (Kept clean below the input box) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
        <div className="flex items-start gap-2 text-slate-700">
          {isOnline && usesDirectVoiceAsk && !isExperimentalLang ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <span className="font-semibold text-slate-900">
              {language === 'kn' ? 'ಧ್ವನಿ ಇನ್‌ಪುಟ್: ' : 'Voice Input: '}
            </span>
            <span>
              {!isOnline
                ? language === 'kn'
                  ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಟೈಪಿಂಗ್ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ (ಧ್ವನಿ ಪ್ರಶ್ನೆಗೆ ಇಂಟರ್ನೆಟ್ ಬೇಕು).'
                  : 'Typed questions work offline; AI voice processing requires internet.'
                : usesDirectVoiceAsk
                  ? isExperimentalLang
                    ? language === 'kn'
                      ? `${effectiveLanguageDisplay} ನೇರ ಮೈಕ್ ಆಡಿಯೋ + AI ಉತ್ತರ (ಪ್ರಾಯೋಗಿಕ)${webSpeechApiAvailable ? ' + ಬ್ರೌಸರ್ ಧ್ವನಿ' : ''}.`
                      : `Direct mic audio + multimodal AI Q&A for ${effectiveLanguageDisplay} (Experimental)${webSpeechApiAvailable ? ' + browser dictation' : ''}.`
                    : language === 'kn'
                      ? `${effectiveLanguageDisplay} ನೇರ ಮೈಕ್ ಆಡಿಯೋ + AI ಉತ್ತರ ಲಭ್ಯವಿದೆ.`
                      : `Direct mic audio + multimodal AI Q&A ready for ${effectiveLanguageDisplay}.`
                  : usesExperimentalBrowserSpeech
                    ? language === 'kn'
                      ? `ಪ್ರಾಯೋಗಿಕ ಬ್ರೌಸರ್ ಧ್ವನಿ (${speechProfile.primaryLocale} / ಫಾಲ್‌ಬ್ಯಾಕ್) + ಟೈಪಿಂಗ್.`
                      : `Experimental browser speech (${speechProfile.primaryLocale} with fallback) + editable text.`
                    : usesNativeWebSpeech
                      ? language === 'kn'
                        ? `${effectiveLanguageDisplay} ಬ್ರೌಸರ್ ಧ್ವನಿ ಲಭ್ಯವಿದೆ.`
                        : `Browser speech available for ${effectiveLanguageDisplay}.`
                      : language === 'kn'
                        ? `ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ — ಟೈಪಿಂಗ್ ಮೂಲಕ ಪ್ರಶ್ನೆ ಕೇಳಿ.`
                        : `Voice unavailable in this browser — typed questions supported.`}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2 text-slate-700">
          {isOnline && selectedMotherTongue.capabilities.aiUnderstanding === 'full' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <span className="font-semibold text-slate-900">
              {language === 'kn' ? 'ಉತ್ತರ ವ್ಯವಸ್ಥೆ: ' : 'Answer Engine: '}
            </span>
            <span>
              {!isOnline
                ? language === 'kn'
                  ? 'ಆಫ್‌ಲೈನ್ ಶಾಲಾ ಗ್ರಂಥಾಲಯ ಸಕ್ರಿಯವಾಗಿದೆ (AI ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಮಾತ್ರ).'
                  : 'Offline School Knowledge Base active (AI answers require internet).'
                : selectedMotherTongue.capabilities.aiUnderstanding === 'full'
                  ? language === 'kn'
                    ? `${effectiveLanguageDisplay} ನಲ್ಲಿ ಸರಳ ಉತ್ತರ.`
                    : `Simple school explanation in ${effectiveLanguageDisplay}.`
                  : language === 'kn'
                    ? `ಪ್ರಾಯೋಗಿಕ ${effectiveLanguageDisplay} ಉತ್ತರ + ಅನುವಾದ.`
                    : `Experimental ${effectiveLanguageDisplay} answer + Kannada/English translation.`}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2 text-slate-700">
          {ttsSelected.available ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <span className="font-semibold text-slate-900">
              {language === 'kn' ? 'ಗಟ್ಟಿಯಾಗಿ ಓದು: ' : 'Read Aloud: '}
            </span>
            <span>
              {ttsSelected.available
                ? language === 'kn'
                  ? 'ಲಭ್ಯವಿದೆ.'
                  : 'Voice available for listening aloud.'
                : isExperimentalLang
                  ? ttsKn.available || ttsEn.available
                    ? language === 'kn'
                      ? 'ಬುಡಕಟ್ಟು ಭಾಷೆಯಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ (ಪ್ರಾಯೋಗಿಕ) — ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್ ಅನುವಾದದಲ್ಲಿ ಕೇಳಿ.'
                      : 'Unavailable natively (Experimental) — listen via Kannada or English.'
                    : language === 'kn'
                      ? 'ಆಫ್‌ಲೈನ್ ಸಾಧನದಲ್ಲಿ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ — ಪಠ್ಯ ಉತ್ತರ ಓದಿ.'
                      : 'Voice unavailable offline on this device — read answers as text.'
                  : ttsSelected.reason}
            </span>
          </div>
        </div>
      </section>

      {/* Session History */}
      {history.length > 1 ? (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-600">
            {language === 'kn' ? 'ಈ ಹಿಂದಿನ ಪ್ರಶ್ನೆಗಳು' : 'Earlier Questions'}
          </h3>
          <div className="space-y-3">
            {history.slice(1).map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-teal-800">
                    {item.detectedLanguage}
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.understoodQuestion}
                  </p>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {item.answerInSelectedLanguage}
                  </p>
                </div>
                {ttsKn.available && item.kannadaBridge.answer?.trim() ? (
                  <SpeakButton
                    id={`hist-kn-${item.id}`}
                    text={item.kannadaBridge.answer}
                    language="kn"
                    variant="compact"
                    activeSpeechId={activeSpeechId}
                    setActiveSpeechId={setActiveSpeechId}
                    label={language === 'kn' ? 'ಕನ್ನಡ ಕೇಳಿ' : 'Hear Kannada'}
                    onPlayed={onAudioPlayed}
                  />
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
