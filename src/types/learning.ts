export type Language = 'en' | 'kn';

export type SubjectId =
  | 'science'
  | 'math'
  | 'english'
  | 'kannada'
  | 'social'
  | 'evs'
  | 'gk'
  | 'computer';

export type NavTab = 'home' | 'learn' | 'ask' | 'quiz';

export interface LocalizedText {
  en: string;
  kn: string;
}

export interface VocabularyBridge {
  enWord: string;
  knWord: string;
  knPronunciation: string;
  meaning: LocalizedText;
}

export interface LessonLanguageContent {
  title: string;
  summary: string;
  simpleExplanation: string;
  dailyExample: string;
  keyTakeaways?: string[];
}

export interface Lesson {
  id: string;
  subject: SubjectId;
  order: number;
  durationMinutes: number;
  title: LocalizedText;
  summary: LocalizedText;
  simpleExplanation: LocalizedText;
  dailyExample: LocalizedText;
  keyTakeaways: LocalizedText[];
  vocabularyBridge: VocabularyBridge[];
  translations?: Record<string, LessonLanguageContent>;
}

export interface QuizLanguageContent {
  question: string;
  options: string[];
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  lessonId: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  translations?: Record<string, QuizLanguageContent>;
}

export interface QAEntry {
  id: string;
  subject: SubjectId;
  keywords: string[];
  question: LocalizedText;
  answer: LocalizedText;
  dailyExample: LocalizedText;
  relatedLessonId?: string;
  translations?: Record<
    string,
    {
      question: string;
      answer: string;
      dailyExample: string;
    }
  >;
}

export interface SubjectMeta {
  id: SubjectId;
  name: LocalizedText;
  shortDesc: LocalizedText;
  imageSrc: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export interface SubjectQuizRecord {
  bestScore: number;
  totalQuestions: number;
  lastScore: number;
  attempts: number;
}

export interface StudentProgress {
  completedLessonIds: string[];
  quizRecords: Record<string, SubjectQuizRecord>;
  lessonQuizRecords: Record<string, SubjectQuizRecord>;
  questionsAsked: number;
  audioPlayedCount: number;
}
