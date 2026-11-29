import type {
  Language,
  Lesson,
  LessonLanguageContent,
  QuizLanguageContent,
  QuizQuestion,
  SubjectId,
} from '../types/learning';
import { SUBJECT_MAP } from './subjectsMeta';
import { UI_STRINGS, t } from './uiStrings';
import {
  GONDI_LEARN_UI,
  GONDI_QUIZ_UI,
  GONDI_SUBJECT_META,
} from './gondiTranslations';
import {
  TRIBAL_QUIZ_UI,
  TRIBAL_SUBJECT_META,
  type QuizUiStrings,
} from './tribalOfflineQuizzes';

export interface LearnUiStrings {
  title: string;
  subtitle: string;
  allSubjects: string;
  backToList: string;
  minutesRead: string;
  exampleTitle: string;
  keyPointsTitle: string;
  lessonQuizTitle: string;
  lessonQuizReset: string;
  markComplete: string;
  completedLabel: string;
  practiceQuiz: string;
  offlineSavedBtn: string;
  offlineSavedDone: (count: number) => string;
  savingBtn: string;
  vocabTitle: string;
  perfectQuizNote: string;
  reviewQuizNote: string;
}

export function getSubjectLocalized(
  subjectId: SubjectId,
  selectedLanguageCode: string,
  baseLanguage: Language
): { name: string; shortDesc: string } {
  if (selectedLanguageCode === 'gon') {
    return GONDI_SUBJECT_META[subjectId];
  }
  if (selectedLanguageCode === 'sat' || selectedLanguageCode === 'bhb') {
    return TRIBAL_SUBJECT_META[selectedLanguageCode][subjectId];
  }
  const meta = SUBJECT_MAP[subjectId];
  const lang: Language =
    selectedLanguageCode === 'kn' || selectedLanguageCode === 'en'
      ? selectedLanguageCode
      : baseLanguage;
  return {
    name: t(meta.name, lang),
    shortDesc: t(meta.shortDesc, lang),
  };
}

export function getQuestionLocalized(
  q: QuizQuestion,
  selectedLanguageCode: string,
  baseLanguage: Language
): QuizLanguageContent {
  const tr = q.translations?.[selectedLanguageCode];
  if (tr && tr.question && Array.isArray(tr.options) && tr.options.length > 0) {
    return tr;
  }
  const lang: Language =
    selectedLanguageCode === 'kn' || selectedLanguageCode === 'en'
      ? selectedLanguageCode
      : baseLanguage;
  return {
    question: t(q.question, lang),
    options: q.options.map((opt) => t(opt, lang)),
    explanation: t(q.explanation, lang),
  };
}

export function getLessonLocalized(
  lesson: Lesson,
  selectedLanguageCode: string,
  baseLanguage: Language
): LessonLanguageContent & { keyTakeaways: string[] } {
  const tr = lesson.translations?.[selectedLanguageCode];
  const lang: Language =
    selectedLanguageCode === 'kn' || selectedLanguageCode === 'en'
      ? selectedLanguageCode
      : baseLanguage;
  if (tr && tr.title && tr.simpleExplanation) {
    return {
      title: tr.title,
      summary: tr.summary,
      simpleExplanation: tr.simpleExplanation,
      dailyExample: tr.dailyExample,
      keyTakeaways:
        tr.keyTakeaways && tr.keyTakeaways.length > 0
          ? tr.keyTakeaways
          : lesson.keyTakeaways.map((p) => t(p, lang)),
    };
  }
  return {
    title: t(lesson.title, lang),
    summary: t(lesson.summary, lang),
    simpleExplanation: t(lesson.simpleExplanation, lang),
    dailyExample: t(lesson.dailyExample, lang),
    keyTakeaways: lesson.keyTakeaways.map((p) => t(p, lang)),
  };
}

export function isNativeTtsLanguage(selectedLanguageCode: string): boolean {
  return selectedLanguageCode === 'en' || selectedLanguageCode === 'kn';
}

export function hasOfflineTranslationSupport(
  selectedLanguageCode: string
): boolean {
  return (
    selectedLanguageCode === 'en' ||
    selectedLanguageCode === 'kn' ||
    selectedLanguageCode === 'gon' ||
    selectedLanguageCode === 'sat' ||
    selectedLanguageCode === 'bhb'
  );
}

