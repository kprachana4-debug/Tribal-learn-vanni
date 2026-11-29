import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  Sparkles,
  Loader2,
  AlertCircle,
  WifiOff,
  VolumeX,
} from 'lucide-react';
import type {
  Language,
  Lesson,
  QuizQuestion,
  StudentProgress,
  SubjectId,
} from '../types/learning';
import {
  LESSONS,
  QUIZ_QUESTIONS,
  SUBJECTS,
} from '../data/educationalData';
import {
  getLessonLocalized,
  getQuestionLocalized,
  getQuizUiStrings,
  getSubjectLocalized,
} from '../data/languageHelpers';
import {
  getOfflineLessons,
  getOfflineQuizzes,
  getSavedAiQuizSets,
  saveGeneratedAiQuizSet,
  type SavedAiQuizSet,
} from '../utils/offlineDb';
import { SpeakButton } from './SpeakButton';
import {
  getTtsAvailability,
  preloadBrowserVoices,
  stopSpeaking,
  subscribeVoicesChanged,
} from '../utils/speech';

interface QuizViewProps {
  language: Language;
  selectedLanguageCode: string;
  selectedLanguageName: string;
  initialSubject: SubjectId | 'all';
  progress: StudentProgress;
  activeSpeechId: string | null;
  setActiveSpeechId: (id: string | null) => void;
  onRecordQuizScore: (
    subject: SubjectId | 'all',
    score: number,
    total: number
  ) => void;
  onAudioPlayed: () => void;
  isOnline: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizView({
  language,
  selectedLanguageCode,
  selectedLanguageName,
  initialSubject,
  progress,
  activeSpeechId,
  setActiveSpeechId,
  onRecordQuizScore,
  onAudioPlayed,
  isOnline,
}: QuizViewProps) {
  const [offlineLessons, setOfflineLessons] = useState<Lesson[]>(LESSONS);
  const [offlineQuizzes, setOfflineQuizzes] =
    useState<QuizQuestion[]>(QUIZ_QUESTIONS);
  const [savedAiQuizzes, setSavedAiQuizzes] = useState<SavedAiQuizSet[]>([]);
  const [voicesVersion, setVoicesVersion] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<
    SubjectId | 'all' | null
  >(initialSubject === 'all' ? null : initialSubject);
  const [selectedLessonFilter, setSelectedLessonFilter] = useState<
    string | null
  >(null);
  const [aiQuizQuestions, setAiQuizQuestions] = useState<QuizQuestion[] | null>(
    null
  );
  const [aiQuizLanguageCode, setAiQuizLanguageCode] = useState<string | null>(
    null
  );
  const [aiQuizSubject, setAiQuizSubject] = useState<SubjectId | 'all'>('science');
  const [aiQuizCount, setAiQuizCount] = useState<number>(3);
  const [isGeneratingAiQuiz, setIsGeneratingAiQuiz] = useState(false);
  const [aiQuizError, setAiQuizError] = useState<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  void voicesVersion;
  const ttsAvailability = getTtsAvailability(
    selectedLanguageCode,
    isOnline,
    language,
    selectedLanguageName
  );
  const ttsSupported = ttsAvailability.available;
  const quizUi = getQuizUiStrings(selectedLanguageCode, language);

  useEffect(() => {
    preloadBrowserVoices();
    const unsubVoices = subscribeVoicesChanged(() => {
      setVoicesVersion((v) => v + 1);
    });
    let active = true;
    void getOfflineLessons().then((loadedLessons) => {
      if (active && loadedLessons.length > 0) setOfflineLessons(loadedLessons);
    });
    void getOfflineQuizzes().then((loaded) => {
      if (active && loaded.length > 0) setOfflineQuizzes(loaded);
    });
    void getSavedAiQuizSets().then((savedSets) => {
      if (active) setSavedAiQuizzes(savedSets);
    });
    return () => {
      active = false;
      unsubVoices();
    };
  }, []);

  // Automatically sync active quiz state when language changes in Ask or Navbar
  useEffect(() => {
    stopSpeaking();
    setActiveSpeechId(null);
    setAiQuizError(null);

    if (aiQuizQuestions && aiQuizLanguageCode) {
      const bothStandard =
        (aiQuizLanguageCode === 'en' || aiQuizLanguageCode === 'kn') &&
        (selectedLanguageCode === 'en' || selectedLanguageCode === 'kn');
      if (!bothStandard && aiQuizLanguageCode !== selectedLanguageCode) {
        setAiQuizQuestions(null);
        setAiQuizLanguageCode(null);
        setSelectedCategory(null);
        setSelectedLessonFilter(null);
        setCurrentIndex(0);
        setSelectedOption(null);
        setAnswers({});
        setShowResults(false);
      }
    }
  }, [selectedLanguageCode, aiQuizQuestions, aiQuizLanguageCode, setActiveSpeechId]);

  const hasPerLanguageSubset =
    selectedLanguageCode === 'sat' || selectedLanguageCode === 'bhb';

  const languageOfflineQuizzes = hasPerLanguageSubset
    ? offlineQuizzes.filter((q) => Boolean(q.translations?.[selectedLanguageCode]))
    : offlineQuizzes;

  // Ensure current lesson filter stays valid if switching into a language subset
  useEffect(() => {
    if (selectedLessonFilter) {
      const hasMatches = languageOfflineQuizzes.some(
        (q) => q.lessonId === selectedLessonFilter
      );
      if (!hasMatches) {
        setSelectedLessonFilter(null);
        setCurrentIndex(0);
        setSelectedOption(null);
        setAnswers({});
        setShowResults(false);
      }
    }
  }, [selectedLessonFilter, languageOfflineQuizzes]);

  const matchingSavedAiQuizzes = savedAiQuizzes.filter(
    (s) =>
      s.language === selectedLanguageCode ||
      ((selectedLanguageCode === 'en' || selectedLanguageCode === 'kn') &&
        (s.language === 'en' || s.language === 'kn'))
  );

  const activeQuestions: QuizQuestion[] = aiQuizQuestions
    ? aiQuizQuestions
    : selectedCategory === null
      ? []
      : selectedLessonFilter
        ? languageOfflineQuizzes.filter((q) => q.lessonId === selectedLessonFilter)
        : selectedCategory === 'all'
          ? languageOfflineQuizzes
          : languageOfflineQuizzes.filter((q) => q.subject === selectedCategory);

  const startQuizFor = (
    cat: SubjectId | 'all',
    lessonId: string | null = null
  ) => {
    stopSpeaking();
    setActiveSpeechId(null);
    setAiQuizQuestions(null);
    setAiQuizLanguageCode(null);
    setAiQuizError(null);
    setSelectedCategory(cat);
    setSelectedLessonFilter(lessonId);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setShowResults(false);
  };

  const startSavedAiQuiz = (savedSet: SavedAiQuizSet) => {
    stopSpeaking();
    setActiveSpeechId(null);
    setAiQuizError(null);
    setAiQuizSubject(savedSet.subject);
    setAiQuizQuestions(savedSet.questions);
    setAiQuizLanguageCode(savedSet.language);
    setSelectedCategory(savedSet.subject);
    setSelectedLessonFilter(null);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setShowResults(false);
  };

  const handleGenerateAiQuiz = async (
    targetSubject: SubjectId | 'all' = aiQuizSubject,
    count: number = aiQuizCount
  ) => {
    if (!isOnline) {
      setAiQuizError(quizUi.offlineAiError);
      return;
    }

    stopSpeaking();
    setActiveSpeechId(null);
    setIsGeneratingAiQuiz(true);
    setAiQuizError(null);

    try {
      const resp = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: targetSubject,
          language,
          selectedLanguageCode,
          selectedLanguageName,
          count,
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        questions?: QuizQuestion[];
        languageCode?: string;
        message?: string;
      };

      if (!resp.ok || !data.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        setAiQuizError(
          typeof data.message === 'string' && selectedLanguageCode === 'en'
            ? data.message
            : quizUi.apiFailedError
        );
        return;
      }

      const generatedLang = data.languageCode || selectedLanguageCode;
      const savedRecord = await saveGeneratedAiQuizSet(
        targetSubject,
        generatedLang,
        data.questions,
        selectedLanguageName
      );
      setSavedAiQuizzes((prev) => [savedRecord, ...prev]);

      setAiQuizSubject(targetSubject);
      setAiQuizQuestions(data.questions);
      setAiQuizLanguageCode(generatedLang);
      setSelectedCategory(targetSubject);
      setSelectedLessonFilter(null);
      setCurrentIndex(0);
      setSelectedOption(null);
      setAnswers({});
      setShowResults(false);
    } catch {
      setAiQuizError(quizUi.serverError);
    } finally {
      setIsGeneratingAiQuiz(false);
    }
  };

