import { ArrowRight, CheckCircle2, Download, Loader2, Mic } from 'lucide-react';
import type { Language, NavTab, StudentProgress, SubjectId } from '../types/learning';
import { HERO_IMAGE_PATH, LESSONS, SUBJECTS } from '../data/educationalData';
import { UI_STRINGS, t } from '../data/uiStrings';
import type {
  DownloadProgressState,
  OfflinePackMeta,
} from '../utils/offlineDb';
import { SafeImage } from './SafeImage';
import { SpeakButton } from './SpeakButton';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeViewProps {
  language: Language;
  progress: StudentProgress;
  activeSpeechId: string | null;
  setActiveSpeechId: (id: string | null) => void;
  onNavigate: (tab: NavTab) => void;
  onOpenSubjectLessons: (subject: SubjectId) => void;
  onOpenSubjectQuiz: (subject: SubjectId) => void;
  onAudioPlayed: () => void;
  isOnline: boolean;
  packMeta: OfflinePackMeta;
  isDownloadingPack: boolean;
  downloadProgress: DownloadProgressState | null;
  downloadFeedback: string | null;
  onDownloadLessons: () => void;
}

export function HomeView({
  language,
  progress,
  activeSpeechId,
  setActiveSpeechId,
  onNavigate,
  onOpenSubjectLessons,
  onOpenSubjectQuiz,
  onAudioPlayed,
  isOnline,
  packMeta,
  isDownloadingPack,
  downloadProgress,
  downloadFeedback,
  onDownloadLessons,
}: HomeViewProps) {
  const totalLessons = LESSONS.length;
  const completedCount = progress.completedLessonIds.length;

  const allQuizEntries = [
    ...Object.values(progress.quizRecords),
    ...Object.values(progress.lessonQuizRecords),
  ];
  const averageQuizPct =
    allQuizEntries.length > 0
      ? Math.round(
          (allQuizEntries.reduce(
            (sum, rec) => sum + rec.bestScore / Math.max(1, rec.totalQuestions),
            0
          ) /
            allQuizEntries.length) *
            100
        )
      : 0;

  const welcomeSpeechText = `${t(UI_STRINGS.tagline, language)} ${t(
    UI_STRINGS.home.heroDesc,
    language
  )}`;

  return (
    <div className="space-y-12 md:space-y-16">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
          <p className="text-sm font-semibold text-teal-800 tracking-normal mb-3">
            {t(UI_STRINGS.tagline, language)}
          </p>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 leading-[1.18] mb-4"
            style={{ textWrap: 'balance' }}
          >
            {t(UI_STRINGS.home.heroTitle, language)}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7 max-w-2xl">
            {t(UI_STRINGS.home.heroDesc, language)}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 text-white font-semibold text-base hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 active:scale-[0.98]"
            >
              <span>{t(UI_STRINGS.home.startLearning, language)}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('ask')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 font-semibold text-base hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 active:scale-[0.98]"
            >
              <Mic className="w-5 h-5 shrink-0 text-amber-700" aria-hidden="true" />
              <span>{t(UI_STRINGS.home.askVoice, language)}</span>
            </button>

            <SpeakButton
              id="home-welcome"
              text={welcomeSpeechText}
              language={language}
              activeSpeechId={activeSpeechId}
              setActiveSpeechId={setActiveSpeechId}
              label={t(UI_STRINGS.home.listenWelcome, language)}
              stopLabel={t(UI_STRINGS.home.stopAudio, language)}
              onPlayed={onAudioPlayed}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[240px] sm:min-h-[300px] rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <SafeImage
              src={HERO_IMAGE_PATH}
              alt="Rural Indian students learning under a banyan tree with notebooks and golden voice waves"
              fallbackTitle="TribalLearn Vaani"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Offline Study & PWA Install Bar */}
      <section
        aria-label="Offline Study Controls"
        className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {packMeta.downloaded ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'kn'
                      ? `${packMeta.lessonCount} ಪಾಠಗಳು ಮತ್ತು ${packMeta.quizCount} ರಸಪ್ರಶ್ನೆಗಳು ಆಫ್‌ಲೈನ್‌ಗೆ ಸಿದ್ಧ`
                      : `${packMeta.lessonCount} Lessons & ${packMeta.quizCount} Quizzes Saved Offline`}
                  </span>
                </span>
              ) : (
                <span className="text-sm font-bold text-slate-900">
                  {language === 'kn'
                    ? 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕಲಿಯಲು ಪಾಠಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'
                    : 'Study Without Internet — Save Lessons & Quizzes on This Device'}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              {downloadFeedback
                ? downloadFeedback
                : isOnline
                  ? language === 'kn'
                    ? 'ಎಲ್ಲಾ 24 ಪಾಠಗಳು, 72 ರಸಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಆಫ್‌ಲೈನ್ ಪ್ರಶ್ನೋತ್ತರವನ್ನು ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿ.'
                    : 'Tap Download Lessons to cache all 24 lessons, 72 quizzes, images, and the offline school Q&A library.'
                  : language === 'kn'
                    ? 'ನೀವು ಈಗ ಆಫ್‌ಲೈನ್ ಮೋಡ್‌ನಲ್ಲಿದ್ದೀರಿ — ಉಳಿಸಿದ ಪಾಠಗಳು ಮತ್ತು ರಸಪ್ರಶ್ನೆಗಳು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.'
                    : 'You are currently offline — saved lessons, quizzes, and the offline school Q&A library work without internet.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={isDownloadingPack}
              onClick={onDownloadLessons}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 ${
                packMeta.downloaded
                  ? 'bg-emerald-50 border border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                  : 'bg-teal-700 text-white hover:bg-teal-800'
              }`}
            >
              {isDownloadingPack ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isDownloadingPack
                  ? downloadProgress
                    ? `${downloadProgress.percent}%`
                    : language === 'kn'
                      ? 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...'
                      : 'Downloading...'
                  : packMeta.downloaded
                    ? language === 'kn'
                      ? 'ಪಾಠಗಳನ್ನು ನವೀಕರಿಸಿ'
                      : 'Downloaded (Refresh)'
                    : language === 'kn'
                      ? 'ಪಾಠಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'
                      : 'Download Lessons'}
              </span>
            </button>

            <PWAInstallButton language={language} />
          </div>
        </div>

        {downloadProgress ? (
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={downloadProgress.percent}
            className="space-y-1.5 pt-1"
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
      </section>

      {/* Full-Width 4-Column Student Progress Strip */}
      <section aria-labelledby="progress-strip-heading">
        <h2
          id="progress-strip-heading"
          className="text-sm font-semibold text-slate-600 mb-3"
        >
          {t(UI_STRINGS.home.progressHeading, language)}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-xs sm:text-sm text-slate-600 mb-1">
              {t(UI_STRINGS.home.lessonsDone, language)}
            </p>
            <p className="font-mono-num text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {completedCount} / {totalLessons}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-xs sm:text-sm text-slate-600 mb-1">
              {t(UI_STRINGS.home.quizAverage, language)}
            </p>
            <p className="font-mono-num text-2xl sm:text-3xl font-bold text-teal-800 tabular-nums">
              {averageQuizPct}%
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-xs sm:text-sm text-slate-600 mb-1">
              {t(UI_STRINGS.home.questionsAsked, language)}
            </p>
            <p className="font-mono-num text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {progress.questionsAsked}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-xs sm:text-sm text-slate-600 mb-1">
              {t(UI_STRINGS.home.audioHeard, language)}
            </p>
            <p className="font-mono-num text-2xl sm:text-3xl font-bold text-amber-700 tabular-nums">
              {progress.audioPlayedCount}
            </p>
          </div>
        </div>
      </section>

      {/* Explore All 8 Clickable Subjects */}
      <section aria-labelledby="subjects-heading">
        <div className="mb-6">
          <h2
            id="subjects-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2"
          >
            {t(UI_STRINGS.home.subjectsHeading, language)}
          </h2>
          <p className="text-base text-slate-600">
            {t(UI_STRINGS.home.subjectsSub, language)}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SUBJECTS.map((subject) => {
            const subjectLessons = LESSONS.filter(
              (l) => l.subject === subject.id
            );
            const subjectCompleted = subjectLessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;
            const pct = Math.round(
              (subjectCompleted / Math.max(1, subjectLessons.length)) * 100
            );

            return (
              <article
                key={subject.id}
                onClick={() => onOpenSubjectLessons(subject.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenSubjectLessons(subject.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${t(subject.name, language)} — ${t(
                  UI_STRINGS.home.openLessons,
                  language
                )}`}
                className="group flex flex-col bg-white border border-slate-200 hover:border-teal-400 rounded-2xl overflow-hidden transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                  <SafeImage
                    src={subject.imageSrc}
                    alt={t(subject.name, language)}
                    fallbackTitle={t(subject.name, language)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col flex-1 p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                    <span>
                      {subjectLessons.length}{' '}
                      {language === 'kn' ? 'ಪಾಠಗಳು' : 'Lessons'}
                    </span>
                    <span className="tabular-nums font-medium text-teal-800">
                      {subjectCompleted}/{subjectLessons.length}{' '}
                      {language === 'kn' ? 'ಮುಗಿದಿದೆ' : 'done'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-teal-800 transition-colors mb-1.5">
                    {t(subject.name, language)}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                    {t(subject.shortDesc, language)}
                  </p>

                  {/* Subject Progress Bar */}
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full bg-teal-700 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenSubjectLessons(subject.id);
                      }}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-teal-700 text-white text-xs sm:text-sm font-semibold hover:bg-teal-800 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      {t(UI_STRINGS.home.openLessons, language)}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenSubjectQuiz(subject.id);
                      }}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 text-slate-900 text-xs sm:text-sm font-semibold hover:bg-slate-200 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
                    >
                      {t(UI_STRINGS.home.takeQuiz, language)}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How Voice Bridge Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
      >
        <h2
          id="how-it-works-heading"
          className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-6"
        >
          {t(UI_STRINGS.home.howItWorksTitle, language)}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-teal-900 mb-2">
              {t(UI_STRINGS.home.step1Title, language)}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(UI_STRINGS.home.step1Body, language)}
            </p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold text-teal-900 mb-2">
              {t(UI_STRINGS.home.step2Title, language)}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(UI_STRINGS.home.step2Body, language)}
            </p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold text-teal-900 mb-2">
              {t(UI_STRINGS.home.step3Title, language)}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(UI_STRINGS.home.step3Body, language)}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