export function getQuizUiStrings(
  selectedLanguageCode: string,
  baseLanguage: Language
): QuizUiStrings {
  if (selectedLanguageCode === 'gon') {
    return {
      ...GONDI_QUIZ_UI,
      lessonQuizShort: () => GONDI_QUIZ_UI.lessonQuizShort,
    };
  }
  if (selectedLanguageCode === 'sat' || selectedLanguageCode === 'bhb') {
    return TRIBAL_QUIZ_UI[selectedLanguageCode];
  }
  const lang: Language =
    selectedLanguageCode === 'kn' || selectedLanguageCode === 'en'
      ? selectedLanguageCode
      : baseLanguage;

  if (lang === 'kn') {
    return {
      title: UI_STRINGS.quiz.title.kn,
      subtitle: UI_STRINGS.quiz.subtitle.kn,
      aiCardBadge: 'AI ಹೊಸ ರಸಪ್ರಶ್ನೆ ತಯಾರಿಸಿ',
      aiCardDesc:
        'ನಿಮ್ಮ ಆಯ್ಕೆಯ ವಿಷಯದಲ್ಲಿ ಹೊಸ ಪ್ರಶ್ನೆಗಳನ್ನು ಪಡೆಯಿರಿ ಮತ್ತು ತಕ್ಷಣ ಅಭ್ಯಾಸ ಮಾಡಿ.',
      subjectSelectAria: 'ರಸಪ್ರಶ್ನೆ ವಿಷಯ',
      countSelectAria: 'ಪ್ರಶ್ನೆಗಳ ಸಂಖ್ಯೆ',
      questionsCountLabel: (n: number) => `${n} ಪ್ರಶ್ನೆಗಳು`,
      allSubjectsLabel: UI_STRINGS.quiz.allSubjectsQuiz.kn,
      generateBtn: 'ಹೊಸ ರಸಪ್ರಶ್ನೆ ರಚಿಸಿ',
      generatingBtn: 'ತಯಾರಿಸಲಾಗುತ್ತಿದೆ...',
      offlineNotice:
        'ನೀವು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ. ಹೊಸ AI ರಸಪ್ರಶ್ನೆ ರಚಿಸಲು ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ — ಕೆಳಗಿನ 72 ಆಫ್‌ಲೈನ್ ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಈಗಲೇ ಅಭ್ಯಾಸ ಮಾಡಬಹುದು.',
      offlineAiError:
        'ಇಂಟರ್ನೆಟ್ ಲಭ್ಯವಿಲ್ಲ. ಹೊಸ AI ರಸಪ್ರಶ್ನೆ ರಚಿಸಲು ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ — ಕೆಳಗಿನ ಉಳಿಸಿದ ಆಫ್‌ಲೈನ್ ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
      apiFailedError:
        'ಹೊಸ AI ಪ್ರಶ್ನೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಪಾಠಗಳ ರಸಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಿಸಿ.',
      serverError:
        'ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗಿನ ರಸಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಿಸಿ.',
      savedAiTitle: 'ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದ AI ರಸಪ್ರಶ್ನೆಗಳು (ಆಫ್‌ಲೈನ್‌ಗೆ ಸಿದ್ಧ)',
      savedCountSuffix: 'ಉಳಿಸಲಾಗಿದೆ',
      questionsWord: 'ಪ್ರಶ್ನೆಗಳು',
      lessonsWord: 'ಪಾಠಗಳು',
      bestScore: UI_STRINGS.quiz.bestScore.kn,
      lessonQuizPrompt: 'ಪಾಠವಾರು ರಸಪ್ರಶ್ನೆ (ತಲಾ 3 ಪ್ರಶ್ನೆಗಳು):',
      lessonQuizShort: (n: number) => `${n} ಪ್ರಶ್ನೆಗಳು →`,
      startQuiz: UI_STRINGS.quiz.startQuiz.kn,
      mixedDesc: 'ಎಲ್ಲಾ 8 ವಿಷಯಗಳ ಪ್ರಶ್ನೆಗಳನ್ನು ಒಟ್ಟಿಗೆ ಅಭ್ಯಾಸ ಮಾಡಿ.',
      chooseAnother: UI_STRINGS.quiz.chooseAnother.kn,
      questionWord: UI_STRINGS.quiz.questionOf.kn,
      ofWord: UI_STRINGS.quiz.of.kn,
      correctFeedback: UI_STRINGS.quiz.correctFeedback.kn,
      incorrectFeedback: UI_STRINGS.quiz.incorrectFeedback.kn,
      nextQuestion: UI_STRINGS.quiz.nextQuestion.kn,
      finishQuiz: UI_STRINGS.quiz.finishQuiz.kn,
      resultsTitle: UI_STRINGS.quiz.resultsTitle.kn,
      scoreLabel: UI_STRINGS.quiz.scoreLabel.kn,
      encouragementHigh: 'ಅತ್ಯುತ್ತಮ! ನೀವು ತುಂಬಾ ಚೆನ್ನಾಗಿ ಕಲಿತಿದ್ದೀರಿ.',
      encouragementLow:
        'ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಪಾಠಗಳನ್ನು ಮತ್ತೊಮ್ಮೆ ಕೇಳಿ ಅಭ್ಯಾಸ ಮಾಡಿ.',
      generateAnotherAi: 'ಮತ್ತೊಂದು AI ರಸಪ್ರಶ್ನೆ ರಚಿಸಿ',
      tryAgain: UI_STRINGS.quiz.tryAgain.kn,
      correctTag: 'ಸರಿ',
      reviewTag: 'ತಪ್ಪು',
      correctAnswerPrefix: 'ಸರಿಯಾದ ಉತ್ತರ:',
      ttsNote: '',
    };
  }

  return {
    title: UI_STRINGS.quiz.title.en,
    subtitle: UI_STRINGS.quiz.subtitle.en,
    aiCardBadge: 'Generate a Fresh AI Quiz',
    aiCardDesc:
      'Create new bilingual practice questions for any subject with simple village examples.',
    subjectSelectAria: 'Quiz subject',
    countSelectAria: 'Number of questions',
    questionsCountLabel: (n: number) => `${n} Questions`,
    allSubjectsLabel: UI_STRINGS.quiz.allSubjectsQuiz.en,
    generateBtn: 'Generate Quiz',
    generatingBtn: 'Generating...',
    offlineNotice:
      'You are offline. Online AI quiz generation requires internet — all 72 saved quizzes below work offline.',
    offlineAiError:
      'Internet is unavailable. Online AI quiz generation requires internet — practice any of the saved offline quizzes below.',
    apiFailedError:
      'Could not generate new AI quiz questions right now. You can still practice the built-in quizzes below.',
    serverError:
      'Could not reach the quiz backend right now. Please try the saved offline quizzes below.',
    savedAiTitle: 'Saved AI Quizzes (Offline Ready)',
    savedCountSuffix: 'saved',
    questionsWord: 'Questions',
    lessonsWord: 'Lessons',
    bestScore: UI_STRINGS.quiz.bestScore.en,
    lessonQuizPrompt: 'Or pick a 3-question lesson quiz:',
    lessonQuizShort: (n: number) => `${n} Qs →`,
    startQuiz: UI_STRINGS.quiz.startQuiz.en,
    mixedDesc: 'Practice questions across all 8 subjects together.',
    chooseAnother: UI_STRINGS.quiz.chooseAnother.en,
    questionWord: UI_STRINGS.quiz.questionOf.en,
    ofWord: UI_STRINGS.quiz.of.en,
    correctFeedback: UI_STRINGS.quiz.correctFeedback.en,
    incorrectFeedback: UI_STRINGS.quiz.incorrectFeedback.en,
    nextQuestion: UI_STRINGS.quiz.nextQuestion.en,
    finishQuiz: UI_STRINGS.quiz.finishQuiz.en,
    resultsTitle: UI_STRINGS.quiz.resultsTitle.en,
    scoreLabel: UI_STRINGS.quiz.scoreLabel.en,
    encouragementHigh:
      'Great job! You have understood these concepts very well.',
    encouragementLow:
      'Good effort! Listen to the lessons once more and try again.',
    generateAnotherAi: 'Generate New AI Quiz',
    tryAgain: UI_STRINGS.quiz.tryAgain.en,
    correctTag: 'Correct',
    reviewTag: 'Review',
    correctAnswerPrefix: 'Correct answer:',
    ttsNote: '',
  };
}

