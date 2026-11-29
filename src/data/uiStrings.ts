import type { Language, LocalizedText } from '../types/learning';

export const UI_STRINGS = {
  brandName: 'TribalLearn Vaani',
  tagline: {
    en: 'Your Voice. Your Language. Your Education.',
    kn: 'ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಭಾಷೆ. ನಿಮ್ಮ ಶಿಕ್ಷಣ.',
  },
  nav: {
    home: { en: 'Home', kn: 'ಮುಖಪುಟ' },
    learn: { en: 'Learn', kn: 'ಕಲಿಯಿರಿ' },
    ask: { en: 'Ask', kn: 'ಕೇಳಿ' },
    quiz: { en: 'Quiz', kn: 'ರಸಪ್ರಶ್ನೆ' },
  },
  languageNames: {
    en: 'English',
    kn: 'ಕನ್ನಡ',
  },
  home: {
    heroTitle: {
      en: 'Learn school concepts in your own voice and language',
      kn: 'ನಿಮ್ಮದೇ ಭಾಷೆ ಮತ್ತು ಧ್ವನಿಯಲ್ಲಿ ಶಾಲಾ ಪಾಠಗಳನ್ನು ಸುಲಭವಾಗಿ ಕಲಿಯಿರಿ',
    },
    heroDesc: {
      en: 'Explore 8 school subjects with simple village examples in Kannada, clear voice narration, and gentle bridges into classroom English.',
      kn: 'ವಿಜ್ಞಾನ, ಗಣಿತ, ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ, ಸಮಾಜ ವಿಜ್ಞಾನ, ಪರಿಸರ ಅಧ್ಯಯನ, ಸಾಮಾನ್ಯ ಜ್ಞಾನ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಪಾಠಗಳನ್ನು ಸರಳ ಕನ್ನಡ ಮತ್ತು ಧ್ವನಿಯೊಂದಿಗೆ ಕಲಿಯಿರಿ.',
    },
    startLearning: { en: 'Start Learning', kn: 'ಕಲಿಕೆ ಆರಂಭಿಸಿ' },
    askVoice: { en: 'Ask a Question', kn: 'ಪ್ರಶ್ನೆ ಕೇಳಿ' },
    listenWelcome: { en: 'Listen to Welcome', kn: 'ಸ್ವಾಗತವನ್ನು ಕೇಳಿ' },
    stopAudio: { en: 'Stop Audio', kn: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ' },
    progressHeading: { en: 'Your Learning Progress', kn: 'ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಗತಿ' },
    lessonsDone: { en: 'Lessons Completed', kn: 'ಪೂರ್ಣಗೊಂಡ ಪಾಠಗಳು' },
    quizAverage: { en: 'Best Quiz Average', kn: 'ರಸಪ್ರಶ್ನೆ ಸರಾಸರಿ' },
    questionsAsked: { en: 'Questions Explored', kn: 'ಕೇಳಿದ ಪ್ರಶ್ನೆಗಳು' },
    audioHeard: { en: 'Voice Lessons Heard', kn: 'ಕೇಳಿದ ಧ್ವನಿ ಪಾಠಗಳು' },
    subjectsHeading: { en: 'Explore All 8 Subjects', kn: 'ಎಲ್ಲಾ 8 ವಿಷಯಗಳನ್ನು ಕಲಿಯಿರಿ' },
    subjectsSub: {
      en: 'Tap any subject card to open its 3 simple lessons, voice narration, and interactive quizzes.',
      kn: 'ಪಾಠಗಳು, ಧ್ವನಿ ವಿವರಣೆ ಮತ್ತು ರಸಪ್ರಶ್ನೆಗಳನ್ನು ತೆರೆಯಲು ಯಾವುದೇ ವಿಷಯದ ಕಾರ್ಡ್ ಒತ್ತಿರಿ.',
    },
    openLessons: { en: 'Open Lessons', kn: 'ಪಾಠಗಳು' },
    takeQuiz: { en: 'Take Quiz', kn: 'ರಸಪ್ರಶ್ನೆ' },
    howItWorksTitle: {
      en: 'How TribalLearn Vaani Helps You Learn',
      kn: 'ಟ್ರೈಬಲ್‌ಲರ್ನ್ ವಾಣಿ ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ',
    },
    step1Title: { en: '01. Learn in Kannada or English', kn: '01. ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕಲಿಯಿರಿ' },
    step1Body: {
      en: 'Switch languages anytime with one tap. Read explanations in familiar words first, then compare classroom English side by side.',
      kn: 'ಯಾವಾಗ ಬೇಕಾದರೂ ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಿ. ಮೊದಲು ನಿಮಗೆ ತಿಳಿದಿರುವ ಕನ್ನಡದಲ್ಲಿ ಅರ್ಥಮಾಡಿಕೊಂಡು, ನಂತರ ಶಾಲೆಯ ಇಂಗ್ಲಿಷ್ ಪದಗಳನ್ನು ಕಲಿಯಿರಿ.',
    },
    step2Title: { en: '02. Listen & Speak Naturally', kn: '02. ಧ್ವನಿಯ ಮೂಲಕ ಕೇಳಿ ಮತ್ತು ಮಾತನಾಡಿ' },
    step2Body: {
      en: 'Tap Listen on any lesson, answer, or quiz question to hear it read aloud clearly at a comfortable pace.',
      kn: 'ಯಾವುದೇ ಪಾಠ, ಉತ್ತರ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಸ್ಪಷ್ಟ ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಲು "ಕೇಳಿ" ಬಟನ್ ಒತ್ತಿ.',
    },
    step3Title: { en: '03. Practice with Lesson Quizzes', kn: '03. ಪ್ರತಿ ಪಾಠದ ರಸಪ್ರಶ್ನೆಯೊಂದಿಗೆ ಅಭ್ಯಾಸ ಮಾಡಿ' },
    step3Body: {
      en: 'Every lesson includes 3 practice questions with instant explanations and score feedback.',
      kn: 'ಪ್ರತಿ ಪಾಠದಲ್ಲೂ ತಕ್ಷಣ ವಿವರಣೆ ಮತ್ತು ಅಂಕ ನೀಡುವ 3 ರಸಪ್ರಶ್ನೆಗಳಿವೆ.',
    },
  },
  learn: {
    title: { en: 'Simple Lessons', kn: 'ಸರಳ ಪಾಠಗಳು' },
    subtitle: {
      en: 'Choose from 8 subjects and tap any lesson to read, listen, and answer its 3-question check.',
      kn: '8 ವಿಷಯಗಳಲ್ಲಿ ಒಂದನ್ನು ಆರಿಸಿ ಮತ್ತು ಪಾಠವನ್ನು ಓದಲು, ಕೇಳಲು ಹಾಗೂ 3 ಪ್ರಶ್ನೆಗಳ ರಸಪ್ರಶ್ನೆ ಮಾಡಲು ಒತ್ತಿರಿ.',
    },
    allSubjects: { en: 'All Subjects', kn: 'ಎಲ್ಲಾ ವಿಷಯಗಳು' },
    listenLesson: { en: 'Listen to Lesson', kn: 'ಪಾಠವನ್ನು ಕೇಳಿ' },
    slowSpeed: { en: 'Slow & Clear', kn: 'ನಿಧಾನ ಮತ್ತು ಸ್ಪಷ್ಟ' },
    normalSpeed: { en: 'Normal Speed', kn: 'ಸಾಮಾನ್ಯ ವೇಗ' },
    showBridge: {
      en: 'Show Classroom English Bridge',
      kn: 'ಶಾಲೆಯ ಇಂಗ್ಲಿಷ್ ಅರ್ಥವನ್ನು ತೋರಿಸಿ',
    },
    hideBridge: {
      en: 'Hide Classroom Bridge',
      kn: 'ದ್ವಿಭಾಷಾ ಹೋಲಿಕೆ ಮರೆಮಾಡಿ',
    },
    showKannadaBridge: {
      en: 'Show Kannada Translation',
      kn: 'ಕನ್ನಡ ಅನುವಾದವನ್ನು ತೋರಿಸಿ',
    },
    villageExampleTitle: { en: 'Example from Daily Life', kn: 'ನಮ್ಮ ದೈನಂದಿನ ಜೀವನದ ಉದಾಹರಣೆ' },
    keyPointsTitle: { en: 'Remember These Key Points', kn: 'ನೆನಪಿಡಬೇಕಾದ ಮುಖ್ಯ ಅಂಶಗಳು' },
    vocabTitle: {
      en: 'Classroom Word Bridge (Tap to Hear)',
      kn: 'ಶಾಲೆಯ ಪದಗಳ ಸೇತುವೆ (ಕೇಳಲು ಒತ್ತಿರಿ)',
    },
    lessonQuizTitle: {
      en: 'Lesson Check — 3 Quick Questions',
      kn: 'ಪಾಠದ ಪರೀಕ್ಷೆ — 3 ಸರಳ ಪ್ರಶ್ನೆಗಳು',
    },
    lessonQuizReset: {
      en: 'Retry Lesson Quiz',
      kn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    },
    markComplete: { en: 'Mark Lesson Complete', kn: 'ಪಾಠ ಮುಗಿದಿದೆ ಎಂದು ಗುರುತಿಸಿ' },
    completedLabel: { en: 'Lesson Completed', kn: 'ಪಾಠ ಪೂರ್ಣಗೊಂಡಿದೆ' },
    practiceQuiz: { en: 'Full Subject Quiz', kn: 'ವಿಷಯದ ಪೂರ್ಣ ರಸಪ್ರಶ್ನೆ' },
    backToList: { en: 'All Lessons', kn: 'ಎಲ್ಲಾ ಪಾಠಗಳು' },
    minutesRead: { en: 'min lesson', kn: 'ನಿಮಿಷದ ಪಾಠ' },
  },
  ask: {
    title: { en: 'Ask Vaani Anything', kn: 'ವಾಣಿಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ' },
    subtitle: {
      en: 'Type your question or tap the microphone to speak in Kannada, English, or experimental tribal languages.',
      kn: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮೈಕ್ರೋಫೋನ್ ಒತ್ತಿ ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಪ್ರಾಯೋಗಿಕ ಬುಡಕಟ್ಟು ಭಾಷೆಗಳಲ್ಲಿ ಮಾತನಾಡಿ.',
    },
    inputPlaceholder: {
      en: 'Type a question (e.g. What is a computer mouse? or How do plants make food?)',
      kn: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ (ಉದಾ: ಕಂಪ್ಯೂಟರ್ ಎಂದರೇನು? ಅಥವಾ ಸಸ್ಯಗಳು ಆಹಾರ ಹೇಗೆ ತಯಾರಿಸುತ್ತವೆ?)',
    },
    tapToSpeak: { en: 'Speak Question', kn: 'ಮಾತನಾಡಿ ಕೇಳಿ' },
    listeningNow: { en: 'Listening... Tap to Stop', kn: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ... ನಿಲ್ಲಿಸಲು ಒತ್ತಿರಿ' },
    submitQuestion: { en: 'Get Answer', kn: 'ಉತ್ತರ ಪಡೆಯಿರಿ' },
    sampleQuestionsLabel: { en: 'Try Asking One of These', kn: 'ಇವುಗಳಲ್ಲಿ ಒಂದನ್ನು ಕೇಳಿ ನೋಡಿ' },
    readAloud: { en: 'Listen to Answer', kn: 'ಉತ್ತರವನ್ನು ಕೇಳಿ' },
    openRelatedLesson: { en: 'Open Full Lesson', kn: 'ಪೂರ್ಣ ಪಾಠ ತೆರೆಯಿರಿ' },
    micUnavailable: {
      en: 'Voice microphone is not supported in this browser. You can type your question below.',
      kn: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮೈಕ್ರೋಫೋನ್ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.',
    },
    micPermissionDenied: {
      en: 'Microphone permission was blocked. Allow microphone access or type your question.',
      kn: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.',
    },
    emptyPrompt: {
      en: 'Ask any question across all 8 subjects to see an explanation and listen aloud.',
      kn: 'ಎಲ್ಲಾ 8 ವಿಷಯಗಳ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿ, ಇಲ್ಲಿ ಸರಳ ಉತ್ತರವನ್ನು ಪಡೆಯಿರಿ ಮತ್ತು ಕೇಳಿ.',
    },
  },
  quiz: {
    title: { en: 'Practice Quiz', kn: 'ಅಭ್ಯಾಸ ರಸಪ್ರಶ್ನೆ' },
    subtitle: {
      en: 'Pick any of the 8 subjects or a specific lesson quiz, listen to each question, and check your score.',
      kn: '8 ವಿಷಯಗಳಲ್ಲಿ ಒಂದನ್ನು ಅಥವಾ ಪಾಠದ ರಸಪ್ರಶ್ನೆಯನ್ನು ಆರಿಸಿ, ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಮತ್ತು ನಿಮ್ಮ ಅಂಕಗಳನ್ನು ನೋಡಿ.',
    },
    startQuiz: { en: 'Start Quiz', kn: 'ರಸಪ್ರಶ್ನೆ ಆರಂಭಿಸಿ' },
    bestScore: { en: 'Best Score', kn: 'ಉತ್ತಮ ಅಂಕ' },
    attempts: { en: 'Attempts', kn: 'ಪ್ರಯತ್ನಗಳು' },
    questionOf: { en: 'Question', kn: 'ಪ್ರಶ್ನೆ' },
    of: { en: 'of', kn: 'ರಲ್ಲಿ' },
    listenQuestion: { en: 'Listen to Question', kn: 'ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ' },
    correctFeedback: { en: 'Well Done! Correct Answer', kn: 'ಶಭಾಷ್! ಸರಿ ಉತ್ತರ' },
    incorrectFeedback: { en: 'Good Try! Here is Why', kn: 'ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಸರಿಯಾದ ವಿವರಣೆ ಇಲ್ಲಿದೆ' },
    nextQuestion: { en: 'Next Question', kn: 'ಮುಂದಿನ ಪ್ರಶ್ನೆ' },
    finishQuiz: { en: 'See My Score', kn: 'ನನ್ನ ಅಂಕ ನೋಡಿ' },
    resultsTitle: { en: 'Quiz Complete!', kn: 'ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಂಡಿದೆ!' },
    scoreLabel: { en: 'Your Score', kn: 'ನಿಮ್ಮ ಅಂಕ' },
    tryAgain: { en: 'Try Again', kn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' },
    chooseAnother: { en: 'Choose Another Subject', kn: 'ಬೇರೆ ವಿಷಯ ಆರಿಸಿ' },
    allSubjectsQuiz: { en: 'Mixed Practice (All Subjects)', kn: 'ಮಿಶ್ರ ಅಭ್ಯಾಸ (ಎಲ್ಲಾ ವಿಷಯಗಳು)' },
  },
} as const satisfies Record<string, unknown>;

export function t(item: LocalizedText, lang: Language): string {
  return item[lang];
}
