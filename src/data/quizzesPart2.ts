import type { QuizQuestion } from '../types/learning';

export const QUIZZES_PART_2: QuizQuestion[] = [
  // SOCIAL STUDIES - soc-grama-panchayat (3)
  {
    id: 'q-soc-g1',
    subject: 'social',
    lessonId: 'soc-grama-panchayat',
    question: {
      en: 'What is the elected local village council in India called?',
      kn: 'ಭಾರತದಲ್ಲಿ ಹಳ್ಳಿಯ ಅಭಿವೃದ್ಧಿಗಾಗಿ ವಯಸ್ಕ ಮತದಾರರು ಆರಿಸುವ ಸ್ಥಳೀಯ ಆಡಳಿತ ಸಂಸ್ಥೆ ಯಾವುದು?',
    },
    options: [
      { en: 'Grama Panchayat', kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ' },
      { en: 'Railway Station', kn: 'ರೈಲ್ವೆ ನಿಲ್ದಾಣ' },
      { en: 'Post Box', kn: 'ಅಂಚೆ ಪೆಟ್ಟಿಗೆ' },
      { en: 'Airport', kn: 'ವಿಮಾನ ನಿಲ್ದಾಣ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Grama Panchayat is our village-level local self-government.',
      kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಹಳ್ಳಿಯ ಮಟ್ಟದ ಸ್ಥಳೀಯ ಸರ್ಕಾರವಾಗಿದೆ.',
    },
  },
  {
    id: 'q-soc-g2',
    subject: 'social',
    lessonId: 'soc-grama-panchayat',
    question: {
      en: 'Where do all adult villagers meet together to discuss village water, roads, and school needs?',
      kn: 'ಊರಿನ ನೀರು, ರಸ್ತೆ ಮತ್ತು ಶಾಲೆಯ ಅಗತ್ಯಗಳ ಬಗ್ಗೆ ಎಲ್ಲಾ ಗ್ರಾಮಸ್ಥರು ಒಟ್ಟಾಗಿ ಎಲ್ಲಿ ಚರ್ಚಿಸುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Grama Sabha meeting', kn: 'ಗ್ರಾಮ ಸಭೆ' },
      { en: 'Bus stop alone', kn: 'ಬಸ್ ನಿಲ್ದಾಣದಲ್ಲಿ ಒಬ್ಬರೇ' },
      { en: 'Deep inside a forest', kn: 'ದಟ್ಟ ಕಾಡಿನೊಳಗೆ' },
      { en: 'On a train', kn: 'ರೈಲಿನಲ್ಲಿ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In a Grama Sabha, village residents openly share needs and review Panchayat work.',
      kn: 'ಗ್ರಾಮ ಸಭೆಯಲ್ಲಿ ಹಳ್ಳಿಯ ಎಲ್ಲಾ ಮತದಾರರು ತಮ್ಮ ಅಭಿಪ್ರಾಯ ಮತ್ತು ಸಮಸ್ಯೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ.',
    },
  },
  {
    id: 'q-soc-g3',
    subject: 'social',
    lessonId: 'soc-grama-panchayat',
    question: {
      en: 'Which of these is a public service cared for by a Grama Panchayat?',
      kn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ನೋಡಿಕೊಳ್ಳುವ ಸಾರ್ವಜನಿಕ ಸೇವೆ ಯಾವುದು?',
    },
    options: [
      { en: 'Village drinking water taps, roads, and street lights', kn: 'ಹಳ್ಳಿಯ ಕುಡಿಯುವ ನೀರಿನ ನಲ್ಲಿ, ರಸ್ತೆ ಮತ್ತು ಬೀದಿ ದೀಪಗಳು' },
      { en: 'Ocean ships', kn: 'ಸಮುದ್ರದ ಹಡಗುಗಳು' },
      { en: 'Space rockets', kn: 'ಬಾಹ್ಯಾಕಾಶ ರಾಕೆಟ್‌ಗಳು' },
      { en: 'Private television shows', kn: 'ಖಾಸಗಿ ಟಿವಿ ಕಾರ್ಯಕ್ರಮಗಳು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Grama Panchayats maintain village taps, lanes, drainage, and street lighting.',
      kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯು ಹಳ್ಳಿಯ ಕುಡಿಯುವ ನೀರು, ರಸ್ತೆ, ಚರಂಡಿ ಮತ್ತು ಬೀದಿ ದೀಪಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
  },

  // SOCIAL STUDIES - soc-directions-maps (3)
  {
    id: 'q-soc-d1',
    subject: 'social',
    lessonId: 'soc-directions-maps',
    question: {
      en: 'In which direction does the sun rise every morning?',
      kn: 'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಸೂರ್ಯನು ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ?',
    },
    options: [
      { en: 'West', kn: 'ಪಶ್ಚಿಮ' },
      { en: 'East', kn: 'ಪೂರ್ವ' },
      { en: 'South', kn: 'ದಕ್ಷಿಣ' },
      { en: 'North', kn: 'ಉತ್ತರ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The sun rises in the East and sets in the West.',
      kn: 'ಸೂರ್ಯನು ಪೂರ್ವದಲ್ಲಿ ಹುಟ್ಟಿ ಪಶ್ಚಿಮದಲ್ಲಿ ಮುಳುಗುತ್ತಾನೆ.',
    },
  },
  {
    id: 'q-soc-d2',
    subject: 'social',
    lessonId: 'soc-directions-maps',
    question: {
      en: 'If you stand facing the morning sunrise (East), which direction is directly behind you?',
      kn: 'ಬೆಳಿಗ್ಗೆ ಸೂರ್ಯ ಹುಟ್ಟುವ ಕಡೆ (ಪೂರ್ವಕ್ಕೆ) ಮುಖ ಮಾಡಿ ನಿಂತರೆ ನಿಮ್ಮ ಹಿಂದಿರುವ ದಿಕ್ಕು ಯಾವುದು?',
    },
    options: [
      { en: 'North', kn: 'ಉತ್ತರ' },
      { en: 'South', kn: 'ದಕ್ಷಿಣ' },
      { en: 'West', kn: 'ಪಶ್ಚಿಮ' },
      { en: 'East', kn: 'ಪೂರ್ವ' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'West is opposite East, so when facing East, West is behind you.',
      kn: 'ಪೂರ್ವಕ್ಕೆ ವಿರುದ್ಧ ದಿಕ್ಕು ಪಶ್ಚಿಮವಾಗಿದೆ.',
    },
  },
  {
    id: 'q-soc-d3',
    subject: 'social',
    lessonId: 'soc-directions-maps',
    question: {
      en: 'On a paper map, which direction does the top arrow "N" always point toward?',
      kn: 'ಕಾಗದದ ನಕ್ಷೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ "N" ಬಾಣದ ಗುರುತು ಯಾವ ದಿಕ್ಕನ್ನು ತೋರಿಸುತ್ತದೆ?',
    },
    options: [
      { en: 'North', kn: 'ಉತ್ತರ' },
      { en: 'South', kn: 'ದಕ್ಷಿಣ' },
      { en: 'East', kn: 'ಪೂರ್ವ' },
      { en: 'West', kn: 'ಪಶ್ಚಿಮ' },
    ],
    correctIndex: 0,
    explanation: {
      en: '"N" stands for North, which is always placed at the top of standard maps.',
      kn: '"N" ಎಂದರೆ ಉತ್ತರ (North), ಇದು ಯಾವಾಗಲೂ ನಕ್ಷೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿರುತ್ತದೆ.',
    },
  },

  // SOCIAL STUDIES - soc-community-helpers (3)
  {
    id: 'q-soc-c1',
    subject: 'social',
    lessonId: 'soc-community-helpers',
    question: {
      en: 'Who helps connect rural families, mothers, and children to health checkups and medicines?',
      kn: 'ಹಳ್ಳಿಯ ಕುಟುಂಬಗಳು, ತಾಯಂದಿರು ಮತ್ತು ಮಕ್ಕಳಿಗೆ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮತ್ತು ಔಷಧಿ ತಲುಪಿಸಲು ಯಾರು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ?',
    },
    options: [
      { en: 'ASHA Health Workers', kn: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರು' },
      { en: 'Bus conductors', kn: 'ಬಸ್ ಕಂಡಕ್ಟರ್‌ಗಳು' },
      { en: 'Toy makers', kn: 'ಆಟಿಕೆ ತಯಾರಕರು' },
      { en: 'Tailors', kn: 'ದರ್ಜಿಗಳು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'ASHA workers play a vital role in supporting maternal, child, and village health.',
      kn: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರು ಹಳ್ಳಿಯ ತಾಯಂದಿರು ಮತ್ತು ಮಕ್ಕಳ ಆರೋಗ್ಯ ರಕ್ಷಣೆಯಲ್ಲಿ ಪ್ರಮುಖ ಪಾತ್ರ ವಹಿಸುತ್ತಾರೆ.',
    },
  },
  {
    id: 'q-soc-c2',
    subject: 'social',
    lessonId: 'soc-community-helpers',
    question: {
      en: 'Who protects forest trees and wild animals from illegal cutting and forest fires?',
      kn: 'ಕಾಡಿನ ಮರಗಳನ್ನು ಮತ್ತು ವನ್ಯಜೀವಿಗಳನ್ನು ಕಾಡುಗಿಚ್ಚಿನಿಂದ ಹಾಗೂ ಕಳ್ಳಸಾಗಣೆಯಿಂದ ಯಾರು ರಕ್ಷಿಸುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Forest Guards', kn: 'ಅರಣ್ಯ ರಕ್ಷಕರು' },
      { en: 'Potters', kn: 'ಕುಂಬಾರರು' },
      { en: 'Bakers', kn: 'ಬೇಕರಿ ವ್ಯಾಪಾರಿಗಳು' },
      { en: 'Blacksmiths', kn: 'ಕಮ್ಮಾರರು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Forest guards patrol woods to protect wildlife habitats and prevent fires.',
      kn: 'ಅರಣ್ಯ ರಕ್ಷಕರು ಕಾಡನ್ನು ಕಾಯ್ದು ವನ್ಯಜೀವಿ ಮತ್ತು ಮರಗಳನ್ನು ರಕ್ಷಿಸುತ್ತಾರೆ.',
    },
  },
  {
    id: 'q-soc-c3',
    subject: 'social',
    lessonId: 'soc-community-helpers',
    question: {
      en: 'Why are community helpers like farmers, teachers, and potters all important?',
      kn: 'ರೈತರು, ಶಿಕ್ಷಕರು ಮತ್ತು ಕುಂಬಾರರಂತಹ ಸಮುದಾಯದ ಸಹಾಯಕರೆಲ್ಲರೂ ಏಕೆ ಮುಖ್ಯ?',
    },
    options: [
      { en: 'Each person’s skill helps the whole village live well together', kn: 'ಪ್ರತಿಯೊಬ್ಬರ ಕೌಶಲ್ಯವೂ ಇಡೀ ಹಳ್ಳಿ ಚೆನ್ನಾಗಿ ಬದುಕಲು ನೆರವಾಗುತ್ತದೆ' },
      { en: 'Only one job is needed in a village', kn: 'ಹಳ್ಳಿಯಲ್ಲಿ ಕೇವಲ ಒಂದೇ ಕೆಲಸ ಸಾಕು' },
      { en: 'People do not need food or education', kn: 'ಜನರಿಗೆ ಆಹಾರ ಅಥವಾ ಶಿಕ್ಷಣ ಬೇಕಿಲ್ಲ' },
      { en: 'None of them work together', kn: 'ಯಾರೂ ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Villages thrive when everyone respects and cooperates across all honest occupations.',
      kn: 'ಎಲ್ಲಾ ವೃತ್ತಿಗಳನ್ನು ಗೌರವಿಸಿ ಪರಸ್ಪರ ಸಹಕರಿಸಿದಾಗ ಹಳ್ಳಿಯು ಅಭಿವೃದ್ಧಿಯಾಗುತ್ತದೆ.',
    },
  },

  // ENVIRONMENTAL STUDIES - evs-ecosystems (3)
  {
    id: 'q-evs-e1',
    subject: 'evs',
    lessonId: 'evs-ecosystems',
    question: {
      en: 'How do honeybees and butterflies help fruit trees grow mangoes and pumpkins?',
      kn: 'ಮಾವಿನ ಮತ್ತು ಕುಂಬಳಕಾಯಿ ಹೂವುಗಳಿಂದ ಹಣ್ಣು ಬೆಳೆಯಲು ಜೇನುನೊಣ ಮತ್ತು ಚಿಟ್ಟೆಗಳು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ?',
    },
    options: [
      { en: 'By carrying pollen between flowers (Pollination)', kn: 'ಹೂವುಗಳ ನಡುವೆ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡುವ ಮೂಲಕ' },
      { en: 'By cutting down branches', kn: 'ಕೊಂಬೆಗಳನ್ನು ಕಡಿಯುವ ಮೂಲಕ' },
      { en: 'By eating all the roots', kn: 'ಬೇರುಗಳನ್ನು ತಿನ್ನುವ ಮೂಲಕ' },
      { en: 'By drying up streams', kn: 'ಹಳ್ಳಗಳನ್ನು ಒಣಗಿಸುವ ಮೂಲಕ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pollinators like bees move pollen from flower to flower so fruits and seeds can form.',
      kn: 'ಜೇನುನೊಣಗಳು ಹೂವಿನಿಂದ ಹೂವಿಗೆ ಪರಾಗವನ್ನು ಸಾಗಿಸಿ ಹಣ್ಣು ಮತ್ತು ಬೀಜವಾಗಲು ನೆರವಾಗುತ್ತವೆ.',
    },
  },
  {
    id: 'q-evs-e2',
    subject: 'evs',
    lessonId: 'evs-ecosystems',
    question: {
      en: 'Which small soil creature helps loosen earth and turn dead leaves into fertile soil?',
      kn: 'ಮಣ್ಣನ್ನು ಮೃದು ಮಾಡಿ ಒಣ ಎಲೆಗಳನ್ನು ಫಲವತ್ತಾದ ಗೊಬ್ಬರವಾಗಿಸಲು ಸಹಾಯ ಮಾಡುವ ಜೀವಿ ಯಾವುದು?',
    },
    options: [
      { en: 'Earthworm', kn: 'ಎರೆಹುಳು' },
      { en: 'Eagle', kn: 'ಹದ್ದು' },
      { en: 'Fish', kn: 'ಮೀನು' },
      { en: 'Frog', kn: 'ಕಪ್ಪೆ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Earthworms tunnel through soil, letting air and water reach plant roots easily.',
      kn: 'ಎರೆಹುಳುಗಳು ಮಣ್ಣನ್ನು ಹದಗೊಳಿಸಿ ಸಸ್ಯಗಳ ಬೇರುಗಳಿಗೆ ಗಾಳಿ ಮತ್ತು ನೀರು ಸಿಗುವಂತೆ ಮಾಡುತ್ತವೆ.',
    },
  },
  {
    id: 'q-evs-e3',
    subject: 'evs',
    lessonId: 'evs-ecosystems',
    question: {
      en: 'What is a connected community of trees, birds, insects, water, and soil called?',
      kn: 'ಮರಗಳು, ಹಕ್ಕಿಗಳು, ಕೀಟಗಳು, ನೀರು ಮತ್ತು ಮಣ್ಣಿನ ಪರಸ್ಪರ ಸಂಬಂಧದ ವ್ಯವಸ್ಥೆಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Ecosystem', kn: 'ಪರಿಸರ ವ್ಯವಸ್ಥೆ (Ecosystem)' },
      { en: 'Keyboard', kn: 'ಕೀಬೋರ್ಡ್' },
      { en: 'Triangle', kn: 'ತ್ರಿಭುಜ' },
      { en: 'Market', kn: 'ಸಂತೆ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'An ecosystem is a living community where plants, animals, soil, and water support one another.',
      kn: 'ಜೀವಿಗಳು ಮತ್ತು ಸುತ್ತಲಿನ ಪ್ರಕೃತಿ ಒಂದಕ್ಕೊಂದು ಆಧಾರವಾಗಿರುವ ವ್ಯವಸ್ಥೆಯೇ ಪರಿಸರ ವ್ಯವಸ್ಥೆ.',
    },
  },

  // ENVIRONMENTAL STUDIES - evs-composting-waste (3)
  {
    id: 'q-evs-c1',
    subject: 'evs',
    lessonId: 'evs-composting-waste',
    question: {
      en: 'What can we make from vegetable peels and dry fallen leaves placed in a soil pit?',
      kn: 'ತರಕಾರಿ ಸಿಪ್ಪೆ ಮತ್ತು ಒಣ ಎಲೆಗಳನ್ನು ಮಣ್ಣಿನ ಗುಂಡಿಯಲ್ಲಿ ಹಾಕಿದರೆ ಏನು ತಯಾರಾಗುತ್ತದೆ?',
    },
    options: [
      { en: 'Natural Compost Fertilizer', kn: 'ನೈಸರ್ಗಿಕ ಕಾಂಪೋಸ್ಟ್ ಗೊಬ್ಬರ' },
      { en: 'Plastic bags', kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲಗಳು' },
      { en: 'Glass bottles', kn: 'ಗಾಜಿನ ಬಾಟಲಿಗಳು' },
      { en: 'Iron nails', kn: 'ಕಬ್ಬಿಣದ ಮೊಳೆಗಳು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Wet biodegradable waste breaks down naturally into rich compost manure for plants.',
      kn: 'ಹಸಿ ಕಸವು ಮಣ್ಣಿನಲ್ಲಿ ಕರಗಿ ಗಿಡಗಳಿಗೆ ಉತ್ತಮ ಕಾಂಪೋಸ್ಟ್ ಗೊಬ್ಬರವಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'q-evs-c2',
    subject: 'evs',
    lessonId: 'evs-composting-waste',
    question: {
      en: 'Why should we never burn plastic wrappers in the open?',
      kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಕವರ್‌ಗಳನ್ನು ಬಯಲಿನಲ್ಲಿ ಏಕೆ ಸುಡಬಾರದು?',
    },
    options: [
      { en: 'Plastic smoke harms human lungs, air, and soil', kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಹೊಗೆ ಶ್ವಾಸಕೋಶ, ಗಾಳಿ ಮತ್ತು ಮಣ್ಣಿಗೆ ಹಾನಿ ಮಾಡುತ್ತದೆ' },
      { en: 'It makes rain fall faster', kn: 'ಅದರಿಂದ ಮಳೆ ಬೇಗ ಬರುತ್ತದೆ' },
      { en: 'It turns into honey', kn: 'ಅದು ಜೇನುತುಪ್ಪವಾಗುತ್ತದೆ' },
      { en: 'Trees like plastic smoke', kn: 'ಮರಗಳಿಗೆ ಪ್ಲಾಸ್ಟಿಕ್ ಹೊಗೆ ಇಷ್ಟ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Burning plastic releases toxic smoke; keep dry plastic separate for recycling.',
      kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಸುಡುವುದರಿಂದ ವಿಷಕಾರಿ ಹೊಗೆ ಬರುತ್ತದೆ; ಅದನ್ನು ಮರುಬಳಕೆಗಾಗಿ ಪ್ರತ್ಯೇಕಿಸಿಡಬೇಕು.',
    },
  },
  {
    id: 'q-evs-c3',
    subject: 'evs',
    lessonId: 'evs-composting-waste',
    question: {
      en: 'What is the best bag to carry to the weekly village market to reduce plastic waste?',
      kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಕಸವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ವಾರದ ಸಂತೆಗೆ ಯಾವ ಚೀಲ ಕೊಂಡೊಯ್ಯುವುದು ಉತ್ತಮ?',
    },
    options: [
      { en: 'A reusable cloth or jute bag', kn: 'ಮತ್ತೆ ಬಳಸಬಹುದಾದ ಬಟ್ಟೆ ಅಥವಾ ಸೆಣಬಿನ ಚೀಲ' },
      { en: 'Ten thin plastic bags', kn: 'ಹತ್ತು ತೆಳುವಾದ ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲಗಳು' },
      { en: 'Paper tissue', kn: 'ಕಾಗದದ ತುಂಡು' },
      { en: 'No container at all', kn: 'ಏನನ್ನೂ ತೆಗೆದುಕೊಂಡು ಹೋಗದಿರುವುದು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A strong cloth bag can be washed and reused for years, preventing plastic litter.',
      kn: 'ಬಟ್ಟೆ ಚೀಲವನ್ನು ತೊಳೆದು ಅನೇಕ ವರ್ಷಗಳ ಕಾಲ ಬಳಸಬಹುದು, ಇದರಿಂದ ಪ್ಲಾಸ್ಟಿಕ್ ಕಸ ತಪ್ಪುತ್ತದೆ.',
    },
  },

  // ENVIRONMENTAL STUDIES - evs-saving-water (3)
  {
    id: 'q-evs-w1',
    subject: 'evs',
    lessonId: 'evs-saving-water',
    question: {
      en: 'What does "Rainwater Harvesting" mean?',
      kn: '"ಮಳೆನೀರು ಕೊಯ್ಲು" (Rainwater Harvesting) ಎಂದರೇನು?',
    },
    options: [
      { en: 'Collecting and storing rain in tanks or soak-pits for dry months', kn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಬಳಸಲು ಮಳೆ ನೀರನ್ನು ತೊಟ್ಟಿ ಅಥವಾ ಇಂಗು ಗುಂಡಿಯಲ್ಲಿ ಸಂಗ್ರಹಿಸುವುದು' },
      { en: 'Throwing garbage into streams', kn: 'ಹಳ್ಳಗಳಿಗೆ ಕಸ ಎಸೆಯುವುದು' },
      { en: 'Leaving taps running all day', kn: 'ಇಡೀ ದಿನ ನಲ್ಲಿ ತೆರೆದಿಡುವುದು' },
      { en: 'Cutting trees near wells', kn: 'ಬಾವಿಯ ಬಳಿಯ ಮರ ಕಡಿಯುವುದು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Rainwater harvesting captures roof and land rain so wells stay full through summer.',
      kn: 'ಮಳೆನೀರು ಕೊಯ್ಲಿನಿಂದ ಭೂಮಿಯ ಅಂತರ್ಜಲ ಹೆಚ್ಚಿ ಬೇಸಿಗೆಯಲ್ಲೂ ಬಾವಿಗಳಲ್ಲಿ ನೀರು ಇರುತ್ತದೆ.',
    },
  },
  {
    id: 'q-evs-w2',
    subject: 'evs',
    lessonId: 'evs-saving-water',
    question: {
      en: 'What is water stored naturally underground below the soil called?',
      kn: 'ಮಣ್ಣಿನ ಕೆಳಗೆ ಭೂಮಿಯ ಒಳಭಾಗದಲ್ಲಿ ನೈಸರ್ಗಿಕವಾಗಿ ಸಂಗ್ರಹವಾಗಿರುವ ನೀರನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Groundwater', kn: 'ಅಂತರ್ಜಲ (Groundwater)' },
      { en: 'Cloud vapor', kn: 'ಮೋಡದ ಆವಿ' },
      { en: 'Salt sea', kn: 'ಉಪ್ಪು ಸಮುದ್ರ' },
      { en: 'Snowflake', kn: 'ಹಿಮದ ಹನಿ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Groundwater fills our open wells and borewells when rain soaks into soil.',
      kn: 'ಮಳೆ ನೀರು ಮಣ್ಣಿನಲ್ಲಿ ಇಂಗಿದಾಗ ಭೂಮಿಯ ಒಳಗೆ ಅಂತರ್ಜಲವಾಗಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'q-evs-w3',
    subject: 'evs',
    lessonId: 'evs-saving-water',
    question: {
      en: 'Which everyday habit saves water at home and school?',
      kn: 'ಮನೆ ಮತ್ತು ಶಾಲೆಯಲ್ಲಿ ನೀರು ಉಳಿಸಲು ಸಹಾಯ ಮಾಡುವ ಉತ್ತಮ ಅಭ್ಯಾಸ ಯಾವುದು?',
    },
    options: [
      { en: 'Closing taps tightly right after washing hands', kn: 'ಕೈ ತೊಳೆದ ತಕ್ಷಣ ನಲ್ಲಿಯನ್ನು ಗಟ್ಟಿಯಾಗಿ ಮುಚ್ಚುವುದು' },
      { en: 'Letting the tap drip all night', kn: 'ರಾತ್ರಿಯಿಡೀ ನಲ್ಲಿ ತೊಟ್ಟಿಕ್ಕಲು ಬಿಡುವುದು' },
      { en: 'Using a hose pipe for 1 hour', kn: 'ಒಂದು ಗಂಟೆ ಪೈಪ್‌ನಿಂದ ನೀರು ಹರಿಸುವುದು' },
      { en: 'Emptying pots on the road', kn: 'ರಸ್ತೆಗೆ ಕೊಡದ ನೀರು ಚೆಲ್ಲುವುದು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Turning off taps promptly and fixing drips saves dozens of liters of water daily.',
      kn: 'ಬಳಕೆಯ ನಂತರ ನಲ್ಲಿ ಮುಚ್ಚುವುದರಿಂದ ಪ್ರತಿದಿನ ಹಲವು ಲೀಟರ್ ನೀರು ಉಳಿತಾಯವಾಗುತ್ತದೆ.',
    },
  },

  // GENERAL KNOWLEDGE - gk-karnataka-rivers (3)
  {
    id: 'q-gk-r1',
    subject: 'gk',
    lessonId: 'gk-karnataka-rivers',
    question: {
      en: 'Where does the Kaveri river originate in Karnataka?',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಕಾವೇರಿ ನದಿ ಎಲ್ಲಿ ಹುಟ್ಟುತ್ತದೆ?',
    },
    options: [
      { en: 'Talakaveri in Kodagu', kn: 'ಕೊಡಗಿನ ತಲಕಾವೇರಿ' },
      { en: 'Bengaluru City', kn: 'ಬೆಂಗಳೂರು ನಗರ' },
      { en: 'Hampi', kn: 'ಹಂಪಿ' },
      { en: 'Bidar', kn: 'ಬೀದರ್' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Kaveri river begins at Talakaveri in the green hills of Kodagu district.',
      kn: 'ಕಾವೇರಿ ನದಿಯು ಕೊಡಗು ಜಿಲ್ಲೆಯ ಹಸಿರು ಬೆಟ್ಟಗಳ ತಲಕಾವೇರಿಯಲ್ಲಿ ಉಗಮವಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'q-gk-r2',
    subject: 'gk',
    lessonId: 'gk-karnataka-rivers',
    question: {
      en: 'Which green mountain range in Karnataka receives heavy monsoon rain and feeds our rivers?',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಭಾರಿ ಮಳೆ ಪಡೆದು ನದಿಗಳಿಗೆ ನೀರು ಒದಗಿಸುವ ಹಸಿರು ಬೆಟ್ಟಗಳ ಶ್ರೇಣಿ ಯಾವುದು?',
    },
    options: [
      { en: 'The Western Ghats', kn: 'ಪಶ್ಚಿಮ ಘಟ್ಟಗಳು' },
      { en: 'Thar Desert', kn: 'ಥಾರ್ ಮರುಭೂಮಿ' },
      { en: 'Arctic Circle', kn: 'ಆರ್ಕ್ಟಿಕ್ ಪ್ರದೇಶ' },
      { en: 'Sahara', kn: 'ಸಹಾರಾ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Western Ghats forests soak up monsoon rains and keep Karnataka’s rivers flowing.',
      kn: 'ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ದಟ್ಟ ಕಾಡುಗಳು ಮಳೆ ನೀರನ್ನು ಹಿಡಿದಿಟ್ಟು ನದಿಗಳಿಗೆ ಆಸರೆಯಾಗಿವೆ.',
    },
  },
  {
    id: 'q-gk-r3',
    subject: 'gk',
    lessonId: 'gk-karnataka-rivers',
    question: {
      en: 'Besides Kaveri, which of these is another major river flowing through Karnataka?',
      kn: 'ಕಾವೇರಿ ನದಿಯಲ್ಲದೆ ಕರ್ನಾಟಕದಲ್ಲಿ ಹರಿಯುವ ಇನ್ನೊಂದು ಪ್ರಮುಖ ನದಿ ಯಾವುದು?',
    },
    options: [
      { en: 'Tungabhadra / Krishna', kn: 'ತುಂಗಭದ್ರಾ / ಕೃಷ್ಣಾ' },
      { en: 'Nile', kn: 'ನೈಲ್' },
      { en: 'Amazon', kn: 'ಅಮೆಜಾನ್' },
      { en: 'Thames', kn: 'ಥೇಮ್ಸ್' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Krishna and Tungabhadra are major rivers nourishing Karnataka’s farms and villages.',
      kn: 'ಕೃಷ್ಣಾ ಮತ್ತು ತುಂಗಭದ್ರಾ ಕರ್ನಾಟಕದ ಕೃಷಿಗೆ ನೀರು ನೀಡುವ ಪ್ರಮುಖ ನದಿಗಳಾಗಿವೆ.',
    },
  },

  // GENERAL KNOWLEDGE - gk-wildlife (3)
  {
    id: 'q-gk-w1',
    subject: 'gk',
    lessonId: 'gk-wildlife',
    question: {
      en: 'Which animal is the State Animal of Karnataka?',
      kn: 'ಕರ್ನಾಟಕದ ರಾಜ್ಯ ಪ್ರಾಣಿ ಯಾವುದು?',
    },
    options: [
      { en: 'Camel', kn: 'ಒಂಟೆ' },
      { en: 'Asian Elephant', kn: 'ಏಷ್ಯನ್ ಆನೆ' },
      { en: 'Polar Bear', kn: 'ಧ್ರುವ ಕರಡಿ' },
      { en: 'Giraffe', kn: 'ಜಿರಾಫೆ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Asian Elephant is Karnataka’s state animal and lives in forests such as Nagarhole and Bandipur.',
      kn: 'ಏಷ್ಯನ್ ಆನೆಯು ಕರ್ನಾಟಕದ ರಾಜ್ಯ ಪ್ರಾಣಿಯಾಗಿದ್ದು, ನಾಗರಹೊಳೆ ಮತ್ತು ಬಂಡೀಪುರ ಕಾಡುಗಳಲ್ಲಿ ಕಾಣಸಿಗುತ್ತದೆ.',
    },
  },
  {
    id: 'q-gk-w2',
    subject: 'gk',
    lessonId: 'gk-wildlife',
    question: {
      en: 'What is the National Bird of India?',
      kn: 'ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಪಕ್ಷಿ ಯಾವುದು?',
    },
    options: [
      { en: 'Crow', kn: 'ಕಾಗೆ' },
      { en: 'Peacock', kn: 'ನವಿಲು' },
      { en: 'Pigeon', kn: 'ಪಾರಿವಾಳ' },
      { en: 'Sparrow', kn: 'ಗುಬ್ಬಚ್ಚಿ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Peacock is India’s National Bird, and the Indian Roller (Neelakantha) is Karnataka’s State Bird.',
      kn: 'ನವಿಲು ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಪಕ್ಷಿ, ಮತ್ತು ನೀಲಕಂಠ ಕರ್ನಾಟಕದ ರಾಜ್ಯ ಪಕ್ಷಿಯಾಗಿದೆ.',
    },
  },
  {
    id: 'q-gk-w3',
    subject: 'gk',
    lessonId: 'gk-wildlife',
    question: {
      en: 'Which fragrant tree is the State Tree of Karnataka?',
      kn: 'ಕರ್ನಾಟಕದ ರಾಜ್ಯ ವೃಕ್ಷ (ಮರ) ಯಾವುದು?',
    },
    options: [
      { en: 'Sandalwood Tree', kn: 'ಶ್ರೀಗಂಧದ ಮರ' },
      { en: 'Apple Tree', kn: 'ಸೇಬಿನ ಮರ' },
      { en: 'Pine Tree', kn: 'ಪೈನ್ ಮರ' },
      { en: 'Cactus', kn: 'ಕಳ್ಳಿ ಗಿಡ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The fragrant Sandalwood tree (Srigandha) is Karnataka’s State Tree.',
      kn: 'ಸುವಾಸನೆಯುಕ್ತ ಶ್ರೀಗಂಧದ ಮರವು ಕರ್ನಾಟಕದ ರಾಜ್ಯ ವೃಕ್ಷವಾಗಿದೆ.',
    },
  },

  // GENERAL KNOWLEDGE - gk-solar-energy (3)
  {
    id: 'q-gk-s1',
    subject: 'gk',
    lessonId: 'gk-solar-energy',
    question: {
      en: 'How do rooftop solar panels help a village home at night?',
      kn: 'ಮನೆಯ ಮೇಲಿನ ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್‌ಗಳು ರಾತ್ರಿ ವೇಳೆ ಹಳ್ಳಿಯ ಮನೆಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ?',
    },
    options: [
      { en: 'They burn firewood inside', kn: 'ಒಳಗೆ ಸೌದೆ ಸುಡುತ್ತವೆ' },
      { en: 'They store daytime sun power in a battery for study lamps', kn: 'ಹಗಲಿನ ಸೂರ್ಯನ ಶಕ್ತಿಯನ್ನು ಬ್ಯಾಟರಿಯಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ ರಾತ್ರಿ ದೀಪ ಬೆಳಗಿಸುತ್ತವೆ' },
      { en: 'They make rain fall indoors', kn: 'ಮನೆಯೊಳಗೆ ಮಳೆ ತರುತ್ತವೆ' },
      { en: 'They only work in rain', kn: 'ಮಳೆ ಬಂದಾಗ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತವೆ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Solar panels convert daytime sunlight into clean electricity stored in a battery for nighttime study.',
      kn: 'ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್‌ಗಳು ಹಗಲಿನ ಬಿಸಿಲನ್ನು ಶುದ್ಧ ವಿದ್ಯುತ್ ಆಗಿ ಬದಲಿಸಿ ಬ್ಯಾಟರಿಯಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತವೆ.',
    },
  },
  {
    id: 'q-gk-s2',
    subject: 'gk',
    lessonId: 'gk-solar-energy',
    question: {
      en: 'Why is solar energy called clean and renewable energy?',
      kn: 'ಸೌರಶಕ್ತಿಯನ್ನು ಶುದ್ಧ ಮತ್ತು ನವೀಕರಿಸಬಹುದಾದ ಶಕ್ತಿ ಎಂದು ಏಕೆ ಕರೆಯುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Sunlight produces no smoke and never runs out', kn: 'ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಹೊಗೆ ಬರುವುದಿಲ್ಲ ಮತ್ತು ಅದು ಎಂದಿಗೂ ಮುಗಿಯುವುದಿಲ್ಲ' },
      { en: 'It uses coal and diesel', kn: 'ಅದು ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಡೀಸೆಲ್ ಬಳಸುತ್ತದೆ' },
      { en: 'It makes loud noise', kn: 'ಅದು ಜೋರಾಗಿ ಶಬ್ದ ಮಾಡುತ್ತದೆ' },
      { en: 'It needs forest firewood', kn: 'ಅದಕ್ಕೆ ಕಾಡಿನ ಸೌದೆ ಬೇಕು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Solar power comes directly from daily sunshine without polluting the air.',
      kn: 'ಸೌರಶಕ್ತಿಯು ಪ್ರತಿದಿನದ ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಗಾಳಿಯನ್ನು ಕಲುಷಿತಗೊಳಿಸದೆ ಸಿಗುತ್ತದೆ.',
    },
  },
  {
    id: 'q-gk-s3',
    subject: 'gk',
    lessonId: 'gk-solar-energy',
    question: {
      en: 'Which device stores solar electricity during the day so lights work after sunset?',
      kn: 'ಸೂರ್ಯ ಮುಳುಗಿದ ನಂತರ ದೀಪ ಉರಿಯಲು ಹಗಲಿನ ಸೌರ ವಿದ್ಯುತ್ ಅನ್ನು ಯಾವ ಸಾಧನ ಸಂಗ್ರಹಿಸುತ್ತದೆ?',
    },
    options: [
      { en: 'A Battery', kn: 'ಬ್ಯಾಟರಿ (Battery)' },
      { en: 'A Wooden Stick', kn: 'ಮರದ ಕೋಲು' },
      { en: 'A Clay Pot', kn: 'ಮಣ್ಣಿನ ಮಡಕೆ' },
      { en: 'A Paper Fan', kn: 'ಕಾಗದದ ಬೀಸಣಿಗೆ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A battery saves daytime solar electricity so lamps and fans run smoothly at night.',
      kn: 'ಬ್ಯಾಟರಿಯು ಹಗಲಿನ ಸೌರ ವಿದ್ಯುತ್ ಅನ್ನು ಸಂಗ್ರಹಿಸಿ ರಾತ್ರಿ ದೀಪ ಬೆಳಗಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
  },

  // COMPUTER BASICS - comp-parts (3)
  {
    id: 'q-comp-p1',
    subject: 'computer',
    lessonId: 'comp-parts',
    question: {
      en: 'Which part of a computer acts as its "brain" and processes instructions?',
      kn: 'ಕಂಪ್ಯೂಟರ್‌ನ "ಮೆದುಳಿನಂತೆ" ಕೆಲಸ ಮಾಡಿ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸುವ ಭಾಗ ಯಾವುದು?',
    },
    options: [
      { en: 'CPU (Central Processing Unit)', kn: 'ಸಿಪಿಯು (CPU)' },
      { en: 'Mouse pad', kn: 'ಮೌಸ್ ಪ್ಯಾಡ್' },
      { en: 'Power wire', kn: 'ವಿದ್ಯುತ್ ತಂತಿ' },
      { en: 'Desk lamp', kn: 'ಮೇಜಿನ ದೀಪ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The CPU is the brain of the computer that thinks and processes every command.',
      kn: 'ಸಿಪಿಯು (CPU) ಕಂಪ್ಯೂಟರ್‌ನ ಮುಖ್ಯ ಮೆದುಳಿನ ಭಾಗವಾಗಿದೆ.',
    },
  },
  {
    id: 'q-comp-p2',
    subject: 'computer',
    lessonId: 'comp-parts',
    question: {
      en: 'Which computer part looks like a television screen and shows pictures and words?',
      kn: 'ಟಿವಿ ಪರದೆಯಂತೆ ಕಾಣುವ ಮತ್ತು ಚಿತ್ರ ಹಾಗೂ ಅಕ್ಷರಗಳನ್ನು ತೋರಿಸುವ ಕಂಪ್ಯೂಟರ್ ಭಾಗ ಯಾವುದು?',
    },
    options: [
      { en: 'Monitor', kn: 'ಮಾನಿಟರ್ (Monitor)' },
      { en: 'Keyboard', kn: 'ಕೀಬೋರ್ಡ್' },
      { en: 'Mouse', kn: 'ಮೌಸ್' },
      { en: 'Speaker', kn: 'ಸ್ಪೀಕರ್' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Monitor displays lessons, text, and pictures on screen.',
      kn: 'ಮಾನಿಟರ್ ಪರದೆಯ ಮೇಲೆ ಪಾಠಗಳು, ಚಿತ್ರ ಮತ್ತು ಅಕ್ಷರಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.',
    },
  },
  {
    id: 'q-comp-p3',
    subject: 'computer',
    lessonId: 'comp-parts',
    question: {
      en: 'Which part has letter and number buttons used for typing?',
      kn: 'ಅಕ್ಷರ ಮತ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ಟೈಪ್ ಮಾಡಲು ಬಳಸುವ ಬಟನ್‌ಗಳಿರುವ ಭಾಗ ಯಾವುದು?',
    },
    options: [
      { en: 'Keyboard', kn: 'ಕೀಬೋರ್ಡ್ (Keyboard)' },
      { en: 'Monitor', kn: 'ಮಾನಿಟರ್' },
      { en: 'Printer paper', kn: 'ಕಾಗದ' },
      { en: 'Webcam cover', kn: 'ಕ್ಯಾಮೆರಾ ಮುಚ್ಚಳ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A Keyboard has keys for letters, numbers, and commands so you can type.',
      kn: 'ಟೈಪ್ ಮಾಡಲು ಅಕ್ಷರ ಮತ್ತು ಸಂಖ್ಯೆಗಳ ಬಟನ್‌ಗಳು ಕೀಬೋರ್ಡ್‌ನಲ್ಲಿ ಇರುತ್ತವೆ.',
    },
  },

  // COMPUTER BASICS - comp-keyboard-mouse (3)
  {
    id: 'q-comp-k1',
    subject: 'computer',
    lessonId: 'comp-keyboard-mouse',
    question: {
      en: 'Which long key on the keyboard adds a blank space between two words?',
      kn: 'ಎರಡು ಪದಗಳ ನಡುವೆ ಖಾಲಿ ಜಾಗ ಬಿಡಲು ಕೀಬೋರ್ಡ್‌ನಲ್ಲಿರುವ ಉದ್ದನೆಯ ಕೀ ಯಾವುದು?',
    },
    options: [
      { en: 'Spacebar', kn: 'ಸ್ಪೇಸ್‌ಬಾರ್ (Spacebar)' },
      { en: 'Backspace', kn: 'ಬ್ಯಾಕ್‌ಸ್ಪೇಸ್' },
      { en: 'Escape', kn: 'ಎಸ್ಕೇಪ್' },
      { en: 'Shift', kn: 'ಶಿಫ್ಟ್' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Spacebar is the longest key at the bottom and puts a space between words.',
      kn: 'ಕೀಬೋರ್ಡ್ ಕೆಳಗಿರುವ ಉದ್ದನೆಯ Spacebar ಪದಗಳ ನಡುವೆ ಅಂತರ ನೀಡುತ್ತದೆ.',
    },
  },
  {
    id: 'q-comp-k2',
    subject: 'computer',
    lessonId: 'comp-keyboard-mouse',
    question: {
      en: 'Which key works like a pencil eraser to delete a letter typed by mistake?',
      kn: 'ತಪ್ಪಾಗಿ ಟೈಪ್ ಮಾಡಿದ ಅಕ್ಷರವನ್ನು ಪೆನ್ಸಿಲ್ ರಬ್ಬರ್‌ನಂತೆ ಅಳಿಸುವ ಕೀ ಯಾವುದು?',
    },
    options: [
      { en: 'Backspace', kn: 'ಬ್ಯಾಕ್‌ಸ್ಪೇಸ್ (Backspace)' },
      { en: 'Spacebar', kn: 'ಸ್ಪೇಸ್‌ಬಾರ್' },
      { en: 'Caps Lock', kn: 'ಕ್ಯಾಪ್ಸ್ ಲಾಕ್' },
      { en: 'Tab', kn: 'ಟ್ಯಾಬ್' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pressing Backspace erases characters to the left of your typing cursor.',
      kn: 'Backspace ಒತ್ತುವುದರಿಂದ ತಪ್ಪಾಗಿ ಟೈಪ್ ಮಾಡಿದ ಅಕ್ಷರಗಳನ್ನು ಅಳಿಸಬಹುದು.',
    },
  },
  {
    id: 'q-comp-k3',
    subject: 'computer',
    lessonId: 'comp-keyboard-mouse',
    question: {
      en: 'What happens when you press the left mouse button twice quickly (Double-click) on a folder?',
      kn: 'ಫೋಲ್ಡರ್ ಮೇಲೆ ಮೌಸ್‌ನ ಎಡ ಬಟನ್ ಅನ್ನು ಎರಡು ಬಾರಿ ಬೇಗ ಒತ್ತಿದರೆ (Double-click) ಏನಾಗುತ್ತದೆ?',
    },
    options: [
      { en: 'It opens the folder', kn: 'ಫೋಲ್ಡರ್ ತೆರೆಯುತ್ತದೆ' },
      { en: 'It turns off the electricity', kn: 'ವಿದ್ಯುತ್ ನಿಲ್ಲುತ್ತದೆ' },
      { en: 'It deletes the keyboard', kn: 'ಕೀಬೋರ್ಡ್ ಅಳಿಸುತ್ತದೆ' },
      { en: 'Nothing happens', kn: 'ಏನೂ ಆಗುವುದಿಲ್ಲ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'One click selects an item; double-clicking opens folders and applications.',
      kn: 'ಒಮ್ಮೆ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಆಯ್ಕೆಯಾಗುತ್ತದೆ, ಎರಡು ಬಾರಿ ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಫೋಲ್ಡರ್ ತೆರೆಯುತ್ತದೆ.',
    },
  },

  // COMPUTER BASICS - comp-internet-safety (3)
  {
    id: 'q-comp-i1',
    subject: 'computer',
    lessonId: 'comp-internet-safety',
    question: {
      en: 'If an unknown person calls or texts asking for your family’s secret OTP or Password, what should you do?',
      kn: 'ಅಪರಿಚಿತರು ಫೋನ್ ಅಥವಾ ಮೆಸೇಜ್ ಮಾಡಿ ನಿಮ್ಮ ಕುಟುಂಬದ OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?',
    },
    options: [
      { en: 'Never share it—tell a parent or teacher right away', kn: 'ಎಂದಿಗೂ ಹೇಳಬಾರದು—ತಕ್ಷಣ ಪೋಷಕರಿಗೆ ಅಥವಾ ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಬೇಕು' },
      { en: 'Read the OTP aloud to them', kn: 'ಅವರಿಗೆ OTP ಹೇಳಿಬಿಡಬೇಕು' },
      { en: 'Write it on a wall', kn: 'ಗೋಡೆಯ ಮೇಲೆ ಬರೆಯಬೇಕು' },
      { en: 'Send it to every contact', kn: 'ಎಲ್ಲರಿಗೂ ಕಳುಹಿಸಬೇಕು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'OTPs and passwords protect your family’s safety and bank accounts—never share them with strangers.',
      kn: 'OTP ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ರಹಸ್ಯವಾಗಿರಬೇಕು; ಅವುಗಳನ್ನು ಯಾರಿಗೂ ಹೇಳಬಾರದು.',
    },
  },
  {
    id: 'q-comp-i2',
    subject: 'computer',
    lessonId: 'comp-internet-safety',
    question: {
      en: 'Which of these is a helpful, safe use of the Internet for students?',
      kn: 'ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಇಂಟರ್ನೆಟ್‌ನ ಸುರಕ್ಷಿತ ಮತ್ತು ಉಪಯುಕ್ತ ಬಳಕೆ ಯಾವುದು?',
    },
    options: [
      { en: 'Learning school lessons, looking up words, and checking weather', kn: 'ಶಾಲಾ ಪಾಠ ಕಲಿಯುವುದು, ಪದಗಳ ಅರ್ಥ ನೋಡುವುದು ಮತ್ತು ಹವಾಮಾನ ತಿಳಿಯುವುದು' },
      { en: 'Clicking unknown prize popups', kn: 'ಅಪರಿಚಿತ ಬಹುಮಾನದ ಲಿಂಕ್ ಒತ್ತುವುದು' },
      { en: 'Sharing home address with strangers', kn: 'ಮನೆಯ ವಿಳಾಸವನ್ನು ಅಪರಿಚಿತರಿಗೆ ಕೊಡುವುದು' },
      { en: 'Sharing bank PINs', kn: 'ಬ್ಯಾಂಕ್ PIN ಹಂಚಿಕೊಳ್ಳುವುದು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The internet helps us read lessons, practice languages, and check helpful weather forecasts.',
      kn: 'ಶಾಲಾ ಪಾಠಗಳು, ಭಾಷಾ ಕಲಿಕೆ ಮತ್ತು ಹವಾಮಾನ ನೋಡಲು ಇಂಟರ್ನೆಟ್ ತುಂಬಾ ಉಪಯುಕ್ತ.',
    },
  },
  {
    id: 'q-comp-i3',
    subject: 'computer',
    lessonId: 'comp-internet-safety',
    question: {
      en: 'What is a secret word used to protect your account on a computer or phone called?',
      kn: 'ಕಂಪ್ಯೂಟರ್ ಅಥವಾ ಫೋನ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಕ್ಷಿಸಲು ಬಳಸುವ ರಹಸ್ಯ ಪದವನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Password (ಗುಪ್ತಪದ)', kn: 'ಪಾಸ್‌ವರ್ಡ್ / ಗುಪ್ತಪದ (Password)' },
      { en: 'Spacebar', kn: 'ಸ್ಪೇಸ್‌ಬಾರ್' },
      { en: 'Monitor', kn: 'ಮಾನಿಟರ್' },
      { en: 'River', kn: 'ನದಿ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A Password works like a lock and key for your digital account.',
      kn: 'ಪಾಸ್‌ವರ್ಡ್ ನಿಮ್ಮ ಖಾತೆಗೆ ಬೀಗದ ಕೈಯಂತೆ ಸುರಕ್ಷತೆ ನೀಡುತ್ತದೆ.',
    },
  },
];