export function getLearnUiStrings(
  selectedLanguageCode: string,
  baseLanguage: Language
): LearnUiStrings {
  if (selectedLanguageCode === 'gon') {
    return {
      title: GONDI_LEARN_UI.title,
      subtitle: GONDI_LEARN_UI.subtitle,
      allSubjects: GONDI_LEARN_UI.allSubjects,
      backToList: GONDI_LEARN_UI.backToList,
      minutesRead: GONDI_LEARN_UI.minutesRead,
      exampleTitle: GONDI_LEARN_UI.exampleTitle,
      keyPointsTitle: GONDI_LEARN_UI.keyPointsTitle,
      lessonQuizTitle: GONDI_LEARN_UI.lessonQuizTitle,
      lessonQuizReset: GONDI_LEARN_UI.lessonQuizReset,
      markComplete: GONDI_LEARN_UI.markComplete,
      completedLabel: GONDI_LEARN_UI.completedLabel,
      practiceQuiz: GONDI_LEARN_UI.practiceQuiz,
      offlineSavedBtn: GONDI_LEARN_UI.offlineSavedBtn,
      offlineSavedDone: (count: number) =>
        `${GONDI_LEARN_UI.offlineSavedDone} (${count})`,
      savingBtn: GONDI_LEARN_UI.savingBtn,
      vocabTitle: 'Shala Sabad Setu (English - Kannada)',
      perfectQuizNote:
        'Bahut chokhot! Tume ee path na sab saval na sahi javab dila.',
      reviewQuizNote:
        'Chokhot kosis! Upar na samjhana vachaa aani phir te kheda.',
    };
  }

  const lang: Language =
    selectedLanguageCode === 'kn' || selectedLanguageCode === 'en'
      ? selectedLanguageCode
      : baseLanguage;

  if (lang === 'kn') {
    return {
      title: UI_STRINGS.learn.title.kn,
      subtitle: UI_STRINGS.learn.subtitle.kn,
      allSubjects: UI_STRINGS.learn.allSubjects.kn,
      backToList: UI_STRINGS.learn.backToList.kn,
      minutesRead: UI_STRINGS.learn.minutesRead.kn,
      exampleTitle: UI_STRINGS.learn.villageExampleTitle.kn,
      keyPointsTitle: UI_STRINGS.learn.keyPointsTitle.kn,
      lessonQuizTitle: UI_STRINGS.learn.lessonQuizTitle.kn,
      lessonQuizReset: UI_STRINGS.learn.lessonQuizReset.kn,
      markComplete: UI_STRINGS.learn.markComplete.kn,
      completedLabel: UI_STRINGS.learn.completedLabel.kn,
      practiceQuiz: UI_STRINGS.learn.practiceQuiz.kn,
      offlineSavedBtn: 'ಪಾಠಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      offlineSavedDone: (count: number) => `ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ (${count})`,
      savingBtn: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
      vocabTitle: UI_STRINGS.learn.vocabTitle.kn,
      perfectQuizNote:
        'ಅದ್ಭುತ! ನೀವು ಈ ಪಾಠದ ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸರಿ ಉತ್ತರ ನೀಡಿದ್ದೀರಿ.',
      reviewQuizNote:
        'ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ವಿವರಣೆಗಳನ್ನು ಓದಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಬಹುದು.',
    };
  }

  return {
    title: UI_STRINGS.learn.title.en,
    subtitle: UI_STRINGS.learn.subtitle.en,
    allSubjects: UI_STRINGS.learn.allSubjects.en,
    backToList: UI_STRINGS.learn.backToList.en,
    minutesRead: UI_STRINGS.learn.minutesRead.en,
    exampleTitle: UI_STRINGS.learn.villageExampleTitle.en,
    keyPointsTitle: UI_STRINGS.learn.keyPointsTitle.en,
    lessonQuizTitle: UI_STRINGS.learn.lessonQuizTitle.en,
    lessonQuizReset: UI_STRINGS.learn.lessonQuizReset.en,
    markComplete: UI_STRINGS.learn.markComplete.en,
    completedLabel: UI_STRINGS.learn.completedLabel.en,
    practiceQuiz: UI_STRINGS.learn.practiceQuiz.en,
    offlineSavedBtn: 'Download Lessons',
    offlineSavedDone: (count: number) => `Offline Saved (${count})`,
    savingBtn: 'Downloading...',
    vocabTitle: UI_STRINGS.learn.vocabTitle.en,
    perfectQuizNote:
      'Awesome! You answered every question in this lesson correctly.',
    reviewQuizNote:
      'Nice work! Review the explanations above or try again anytime.',
  };
}
