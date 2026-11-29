import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  BookOpen,
  Languages,
  Gauge,
  ArrowRight,
  XCircle,
  RotateCcw,
  Award,
  Download,
  Loader2,
  Play,
  Pause,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  Language,
  Lesson,
  QuizQuestion,
  SubjectId,
  SubjectQuizRecord,
} from '../types/learning';
import {
  enrichLessonsWithTranslations,
  LESSONS,
  QUIZ_QUESTIONS,
  SUBJECTS,
} from '../data/educationalData';
import {
  getLearnUiStrings,
  getLessonLocalized,
  getQuestionLocalized,
  getQuizUiStrings,
  getSubjectLocalized,
} from '../data/languageHelpers';
import { UI_STRINGS, t } from '../data/uiStrings';
import {
  buildLessonAudioCacheKey,
  getCachedAudio,
  getOfflineLessons,
  getOfflineQuizzes,
  saveOfflineLessons,
  type DownloadProgressState,
  type OfflinePackMeta,
} from '../utils/offlineDb';
import {
  createLessonSpeechController,
  getTtsAvailability,
  inspectLessonVoiceSupport,
  preloadBrowserVoices,
  subscribeVoicesChanged,
  type LessonPlaybackStatus,
  type LessonSpeechController,
} from '../utils/speech';
import { SpeakButton } from './SpeakButton';