  const handleChooseOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    const currentQ = activeQuestions[currentIndex];
    if (!currentQ) return;
    setSelectedOption(optionIdx);
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionIdx,
    }));
  };

  const handleNext = () => {
    stopSpeaking();
    setActiveSpeechId(null);
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      const finalScore = activeQuestions.reduce((sum, q) => {
        return sum + (answers[q.id] === q.correctIndex ? 1 : 0);
      }, 0);
      if (selectedCategory && !selectedLessonFilter) {
        onRecordQuizScore(selectedCategory, finalScore, activeQuestions.length);
      }
      setShowResults(true);
    }
  };

  // Mode 1: 8-Subject & Mixed Practice Picker
  if (selectedCategory === null || activeQuestions.length === 0) {
    const allRec = progress.quizRecords['all'];

    return (
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {quizUi.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            {quizUi.subtitle}
          </p>
        </div>

        {/* AI Practice Quiz Generator Card */}
        <section className="bg-teal-50/70 border border-teal-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-900">
                <Sparkles className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>{quizUi.aiCardBadge}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700">
                {quizUi.aiCardDesc}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label={quizUi.subjectSelectAria}
              value={aiQuizSubject}
              onChange={(e) =>
                setAiQuizSubject(e.target.value as SubjectId | 'all')
              }
              disabled={isGeneratingAiQuiz}
              className="min-h-[46px] px-3.5 py-2 rounded-xl border border-teal-300 bg-white text-sm font-semibold text-slate-900 focus:border-teal-700 focus:outline-none cursor-pointer"
            >
              {SUBJECTS.map((subj) => {
                const subjText = getSubjectLocalized(
                  subj.id,
                  selectedLanguageCode,
                  language
                );
                return (
                  <option key={subj.id} value={subj.id}>
                    {subjText.name}
                  </option>
                );
              })}
              <option value="all">{quizUi.allSubjectsLabel}</option>
            </select>

            <select
              aria-label={quizUi.countSelectAria}
              value={aiQuizCount}
              onChange={(e) => setAiQuizCount(Number(e.target.value))}
              disabled={isGeneratingAiQuiz}
              className="min-h-[46px] px-3.5 py-2 rounded-xl border border-teal-300 bg-white text-sm font-semibold text-slate-900 focus:border-teal-700 focus:outline-none cursor-pointer"
            >
              <option value={3}>{quizUi.questionsCountLabel(3)}</option>
              <option value={5}>{quizUi.questionsCountLabel(5)}</option>
            </select>

            <button
              type="button"
              disabled={isGeneratingAiQuiz || !isOnline}
              onClick={() => void handleGenerateAiQuiz(aiQuizSubject, aiQuizCount)}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-teal-700 text-white font-semibold text-sm sm:text-base hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              {isGeneratingAiQuiz ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                  <span>{quizUi.generatingBtn}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{quizUi.generateBtn}</span>
                </>
              )}
            </button>
          </div>

          {!isOnline ? (
            <div
              role="status"
              className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950"
            >
              <WifiOff className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{quizUi.offlineNotice}</span>
            </div>
          ) : null}

          {aiQuizError ? (
            <div
              role="alert"
              className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950"
            >
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{aiQuizError}</span>
            </div>
          ) : null}
        </section>

        {/* Saved AI Quizzes cached in IndexedDB for Offline Practice */}
        {matchingSavedAiQuizzes.length > 0 ? (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                {quizUi.savedAiTitle}
              </h2>
              <span className="text-xs font-semibold text-emerald-800">
                {matchingSavedAiQuizzes.length} {quizUi.savedCountSuffix}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {matchingSavedAiQuizzes.slice(0, 6).map((savedSet) => {
                const subjLabel =
                  savedSet.subject === 'all'
                    ? quizUi.allSubjectsLabel
                    : getSubjectLocalized(
                        savedSet.subject,
                        selectedLanguageCode,
                        language
                      ).name;
                return (
                  <button
                    key={savedSet.id}
                    type="button"
                    onClick={() => startSavedAiQuiz(savedSet)}
                    className="text-left p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 transition-colors cursor-pointer space-y-1"
                  >
                    <p className="text-sm font-bold text-slate-900">
                      {subjLabel} ({savedSet.questions.length} {quizUi.questionsWord})
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(savedSet.createdAt).toLocaleDateString()}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SUBJECTS.map((subj) => {
            const subjQuestions = languageOfflineQuizzes.filter(
              (q) => q.subject === subj.id
            );
            const subjLessons = offlineLessons.filter(
              (l) =>
                l.subject === subj.id &&
                subjQuestions.some((q) => q.lessonId === l.id)
            );
            const subjText = getSubjectLocalized(
              subj.id,
              selectedLanguageCode,
              language
            );
            const rec = progress.quizRecords[subj.id];
            const bestPct = rec
              ? Math.round(
                  (rec.bestScore / Math.max(1, rec.totalQuestions)) * 100
                )
              : null;

            return (
              <div
                key={subj.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span className="tabular-nums">
                      {subjQuestions.length} {quizUi.questionsWord} ·{' '}
                      {subjLessons.length} {quizUi.lessonsWord}
                    </span>
                    {rec ? (
                      <span className="tabular-nums font-semibold text-teal-800">
                        {quizUi.bestScore}: {rec.bestScore}/{rec.totalQuestions} (
                        {bestPct}%)
                      </span>
                    ) : null}
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900 mb-1.5">
                    {subjText.name}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mb-4">
                    {subjText.shortDesc}
                  </p>

                  {/* Quick 3-Question Lesson Quiz Buttons */}
                  <div className="space-y-1.5 border-t border-slate-100 pt-3">
                    <p className="text-xs font-semibold text-slate-500">
                      {quizUi.lessonQuizPrompt}
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {subjLessons.map((lesson, idx) => {
                        const lessonContent = getLessonLocalized(
                          lesson,
                          selectedLanguageCode,
                          language
                        );
                        const lessonQCount = subjQuestions.filter(
                          (q) => q.lessonId === lesson.id
                        ).length;
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => startQuizFor(subj.id, lesson.id)}
                            className="text-left text-xs sm:text-sm font-medium text-teal-900 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-lg px-3 py-2 transition-colors cursor-pointer flex items-center justify-between gap-2"
                          >
                            <span className="truncate">
                              {idx + 1}. {lessonContent.title}
                            </span>
                            <span className="text-xs text-teal-700 font-semibold shrink-0">
                              {quizUi.lessonQuizShort(lessonQCount)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => startQuizFor(subj.id, null)}
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-xl bg-teal-700 text-white font-semibold text-base hover:bg-teal-800 transition-colors cursor-pointer"
                >
                  <span>
                    {quizUi.startQuiz} ({subjQuestions.length})
                  </span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            );
          })}

          {/* Mixed All 8 Subjects Card */}
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                <span className="tabular-nums">
                  {languageOfflineQuizzes.length} {quizUi.questionsWord}
                </span>
                {allRec ? (
                  <span className="tabular-nums font-semibold text-amber-800">
                    {quizUi.bestScore}: {allRec.bestScore}/{allRec.totalQuestions}
                  </span>
                ) : null}
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 mb-1">
                {quizUi.allSubjectsLabel}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                {quizUi.mixedDesc}
              </p>
            </div>

            <button
              type="button"
              onClick={() => startQuizFor('all', null)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold text-base hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{quizUi.startQuiz}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Mode 2: Results Screen
  if (showResults) {
    const score = activeQuestions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const total = activeQuestions.length;
    const pct = Math.round((score / Math.max(1, total)) * 100);
    const titleName =
      selectedCategory === 'all'
        ? quizUi.allSubjectsLabel
        : getSubjectLocalized(selectedCategory, selectedLanguageCode, language)
            .name;

    const encouragement =
      pct >= 75 ? quizUi.encouragementHigh : quizUi.encouragementLow;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" aria-hidden="true" />
          </div>

          <div>
            <p className="text-sm font-semibold text-teal-800 mb-1">
              {titleName}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {quizUi.resultsTitle}
            </h1>
          </div>

          <div className="py-4 px-6 bg-slate-50 border border-slate-200 rounded-2xl inline-block">
            <p className="text-xs sm:text-sm text-slate-600 mb-1">
              {quizUi.scoreLabel}
            </p>
            <p className="font-mono-num text-4xl font-bold text-teal-800 tabular-nums">
              {score} / {total} ({pct}%)
            </p>
          </div>

          <p className="text-base text-slate-700 max-w-lg mx-auto">
            {encouragement}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {aiQuizQuestions ? (
              <button
                type="button"
                disabled={isGeneratingAiQuiz}
                onClick={() =>
                  void handleGenerateAiQuiz(selectedCategory, aiQuizCount)
                }
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 text-white font-semibold text-base hover:bg-teal-800 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isGeneratingAiQuiz ? (
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                ) : (
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{quizUi.generateAnotherAi}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => startQuizFor(selectedCategory, selectedLessonFilter)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 text-white font-semibold text-base hover:bg-teal-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{quizUi.tryAgain}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setAiQuizQuestions(null);
                setAiQuizLanguageCode(null);
                setSelectedCategory(null);
                setSelectedLessonFilter(null);
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl bg-slate-100 text-slate-900 font-semibold text-base hover:bg-slate-200 transition-colors cursor-pointer"
            >
              {quizUi.chooseAnother}
            </button>
          </div>
        </section>

        {/* Answer Review */}
        <section className="space-y-3">
          {activeQuestions.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            const qText = getQuestionLocalized(
              q,
              selectedLanguageCode,
              language
            );
            const correctOptionText =
              qText.options[q.correctIndex] ?? qText.options[0] ?? '';

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold text-slate-900 text-sm sm:text-base">
                    <span className="font-mono-num text-slate-500 mr-2">
                      {idx + 1}.
                    </span>
                    {qText.question}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>{quizUi.correctTag}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{quizUi.reviewTag}</span>
                      </>
                    )}
                  </span>
                </div>
                <p className="text-sm text-teal-900 font-medium">
                  {quizUi.correctAnswerPrefix} {correctOptionText}
                </p>
                <p className="text-xs sm:text-sm text-slate-600">
                  {qText.explanation}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  // Mode 3: Active Question Runner
  const safeIndex = Math.min(currentIndex, Math.max(0, activeQuestions.length - 1));
  const currentQuestion = activeQuestions[safeIndex];
  const currentQText = getQuestionLocalized(
    currentQuestion,
    selectedLanguageCode,
    language
  );
  const currentSubjText = getSubjectLocalized(
    currentQuestion.subject,
    selectedLanguageCode,
    language
  );
  const progressPct = Math.round(
    ((safeIndex + 1) / Math.max(1, activeQuestions.length)) * 100
  );
  const questionAudioText = `${currentQText.question}. ${currentQText.options
    .map((opt, idx) => `${OPTION_LETTERS[idx]}: ${opt}`)
    .join('. ')}`;

  const hasAnswered = selectedOption !== null;
  const isRight = selectedOption === currentQuestion.correctIndex;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Quiz Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            setActiveSpeechId(null);
            setAiQuizQuestions(null);
            setAiQuizLanguageCode(null);
            setSelectedCategory(null);
            setSelectedLessonFilter(null);
          }}
          className="min-h-[44px] px-3 py-2 -ml-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
        >
          ← {quizUi.chooseAnother}
        </button>

        <p className="font-mono-num text-sm font-semibold text-slate-700 tabular-nums">
          {quizUi.questionWord} {safeIndex + 1} {quizUi.ofWord}{' '}
          {activeQuestions.length}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-teal-700 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs sm:text-sm font-semibold text-teal-800">
            {currentSubjText.name}
          </span>

          {ttsSupported ? (
            <SpeakButton
              id={`quiz-q-${currentQuestion.id}`}
              text={questionAudioText}
              language={selectedLanguageCode}
              languageName={selectedLanguageName}
              variant="compact"
              activeSpeechId={activeSpeechId}
              setActiveSpeechId={setActiveSpeechId}
              label={
                selectedLanguageCode === 'kn'
                  ? 'ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ'
                  : 'Listen to Question'
              }
              stopLabel={
                selectedLanguageCode === 'kn' ? 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ' : 'Stop Audio'
              }
              onPlayed={onAudioPlayed}
            />
          ) : ttsAvailability.reason || quizUi.ttsNote ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{ttsAvailability.reason || quizUi.ttsNote}</span>
            </span>
          ) : null}
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {currentQText.question}
        </h2>

        {/* Answer Options */}
        <div className="space-y-3">
          {currentQText.options.map((optText, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === currentQuestion.correctIndex;

            let optionClasses =
              'border-slate-200 bg-white text-slate-900 hover:border-teal-400 hover:bg-teal-50/50';
            if (hasAnswered) {
              if (isCorrectOption) {
                optionClasses =
                  'border-emerald-500 bg-emerald-50 text-emerald-950';
              } else if (isSelected && !isCorrectOption) {
                optionClasses = 'border-rose-400 bg-rose-50 text-rose-950';
              } else {
                optionClasses = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleChooseOption(idx)}
                className={`w-full min-h-[56px] p-4 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${optionClasses}`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="font-mono-num w-8 h-8 rounded-lg bg-slate-100 text-slate-800 font-bold text-sm flex items-center justify-center shrink-0">
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-base font-medium leading-snug">
                    {optText}
                  </span>
                </div>

                {hasAnswered && isCorrectOption ? (
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 shrink-0"
                    aria-label="Correct option"
                  />
                ) : hasAnswered && isSelected && !isCorrectOption ? (
                  <XCircle
                    className="w-5 h-5 text-rose-700 shrink-0"
                    aria-label="Incorrect option"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback & Explanation */}
        {hasAnswered ? (
          <div
            role="status"
            className={`rounded-xl p-5 border space-y-3 ${
              isRight
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-base flex items-center gap-2">
                {isRight ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {isRight ? quizUi.correctFeedback : quizUi.incorrectFeedback}
                </span>
              </p>

              {ttsSupported ? (
                <SpeakButton
                  id={`quiz-exp-${currentQuestion.id}`}
                  text={currentQText.explanation}
                  language={selectedLanguageCode}
                  languageName={selectedLanguageName}
                  variant="compact"
                  activeSpeechId={activeSpeechId}
                  setActiveSpeechId={setActiveSpeechId}
                  label={
                    selectedLanguageCode === 'kn'
                      ? 'ಉತ್ತರವನ್ನು ಕೇಳಿ'
                      : 'Listen to Answer'
                  }
                  stopLabel={
                    selectedLanguageCode === 'kn' ? 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ' : 'Stop Audio'
                  }
                  onPlayed={onAudioPlayed}
                />
              ) : null}
            </div>

            <p className="text-sm sm:text-base leading-relaxed">
              {currentQText.explanation}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold text-base hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>
                  {safeIndex + 1 < activeQuestions.length
                    ? quizUi.nextQuestion
                    : quizUi.finishQuiz}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
