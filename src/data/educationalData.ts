import type {
  Lesson,
  LessonLanguageContent,
  QAEntry,
  QuizLanguageContent,
  QuizQuestion,
} from '../types/learning';
import { HERO_IMAGE_PATH, SUBJECTS, SUBJECT_MAP } from './subjectsMeta';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';
import { QUIZZES_PART_1 } from './quizzesPart1';
import { QUIZZES_PART_2 } from './quizzesPart2';
import {
  GONDI_LESSON_TRANSLATIONS,
  GONDI_QUIZ_TRANSLATIONS,
} from './gondiTranslations';
import {
  BHILI_QUIZ_TRANSLATIONS,
  SANTALI_QUIZ_TRANSLATIONS,
} from './tribalOfflineQuizzes';

export { HERO_IMAGE_PATH, SUBJECTS, SUBJECT_MAP };

export function enrichLessonsWithTranslations(rawLessons: Lesson[]): Lesson[] {
  return rawLessons.map((lesson) => {
    const gon = GONDI_LESSON_TRANSLATIONS[lesson.id];
    const existing: Record<string, LessonLanguageContent> = lesson.translations
      ? { ...lesson.translations }
      : {};
    if (gon && !existing.gon) {
      existing.gon = gon;
    }
    return Object.keys(existing).length > 0
      ? { ...lesson, translations: existing }
      : lesson;
  });
}

export function enrichQuizzesWithTranslations(
  rawQuizzes: QuizQuestion[]
): QuizQuestion[] {
  return rawQuizzes.map((q) => {
    const existing: Record<string, QuizLanguageContent> = q.translations
      ? { ...q.translations }
      : {};
    if (GONDI_QUIZ_TRANSLATIONS[q.id] && !existing.gon) {
      existing.gon = GONDI_QUIZ_TRANSLATIONS[q.id];
    }
    if (SANTALI_QUIZ_TRANSLATIONS[q.id] && !existing.sat) {
      existing.sat = SANTALI_QUIZ_TRANSLATIONS[q.id];
    }
    if (BHILI_QUIZ_TRANSLATIONS[q.id] && !existing.bhb) {
      existing.bhb = BHILI_QUIZ_TRANSLATIONS[q.id];
    }
    return Object.keys(existing).length > 0
      ? { ...q, translations: existing }
      : q;
  });
}

export const LESSONS: Lesson[] = enrichLessonsWithTranslations([
  ...LESSONS_PART_1,
  ...LESSONS_PART_2,
]);

export const QUIZ_QUESTIONS: QuizQuestion[] = enrichQuizzesWithTranslations([
  ...QUIZZES_PART_1,
  ...QUIZZES_PART_2,
]);

