import type { Lesson, QAEntry, SubjectId } from '../types/learning';
import { LESSONS, QA_ENTRIES } from './educationalData';

export const EXTENDED_OFFLINE_QA: QAEntry[] = [
  ...QA_ENTRIES,
  {
    id: 'qa-gravity',
    subject: 'science',
    keywords: [
      'gravity',
      'fall',
      'apple',
      'earth',
      'pull',
      'weight',
      'guru',
      'ಗುರುತ್ವಾಕರ್ಷಣೆ',
      'ಭೂಮಿ',
      'ಬೀಳುತ್ತದೆ',
      'ಹಣ್ಣು',
    ],
    question: {
      en: 'Why do things fall down toward the ground?',
      kn: 'ವಸ್ತುಗಳು ಕೆಳಗೆ ಭೂಮಿಯ ಕಡೆಗೆ ಏಕೆ ಬೀಳುತ್ತವೆ?',
    },
    answer: {
      en: 'Earth pulls everything toward its center with an invisible force called Gravity. Because of gravity, dropped fruits fall down, river water flows downhill, and our feet stay safely on the ground.',
      kn: 'ಭೂಮಿಯು ತನ್ನ ಕಡೆಗೆ ಎಲ್ಲಾ ವಸ್ತುಗಳನ್ನು ಎಳೆಯುವ ಅದೃಶ್ಯ ಶಕ್ತಿಯನ್ನು ಗುರುತ್ವಾಕರ್ಷಣೆ (Gravity) ಎನ್ನುತ್ತಾರೆ. ಇದರಿಂದಲೇ ಮರದ ಹಣ್ಣು ಕೆಳಗೆ ಬೀಳುತ್ತದೆ ಮತ್ತು ನಾವು ಭೂಮಿಯ ಮೇಲೆ ನಡೆಯಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ.',
    },
    dailyExample: {
      en: 'When a ripe mango drops from a tree branch, it falls straight to the soil instead of floating into the sky.',
      kn: 'ಮರದಿಂದ ಹಣ್ಣಾದ ಮಾವಿನಹಣ್ಣು ಕಳಚಿದಾಗ ಆಕಾಶಕ್ಕೆ ಹಾರದೆ ನೇರವಾಗಿ ನೆಲಕ್ಕೆ ಬೀಳುತ್ತದೆ.',
    },
    relatedLessonId: 'sci-force-motion',
  },
  {
    id: 'qa-day-night',
    subject: 'science',
    keywords: [
      'day',
      'night',
      'sun',
      'earth',
      'rotation',
      'spin',
      'morning',
      'evening',
      'ಹಗಲು',
      'ರಾತ್ರಿ',
      'ಸೂರ್ಯ',
      'ಭೂಮಿ',
      'ತಿರುಗು',
    ],
    question: {
      en: 'How do day and night happen?',
      kn: 'ಹಗಲು ಮತ್ತು ರಾತ್ರಿ ಹೇಗೆ ಉಂಟಾಗುತ್ತವೆ?',
    },
    answer: {
      en: 'Earth spins slowly around itself like a spinning top, taking 24 hours for one full turn. The half of Earth facing the Sun has daytime, while the half turned away in shadow has nighttime.',
      kn: 'ಭೂಮಿಯು ಬುಗುರಿಯಂತೆ ತನ್ನ ಸುತ್ತ ತಾನೇ ತಿರುಗುತ್ತದೆ. ಒಂದು ಸುತ್ತು ತಿರುಗಲು 24 ಗಂಟೆ ಬೇಕು. ಸೂರ್ಯನ ಬೆಳಕು ಬೀಳುವ ಭೂಮಿಯ ಭಾಗದಲ್ಲಿ ಹಗಲು ಮತ್ತು ಇನ್ನೊಂದು ಭಾಗದಲ್ಲಿ ರಾತ್ರಿ ಇರುತ್ತದೆ.',
    },
    dailyExample: {
      en: 'Shine a torch on a ball in a dark room: one side of the ball is bright (day) and the back side is dark (night).',
      kn: 'ಕತ್ತಲೆಯಲ್ಲಿ ಒಂದು ಚೆಂಡಿನ ಮೇಲೆ ಟಾರ್ಚ್ ಬೆಳಕು ಬಿಟ್ಟರೆ, ಬೆಳಕು ಬೀಳುವ ಭಾಗ ಹಗಲು ಮತ್ತು ಹಿಂಭಾಗ ರಾತ್ರಿ ತರಹ ಕಾಣುತ್ತದೆ.',
    },
    relatedLessonId: 'sci-solar-system',
  },
  {
    id: 'qa-states-of-matter',
    subject: 'science',
    keywords: [
      'solid',
      'liquid',
      'gas',
      'ice',
      'steam',
      'matter',
      'melt',
      'boil',
      'ಘನ',
      'ದ್ರವ',
      'ಅನಿಲ',
      'ಮಂಜುಗಡ್ಡೆ',
      'ಹಬೆ',
    ],
    question: {
      en: 'What are the three states of matter?',
      kn: 'ಪದಾರ್ಥದ ಮೂರು ಸ್ಥಿತಿಗಳು ಯಾವುವು?',
    },
    answer: {
      en: 'Matter exists in three main forms: Solid (keeps its own shape, like stone or ice), Liquid (flows and takes the container shape, like water or milk), and Gas (spreads freely in air, like steam or oxygen).',
      kn: 'ಪದಾರ್ಥಕ್ಕೆ ಮೂರು ಸ್ಥಿತಿಗಳಿವೆ: ಘನ (ಕಲ್ಲು, ಮಂಜುಗಡ್ಡೆ - ನಿರ್ದಿಷ್ಟ ಆಕಾರವಿರುತ್ತದೆ), ದ್ರವ (ನೀರು, ಹಾಲು - ಹರಿಯುತ್ತದೆ) ಮತ್ತು ಅನಿಲ (ಗಾಳಿ, ನೀರಿನ ಆವಿ - ಎಲ್ಲೆಡೆ ಹರಡುತ್ತದೆ).',
    },
    dailyExample: {
      en: 'Ice is solid water, drinking water is liquid, and steam rising from boiling rice water is gas!',
      kn: 'ಮಂಜುಗಡ್ಡೆ ಘನ, ಕುಡಿಯುವ ನೀರು ದ್ರವ ಮತ್ತು ಕುದಿಯುವ ನೀರಿನಿಂದ ಬರುವ ಹಬೆ ಅನಿಲವಾಗಿದೆ.',
    },
    relatedLessonId: 'sci-water-cycle',
  },
  {
    id: 'qa-human-breathing',
    subject: 'science',
    keywords: [
      'breath',
      'breathe',
      'lungs',
      'oxygen',
      'heart',
      'body',
      'respiration',
      'ಉಸಿರು',
      'ಉಸಿರಾಟ',
      'ಶ್ವಾಸಕೋಶ',
      'ಆಮ್ಲಜನಕ',
    ],
    question: {
      en: 'How do our lungs help us breathe?',
      kn: 'ನಮ್ಮ ಶ್ವಾಸಕೋಶಗಳು ಉಸಿರಾಡಲು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ?',
    },
    answer: {
      en: 'When we breathe in through our nose, fresh air carrying oxygen fills our two lungs inside the chest. Blood carries that oxygen to every body part for energy, and we breathe out carbon dioxide.',
      kn: 'ನಾವು ಮೂಗಿನ ಮೂಲಕ ಉಸಿರನ್ನು ಒಳಗೆ ಎಳೆದುಕೊಂಡಾಗ ಶುದ್ಧ ಆಮ್ಲಜನಕವಿರುವ ಗಾಳಿ ನಮ್ಮ ಎರಡು ಶ್ವಾಸಕೋಶಗಳನ್ನು ಸೇರುತ್ತದೆ. ರಕ್ತವು ಆ ಆಮ್ಲಜನಕವನ್ನು ದೇಹದ ಎಲ್ಲಾ ಭಾಗಗಳಿಗೆ ತಲುಪಿಸಿ ನಮಗೆ ಶಕ್ತಿ ನೀಡುತ್ತದೆ.',
    },
    dailyExample: {
      en: 'Place your hand on your chest and take a deep breath—you can feel your chest expand as your lungs fill like balloons.',
      kn: 'ಎದೆಯ ಮೇಲೆ ಕೈ ಇಟ್ಟು ಆಳವಾಗಿ ಉಸಿರೆಳೆದುಕೊಳ್ಳಿ—ಬಲೂನಿನಂತೆ ಶ್ವಾಸಕೋಶ ತುಂಬಿ ಎದೆ ಉಬ್ಬುವುದನ್ನು ಗಮನಿಸಬಹುದು.',
    },
    relatedLessonId: 'sci-photosynthesis',
  },
  {
    id: 'qa-multiplication',
    subject: 'math',
    keywords: [
      'multiply',
      'multiplication',
      'times',
      'table',
      'tables',
      'product',
      'ಗುಣಾಕಾರ',
      'ಮಗ್ಗಿ',
      'ಸಂಖ್ಯೆ',
    ],
    question: {
      en: 'What is multiplication in simple words?',
      kn: 'ಸರಳವಾಗಿ ಹೇಳುವುದಾದರೆ ಗುಣಾಕಾರ ಎಂದರೇನು?',
    },
    answer: {
      en: 'Multiplication is fast repeated addition of equal groups! Instead of adding 5 + 5 + 5 + 5, we multiply 4 × 5 = 20. Learning tables helps us count baskets, rupees, and seeds quickly.',
      kn: 'ಗುಣಾಕಾರ ಎಂದರೆ ಒಂದೇ ಸಂಖ್ಯೆಯನ್ನು ಪದೇ ಪದೇ ಕೂಡುವ ಸುಲಭ ವಿಧಾನ! 5 + 5 + 5 + 5 ಎಂದು ಕೂಡುವ ಬದಲು 4 × 5 = 20 ಎಂದು ಬೇಗನೆ ಲೆಕ್ಕ ಹಾಕಬಹುದು.',
    },
    dailyExample: {
      en: 'If 6 benches each seat 3 students, total students = 6 × 3 = 18 students.',
      kn: '6 ಬೆಂಚ್‌ಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದರಲ್ಲೂ 3 ವಿದ್ಯಾರ್ಥಿಗಳು ಕುಳಿತರೆ, ಒಟ್ಟು 6 × 3 = 18 ವಿದ್ಯಾರ್ಥಿಗಳು.',
    },
    relatedLessonId: 'math-multiplication',
  },
  {
    id: 'qa-division',
    subject: 'math',
    keywords: [
      'divide',
      'division',
      'equal',
      'quotient',
      'remainder',
      'ಭಾಗಾಕಾರ',
      'ಸಮವಾಗಿ',
      'ಹಂಚು',
    ],
    question: {
      en: 'What does division mean in math?',
      kn: 'ಗಣಿತದಲ್ಲಿ ಭಾಗಾಕಾರ ಎಂದರೇನು?',
    },
    answer: {
      en: 'Division means splitting a total into equal groups or sharing fairly. For example, 12 ÷ 3 = 4 means 12 notebooks shared equally among 3 students gives 4 notebooks to each student.',
      kn: 'ಭಾಗಾಕಾರ ಎಂದರೆ ಒಂದು ಗುಂಪನ್ನು ಸಮಾನ ಭಾಗಗಳಾಗಿ ಹಂಚುವುದು. ಉದಾಹರಣೆಗೆ 12 ನೋಟ್‌ಬುಕ್‌ಗಳನ್ನು 3 ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಮನಾಗಿ ಹಂಚಿದರೆ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ 12 ÷ 3 = 4 ಪುಸ್ತಕ ಸಿಗುತ್ತದೆ.',
    },
    dailyExample: {
      en: 'Sharing 20 guavas equally among 5 children gives 20 ÷ 5 = 4 guavas each.',
      kn: '20 ಸೀಬೆಹಣ್ಣುಗಳನ್ನು 5 ಮಕ್ಕಳಿಗೆ ಸಮವಾಗಿ ಹಂಚಿದರೆ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ 4 ಹಣ್ಣುಗಳು ಸಿಗುತ್ತವೆ.',
    },
    relatedLessonId: 'math-fractions',
  },
  {
    id: 'qa-perimeter-area',
    subject: 'math',
    keywords: [
      'perimeter',
      'area',
      'square',
      'rectangle',
      'triangle',
      'circle',
      'shape',
      'shapes',
      'ಸುತ್ತಳತೆ',
      'ವಿಸ್ತೀರ್ಣ',
      'ಚೌಕ',
      'ಆಯತ',
      'ತ್ರಿಭುಜ',
    ],
    question: {
      en: 'What is the difference between perimeter and area?',
      kn: 'ಸುತ್ತಳತೆ (Perimeter) ಮತ್ತು ವಿಸ್ತೀರ್ಣದ (Area) ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
    },
    answer: {
      en: 'Perimeter is the total length around the outer edge of a shape, like a fence around a farm. Area is the flat space inside the shape, like the soil surface inside the farm.',
      kn: 'ಸುತ್ತಳತೆ ಎಂದರೆ ಆಕೃತಿಯ ಹೊರ ಅಂಚಿನ ಒಟ್ಟು ಉದ್ದ (ಹೊಲದ ಸುತ್ತ ಬೇಲಿಯಂತೆ). ವಿಸ್ತೀರ್ಣ ಎಂದರೆ ಆಕೃತಿಯ ಒಳಗಿರುವ ಒಟ್ಟು ಜಾಗ (ಹೊಲದ ಒಳಗಿನ ನೆಲದಂತೆ).',
    },
    dailyExample: {
      en: 'For a rectangular garden 5 m long and 3 m wide: fencing needed (perimeter) = 5+3+5+3 = 16 m; garden space (area) = 5 × 3 = 15 sq m.',
      kn: '5 ಮೀ ಉದ್ದ ಮತ್ತು 3 ಮೀ ಅಗಲದ ತೋಟಕ್ಕೆ ಬೇಲಿ ಉದ್ದ (ಸುತ್ತಳತೆ) = 16 ಮೀ, ಒಳಗಿನ ಜಾಗ (ವಿಸ್ತೀರ್ಣ) = 15 ಚದರ ಮೀ.',
    },
    relatedLessonId: 'math-shapes-measure',
  },
  {
    id: 'qa-english-verb',
    subject: 'english',
    keywords: [
      'verb',
      'verbs',
      'action',
      'tense',
      'run',
      'read',
      'write',
      'ಕ್ರಿಯಾಪದ',
      'ಕೆಲಸ',
    ],
    question: {
      en: 'What is a Verb in English?',
      kn: 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ "Verb" (ಕ್ರಿಯಾಪದ) ಎಂದರೇನು?',
    },
    answer: {
      en: 'A Verb is an action word—it tells what someone or something is doing! Words like read, write, walk, eat, sing, and grow are verbs. Every complete English sentence needs a verb.',
      kn: 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ "Verb" ಎಂದರೆ ಕೆಲಸವನ್ನು ಸೂಚಿಸುವ ಪದ (ಕ್ರಿಯಾಪದ). ಉದಾಹರಣೆಗೆ read (ಓದು), write (ಬರೆ), walk (ನಡೆ), eat (ತಿನ್ನು), grow (ಬೆಳೆ).',
    },
    dailyExample: {
      en: 'In "Birds fly in the sky", "fly" is the verb because it shows the action.',
      kn: '"Birds fly in the sky" ವಾಕ್ಯದಲ್ಲಿ "fly" (ಹಾರುವುದು) ಕ್ರಿಯಾಪದವಾಗಿದೆ.',
    },
    relatedLessonId: 'eng-action-words',
  },
  {
    id: 'qa-english-greetings',
    subject: 'english',
    keywords: [
      'greeting',
      'hello',
      'thank you',
      'please',
      'sorry',
      'good morning',
      'polite',
      'ಶುಭೋದಯ',
      'ಧನ್ಯವಾದ',
      'ದಯವಿಟ್ಟು',
    ],
    question: {
      en: 'What are polite English words to use in school?',
      kn: 'ಶಾಲೆಯಲ್ಲಿ ಬಳಸಬಹುದಾದ ಸರಳ ಇಂಗ್ಲಿಷ್ ಸೌಜನ್ಯದ ಪದಗಳು ಯಾವುವು?',
    },
    answer: {
      en: 'Useful polite English words are: "Good morning" (when meeting in the morning), "Please" (when asking politely), "Thank you" (when someone helps), "Sorry" (when we make a mistake), and "May I come in?" (entering class).',
      kn: 'ಶಾಲೆಯಲ್ಲಿ ಬಳಸುವ ಸರಳ ಪದಗಳು: "Good morning" (ಶುಭೋದಯ), "Please" (ದಯವಿಟ್ಟು), "Thank you" (ಧನ್ಯವಾದಗಳು), "Sorry" (ಕ್ಷಮಿಸಿ) ಮತ್ತು "May I come in?" (ಒಳಗೆ ಬರಬಹುದೇ?).',
    },
    dailyExample: {
      en: 'Say "Please give me a pencil" and "Thank you!" when a classmate lends you one.',
      kn: 'ಗೆಳೆಯರು ಪೆನ್ಸಿಲ್ ಕೊಟ್ಟಾಗ "Thank you" ಎಂದು ಹೇಳಿ ಅಭ್ಯಾಸ ಮಾಡಿ.',
    },
    relatedLessonId: 'eng-greetings',
  },
  {
    id: 'qa-kannada-varnamale',
    subject: 'kannada',
    keywords: [
      'varnamale',
      'swara',
      'vyanjana',
      'yogavaha',
      'letters',
      'alphabet',
      'ಅಕ್ಷರ',
      'ಸ್ವರಗಳು',
      'ವ್ಯಂಜನಗಳು',
      'ವರ್ಣಮಾಲೆ',
    ],
    question: {
      en: 'How many letters are in Kannada Varnamale?',
      kn: 'ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಎಷ್ಟು ಅಕ್ಷರಗಳಿವೆ?',
    },
    answer: {
      en: 'Traditional Kannada Varnamale has 49 letters: 13 Swaras (vowels from ಅ to ಔ), 2 Yogavahas (ಅಂ and ಅಃ), and 34 Vyanjanas (consonants from ಕ to ಳ). Swaras can be spoken clearly on their own!',
      kn: 'ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಒಟ್ಟು 49 ಅಕ್ಷರಗಳಿವೆ: 13 ಸ್ವರಗಳು (ಅ ದಿಂದ ಔ ವರೆಗೆ), 2 ಯೋಗವಾಹಗಳು (ಅಂ, ಅಃ) ಮತ್ತು 34 ವ್ಯಂಜನಗಳು (ಕ ದಿಂದ ಳ ವರೆಗೆ).',
    },
    dailyExample: {
      en: 'In the word "ಮನೆ" (house), ಮ್ + ಅ = ಮ and ನ್ + ಎ = ನೆ — consonants join with vowels to make words.',
      kn: '"ಮನೆ" ಪದದಲ್ಲಿ ಮ್ + ಅ = ಮ ಮತ್ತು ನ್ + ಎ = ನೆ ಎಂಬಂತೆ ಸ್ವರಗಳು ವ್ಯಂಜನಗಳೊಂದಿಗೆ ಸೇರಿ ಪದವಾಗುತ್ತದೆ.',
    },
    relatedLessonId: 'kan-varnamale',
  },
  {
    id: 'qa-directions-compass',
    subject: 'social',
    keywords: [
      'direction',
      'directions',
      'north',
      'south',
      'east',
      'west',
      'compass',
      'map',
      'sunrise',
      'ದಿಕ್ಕು',
      'ದಿಕ್ಕುಗಳು',
      'ಪೂರ್ವ',
      'ಪಶ್ಚಿಮ',
      'ಉತ್ತರ',
      'ದಕ್ಷಿಣ',
    ],
    question: {
      en: 'How can we find East, West, North, and South?',
      kn: 'ಪೂರ್ವ, ಪಶ್ಚಿಮ, ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ದಿಕ್ಕುಗಳನ್ನು ಗುರುತಿಸುವುದು ಹೇಗೆ?',
    },
    answer: {
      en: 'Stand facing the rising sun in the morning—that direction is East! Behind you is West (where the sun sets). Your left hand points to North, and your right hand points to South.',
      kn: 'ಬೆಳಿಗ್ಗೆ ಉದಯಿಸುವ ಸೂರ್ಯನ ಕಡೆಗೆ ಮುಖ ಮಾಡಿ ನಿಂತರೆ ಮುಂದೆ ಪೂರ್ವ, ನಿಮ್ಮ ಹಿಂದೆ ಪಶ್ಚಿಮ, ಎಡಗೈ ಕಡೆಗೆ ಉತ್ತರ ಮತ್ತು ಬಲಗೈ ಕಡೆಗೆ ದಕ್ಷಿಣ ದಿಕ್ಕು ಇರುತ್ತದೆ.',
    },
    dailyExample: {
      en: 'On wall maps at school, the top edge almost always shows North.',
      kn: 'ಶಾಲೆಯ ಭೂಪಟದ (Map) ಮೇಲ್ಭಾಗವು ಯಾವಾಗಲೂ ಉತ್ತರ ದಿಕ್ಕನ್ನು ತೋರಿಸುತ್ತದೆ.',
    },
    relatedLessonId: 'soc-directions-maps',
  },
  {
    id: 'qa-rainwater-harvesting',
    subject: 'evs',
    keywords: [
      'rainwater',
      'harvesting',
      'save water',
      'well',
      'borewell',
      'groundwater',
      'pond',
      'tank',
      'ಮಳೆನೀರು',
      'ಕೊಯ್ಲು',
      'ಅಂತರ್ಜಲ',
      'ಬಾವಿ',
    ],
    question: {
      en: 'What is rainwater harvesting and why is it important?',
      kn: 'ಮಳೆನೀರು ಕೊಯ್ಲು ಎಂದರೇನು ಮತ್ತು ಅದು ಏಕೆ ಮುಖ್ಯ?',
    },
    answer: {
      en: 'Rainwater harvesting means collecting and storing clean rain that falls on roofs or courtyards instead of letting it run away down drains. Stored water refills village wells and groundwater for dry summer months.',
      kn: 'ಮನೆಯ ಚಾವಣಿ ಅಥವಾ ಅಂಗಳದ ಮೇಲೆ ಬೀಳುವ ಮಳೆನೀರನ್ನು ವ್ಯರ್ಥವಾಗಿ ಹರಿಯಬಿಡದೆ, ಟ್ಯಾಂಕ್ ಅಥವಾ ಇಂಗುಗುಂಡಿಯಲ್ಲಿ ಸಂಗ್ರಹಿಸುವುದನ್ನು ಮಳೆನೀರು ಕೊಯ್ಲು ಎನ್ನುತ್ತಾರೆ. ಇದು ಬೇಸಿಗೆಯಲ್ಲಿ ಬಾವಿ ಮತ್ತು ಕೊಳವೆಬಾವಿಗಳಲ್ಲಿ ನೀರು ಹೆಚ್ಚಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
    dailyExample: {
      en: 'Connecting a school roof pipe to a covered tank or recharge pit beside a tree keeps water available all year.',
      kn: 'ಶಾಲೆಯ ಮೇಲ್ಛಾವಣಿಯ ಪೈಪನ್ನು ಮರದ ಪಕ್ಕದ ಇಂಗುಗುಂಡಿಗೆ ಬಿಟ್ಟರೆ ಅಂತರ್ಜಲ ಹೆಚ್ಚಾಗುತ್ತದೆ.',
    },
    relatedLessonId: 'evs-rainwater',
  },
  {
    id: 'qa-bees-pollination',
    subject: 'evs',
    keywords: [
      'bee',
      'bees',
      'honey',
      'flower',
      'pollination',
      'pollen',
      'fruit',
      'ಜೇನು',
      'ಜೇನುನೊಣ',
      'ಹೂವು',
      'ಪರಾಗಸ್ಪರ್ಶ',
      'ಹಣ್ಣು',
    ],
    question: {
      en: 'How do bees help flowers turn into fruits?',
      kn: 'ಜೇನುನೊಣಗಳು ಹೂವುಗಳಿಂದ ಹಣ್ಣು ಬೆಳೆಯಲು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ?',
    },
    answer: {
      en: 'When honeybees visit flowers to drink sweet nectar, yellow pollen dust sticks to their legs and moves from one flower to another. This transfer, called pollination, helps flowers grow into fruits, vegetables, and seeds.',
      kn: 'ಜೇನುನೊಣಗಳು ಹೂವಿನಿಂದ ಮಕರಂದ ಹೀರಲು ಹೋದಾಗ, ಹೂವಿನ ಹಳದಿ ಪರಾಗವು ಅವುಗಳ ಕಾಲಿಗೆ ಅಂಟಿಕೊಂಡು ಮತ್ತೊಂದು ಹೂವಿಗೆ ಸೇರುತ್ತದೆ. ಈ ಪರಾಗಸ್ಪರ್ಶದಿಂದಲೇ ಹೂವುಗಳು ಕಾಯಿ ಮತ್ತು ಹಣ್ಣುಗಳಾಗಿ ಬೆಳೆಯುತ್ತವೆ.',
    },
    dailyExample: {
      en: 'Without bees visiting pumpkin, cucumber, and mango blossoms, farmers get much smaller harvests!',
      kn: 'ಕುಂಬಳಕಾಯಿ, ಸೌತೆಕಾಯಿ ಮತ್ತು ಮಾವಿನ ಹೂವುಗಳಿಗೆ ಜೇನುನೊಣಗಳು ಬಾರದಿದ್ದರೆ ಫಸಲು ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
    },
    relatedLessonId: 'evs-pollinators',
  },
  {
    id: 'qa-india-national-symbols',
    subject: 'gk',
    keywords: [
      'india',
      'national',
      'animal',
      'bird',
      'flower',
      'flag',
      'tiger',
      'peacock',
      'lotus',
      'ಭಾರತ',
      'ರಾಷ್ಟ್ರೀಯ',
      'ಹುಲಿ',
      'ನವಿಲು',
      'ಕಮಲ',
      'ಧ್ವಜ',
    ],
    question: {
      en: 'What are the main National Symbols of India?',
      kn: 'ಭಾರತದ ಪ್ರಮುಖ ರಾಷ್ಟ್ರೀಯ ಚಿಹ್ನೆಗಳು ಯಾವುವು?',
    },
    answer: {
      en: 'India’s National Animal is the Bengal Tiger, National Bird is the Peacock, National Flower is the Lotus, National Tree is the Banyan tree, and our flag is the Tricolour (Tiranga) with the Ashoka Chakra.',
      kn: 'ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಪ್ರಾಣಿ ಹುಲಿ, ರಾಷ್ಟ್ರೀಯ ಪಕ್ಷಿ ನವಿಲು, ರಾಷ್ಟ್ರೀಯ ಹೂವು ಕಮಲ, ರಾಷ್ಟ್ರೀಯ ವೃಕ್ಷ ಆಲದ ಮರ ಮತ್ತು ರಾಷ್ಟ್ರಧ್ವಜ ಅಶೋಕ ಚಕ್ರವಿರುವ ತ್ರಿವರ್ಣ ಧ್ವಜವಾಗಿದೆ.',
    },
    dailyExample: {
      en: 'The Ashoka Chakra in the middle of our flag has 24 spokes representing continuous progress.',
      kn: 'ನಮ್ಮ ತ್ರಿವರ್ಣ ಧ್ವಜದ ಮಧ್ಯದಲ್ಲಿರುವ ಅಶೋಕ ಚಕ್ರದಲ್ಲಿ 24 ಕಡ್ಡಿಗಳಿವೆ.',
    },
    relatedLessonId: 'gk-national-symbols',
  },
  {
    id: 'qa-solar-energy',
    subject: 'gk',
    keywords: [
      'solar',
      'panel',
      'electricity',
      'renewable',
      'sunlight',
      'battery',
      'ಸೋಲಾರ್',
      'ಸೌರಶಕ್ತಿ',
      'ವಿದ್ಯುತ್',
    ],
    question: {
      en: 'How do solar panels make electricity?',
      kn: 'ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್‌ಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ವಿದ್ಯುತ್ ಹೇಗೆ ತಯಾರಿಸುತ್ತವೆ?',
    },
    answer: {
      en: 'Solar panels contain special silicon cells that capture sunlight and directly convert light energy into clean electricity without smoke or coal. Batteries store this power for lights at night.',
      kn: 'ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್‌ಗಳಲ್ಲಿರುವ ವಿಶೇಷ ಕೋಶಗಳು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಹಿಡಿದು ಹೊಗೆ ಇಲ್ಲದ ಶುದ್ಧ ವಿದ್ಯುತ್ ಆಗಿ ಬದಲಾಯಿಸುತ್ತವೆ. ಆ ವಿದ್ಯುತ್ತನ್ನು ಬ್ಯಾಟರಿಯಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ ರಾತ್ರಿಯೂ ಬಳಸಬಹುದು.',
    },
    dailyExample: {
      en: 'Many village street lamps and school water pumps use a small solar panel on top of the pole.',
      kn: 'ಹಳ್ಳಿಯ ಅನೇಕ ಬೀದಿ ದೀಪಗಳು ಮತ್ತು ಶಾಲೆಯ ಪಂಪ್‌ಗಳು ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್ ಬಳಸುತ್ತವೆ.',
    },
    relatedLessonId: 'gk-solar-energy',
  },
  {
    id: 'qa-internet-safety',
    subject: 'computer',
    keywords: [
      'internet',
      'safe',
      'safety',
      'password',
      'otp',
      'pin',
      'scam',
      'fraud',
      'ಸುರಕ್ಷತೆ',
      'ಪಾಸ್‌ವರ್ಡ್',
      'ಒಟಿಪಿ',
      'ಇಂಟರ್ನೆಟ್',
    ],
    question: {
      en: 'How should students stay safe on the internet?',
      kn: 'ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಫೋನ್ ಬಳಸುವಾಗ ಸುರಕ್ಷಿತವಾಗಿರುವುದು ಹೇಗೆ?',
    },
    answer: {
      en: 'Never share your OTP, bank PIN, Aadhaar number, or password with strangers on phone calls or messages. Only open links and apps with a parent or teacher, and keep passwords private.',
      kn: 'ಯಾವುದೇ ಅಪರಿಚಿತರಿಗೆ ಫೋನ್ ಅಥವಾ ಮೆಸೇಜ್ ಮೂಲಕ OTP, ಬ್ಯಾಂಕ್ PIN, ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಎಂದಿಗೂ ಹೇಳಬೇಡಿ. ಪೋಷಕರು ಅಥವಾ ಶಿಕ್ಷಕರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಮಾತ್ರ ಹೊಸ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಿರಿ.',
    },
    dailyExample: {
      en: 'If a message claims you won a free prize and asks for an OTP, close it immediately and tell a trusted adult.',
      kn: 'ಬಹುಮಾನ ಬಂದಿದೆ ಎಂದು OTP ಕೇಳುವ ಮೆಸೇಜ್ ಬಂದರೆ ತಕ್ಷಣ ಅಳಿಸಿ ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ.',
    },
    relatedLessonId: 'comp-internet-safety',
  },
];

import { GONDI_LESSON_TRANSLATIONS } from './gondiTranslations';

const STOP_WORDS = new Set([
  'what',
  'when',
  'where',
  'which',
  'while',
  'who',
  'whom',
  'whose',
  'with',
  'from',
  'that',
  'this',
  'these',
  'those',
  'about',
  'explain',
  'tell',
  'does',
  'did',
  'was',
  'were',
  'has',
  'have',
  'had',
  'will',
  'would',
  'could',
  'should',
  'won',
  'how',
  'why',
  'are',
  'the',
  'and',
  'for',
  'into',
  'your',
  'our',
  'their',
  'can',
  'you',
  'people',
  'help',
  'grow',
  'come',
  'make',
  'used',
  'using',
  // Tribal question helper/grammar tokens that should not match topics by themselves
  'bahun',
  'bata',
  'kintan',
  'kintad',
  'kima',
  'ched',
  'leka',
  'hoyok',
  'kem',
  'chhe',
  'pade',
  'banave',
  'banavavu',
  'teiyar',
  'tayar',
  'varta',
  // Kannada helper tokens
  'ಏನು',
  'ಹೇಗೆ',
  'ಏಕೆ',
  'ಯಾವ',
  'ಬಗ್ಗೆ',
  'ತಿಳಿಸಿ',
  'ಮತ್ತು',
  'ನಮ್ಮ',
  'ನಿಮ್ಮ',
]);

const TRIBAL_LESSON_KEYWORDS: Record<string, string[]> = {
  'sci-photosynthesis': [
    'marak',
    'suraj',
    'ujed',
    'bhojan',
    'aaki',
    'hariyal',
    'dare',
    'ber',
    'marsal',
    'jomak',
    'jhad',
    'tadka',
    'khavanu',
  ],
  'sci-water-cycle': [
    'pir',
    'yer',
    'chakkar',
    'badar',
    'dak',
    'jorok',
    'varsad',
    'pani',
    'varad',
  ],
  'math-fractions': ['bhanga', 'bhag', 'hating', 'hissa'],
  'soc-grama-panchayat': [
    'grama panchayat',
    'gram panchayat',
    'gaon',
    'panchayat',
    'sabha',
    'ato',
    'gam',
  ],
  'evs-composting-waste': [
    'khatar',
    'kachra',
    'khetar',
    'chhan-khatar',
    'chhan',
    'gobbar',
    'khata',
  ],
  'gk-karnataka-rivers': ['kaveri', 'karnataka', 'nadi', 'gada'],
  'comp-parts': ['cpu', 'computer', 'monitor', 'keyboard', 'mouse', 'kami'],
};

const TRIBAL_QA_TRANSLATIONS: Record<
  string,
  Record<string, { question: string; answer: string; dailyExample: string }>
> = {
  'sci-photosynthesis': {
    sat: {
      question: 'Dare ched leka ber marsal te jomak teiyar-a?',
      answer:
        'Dare do aak hariyar sakam re jomak teiyar-a. Rehet hasa khon dak rakkab-a, sakam hoey khon carbon dioxide hatao-a, ar ber marsal te dare lagit jomak (sugar) banao-a.',
      dailyExample:
        'Hariyar sakam do ber marsal reak chulha leka kana: ber situng emok-a, rehet dak agu-a, ar dare aboren lagit sapha hoey (oxygen) emok-a.',
    },
    bhb: {
      question: 'Jhad suraj na tadka thi khavanu kem banave?',
      answer:
        'Jhad potana lila pan ma khavanu banave chhe. Mul jamin mathi pani khenche chhe, pan hava mathi carbon dioxide le chhe, ane suraj na tadka thi jhad mate khavanu (photosynthesis) banave chhe.',
      dailyExample:
        'Lila pan ne suraj na tadka nu rasodu samjo: suraj garmi aape chhe, mul pani lave chhe, ane jhad aapnne shuddha hava (oxygen) aape chhe.',
    },
  },
  'sci-water-cycle': {
    sat: {
      question: 'Dak jorok do ched leka hoyok-a?',
      answer:
        'Ber situng te gada ar pukhri reak dak bhap hoyok-te serma te rakab-a. Cetar re raban hoey te ona bhap rimil banao-a, ar rimil hamal len khan dak jorok-a.',
      dailyExample:
        'Hundi dak basang jokhan bhap rakab-te dhakni re dak bindu banao-a, onka ge rimil ar dak jorok hoyok-a.',
    },
    bhb: {
      question: 'Varsad kem pade chhe?',
      answer:
        'Suraj ni garmi thi nadi ane talav nu pani vaf (vapor) banine aakash ma uper jay chhe. Uper thandi hava ma vaf na tipa bhega thaine vadla bane chhe, ane vadla bhare thay tyare varsad pade chhe.',
      dailyExample:
        'Ukalta pani ni tapeli par thandu dhankan rakho to vaf mathi pani na tipa bane chhe — evi j rite varsad aave chhe.',
    },
  },
  'soc-grama-panchayat': {
    sat: {
      question: 'Ato reak Grama Panchayat do ched kami-a?',
      answer:
        'Grama Panchayat do ato reak hor ko bachhao aka sthanik sorkar kana. Noa do nui dak, ato hor, rasta bati ar sapha-saphi reak dhyan doho-a.',
      dailyExample:
        'Judi rasta bati kharab len khan ba dak reak pipe raput len khan ato hor Grama Sabha re lai-a.',
    },
    bhb: {
      question: 'Gam nu Grama Panchayat shu kam kare chhe?',
      answer:
        'Grama Panchayat gam na loko thi chuntayeli sthanik sarkar chhe. Te gam na pivanu pani, rasta, street light ane safai nu dhyan rakhe chhe.',
      dailyExample:
        'Gam ma rasta ni light bandh thay ya pani no pipe tute to Grama Sabha ma jan karine samadhan kari shakay chhe.',
    },
  },
  'evs-composting-waste': {
    sat: {
      question: 'Ghar reak maila khon khat (compost) ched leka banao-a?',
      answer:
        'Alu-sabji chopa, jo tukra ar rohor sakam plastic begor miti gadha re doho-pe ar hasa te dhakao-pe. Thora hafta re tijo ar dharti ona ke boge khat banao-a.',
      dailyExample:
        'Khet ba badi reak kela ar marich dare re ghar re banao khat lagao pe.',
    },
    bhb: {
      question: 'Khetar ma chhan-khatar kem banavavu?',
      answer:
        'Shakbhaji na chhotra, suka pan ane chhan ne plastic vagar matti na khada ma bhagine thodu bhinju rakho. Thoda aathvadiya ma alasiya ane matti tenathi saru desi khatar banave chhe.',
      dailyExample:
        'Khetar ya vadi ma marchi, tameta ane kela na jhad pase aa desi khatar vapari shakay chhe.',
    },
  },
  'comp-parts': {
    sat: {
      question: 'Computer re CPU ar mukhya hissa ched kami-a?',
      answer:
        'Computer reak ponon mukhya hissa menak-a: Monitor (parda), Keyboard (ol lagit button), Mouse (bachhao lagit), ar CPU (computer reak hatang/brain jahan sanam hisab kami-a).',
      dailyExample:
        'Keyboard re Spacebar sabad talare faka doho-a ar Backspace bhul metao-a.',
    },
    bhb: {
      question: 'Computer ma CPU ane tena bhag shu kam kare chhe?',
      answer:
        'Computer na char mukhya bhag chhe: Monitor (pardo), Keyboard (type karva na button), Mouse (pointer), ane CPU (computer nu magaj je badha hukum ane ganatri chalave chhe).',
      dailyExample:
        'Keyboard par Spacebar shabdo vachche jagya muke chhe ane Backspace bhul bhuse chhe.',
    },
  },
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[?.,!'"()]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

function buildTranslationsForLesson(
  lesson: Lesson
): QAEntry['translations'] | undefined {
  const map: NonNullable<QAEntry['translations']> = {};
  const gon = lesson.translations?.gon || GONDI_LESSON_TRANSLATIONS[lesson.id];
  if (gon) {
    map.gon = {
      question: gon.title,
      answer: gon.simpleExplanation,
      dailyExample: gon.dailyExample,
    };
  }
  const extra = TRIBAL_QA_TRANSLATIONS[lesson.id];
  if (extra) {
    for (const [langCode, content] of Object.entries(extra)) {
      map[langCode] = content;
    }
  }
  return Object.keys(map).length > 0 ? map : undefined;
}

const ENRICHED_CURATED_QA: QAEntry[] = EXTENDED_OFFLINE_QA.map((entry) => {
  const lessonId = entry.relatedLessonId;
  if (!lessonId) return entry;
  const lesson = LESSONS.find((l) => l.id === lessonId);
  const extraKw = TRIBAL_LESSON_KEYWORDS[lessonId] || [];
  const gon = GONDI_LESSON_TRANSLATIONS[lessonId];
  const gonTitleWords = gon
    ? gon.title
        .toLowerCase()
        .split(/[^a-z0-9-]+/)
        .filter((w) => w.length >= 3 && !STOP_WORDS.has(w))
    : [];
  const translations = lesson
    ? buildTranslationsForLesson(lesson)
    : undefined;

  return {
    ...entry,
    keywords: Array.from(
      new Set([...entry.keywords, ...extraKw, ...gonTitleWords])
    ),
    translations: translations || entry.translations,
  };
});

// Dynamically index lesson titles, summaries & Gondi/tribal words as offline Q&A entries
const LESSON_DERIVED_QA: QAEntry[] = LESSONS.map((lesson: Lesson) => {
  const gon = lesson.translations?.gon || GONDI_LESSON_TRANSLATIONS[lesson.id];
  const titleWords = [
    ...lesson.title.en.toLowerCase().split(/[^a-z0-9]+/),
    ...lesson.title.kn.toLowerCase().split(/\s+/),
    ...(gon ? gon.title.toLowerCase().split(/[^a-z0-9-]+/) : []),
  ].filter((w) => w.length >= 3 && !STOP_WORDS.has(w));

  const vocabWords = lesson.vocabularyBridge.flatMap((v) => [
    v.enWord.toLowerCase(),
    v.knWord.toLowerCase(),
  ]);
  const extraTribal = TRIBAL_LESSON_KEYWORDS[lesson.id] || [];

  return {
    id: `qa-lesson-${lesson.id}`,
    subject: lesson.subject,
    keywords: Array.from(
      new Set([...titleWords, ...vocabWords, ...extraTribal])
    ).filter((w) => !STOP_WORDS.has(w)),
    question: {
      en: `Lesson: ${lesson.title.en}`,
      kn: `ಪಾಠ: ${lesson.title.kn}`,
    },
    answer: lesson.simpleExplanation,
    dailyExample: lesson.dailyExample,
    relatedLessonId: lesson.id,
    translations: buildTranslationsForLesson(lesson),
  };
});

export const ALL_OFFLINE_QA_ENTRIES: QAEntry[] = [
  ...ENRICHED_CURATED_QA,
  ...LESSON_DERIVED_QA,
];

export interface OfflineQAMatchResult {
  matched: boolean;
  entry: QAEntry | null;
  score: number;
}

function matchesKeyword(
  normalizedQuery: string,
  queryTokens: string[],
  kw: string
): 'exact' | 'prefix' | null {
  const cleanKw = kw.toLowerCase().trim();
  if (!cleanKw || STOP_WORDS.has(cleanKw)) return null;

  if (cleanKw.includes(' ')) {
    return normalizedQuery.includes(cleanKw) ? 'exact' : null;
  }

  const isAscii = /^[a-z0-9/-]+$/.test(cleanKw);
  if (isAscii) {
    if (queryTokens.includes(cleanKw)) return 'exact';
    for (const tok of queryTokens) {
      if (
        tok.length >= 4 &&
        cleanKw.length >= 4 &&
        (cleanKw.startsWith(tok) || tok.startsWith(cleanKw))
      ) {
        return 'prefix';
      }
    }
    return null;
  }

  // Non-ASCII (e.g. Kannada inflections like ಭಿನ್ನರಾಶಿ inside ಭಿನ್ನರಾಶಿಗಳು)
  if (normalizedQuery.includes(cleanKw)) return 'exact';
  return null;
}

export function findOfflineAnswer(
  query: string,
  preferredSubject?: SubjectId | 'general'
): OfflineQAMatchResult {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return { matched: false, entry: null, score: 0 };
  }

  const queryTokens = tokenize(normalized);
  if (queryTokens.length === 0 && normalized.length < 2) {
    return { matched: false, entry: null, score: 0 };
  }

  let bestEntry: QAEntry | null = null;
  let bestScore = 0;

  for (let i = 0; i < ALL_OFFLINE_QA_ENTRIES.length; i++) {
    const entry = ALL_OFFLINE_QA_ENTRIES[i];
    let score = 0;
    let exactQuestionOrPhrase = false;
    const matchedQueryTokens = new Set<string>();

    // Exact question match gets a strong boost
    const enQ = entry.question.en.toLowerCase();
    const knQ = entry.question.kn.toLowerCase();
    if (enQ === normalized || knQ === normalized) {
      score += 20;
      exactQuestionOrPhrase = true;
    }

    if (entry.translations) {
      for (const tr of Object.values(entry.translations)) {
        if (tr.question.toLowerCase() === normalized) {
          score += 20;
          exactQuestionOrPhrase = true;
        }
      }
    }

    for (const kw of entry.keywords) {
      const hit = matchesKeyword(normalized, queryTokens, kw);
      if (hit === 'exact') {
        const cleanKw = kw.toLowerCase().trim();
        if (cleanKw.includes(' ')) {
          exactQuestionOrPhrase = true;
        } else {
          matchedQueryTokens.add(cleanKw);
        }
        score += kw.length >= 3 ? 3.5 : 2.5;
      } else if (hit === 'prefix') {
        const cleanKw = kw.toLowerCase().trim();
        matchedQueryTokens.add(cleanKw);
        score += 2;
      }
    }

    const enQuestionWords = tokenize(entry.question.en);
    const knQuestionWords = tokenize(entry.question.kn);
    for (const qWord of enQuestionWords) {
      if (qWord.length >= 4 && queryTokens.includes(qWord)) {
        matchedQueryTokens.add(qWord);
        score += 1.5;
      }
    }
    for (const qWord of knQuestionWords) {
      if (qWord.length >= 3 && normalized.includes(qWord)) {
        matchedQueryTokens.add(qWord);
        score += 1.5;
      }
    }

    // Prevent single-word false positives on long unrelated questions (e.g. "dark energy equations")
    if (
      queryTokens.length >= 4 &&
      !exactQuestionOrPhrase &&
      matchedQueryTokens.size < 2
    ) {
      continue;
    }

    // Prefer curated Q&A entries slightly over raw lesson fallback on ties
    if (i < ENRICHED_CURATED_QA.length && score > 0) {
      score += 0.5;
    }

    if (
      preferredSubject &&
      preferredSubject !== 'general' &&
      entry.subject === preferredSubject &&
      score > 0
    ) {
      score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 3) {
    return { matched: true, entry: bestEntry, score: bestScore };
  }

  return { matched: false, entry: null, score: bestScore };
}
