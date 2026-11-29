import { useEffect, useState } from 'react';
import { Wifi, WifiOff, X } from 'lucide-react';
import type { Language, NavTab, SubjectId } from './types/learning';
import { LESSONS } from './data/educationalData';
import { UI_STRINGS, t } from './data/uiStrings';
import {
  loadConfiguredLanguages,
  removeCustomLanguage,
  saveCustomLanguage,
  type MotherTongueOption,
} from './data/languagesConfig';
import { useStudentProgress } from './hooks/useStudentProgress';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useOfflinePack } from './hooks/useOfflinePack';
import { preloadBrowserVoices, stopSpeaking } from './utils/speech';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { LearnView } from './components/LearnView';
import { AskView } from './components/AskView';
import { QuizView } from './components/QuizView';

const LANG_STORAGE_KEY = 'triballearn_vaani_lang_v1';
const MOTHER_TONGUE_STORAGE_KEY = 'triballearn_vaani_mother_tongue_v1';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'kn' ? 'kn' : 'en';
  } catch {
    return 'en';
  }
}

function getInitialMotherTongue(): string {
  if (typeof window === 'undefined') return 'en';
  try {
    return window.localStorage.getItem(MOTHER_TONGUE_STORAGE_KEY) || getInitialLanguage();
  } catch {
    return 'en';
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [availableLanguages, setAvailableLanguages] = useState<
    MotherTongueOption[]
  >(loadConfiguredLanguages);
  const [selectedMotherTongueCode, setSelectedMotherTongueCode] = useState<string>(
    getInitialMotherTongue
  );

  const [learnSubject, setLearnSubject] = useState<SubjectId | 'all'>('all');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    LESSONS[0].id
  );
  const [learnInitialShowReader, setLearnInitialShowReader] = useState(false);
  const [quizInitialSubject, setQuizInitialSubject] = useState<
    SubjectId | 'all'
  >('all');
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);

  const { isOnline, justDisconnected, justReconnected, dismissNotice } =
    useOnlineStatus();
  const {
    packMeta,
    isDownloading,
    downloadProgress,
    downloadFeedback,
    downloadLessons,
  } = useOfflinePack();

  const {
    progress,
    toggleLessonComplete,
    recordQuizScore,
    recordLessonQuizScore,
    incrementQuestionsAsked,
    incrementAudioPlayed,
  } = useStudentProgress();

  useEffect(() => {
    preloadBrowserVoices();
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
      document.documentElement.lang = language === 'kn' ? 'kn' : 'en';
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        MOTHER_TONGUE_STORAGE_KEY,
        selectedMotherTongueCode
      );
    } catch {
      // Ignore storage errors
    }
  }, [selectedMotherTongueCode]);

  const handleSelectTab = (tab: NavTab) => {
    stopSpeaking();
    setActiveSpeechId(null);
    if (tab === 'learn') {
      setLearnInitialShowReader(false);
    }
    if (tab === 'quiz' && activeTab !== 'quiz') {
      setQuizInitialSubject('all');
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLanguageCode = (code: string) => {
    stopSpeaking();
    setActiveSpeechId(null);
    setSelectedMotherTongueCode(code);
    if (code === 'en' || code === 'kn') {
      setLanguage(code);
    }
  };

  const handleAddCustomLanguage = (
    name: string,
    nativeLabel: string,
    hint: string
  ) => {
    const updated = saveCustomLanguage(name, nativeLabel, hint);
    setAvailableLanguages(updated);
    const created = updated[updated.length - 1];
    if (created) {
      setSelectedMotherTongueCode(created.code);
    }
  };

  const handleRemoveCustomLanguage = (code: string) => {
    const updated = removeCustomLanguage(code);
    setAvailableLanguages(updated);
    if (selectedMotherTongueCode === code) {
      setSelectedMotherTongueCode(language);
    }
  };

  const selectedLanguageOption =
    availableLanguages.find((l) => l.code === selectedMotherTongueCode) ||
    availableLanguages[0];
  const selectedLanguageName = selectedLanguageOption?.name.en || 'English';

  const handleOpenSubjectLessons = (subject: SubjectId) => {
    stopSpeaking();
    setActiveSpeechId(null);
    setLearnSubject(subject);
    const first = LESSONS.find((l) => l.subject === subject);
    if (first) setSelectedLessonId(first.id);
    setLearnInitialShowReader(false);
    setActiveTab('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubjectQuiz = (subject: SubjectId) => {
    stopSpeaking();
    setActiveSpeechId(null);
    setQuizInitialSubject(subject);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        language={language}
        selectedMotherTongueCode={selectedMotherTongueCode}
        availableLanguages={availableLanguages}
        onSelectLanguageCode={handleSelectLanguageCode}
        isOnline={isOnline}
      />

      {/* Friendly Internet Disconnect / Reconnect Banner */}
      {justDisconnected ? (
        <div
          role="status"
          aria-live="polite"
          className="bg-amber-50 border-b border-amber-200 px-4 py-2.5"
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm text-amber-950">
            <div className="flex items-center gap-2">
              <WifiOff className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>
                {language === 'kn'
                  ? 'ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ. ಆಫ್‌ಲೈನ್ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ — ಉಳಿಸಿದ ಪಾಠಗಳು, ರಸಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಆಫ್‌ಲೈನ್ ಪ್ರಶ್ನೋತ್ತರ ಬಳಸಬಹುದು.'
                  : 'Internet disconnected. Switched to Offline Mode — saved lessons, quizzes, and the offline school Q&A library are ready to use.'}
              </span>
            </div>
            <button
              type="button"
              onClick={dismissNotice}
              aria-label="Dismiss offline notice"
              className="p-1 rounded-lg text-amber-800 hover:bg-amber-100 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : justReconnected ? (
        <div
          role="status"
          aria-live="polite"
          className="bg-emerald-50 border-b border-emerald-200 px-4 py-2.5"
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm text-emerald-950">
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>
                {language === 'kn'
                  ? 'ಇಂಟರ್ನೆಟ್ ಮರಳಿ ಬಂದಿದೆ! ಆನ್‌ಲೈನ್ AI ಮೋಡ್ ಈಗ ಸಿದ್ಧವಾಗಿದೆ.'
                  : 'Back online! Online AI answers and quiz generation are available again.'}
              </span>
            </div>
            <button
              type="button"
              onClick={dismissNotice}
              aria-label="Dismiss online notice"
              className="p-1 rounded-lg text-emerald-800 hover:bg-emerald-100 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-24 md:pb-14">
        {activeTab === 'home' ? (
          <HomeView
            language={language}
            progress={progress}
            activeSpeechId={activeSpeechId}
            setActiveSpeechId={setActiveSpeechId}
            onNavigate={handleSelectTab}
            onOpenSubjectLessons={handleOpenSubjectLessons}
            onOpenSubjectQuiz={handleOpenSubjectQuiz}
            onAudioPlayed={incrementAudioPlayed}
            isOnline={isOnline}
            packMeta={packMeta}
            isDownloadingPack={isDownloading}
            downloadProgress={downloadProgress}
            downloadFeedback={downloadFeedback}
            onDownloadLessons={() =>
              void downloadLessons(language, selectedMotherTongueCode)
            }
          />
        ) : null}

        {activeTab === 'learn' ? (
          <LearnView
            language={language}
            selectedLanguageCode={selectedMotherTongueCode}
            selectedLanguageName={selectedLanguageName}
            selectedSubject={learnSubject}
            onSelectSubject={setLearnSubject}
            selectedLessonId={selectedLessonId}
            onSelectLessonId={setSelectedLessonId}
            completedLessonIds={progress.completedLessonIds}
            lessonQuizRecords={progress.lessonQuizRecords}
            onToggleComplete={toggleLessonComplete}
            onRecordLessonQuizScore={recordLessonQuizScore}
            activeSpeechId={activeSpeechId}
            setActiveSpeechId={setActiveSpeechId}
            onStartSubjectQuiz={handleOpenSubjectQuiz}
            onAudioPlayed={incrementAudioPlayed}
            initialShowReader={learnInitialShowReader}
            isOnline={isOnline}
            packMeta={packMeta}
            isDownloadingPack={isDownloading}
            downloadProgress={downloadProgress}
            downloadFeedback={downloadFeedback}
            onDownloadLessons={() =>
              void downloadLessons(language, selectedMotherTongueCode)
            }
          />
        ) : null}

        {activeTab === 'ask' ? (
          <AskView
            language={language}
            selectedLangCode={selectedMotherTongueCode}
            availableLanguages={availableLanguages}
            onSelectLanguageCode={handleSelectLanguageCode}
            onAddCustomLanguage={handleAddCustomLanguage}
            onRemoveCustomLanguage={handleRemoveCustomLanguage}
            activeSpeechId={activeSpeechId}
            setActiveSpeechId={setActiveSpeechId}
            onQuestionAsked={incrementQuestionsAsked}
            onAudioPlayed={incrementAudioPlayed}
            onOpenSubject={handleOpenSubjectLessons}
            isOnline={isOnline}
          />
        ) : null}

        {activeTab === 'quiz' ? (
          <QuizView
            key={quizInitialSubject}
            language={language}
            selectedLanguageCode={selectedMotherTongueCode}
            selectedLanguageName={selectedLanguageName}
            initialSubject={quizInitialSubject}
            progress={progress}
            activeSpeechId={activeSpeechId}
            setActiveSpeechId={setActiveSpeechId}
            onRecordQuizScore={recordQuizScore}
            onAudioPlayed={incrementAudioPlayed}
            isOnline={isOnline}
          />
        ) : null}
      </main>

      {/* Quiet Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
          <p>
            <strong className="font-semibold text-slate-900">
              {UI_STRINGS.brandName}
            </strong>{' '}
            · {t(UI_STRINGS.tagline, language)}
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleSelectTab('learn')}
              className="hover:text-slate-900 cursor-pointer"
            >
              {t(UI_STRINGS.nav.learn, language)}
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('ask')}
              className="hover:text-slate-900 cursor-pointer"
            >
              {t(UI_STRINGS.nav.ask, language)}
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('quiz')}
              className="hover:text-slate-900 cursor-pointer"
            >
              {t(UI_STRINGS.nav.quiz, language)}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