interface LearnViewProps {
  language: Language;
  selectedLanguageCode: string;
  selectedLanguageName: string;
  selectedSubject: SubjectId | 'all';
  onSelectSubject: (subject: SubjectId | 'all') => void;
  selectedLessonId: string;
  onSelectLessonId: (lessonId: string) => void;
  completedLessonIds: string[];
  lessonQuizRecords: Record<string, SubjectQuizRecord>;
  onToggleComplete: (lessonId: string) => void;
  onRecordLessonQuizScore: (
    lessonId: string,
    score: number,
    totalQuestions: number
  ) => void;
  activeSpeechId: string | null;
  setActiveSpeechId: (id: string | null) => void;
  onStartSubjectQuiz: (subject: SubjectId) => void;
  onAudioPlayed: () => void;
  initialShowReader?: boolean;
  isOnline: boolean;
  packMeta: OfflinePackMeta;
  isDownloadingPack: boolean;
  downloadProgress: DownloadProgressState | null;
  downloadFeedback: string | null;
  onDownloadLessons: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function LearnView({
  language,
  selectedLanguageCode,
  selectedLanguageName,
  selectedSubject,
  onSelectSubject,
  selectedLessonId,
  onSelectLessonId,
  completedLessonIds,
  lessonQuizRecords,
  onToggleComplete,
  onRecordLessonQuizScore,
  activeSpeechId,
  setActiveSpeechId,
  onStartSubjectQuiz,
  onAudioPlayed,
  initialShowReader = false,
  isOnline,
  packMeta,
  isDownloadingPack,
  downloadProgress,
  downloadFeedback,
  onDownloadLessons,
}: LearnViewProps) {
  const [lessons, setLessons] = useState<Lesson[]>(LESSONS);
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>(QUIZ_QUESTIONS);
  const [mobileShowReader, setMobileShowReader] = useState(initialShowReader);
  const [showBilingualBridge, setShowBilingualBridge] = useState(true);
  const [slowMode, setSlowMode] = useState(false);

  // Offline & online lesson voice playback state
  const [voicesVersion, setVoicesVersion] = useState(0);
  const [hasCachedLessonAudio, setHasCachedLessonAudio] = useState(false);
  const [hasCachedBridgeAudio, setHasCachedBridgeAudio] = useState(false);
  const [lessonPlaybackStatus, setLessonPlaybackStatus] =
    useState<LessonPlaybackStatus>('idle');
  const [lessonPlaybackError, setLessonPlaybackError] = useState<string | null>(
    null
  );
  const lessonControllerRef = useRef<LessonSpeechController | null>(null);

  // Per-lesson 3-question interactive quiz state
  const [lessonAnswers, setLessonAnswers] = useState<Record<string, number>>({});
  const [recordedLessonQuiz, setRecordedLessonQuiz] = useState<string | null>(
    null
  );

  useEffect(() => {
    preloadBrowserVoices();
    const unsub = subscribeVoicesChanged(() => setVoicesVersion((v) => v + 1));
    const onAudioCacheUpdated = () => setVoicesVersion((v) => v + 1);
    window.addEventListener('vaani-audio-cache-updated', onAudioCacheUpdated);
    return () => {
      unsub();
      window.removeEventListener(
        'vaani-audio-cache-updated',
        onAudioCacheUpdated
      );
    };
  }, []);

  useEffect(() => {
    let active = true;
    void getOfflineLessons().then((saved) => {
      if (active && saved.length > 0) {
        setLessons(saved);
      }
    });
    void getOfflineQuizzes().then((savedQuizzes) => {
      if (active && savedQuizzes.length > 0) {
        setQuizzes(savedQuizzes);
      }
    });

    if (isOnline) {
      fetch('/api/lessons')
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { ok?: boolean; lessons?: Lesson[] } | null) => {
          if (
            active &&
            data?.ok &&
            Array.isArray(data.lessons) &&
            data.lessons.length > 0
          ) {
            const enriched = enrichLessonsWithTranslations(data.lessons);
            setLessons(enriched);
            void saveOfflineLessons(enriched);
          }
        })
        .catch(() => {
          // Keep locally cached / IndexedDB lessons when unreachable
        });
    }
    return () => {
      active = false;
    };
  }, [isOnline]);

  const filteredLessons =
    selectedSubject === 'all'
      ? lessons
      : lessons.filter((l) => l.subject === selectedSubject);

  const activeLesson: Lesson =
    filteredLessons.find((l) => l.id === selectedLessonId) ||
    filteredLessons[0] ||
    lessons[0] ||
    LESSONS[0];

  const lessonQuestions = quizzes.filter(
    (q) => q.lessonId === activeLesson.id
  );

  // Reset inline lesson quiz selections when switching lessons
  useEffect(() => {
    setLessonAnswers({});
    setRecordedLessonQuiz(null);
  }, [activeLesson.id]);

  // If user arrives from clicking a subject card on Home, open reader smoothly on mobile if needed
  useEffect(() => {
    if (initialShowReader) {
      setMobileShowReader(true);
    }
  }, [initialShowReader, selectedSubject]);

  const learnUi = getLearnUiStrings(selectedLanguageCode, language);
  const quizUi = getQuizUiStrings(selectedLanguageCode, language);
  const ttsLang: Language = selectedLanguageCode === 'kn' ? 'kn' : 'en';
  const otherLanguage: Language = ttsLang === 'kn' ? 'en' : 'kn';
  const subjectText = getSubjectLocalized(
    activeLesson.subject,
    selectedLanguageCode,
    language
  );
  const activeLessonContent = getLessonLocalized(
    activeLesson,
    selectedLanguageCode,
    language
  );
  const isCompleted = completedLessonIds.includes(activeLesson.id);
  const speechRate = slowMode ? 0.76 : 0.95;

  const fullLessonSpeech = `${activeLessonContent.title}. ${activeLessonContent.simpleExplanation} ${learnUi.exampleTitle}: ${activeLessonContent.dailyExample}`;

  // Check IndexedDB cached lesson & bridge audio whenever lesson/language/cache updates
  useEffect(() => {
    let active = true;
    const langLower = selectedLanguageCode.toLowerCase();
    const isStandard = langLower === 'en' || langLower === 'kn';
    if (isStandard) {
      void getCachedAudio(
        buildLessonAudioCacheKey(activeLesson.id, langLower)
      ).then((entry) => {
        if (active) setHasCachedLessonAudio(Boolean(entry?.audioBase64));
      });
    } else {
      setHasCachedLessonAudio(false);
    }

    void getCachedAudio(
      buildLessonAudioCacheKey(activeLesson.id, otherLanguage)
    ).then((entry) => {
      if (active) setHasCachedBridgeAudio(Boolean(entry?.audioBase64));
    });

    return () => {
      active = false;
    };
  }, [activeLesson.id, selectedLanguageCode, otherLanguage, voicesVersion, packMeta.downloadedAt]);

  // Stop & reset lesson speech controller when lesson or language changes
  useEffect(() => {
    lessonControllerRef.current?.stop();
    lessonControllerRef.current = null;
    setLessonPlaybackStatus('idle');
    setLessonPlaybackError(null);
    return () => {
      lessonControllerRef.current?.stop();
      lessonControllerRef.current = null;
    };
  }, [activeLesson.id, selectedLanguageCode]);

  useEffect(() => {
    lessonControllerRef.current?.setRate(speechRate);
  }, [speechRate]);

  void voicesVersion;
  const voiceSupport = inspectLessonVoiceSupport({
    selectedLanguageCode,
    selectedLanguageName,
    hasCachedLessonAudio,
    isOnline,
    uiLang: language,
  });
  const bridgeTtsAvailability = getTtsAvailability(
    otherLanguage,
    isOnline,
    language
  );
  const canSpeakBridge = bridgeTtsAvailability.available || hasCachedBridgeAudio;
  const canSpeakQuizItems =
    (selectedLanguageCode === 'en' || selectedLanguageCode === 'kn') &&
    voiceSupport.available;

  const ensureLessonController = (): LessonSpeechController => {
    if (!lessonControllerRef.current) {
      lessonControllerRef.current = createLessonSpeechController({
        lessonId: activeLesson.id,
        text: fullLessonSpeech,
        languageCode: selectedLanguageCode,
        languageName: selectedLanguageName,
        rate: speechRate,
        isOnline,
        onStatusChange: (nextStatus) => {
          setLessonPlaybackStatus(nextStatus);
          if (nextStatus === 'playing') {
            setActiveSpeechId(`lesson-ctrl-${activeLesson.id}`);
          } else if (nextStatus === 'idle') {
            setActiveSpeechId(null);
          }
        },
        onSourceUsed: (src) => {
          if (src === 'server_tts') {
            setHasCachedLessonAudio(true);
          }
        },
        onError: (reason) => {
          setLessonPlaybackError(reason);
          setLessonPlaybackStatus('idle');
          setActiveSpeechId(null);
        },
      });
    }
    return lessonControllerRef.current;
  };

  const handleLessonPlay = async () => {
    setLessonPlaybackError(null);
    if (lessonPlaybackStatus === 'paused') {
      ensureLessonController().resume();
      return;
    }
    onAudioPlayed();
    await ensureLessonController().play();
  };

  const handleLessonPause = () => {
    lessonControllerRef.current?.pause();
  };

  const handleLessonResume = () => {
    setLessonPlaybackError(null);
    lessonControllerRef.current?.resume();
  };

  const handleLessonReplay = async () => {
    setLessonPlaybackError(null);
    onAudioPlayed();
    await ensureLessonController().replay();
  };

  const handleLessonStop = () => {
    setLessonPlaybackError(null);
    lessonControllerRef.current?.stop();
    setActiveSpeechId(null);
  };

  const handleChooseLesson = (lessonId: string) => {
    onSelectLessonId(lessonId);
    setMobileShowReader(true);
  };

  const handleSelectLessonQuizOption = (questionId: string, optionIdx: number) => {
    if (lessonAnswers[questionId] !== undefined) return;
    const updated = {
      ...lessonAnswers,
      [questionId]: optionIdx,
    };
    setLessonAnswers(updated);

    const allAnswered = lessonQuestions.every((q) => updated[q.id] !== undefined);
    if (allAnswered && recordedLessonQuiz !== activeLesson.id) {
      const score = lessonQuestions.reduce(
        (sum, q) => sum + (updated[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      onRecordLessonQuizScore(activeLesson.id, score, lessonQuestions.length);
      setRecordedLessonQuiz(activeLesson.id);
    }
  };

  const handleResetLessonQuiz = () => {
    setLessonAnswers({});
    setRecordedLessonQuiz(null);
  };

  const answeredCount = lessonQuestions.filter(
    (q) => lessonAnswers[q.id] !== undefined
  ).length;
  const allLessonQuestionsAnswered =
    lessonQuestions.length > 0 && answeredCount === lessonQuestions.length;
  const currentLessonQuizScore = lessonQuestions.reduce(
    (sum, q) => sum + (lessonAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const savedLessonQuiz = lessonQuizRecords[activeLesson.id];

  return (
    <div className="space-y-6">
      {/* Page Header & 8-Subject Filter Tabs */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {learnUi.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              {learnUi.subtitle}
            </p>
          </div>

          <button
            type="button"
            disabled={isDownloadingPack}
            onClick={onDownloadLessons}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${
              packMeta.downloaded
                ? 'bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                : 'bg-teal-700 text-white hover:bg-teal-800'
            }`}
          >
            {isDownloadingPack ? (
              <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
            ) : packMeta.downloaded ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            ) : (
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isDownloadingPack
                ? downloadProgress
                  ? `${learnUi.savingBtn} ${downloadProgress.percent}%`
                  : learnUi.savingBtn
                : packMeta.downloaded
                  ? learnUi.offlineSavedDone(packMeta.lessonCount)
                  : learnUi.offlineSavedBtn}
            </span>
          </button>
        </div>

        {downloadProgress ? (
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={downloadProgress.percent}
            className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5"
          >
            <div className="flex items-center justify-between text-xs font-medium text-teal-900">
              <span>{downloadProgress.detail}</span>
              <span className="font-mono-num tabular-nums font-bold">
                {downloadProgress.percent}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-700 transition-all duration-300"
                style={{ width: `${downloadProgress.percent}%` }}
              />
            </div>
          </div>
        ) : null}

        {downloadFeedback ? (
          <div
            role="status"
            className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-medium text-emerald-950"
          >
            {downloadFeedback}
          </div>
        ) : null}

        <div
          role="tablist"
          aria-label="Filter lessons by subject"
          className="flex items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl overflow-x-auto max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSubject === 'all'}
            onClick={() => {
              onSelectSubject('all');
              setMobileShowReader(false);
            }}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedSubject === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {learnUi.allSubjects}
          </button>

          {SUBJECTS.map((subj) => {
            const active = selectedSubject === subj.id;
            const tabSubjText = getSubjectLocalized(
              subj.id,
              selectedLanguageCode,
              language
            );
            return (
              <button
                key={subj.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSelectSubject(subj.id);
                  const first = lessons.find((l) => l.subject === subj.id);
                  if (first) onSelectLessonId(first.id);
                  setMobileShowReader(false);
                }}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tabSubjText.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Lesson List + Active Lesson Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lesson List Sidebar */}
        <aside
          className={`lg:col-span-4 bg-white border border-slate-200 rounded-2xl overflow-hidden ${
            mobileShowReader ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="divide-y divide-slate-100 max-h-[75vh] overflow-y-auto">
            {filteredLessons.map((lesson) => {
              const isSelected = lesson.id === activeLesson.id;
              const done = completedLessonIds.includes(lesson.id);
              const quizRec = lessonQuizRecords[lesson.id];
              const metaText = getSubjectLocalized(
                lesson.subject,
                selectedLanguageCode,
                language
              );
              const lessonText = getLessonLocalized(
                lesson,
                selectedLanguageCode,
                language
              );

              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleChooseLesson(lesson.id)}
                  className={`w-full text-left p-4 sm:p-5 flex items-start gap-3.5 min-h-[64px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-teal-700 ${
                    isSelected
                      ? 'bg-teal-50/70'
                      : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2
                        className="w-5 h-5 text-teal-700"
                        aria-label="Completed"
                      />
                    ) : (
                      <Circle
                        className={`w-5 h-5 ${
                          isSelected ? 'text-teal-700' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <span className="font-medium text-teal-800">
                        {metaText.name}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {lesson.durationMinutes} {learnUi.minutesRead}
                      </span>
                      {quizRec ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums font-semibold text-amber-800">
                            {quizRec.bestScore}/{quizRec.totalQuestions}
                          </span>
                        </>
                      ) : null}
                    </div>
                    <p
                      className={`text-sm sm:text-base font-semibold leading-snug ${
                        isSelected ? 'text-teal-950' : 'text-slate-900'
                      }`}
                    >
                      {lessonText.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Lesson Reader Stage */}
        <article
          className={`lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-7 ${
            mobileShowReader ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Mobile Back to Lessons */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileShowReader(false)}
              className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 -ml-2 rounded-xl text-sm font-semibold text-teal-800 hover:bg-teal-50 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{learnUi.backToList}</span>
            </button>
          </div>

          {/* Lesson Header */}
          <header className="space-y-3 border-b border-slate-100 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
              <span className="font-semibold text-teal-800">
                {subjectText.name}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {activeLesson.durationMinutes} {learnUi.minutesRead}
              </span>
              {isCompleted ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-emerald-700">
                    {learnUi.completedLabel}
                  </span>
                </>
              ) : null}
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {activeLessonContent.title}
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {activeLessonContent.summary}
            </p>

            {/* Audio & Language Bridge Toolbar */}
            <div className="space-y-3 pt-2">
              {voiceSupport.available ? (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={
                      lessonPlaybackStatus === 'loading' ||
                      lessonPlaybackStatus === 'playing'
                    }
                    onClick={() => void handleLessonPlay()}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {lessonPlaybackStatus === 'loading' ? (
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                    )}
                    <span>{language === 'kn' ? 'ಕೇಳಿ (Play)' : 'Play'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={lessonPlaybackStatus !== 'playing'}
                    onClick={handleLessonPause}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{language === 'kn' ? 'ವಿರಾಮ (Pause)' : 'Pause'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={lessonPlaybackStatus !== 'paused'}
                    onClick={handleLessonResume}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-teal-300 bg-teal-50 text-teal-900 text-sm font-semibold hover:bg-teal-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{language === 'kn' ? 'ಮುಂದುವರಿಸಿ (Resume)' : 'Resume'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={lessonPlaybackStatus === 'loading'}
                    onClick={() => void handleLessonReplay()}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{language === 'kn' ? 'ಮತ್ತೆ ಕೇಳಿ (Replay)' : 'Replay'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={lessonPlaybackStatus === 'idle'}
                    onClick={handleLessonStop}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-sm font-semibold hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
                    <span>{language === 'kn' ? 'ನಿಲ್ಲಿಸಿ (Stop)' : 'Stop'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSlowMode((s) => !s)}
                    aria-pressed={slowMode}
                    className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      slowMode
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Gauge className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {slowMode
                        ? t(UI_STRINGS.learn.slowSpeed, ttsLang)
                        : t(UI_STRINGS.learn.normalSpeed, ttsLang)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowBilingualBridge((v) => !v)}
                    aria-pressed={showBilingualBridge}
                    className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      showBilingualBridge
                        ? 'bg-teal-50 border-teal-200 text-teal-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {showBilingualBridge
                        ? t(UI_STRINGS.learn.hideBridge, language)
                        : language === 'kn'
                          ? t(UI_STRINGS.learn.showBridge, language)
                          : t(UI_STRINGS.learn.showKannadaBridge, language)}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowBilingualBridge((v) => !v)}
                    aria-pressed={showBilingualBridge}
                    className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      showBilingualBridge
                        ? 'bg-teal-50 border-teal-200 text-teal-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {showBilingualBridge
                        ? t(UI_STRINGS.learn.hideBridge, language)
                        : language === 'kn'
                          ? t(UI_STRINGS.learn.showBridge, language)
                          : t(UI_STRINGS.learn.showKannadaBridge, language)}
                    </span>
                  </button>
                </div>
              )}

              {/* Voice Status / Honest Offline Availability Info */}
              {voiceSupport.available ? (
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800">
                  <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{voiceSupport.statusLabel}</span>
                </p>
              ) : (
                <div
                  role="status"
                  className="flex items-start gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700"
                >
                  <VolumeX className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{voiceSupport.unavailableReason}</span>
                </div>
              )}

              {lessonPlaybackError ? (
                <p className="text-xs font-medium text-amber-900">
                  {lessonPlaybackError}
                </p>
              ) : null}
            </div>
          </header>

          {/* Simple Explanation */}
          <section className="space-y-4">
            <p className="text-base sm:text-lg text-slate-800 leading-relaxed sm:leading-loose">
              {activeLessonContent.simpleExplanation}
            </p>

            {showBilingualBridge ? (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    {otherLanguage === 'en'
                      ? 'Classroom English Version'
                      : 'ಕನ್ನಡದಲ್ಲಿ ಸರಳ ವಿವರಣೆ (Kannada Bridge)'}
                  </span>
                  {canSpeakBridge ? (
                    <SpeakButton
                      id={`lesson-bridge-${activeLesson.id}`}
                      text={t(activeLesson.simpleExplanation, otherLanguage)}
                      language={otherLanguage}
                      rate={speechRate}
                      lessonId={activeLesson.id}
                      variant="compact"
                      activeSpeechId={activeSpeechId}
                      setActiveSpeechId={setActiveSpeechId}
                      label={
                        otherLanguage === 'en'
                          ? 'Hear in English'
                          : 'ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ'
                      }
                      onPlayed={onAudioPlayed}
                    />
                  ) : (
                    <span className="text-xs text-slate-500">
                      {bridgeTtsAvailability.reason}
                    </span>
                  )}
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-900">
                  {t(activeLesson.title, otherLanguage)}
                </p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {t(activeLesson.simpleExplanation, otherLanguage)}
                </p>
              </div>
            ) : null}
          </section>

          {/* Daily Village Example */}
          <section className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-semibold text-sm sm:text-base">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h3>{learnUi.exampleTitle}</h3>
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {activeLessonContent.dailyExample}
            </p>
          </section>

          {/* Key Takeaways */}
          <section className="space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              {learnUi.keyPointsTitle}
            </h3>
            <ul className="space-y-2.5">
              {activeLessonContent.keyTakeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                >
                  <span className="font-mono-num text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-md px-2 py-0.5 mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Classroom Word Bridge */}
          <section className="space-y-3 border-t border-slate-100 pt-6">
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              {learnUi.vocabTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activeLesson.vocabularyBridge.map((vocab) => (
                <div
                  key={vocab.enWord}
                  className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3 bg-slate-50/60"
                >
                  <div>
                    <p className="text-base font-bold text-slate-900">
                      {vocab.enWord}
                    </p>
                    <p className="text-base font-semibold text-teal-800 mt-0.5">
                      {vocab.knWord}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {vocab.knPronunciation}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-snug">
                      {t(vocab.meaning, language)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <SpeakButton
                      id={`vocab-en-${activeLesson.id}-${vocab.enWord}`}
                      text={vocab.enWord}
                      language="en"
                      rate={0.85}
                      variant="compact"
                      activeSpeechId={activeSpeechId}
                      setActiveSpeechId={setActiveSpeechId}
                      label="EN"
                      onPlayed={onAudioPlayed}
                    />
                    <SpeakButton
                      id={`vocab-kn-${activeLesson.id}-${vocab.enWord}`}
                      text={vocab.knWord}
                      language="kn"
                      rate={0.85}
                      variant="compact"
                      activeSpeechId={activeSpeechId}
                      setActiveSpeechId={setActiveSpeechId}
                      label="KN"
                      onPlayed={onAudioPlayed}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive 3-Question Lesson Quiz */}
          {lessonQuestions.length > 0 ? (
            <section
              aria-labelledby="lesson-quiz-heading"
              className="space-y-4 border-t border-slate-100 pt-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  id="lesson-quiz-heading"
                  className="font-display text-lg sm:text-xl font-bold text-slate-900"
                >
                  {learnUi.lessonQuizTitle}
                </h3>

                {savedLessonQuiz ? (
                  <span className="font-mono-num text-xs sm:text-sm font-semibold text-teal-800 tabular-nums">
                    {quizUi.bestScore}: {savedLessonQuiz.bestScore}/
                    {savedLessonQuiz.totalQuestions}
                  </span>
                ) : null}
              </div>

              <div className="space-y-4">
                {lessonQuestions.map((q, qIdx) => {
                  const chosen = lessonAnswers[q.id];
                  const hasAnswered = chosen !== undefined;
                  const isCorrect = chosen === q.correctIndex;
                  const qLocalized = getQuestionLocalized(
                    q,
                    selectedLanguageCode,
                    language
                  );

                  return (
                    <div
                      key={q.id}
                      className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3.5 bg-slate-50/40"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug flex-1">
                          <span className="font-mono-num text-teal-800 mr-2">
                            {qIdx + 1}.
                          </span>
                          {qLocalized.question}
                        </p>

                        {canSpeakQuizItems ? (
                          <SpeakButton
                            id={`lquiz-q-${q.id}`}
                            text={`${qLocalized.question}. ${qLocalized.options
                              .map(
                                (opt, idx) => `${OPTION_LETTERS[idx]}: ${opt}`
                              )
                              .join('. ')}`}
                            language={ttsLang}
                            rate={speechRate}
                            variant="compact"
                            activeSpeechId={activeSpeechId}
                            setActiveSpeechId={setActiveSpeechId}
                            label={t(UI_STRINGS.quiz.listenQuestion, ttsLang)}
                            onPlayed={onAudioPlayed}
                          />
                        ) : null}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {qLocalized.options.map((optText, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const isCorrectOption = optIdx === q.correctIndex;

                          let btnClass =
                            'border-slate-200 bg-white text-slate-900 hover:border-teal-400 hover:bg-teal-50/50';
                          if (hasAnswered) {
                            if (isCorrectOption) {
                              btnClass =
                                'border-emerald-500 bg-emerald-50 text-emerald-950';
                            } else if (isSelected) {
                              btnClass =
                                'border-rose-400 bg-rose-50 text-rose-950';
                            } else {
                              btnClass =
                                'border-slate-200 bg-white/60 text-slate-500';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={hasAnswered}
                              onClick={() =>
                                handleSelectLessonQuizOption(q.id, optIdx)
                              }
                              className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border-2 text-left flex items-center justify-between gap-2 text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="font-mono-num w-6 h-6 rounded-md bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center shrink-0">
                                  {OPTION_LETTERS[optIdx]}
                                </span>
                                <span className="leading-snug">{optText}</span>
                              </div>
                              {hasAnswered && isCorrectOption ? (
                                <CheckCircle2
                                  className="w-4 h-4 text-emerald-700 shrink-0"
                                  aria-hidden="true"
                                />
                              ) : hasAnswered && isSelected ? (
                                <XCircle
                                  className="w-4 h-4 text-rose-700 shrink-0"
                                  aria-hidden="true"
                                />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered ? (
                        <div
                          role="status"
                          className={`rounded-xl p-3.5 border text-xs sm:text-sm space-y-2 ${
                            isCorrect
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                              : 'bg-amber-50 border-amber-200 text-amber-950'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold">
                              {isCorrect
                                ? quizUi.correctFeedback
                                : quizUi.incorrectFeedback}
                            </span>
                            {canSpeakQuizItems ? (
                              <SpeakButton
                                id={`lquiz-exp-${q.id}`}
                                text={qLocalized.explanation}
                                language={ttsLang}
                                rate={speechRate}
                                variant="compact"
                                activeSpeechId={activeSpeechId}
                                setActiveSpeechId={setActiveSpeechId}
                                label={t(UI_STRINGS.ask.readAloud, ttsLang)}
                                onPlayed={onAudioPlayed}
                              />
                            ) : null}
                          </div>
                          <p className="leading-relaxed">
                            {qLocalized.explanation}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Lesson Quiz Score Summary Banner */}
              {allLessonQuestionsAnswered ? (
                <div
                  role="status"
                  className="rounded-2xl p-5 bg-teal-50 border border-teal-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-white border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                        {quizUi.scoreLabel}: {currentLessonQuizScore} /{' '}
                        {lessonQuestions.length} (
                        {Math.round(
                          (currentLessonQuizScore /
                            Math.max(1, lessonQuestions.length)) *
                            100
                        )}
                        %)
                      </p>
                      <p className="text-sm text-slate-700">
                        {currentLessonQuizScore === lessonQuestions.length
                          ? learnUi.perfectQuizNote
                          : learnUi.reviewQuizNote}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetLessonQuiz}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white border border-teal-300 text-teal-900 font-semibold text-sm hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{learnUi.lessonQuizReset}</span>
                  </button>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* Bottom Completion & Full Subject Quiz Actions */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={() => onToggleComplete(activeLesson.id)}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-semibold text-sm sm:text-base transition-colors whitespace-nowrap cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
                  : 'bg-teal-700 text-white hover:bg-teal-800'
              }`}
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>
                {isCompleted ? learnUi.completedLabel : learnUi.markComplete}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onStartSubjectQuiz(activeLesson.subject)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-slate-100 text-slate-900 font-semibold text-sm sm:text-base hover:bg-slate-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{learnUi.practiceQuiz}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
}