export const QA_ENTRIES: QAEntry[] = [
  {
    id: 'qa-plants',
    subject: 'science',
    keywords: [
      'plant',
      'plants',
      'food',
      'photosynthesis',
      'leaf',
      'leaves',
      'tree',
      'sunlight',
      'oxygen',
      'ಸಸ್ಯ',
      'ಸಸ್ಯಗಳು',
      'ಆಹಾರ',
      'ಎಲೆ',
      'ಮರ',
      'ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ',
      'ಬಿಸಿಲು',
    ],
    question: {
      en: 'How do plants make their food?',
      kn: 'ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ಹೇಗೆ ತಯಾರಿಸುತ್ತವೆ?',
    },
    answer: {
      en: 'Plants make their food in their green leaves! Roots pull water up from the soil, leaves take in carbon dioxide from the air, and the green color (chlorophyll) traps sunlight to cook sugar food for the plant. This process is called Photosynthesis.',
      kn: 'ಸಸ್ಯಗಳು ತಮ್ಮ ಹಸಿರು ಎಲೆಗಳಲ್ಲಿ ಆಹಾರವನ್ನು ತಯಾರಿಸುತ್ತವೆ! ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರುತ್ತವೆ, ಎಲೆಗಳು ಗಾಳಿಯಿಂದ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ ಮತ್ತು ಸೂರ್ಯನ ಬೆಳಕಿನ ಸಹಾಯದಿಂದ ಸಸ್ಯಕ್ಕೆ ಬೇಕಾದ ಆಹಾರವನ್ನು ತಯಾರಿಸುತ್ತವೆ. ಇದನ್ನು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಎನ್ನುತ್ತಾರೆ.',
    },
    dailyExample: {
      en: 'Think of a green leaf as a small solar kitchen: sunlight is the heat, water is from the soil, and fresh oxygen is the gift it gives back to us.',
      kn: 'ಹಸಿರು ಎಲೆಯನ್ನು ಸೂರ್ಯನ ಬೆಳಕಿನ ಅಡುಗೆಮನೆಯಂತೆ ಭಾವಿಸಿ: ಸೂರ್ಯ ಶಾಖ ನೀಡಿದರೆ, ಬೇರು ನೀರು ತರುತ್ತದೆ ಮತ್ತು ನಮಗೆ ಶುದ್ಧ ಆಮ್ಲಜನಕ ಸಿಗುತ್ತದೆ.',
    },
    relatedLessonId: 'sci-photosynthesis',
  },
  {
    id: 'qa-rain',
    subject: 'science',
    keywords: [
      'rain',
      'water',
      'cycle',
      'cloud',
      'clouds',
      'evaporation',
      'monsoon',
      'ಮಳೆ',
      'ನೀರು',
      'ಮೋಡ',
      'ಜಲಚಕ್ರ',
      'ಆವಿ',
    ],
    question: {
      en: 'Where does rain come from?',
      kn: 'ಮಳೆ ಎಲ್ಲಿಂದ ಬರುತ್ತದೆ?',
    },
    answer: {
      en: 'Rain comes from the water cycle! Warm sunlight heats water in rivers, ponds, and oceans, turning it into invisible vapor that rises up. High in the cool sky, the vapor cools into tiny droplets to form clouds. When clouds become heavy, water falls back down as rain.',
      kn: 'ನಮ್ಮ ಸುತ್ತಲಿನ ನದಿ ಮತ್ತು ಕೆರೆಗಳ ನೀರು ಸೂರ್ಯನ ಬಿಸಿಲಿನಿಂದ ಆವಿಯಾಗಿ ಆಕಾಶಕ್ಕೆ ಏರುತ್ತದೆ. ಮೇಲಿನ ತಂಪಾದ ಗಾಳಿಯಲ್ಲಿ ಈ ಆವಿ ತಣ್ಣಗಾಗಿ ಮೋಡಗಳಾಗುತ್ತವೆ. ಮೋಡಗಳು ಭಾರವಾದಾಗ ಮಳೆಯಾಗಿ ಭೂಮಿಗೆ ಬೀಳುತ್ತವೆ!',
    },
    dailyExample: {
      en: 'Watch steam rise from a boiling kettle and turn into water drops on a cool lid—clouds and rain work the exact same way!',
      kn: 'ಕುದಿಯುವ ಪಾತ್ರೆಯ ಮೇಲಿನ ಮುಚ್ಚಳದ ಒಳಭಾಗದಲ್ಲಿ ಆವಿ ತಣ್ಣಗಾಗಿ ನೀರಿನ ಹನಿಗಳಾಗುವುದನ್ನು ನೋಡಿದ್ದೀರಲ್ಲವೇ? ಮೋಡ ಮತ್ತು ಮಳೆ ಕೂಡ ಹಾಗೆಯೇ ಆಗುತ್ತವೆ.',
    },
    relatedLessonId: 'sci-water-cycle',
  },
  {
    id: 'qa-fraction',
    subject: 'math',
    keywords: [
      'fraction',
      'fractions',
      'half',
      'quarter',
      'share',
      'divide',
      '1/2',
      '1/4',
      'ಭಿನ್ನರಾಶಿ',
      'ಅರ್ಧ',
      'ಕಾಲು',
      'ಭಾಗ',
      'ಹಂಚು',
    ],
    question: {
      en: 'What is a fraction in simple words?',
      kn: 'ಸರಳವಾಗಿ ಹೇಳುವುದಾದರೆ ಭಿನ್ನರಾಶಿ ಎಂದರೇನು?',
    },
    answer: {
      en: 'A fraction means an equal part of one whole thing. For example, if you cut 1 roti into 2 equal pieces and eat 1 piece, you ate 1/2 (one-half). If you cut it into 4 equal pieces and take 1 piece, you have 1/4 (one-quarter).',
      kn: 'ಭಿನ್ನರಾಶಿ ಎಂದರೆ ಒಂದು ಪೂರ್ಣ ವಸ್ತುವಿನ ಸಮನಾದ ಭಾಗಗಳು. 1 ರೊಟ್ಟಿಯನ್ನು 2 ಸಮ ಭಾಗ ಮಾಡಿ 1 ಭಾಗ ತಿಂದರೆ ಅದು 1/2 (ಅರ್ಧ). 4 ಸಮ ಭಾಗ ಮಾಡಿ 1 ಭಾಗ ತೆಗೆದುಕೊಂಡರೆ ಅದು 1/4 (ಕಾಲು ಭಾಗ).',
    },
    dailyExample: {
      en: 'Sharing 1 orange cut into 4 equal slices among 4 friends gives each friend 1/4 of the orange.',
      kn: '1 ಕಿತ್ತಳೆ ಹಣ್ಣನ್ನು 4 ಸಮ ಭಾಗ ಮಾಡಿ 4 ಸ್ನೇಹಿತರಿಗೆ ಹಂಚಿದರೆ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ 1/4 ಭಾಗ ಸಿಗುತ್ತದೆ.',
    },
    relatedLessonId: 'math-fractions',
  },
  {
    id: 'qa-english-noun',
    subject: 'english',
    keywords: [
      'english',
      'noun',
      'verb',
      'greeting',
      'good morning',
      'sentence',
      'ನಾಮಪದ',
      'ಕ್ರಿಯಾಪದ',
      'ಇಂಗ್ಲಿಷ್',
      'ಶುಭಾಶಯ',
    ],
    question: {
      en: 'What is a Noun in English?',
      kn: 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ "Noun" (ನಾಮಪದ) ಎಂದರೇನು?',
    },
    answer: {
      en: 'A Noun is simply a naming word! It is the name of any person (farmer, teacher), place (village, school, river), animal (elephant, peacock), or thing (book, pot). Joining a noun with an action word (verb) creates a clear sentence like "Farmers grow rice."',
      kn: 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ "Noun" ಎಂದರೆ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದ (ನಾಮಪದ). ವ್ಯಕ್ತಿ, ಸ್ಥಳ, ಪ್ರಾಣಿ ಅಥವಾ ವಸ್ತುವಿನ ಹೆಸರನ್ನು ನಾಮಪದ ಎನ್ನುತ್ತಾರೆ—ಉದಾಹರಣೆಗೆ farmer, school, cow, book.',
    },
    dailyExample: {
      en: 'Look around your classroom: "Desk", "Slate", "Teacher", and "Window" are all nouns!',
      kn: 'ತರಗತಿಯಲ್ಲಿ ಸುತ್ತಲೂ ನೋಡಿ: "Desk", "Slate", "Teacher", ಮತ್ತು "Window" ಇವೆಲ್ಲವೂ ನಾಮಪದಗಳೇ!',
    },
    relatedLessonId: 'eng-naming-words',
  },
  {
    id: 'qa-kannada-proverb',
    subject: 'kannada',
    keywords: [
      'kannada',
      'swara',
      'vyanjana',
      'varnamale',
      'gaade',
      'proverb',
      'ಕನ್ನಡ',
      'ಸ್ವರ',
      'ವ್ಯಂಜನ',
      'ವರ್ಣಮಾಲೆ',
      'ಗಾದೆ',
    ],
    question: {
      en: 'What does "ಹನಿ ಹನಿ ಗೂಡಿದರೆ ಹಳ್ಳ" mean?',
      kn: '"ಹನಿ ಹನಿ ಗೂಡಿದರೆ ಹಳ್ಳ" ಎಂಬ ಗಾದೆ ಮಾತಿನ ಅರ್ಥವೇನು?',
    },
    answer: {
      en: '"Hani hani goodidare halla" means tiny raindrops joining together form a flowing stream. It teaches us that small, steady efforts every day—like reading one short lesson daily—grow into big knowledge.',
      kn: '"ಹನಿ ಹನಿ ಗೂಡಿದರೆ ಹಳ್ಳ" ಎಂದರೆ ಸಣ್ಣ ಮಳೆ ಹನಿಗಳು ಒಂದಾಗಿ ದೊಡ್ಡ ಹಳ್ಳವಾಗುತ್ತದೆ ಎಂದರ್ಥ. ಪ್ರತಿದಿನ ನಾವು ಮಾಡುವ ಸಣ್ಣ ಸಣ್ಣ ಕಲಿಕೆಯೇ ಮುಂದೆ ದೊಡ್ಡ ಜ್ಞಾನವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.',
    },
    dailyExample: {
      en: 'Saving Rs 5 a day or learning 3 new words a day builds big results over a month!',
      kn: 'ಪ್ರತಿದಿನ 5 ರೂಪಾಯಿ ಉಳಿಸಿದರೆ ಅಥವಾ 3 ಹೊಸ ಪದ ಕಲಿತರೆ ತಿಂಗಳ ಕೊನೆಗೆ ದೊಡ್ಡ ಫಲಿತಾಂಶ ಸಿಗುತ್ತದೆ!',
    },
    relatedLessonId: 'kan-proverbs',
  },
  {
    id: 'qa-panchayat',
    subject: 'social',
    keywords: [
      'panchayat',
      'grama',
      'sabha',
      'village',
      'map',
      'east',
      'north',
      'compass',
      'ಪಂಚಾಯಿತಿ',
      'ಗ್ರಾಮ',
      'ನಕ್ಷೆ',
      'ದಿಕ್ಕು',
    ],
    question: {
      en: 'What does a Grama Panchayat do?',
      kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಏನು ಕೆಲಸ ಮಾಡುತ್ತದೆ?',
    },
    answer: {
      en: 'A Grama Panchayat is our local village government elected by adult villagers. It looks after drinking water taps, village roads, street lights, cleanliness, and school support, while listening to villagers at Grama Sabha meetings.',
      kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯು ಹಳ್ಳಿಯ ಜನರಿಂದ ಆಯ್ಕೆಯಾದ ಸ್ಥಳೀಯ ಆಡಳಿತ ಸಮಿತಿಯಾಗಿದೆ. ಇದು ಕುಡಿಯುವ ನೀರಿನ ನಲ್ಲಿ, ಹಳ್ಳಿಯ ರಸ್ತೆಗಳು, ಬೀದಿ ದೀಪಗಳು ಮತ್ತು ಸ್ವಚ್ಛತೆಯ ಕೆಲಸಗಳನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತದೆ.',
    },
    dailyExample: {
      en: 'If a street lamp goes out or a water pipe leaks, villagers inform the Grama Sabha or Panchayat office to fix it.',
      kn: 'ಬೀದಿ ದೀಪ ಕೆಟ್ಟುಹೋದರೆ ಅಥವಾ ನೀರಿನ ಪೈಪ್ ಒಡೆದರೆ ಗ್ರಾಮ ಸಭೆಯಲ್ಲಿ ತಿಳಿಸಿ ಸರಿಪಡಿಸಿಕೊಳ್ಳಬಹುದು.',
    },
    relatedLessonId: 'soc-grama-panchayat',
  },
  {
    id: 'qa-evs-compost',
    subject: 'evs',
    keywords: [
      'compost',
      'waste',
      'plastic',
      'bees',
      'pollination',
      'harvesting',
      'groundwater',
      'environment',
      'ಕಾಂಪೋಸ್ಟ್',
      'ಗೊಬ್ಬರ',
      'ಪರಿಸರ',
      'ಪ್ಲಾಸ್ಟಿಕ್',
      'ಮಳೆನೀರು',
    ],
    question: {
      en: 'How do we turn kitchen waste into compost?',
      kn: 'ಅಡುಗೆಮನೆಯ ಹಸಿ ಕಸದಿಂದ ಗೊಬ್ಬರ ತಯಾರಿಸುವುದು ಹೇಗೆ?',
    },
    answer: {
      en: 'Collect wet biodegradable waste like vegetable peels, fruit scraps, and dry leaves in a small soil pit—keeping plastic out. Cover lightly with soil and keep slightly moist. In a few weeks, earthworms and nature turn it into dark, rich compost manure!',
      kn: 'ತರಕಾರಿ ಸಿಪ್ಪೆ, ಹಣ್ಣಿನ ತುಂಡು ಮತ್ತು ಒಣ ಎಲೆಗಳಂತಹ ಹಸಿ ಕಸವನ್ನು ಪ್ಲಾಸ್ಟಿಕ್ ಬೆರೆಸದೆ ಒಂದು ಮಣ್ಣಿನ ಗುಂಡಿಯಲ್ಲಿ ಹಾಕಿ ಸ್ವಲ್ಪ ಮಣ್ಣಿನಿಂದ ಮುಚ್ಚಿ. ಕೆಲವೇ ವಾರಗಳಲ್ಲಿ ಎರೆಹುಳುಗಳು ಮತ್ತು ಪ್ರಕೃತಿ ಅದನ್ನು ಫಲವತ್ತಾದ ಕಾಂಪೋಸ್ಟ್ ಗೊಬ್ಬರವಾಗಿಸುತ್ತವೆ!',
    },
    dailyExample: {
      en: 'Use homemade compost around banana, chili, or tomato plants in your backyard instead of buying chemical packets.',
      kn: 'ಮನೆಯ ಹಿತ್ತಲಿನ ಬಾಳೆ, ಮೆಣಸಿನಕಾಯಿ ಅಥವಾ ಟೊಮೆಟೊ ಗಿಡಗಳಿಗೆ ಈ ನೈಸರ್ಗಿಕ ಗೊಬ್ಬರವನ್ನು ಬಳಸಬಹುದು.',
    },
    relatedLessonId: 'evs-composting-waste',
  },
  {
    id: 'qa-rivers',
    subject: 'gk',
    keywords: [
      'river',
      'rivers',
      'kaveri',
      'krishna',
      'karnataka',
      'elephant',
      'peacock',
      'solar',
      'ನದಿ',
      'ಕಾವೇರಿ',
      'ಕೃಷ್ಣಾ',
      'ಕರ್ನಾಟಕ',
      'ಆನೆ',
      'ನವಿಲು',
      'ಸೋಲಾರ್',
    ],
    question: {
      en: 'Which major rivers flow in Karnataka?',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಹರಿಯುವ ಪ್ರಮುಖ ನದಿಗಳು ಯಾವುವು?',
    },
    answer: {
      en: 'The major rivers of Karnataka include the Kaveri (which starts at Talakaveri in Kodagu), the Krishna, the Tungabhadra, and the Sharavathi. Forests in the Western Ghats catch monsoon rain and feed these rivers year-round.',
      kn: 'ಕೊಡಗಿನ ತಲಕಾವೇರಿಯಲ್ಲಿ ಹುಟ್ಟುವ ಕಾವೇರಿ ನದಿ, ಕೃಷ್ಣಾ, ತುಂಗಭದ್ರಾ ಮತ್ತು ಶರಾವತಿ ಕರ್ನಾಟಕದ ಪ್ರಮುಖ ನದಿಗಳಾಗಿವೆ. ಪಶ್ಚಿಮ ಘಟ್ಟದ ಕಾಡುಗಳು ಮಳೆ ನೀರನ್ನು ಹಿಡಿದಿಟ್ಟು ಈ ನದಿಗಳಿಗೆ ನೀರು ಒದಗಿಸುತ್ತವೆ.',
    },
    dailyExample: {
      en: 'Planting and protecting trees near streams helps keep local wells and rivers alive in summer.',
      kn: 'ಹಳ್ಳ-ಕೊಳ್ಳಗಳ ಬಳಿ ಮರಗಳನ್ನು ಬೆಳೆಸುವುದು ಮತ್ತು ರಕ್ಷಿಸುವುದು ಬೇಸಿಗೆಯಲ್ಲೂ ನೀರು ಸಿಗಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
    relatedLessonId: 'gk-karnataka-rivers',
  },
  {
    id: 'qa-computer',
    subject: 'computer',
    keywords: [
      'computer',
      'cpu',
      'monitor',
      'keyboard',
      'mouse',
      'spacebar',
      'backspace',
      'internet',
      'password',
      'otp',
      'ಕಂಪ್ಯೂಟರ್',
      'ಮಾನಿಟರ್',
      'ಕೀಬೋರ್ಡ್',
      'ಮೌಸ್',
      'ಇಂಟರ್ನೆಟ್',
      'ಪಾಸ್‌ವರ್ಡ್',
    ],
    question: {
      en: 'What are the main parts of a computer?',
      kn: 'ಕಂಪ್ಯೂಟರ್‌ನ ಮುಖ್ಯ ಭಾಗಗಳು ಯಾವುವು?',
    },
    answer: {
      en: 'A computer has four main parts: the Monitor (screen that shows pictures and words), Keyboard (keys for typing), Mouse (pointer for clicking), and CPU (the brain that processes instructions). Together they help us learn, type, and explore!',
      kn: 'ಕಂಪ್ಯೂಟರ್‌ನ ನಾಲ್ಕು ಮುಖ್ಯ ಭಾಗಗಳೆಂದರೆ: ಮಾನಿಟರ್ (ಪರದೆ), ಕೀಬೋರ್ಡ್ (ಟೈಪ್ ಮಾಡುವ ಬಟನ್‌ಗಳು), ಮೌಸ್ (ಆಯ್ಕೆ ಮಾಡುವ ಸಾಧನ) ಮತ್ತು ಸಿಪಿಯು (ಕಂಪ್ಯೂಟರ್‌ನ ಮೆದುಳು).',
    },
    dailyExample: {
      en: 'On the keyboard, Spacebar adds space between words and Backspace erases mistakes like a pencil eraser.',
      kn: 'ಕೀಬೋರ್ಡ್‌ನಲ್ಲಿ Spacebar ಪದಗಳ ನಡುವೆ ಜಾಗ ಬಿಡುತ್ತದೆ ಮತ್ತು Backspace ಪೆನ್ಸಿಲ್ ರಬ್ಬರ್‌ನಂತೆ ತಪ್ಪನ್ನು ಅಳಿಸುತ್ತದೆ.',
    },
    relatedLessonId: 'comp-parts',
  },
];

export function findBestAnswer(query: string): {
  entry: QAEntry | null;
  matched: boolean;
} {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return { entry: null, matched: false };
  }

  let bestEntry: QAEntry | null = null;
  let bestScore = 0;

  for (const entry of QA_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.length > 4 ? 3 : 2;
      }
    }
    const enQuestionWords = entry.question.en
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 3);
    for (const w of enQuestionWords) {
      if (normalized.includes(w)) score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2) {
    return { entry: bestEntry, matched: true };
  }

  return {
    matched: false,
    entry: {
      id: 'qa-fallback',
      subject: 'science',
      keywords: [],
      question: {
        en: query.trim(),
        kn: query.trim(),
      },
      answer: {
        en: 'I do not have an exact lesson answer for that question yet in this offline sample library. Try asking about plants making food, fractions, English nouns, Kannada proverbs, Grama Panchayat, composting, Karnataka rivers, or computer parts!',
        kn: 'ಈ ಆಫ್‌ಲೈನ್ ಮಾದರಿ ಪಾಠಪುಸ್ತಕದಲ್ಲಿ ಆ ಪ್ರಶ್ನೆಗೆ ನೇರ ಉತ್ತರ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಸಸ್ಯಗಳ ಆಹಾರ, ಭಿನ್ನರಾಶಿ, ಇಂಗ್ಲಿಷ್ ನಾಮಪದಗಳು, ಕನ್ನಡ ಗಾದೆಗಳು, ಗ್ರಾಮ ಪಂಚಾಯಿತಿ, ಕಾಂಪೋಸ್ಟ್ ಗೊಬ್ಬರ, ಕರ್ನಾಟಕದ ನದಿಗಳು ಅಥವಾ ಕಂಪ್ಯೂಟರ್ ಭಾಗಗಳ ಬಗ್ಗೆ ಕೇಳಿ ನೋಡಿ!',
      },
      dailyExample: {
        en: 'Tap any of the sample questions below, or open the Learn tab to browse all 8 subjects and 24 lessons.',
        kn: 'ಕೆಳಗಿರುವ ಮಾದರಿ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಒತ್ತಿ, ಅಥವಾ "ಕಲಿಯಿರಿ" ವಿಭಾಗದಲ್ಲಿ ಎಲ್ಲಾ 8 ವಿಷಯಗಳು ಮತ್ತು 24 ಪಾಠಗಳನ್ನು ನೋಡಿ.',
      },
      relatedLessonId: 'sci-photosynthesis',
    },
  };
}
