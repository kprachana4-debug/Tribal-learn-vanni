import type { QuizQuestion } from '../types/learning';

export const QUIZZES_PART_1: QuizQuestion[] = [
  // SCIENCE - sci-photosynthesis (3)
  {
    id: 'q-sci-p1',
    subject: 'science',
    lessonId: 'sci-photosynthesis',
    question: {
      en: 'Which part of a green plant acts like a kitchen to make food using sunlight?',
      kn: 'ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಬಳಸಿ ಆಹಾರ ತಯಾರಿಸುವ ಸಸ್ಯದ ಅಡುಗೆಮನೆ ಯಾವ ಭಾಗ?',
    },
    options: [
      { en: 'The Roots', kn: 'ಬೇರುಗಳು' },
      { en: 'The Green Leaves', kn: 'ಹಸಿರು ಎಲೆಗಳು' },
      { en: 'The Bark', kn: 'ಮರದ ತೊಗಟೆ' },
      { en: 'The Seeds', kn: 'ಬೀಜಗಳು' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Green leaves contain chlorophyll, which catches sunlight to combine water and air into plant food.',
      kn: 'ಹಸಿರು ಎಲೆಗಳಲ್ಲಿ ಪತ್ರಹರಿತ್ತು ಇರುತ್ತದೆ. ಇದು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಹಿಡಿದು ನೀರು ಮತ್ತು ಗಾಳಿಯಿಂದ ಆಹಾರ ತಯಾರಿಸುತ್ತದೆ.',
    },
  },
  {
    id: 'q-sci-p2',
    subject: 'science',
    lessonId: 'sci-photosynthesis',
    question: {
      en: 'Which part of the plant drinks water from the soil?',
      kn: 'ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರಿಕೊಳ್ಳುವ ಸಸ್ಯದ ಭಾಗ ಯಾವುದು?',
    },
    options: [
      { en: 'Flowers', kn: 'ಹೂವುಗಳು' },
      { en: 'Fruits', kn: 'ಹಣ್ಣುಗಳು' },
      { en: 'Roots', kn: 'ಬೇರುಗಳು' },
      { en: 'Thorns', kn: 'ಮುಳ್ಳುಗಳು' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Roots grow deep into the soil and carry water and minerals up to the stem and leaves.',
      kn: 'ಬೇರುಗಳು ಮಣ್ಣಿನ ಆಳಕ್ಕೆ ಹೋಗಿ ನೀರು ಮತ್ತು ಪೋಷಕಾಂಶಗಳನ್ನು ಎಲೆಗಳಿಗೆ ತಲುಪಿಸುತ್ತವೆ.',
    },
  },
  {
    id: 'q-sci-p3',
    subject: 'science',
    lessonId: 'sci-photosynthesis',
    question: {
      en: 'What fresh gas do plants release into the air for humans and animals to breathe?',
      kn: 'ಮನುಷ್ಯರು ಮತ್ತು ಪ್ರಾಣಿಗಳು ಉಸಿರಾಡಲು ಸಸ್ಯಗಳು ಗಾಳಿಗೆ ಬಿಡುವ ಶುದ್ಧ ಅನಿಲ ಯಾವುದು?',
    },
    options: [
      { en: 'Oxygen', kn: 'ಆಮ್ಲಜನಕ (Oxygen)' },
      { en: 'Smoke', kn: 'ಹೊಗೆ' },
      { en: 'Dust', kn: 'ಧೂಳು' },
      { en: 'Steam', kn: 'ಆವಿ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'During photosynthesis, plants release clean oxygen that keeps our village air fresh.',
      kn: 'ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಸಮಯದಲ್ಲಿ ಸಸ್ಯಗಳು ಶುದ್ಧ ಆಮ್ಲಜನಕವನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ.',
    },
  },

  // SCIENCE - sci-water-cycle (3)
  {
    id: 'q-sci-w1',
    subject: 'science',
    lessonId: 'sci-water-cycle',
    question: {
      en: 'When sun heat turns pond water into rising vapor, what is this step called?',
      kn: 'ಸೂರ್ಯನ ಬಿಸಿಲಿನಿಂದ ಕೆರೆಯ ನೀರು ಆವಿಯಾಗಿ ಮೇಲಕ್ಕೆ ಏರುವುದನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Freezing', kn: 'ಘನೀಕರಣ' },
      { en: 'Evaporation', kn: 'ಬಾಷ್ಪೀಕರಣ (Evaporation)' },
      { en: 'Digging', kn: 'ಅಗೆಯುವುದು' },
      { en: 'Filtering', kn: 'ಸೋಸುವುದು' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Evaporation happens when sun warmth turns liquid water into invisible water vapor.',
      kn: 'ಸೂರ್ಯನ ಶಾಖದಿಂದ ನೀರು ಆವಿಯಾಗಿ ಆಕಾಶಕ್ಕೆ ಏರುವುದನ್ನು ಬಾಷ್ಪೀಕರಣ ಎನ್ನುತ್ತಾರೆ.',
    },
  },
  {
    id: 'q-sci-w2',
    subject: 'science',
    lessonId: 'sci-water-cycle',
    question: {
      en: 'What forms high in the cool sky when water vapor cools down into tiny droplets?',
      kn: 'ಮೇಲಿನ ತಂಪಾದ ಆಕಾಶದಲ್ಲಿ ನೀರಿನ ಆವಿ ತಣ್ಣಗಾಗಿ ಸಣ್ಣ ಹನಿಗಳಾದಾಗ ಏನಾಗುತ್ತದೆ?',
    },
    options: [
      { en: 'Rocks', kn: 'ಬಂಡೆಗಳು' },
      { en: 'Clouds', kn: 'ಮೋಡಗಳು' },
      { en: 'Trees', kn: 'ಮರಗಳು' },
      { en: 'Sand', kn: 'ಮರಳು' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Cooling water vapor condenses into tiny droplets that group together to form clouds.',
      kn: 'ತಂಪಾದ ಆವಿ ಸಣ್ಣ ಹನಿಗಳಾಗಿ ಒಟ್ಟುಗೂಡಿದಾಗ ಮೋಡಗಳು ಉಂಟಾಗುತ್ತವೆ.',
    },
  },
  {
    id: 'q-sci-w3',
    subject: 'science',
    lessonId: 'sci-water-cycle',
    question: {
      en: 'What happens when rain clouds grow very heavy with water droplets?',
      kn: 'ಮಳೆ ಮೋಡಗಳು ನೀರಿನ ಹನಿಗಳಿಂದ ಭಾರವಾದಾಗ ಏನಾಗುತ್ತದೆ?',
    },
    options: [
      { en: 'Water falls back to earth as rain', kn: 'ಮಳೆಯಾಗಿ ಭೂಮಿಗೆ ಬೀಳುತ್ತದೆ' },
      { en: 'Water disappears forever', kn: 'ನೀರು ಶಾಶ್ವತವಾಗಿ ಮಾಯವಾಗುತ್ತದೆ' },
      { en: 'Clouds turn into wood', kn: 'ಮೋಡಗಳು ಮರವಾಗುತ್ತವೆ' },
      { en: 'Sun stops shining forever', kn: 'ಸೂರ್ಯ ಶಾಶ್ವತವಾಗಿ ನಿಲ್ಲುತ್ತಾನೆ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Heavy clouds release water back to earth as rain, refilling our rivers, streams, and wells.',
      kn: 'ಭಾರವಾದ ಮೋಡಗಳಿಂದ ನೀರು ಮಳೆಯಾಗಿ ಭೂಮಿಗೆ ಬಿದ್ದು ನದಿ ಮತ್ತು ಬಾವಿಗಳನ್ನು ತುಂಬಿಸುತ್ತದೆ.',
    },
  },

  // SCIENCE - sci-clean-water (3)
  {
    id: 'q-sci-c1',
    subject: 'science',
    lessonId: 'sci-clean-water',
    question: {
      en: 'What is the safest way to kill invisible germs in stream or well water before drinking?',
      kn: 'ಕುಡಿಯುವ ಮೊದಲು ಹಳ್ಳದ ಅಥವಾ ಬಾವಿಯ ನೀರಿನಲ್ಲಿರುವ ರೋಗಾಣುಗಳನ್ನು ಸಾಯಿಸಲು ಸುರಕ್ಷಿತ ವಿಧಾನ ಯಾವುದು?',
    },
    options: [
      { en: 'Leave the pot open', kn: 'ಪಾತ್ರೆಯನ್ನು ತೆರೆದಿಡುವುದು' },
      { en: 'Boil the water and let it cool', kn: 'ನೀರನ್ನು ಕುದಿಸಿ ತಣ್ಣಗಾಗಿಸುವುದು' },
      { en: 'Stir it with a stick', kn: 'ಕೋಲಿನಿಂದ ಕಲಕುವುದು' },
      { en: 'Add dry leaves', kn: 'ಒಣ ಎಲೆಗಳನ್ನು ಹಾಕುವುದು' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Boiling water kills tiny germs that cannot be seen by the human eye.',
      kn: 'ನೀರನ್ನು ಕುದಿಸುವುದರಿಂದ ಕಣ್ಣಿಗೆ ಕಾಣದ ರೋಗಾಣುಗಳು ಸಾಯುತ್ತವೆ.',
    },
  },
  {
    id: 'q-sci-c2',
    subject: 'science',
    lessonId: 'sci-clean-water',
    question: {
      en: 'Why should we keep drinking water pots covered at home?',
      kn: 'ಮನೆಯಲ್ಲಿ ಕುಡಿಯುವ ನೀರಿನ ಪಾತ್ರೆಗಳನ್ನು ಏಕೆ ಮುಚ್ಚಿಡಬೇಕು?',
    },
    options: [
      { en: 'To keep dust, flies, and germs out', kn: 'ಧೂಳು, ನೊಣ ಮತ್ತು ರೋಗಾಣುಗಳು ಸೇರದಂತೆ ತಡೆಯಲು' },
      { en: 'To make the water heavy', kn: 'ನೀರನ್ನು ಭಾರ ಮಾಡಲು' },
      { en: 'To hide the pot', kn: 'ಪಾತ್ರೆಯನ್ನು ಬಚ್ಚಿಡಲು' },
      { en: 'To turn water into ice', kn: 'ನೀರನ್ನು ಮಂಜುಗಡ್ಡೆ ಮಾಡಲು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A clean lid protects stored water from dust, insects, and dirty hands.',
      kn: 'ಸ್ವಚ್ಛವಾದ ಮುಚ್ಚಳವು ನೀರಿಗೆ ಧೂಳು ಮತ್ತು ಕೀಟಗಳು ಬೀಳದಂತೆ ರಕ್ಷಿಸುತ್ತದೆ.',
    },
  },
  {
    id: 'q-sci-c3',
    subject: 'science',
    lessonId: 'sci-clean-water',
    question: {
      en: 'What should you always use to take water out of a shared earthen pot?',
      kn: 'ಮಡಕೆಯಿಂದ ಕುಡಿಯುವ ನೀರು ತೆಗೆಯಲು ಏನನ್ನು ಬಳಸಬೇಕು?',
    },
    options: [
      { en: 'Dipping bare hands inside', kn: 'ಬರಿಗೈಯನ್ನು ಒಳಗೆ ಹಾಕುವುದು' },
      { en: 'A clean long-handled ladle', kn: 'ಉದ್ದ ಹಿಡಿಯ ಸ್ವಚ್ಛ ಚಮಚ' },
      { en: 'A muddy cup', kn: 'ಮಣ್ಣಾದ ಲೋಟ' },
      { en: 'A tree branch', kn: 'ಮರದ ಕೊಂಬೆ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Using a long-handled ladle keeps fingers out of the drinking water so it stays germ-free.',
      kn: 'ಉದ್ದ ಹಿಡಿಯ ಚಮಚ ಬಳಸಿದರೆ ಕೈಯ ಕೊಳೆ ನೀರಿಗೆ ತಾಗದೆ ನೀರು ಶುದ್ಧವಾಗಿರುತ್ತದೆ.',
    },
  },

  // MATHEMATICS - math-fractions (3)
  {
    id: 'q-math-f1',
    subject: 'math',
    lessonId: 'math-fractions',
    question: {
      en: 'If 4 friends share 1 whole mango equally, what fraction does each friend get?',
      kn: '4 ಸ್ನೇಹಿತರು 1 ಪೂರ್ಣ ಮಾವಿನಹಣ್ಣನ್ನು ಸಮನಾಗಿ ಹಂಚಿಕೊಂಡರೆ, ಪ್ರತಿಯೊಬ್ಬರಿಗೆ ಸಿಗುವ ಭಾಗ ಎಷ್ಟು?',
    },
    options: [
      { en: '1/2 (One-half)', kn: '1/2 (ಅರ್ಧ)' },
      { en: '1/4 (One-quarter)', kn: '1/4 (ಕಾಲು ಭಾಗ)' },
      { en: '3/4 (Three-quarters)', kn: '3/4 (ಮುಕ್ಕಾಲು ಭಾಗ)' },
      { en: '2/1 (Two wholes)', kn: '2/1 (ಎರಡು ಪೂರ್ಣ)' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Dividing 1 whole into 4 equal pieces gives each person 1 out of 4 pieces (1/4).',
      kn: '1 ಹಣ್ಣನ್ನು 4 ಸಮ ಭಾಗ ಮಾಡಿದಾಗ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ 4 ರಲ್ಲಿ 1 ಭಾಗ (1/4) ಸಿಗುತ್ತದೆ.',
    },
  },
  {
    id: 'q-math-f2',
    subject: 'math',
    lessonId: 'math-fractions',
    question: {
      en: 'If you cut 1 ragi roti into 2 equal pieces and eat 1 piece, what fraction did you eat?',
      kn: '1 ರಾಗಿ ರೊಟ್ಟಿಯನ್ನು 2 ಸಮ ಭಾಗ ಮಾಡಿ ನೀವು 1 ಭಾಗ ತಿಂದರೆ, ನೀವು ತಿಂದ ಭಾಗ ಎಷ್ಟು?',
    },
    options: [
      { en: '1/2 (Half)', kn: '1/2 (ಅರ್ಧ)' },
      { en: '1/4 (Quarter)', kn: '1/4 (ಕಾಲು)' },
      { en: '1/3 (One-third)', kn: '1/3 (ಮೂರನೇ ಒಂದು)' },
      { en: 'Whole (1)', kn: 'ಪೂರ್ಣ (1)' },
    ],
    correctIndex: 0,
    explanation: {
      en: '1 out of 2 equal pieces is written as 1/2, or one-half.',
      kn: '2 ಸಮ ಭಾಗಗಳಲ್ಲಿ 1 ಭಾಗವನ್ನು 1/2 ಅಥವಾ ಅರ್ಧ ಎಂದು ಕರೆಯುತ್ತಾರೆ.',
    },
  },
  {
    id: 'q-math-f3',
    subject: 'math',
    lessonId: 'math-fractions',
    question: {
      en: 'In the fraction 3/4 of a watermelon, what does the bottom number 4 tell us?',
      kn: 'ಕಲ್ಲಂಗಡಿ ಹಣ್ಣಿನ 3/4 ಭಿನ್ನರಾಶಿಯಲ್ಲಿ ಕೆಳಗಿನ 4 ಸಂಖ್ಯೆ ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?',
    },
    options: [
      { en: 'Total equal slices the whole fruit was cut into', kn: 'ಒಟ್ಟು ಎಷ್ಟು ಸಮ ಭಾಗಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗಿದೆ ಎಂಬುದು' },
      { en: 'How many seeds are inside', kn: 'ಒಳಗೆ ಎಷ್ಟು ಬೀಜಗಳಿವೆ ಎಂಬುದು' },
      { en: 'The price of the fruit', kn: 'ಹಣ್ಣಿನ ಬೆಲೆ' },
      { en: 'How many fruits are in the basket', kn: 'ಬುಟ್ಟಿಯಲ್ಲಿರುವ ಹಣ್ಣುಗಳ ಸಂಖ್ಯೆ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The bottom number tells us how many equal parts make one whole.',
      kn: 'ಕೆಳಗಿನ ಸಂಖ್ಯೆಯು ಒಂದು ಪೂರ್ಣ ವಸ್ತುವನ್ನು ಎಷ್ಟು ಸಮ ಭಾಗ ಮಾಡಲಾಗಿದೆ ಎಂದು ತಿಳಿಸುತ್ತದೆ.',
    },
  },

  // MATHEMATICS - math-market-counting (3)
  {
    id: 'q-math-m1',
    subject: 'math',
    lessonId: 'math-market-counting',
    question: {
      en: 'You buy bananas for Rs 25 and tamarind for Rs 15. If you pay Rs 50, how much change should you get back?',
      kn: 'ನೀವು 25 ರೂ. ಬಾಳೆಹಣ್ಣು ಮತ್ತು 15 ರೂ. ಹುಣಸೆಹಣ್ಣು ಕೊಂಡು 50 ರೂ. ಕೊಟ್ಟರೆ, ವಾಪಸ್ ಎಷ್ಟು ಚಿಲ್ಲರೆ ಸಿಗಬೇಕು?',
    },
    options: [
      { en: 'Rs 5', kn: '5 ರೂಪಾಯಿ' },
      { en: 'Rs 10', kn: '10 ರೂಪಾಯಿ' },
      { en: 'Rs 15', kn: '15 ರೂಪಾಯಿ' },
      { en: 'Rs 20', kn: '20 ರೂಪಾಯಿ' },
    ],
    correctIndex: 1,
    explanation: {
      en: '25 + 15 = 40 total bill. Subtracting 40 from 50 leaves Rs 10.',
      kn: '25 + 15 = ಒಟ್ಟು 40 ರೂಪಾಯಿ. 50 ರಲ್ಲಿ 40 ಕಳೆದರೆ 10 ರೂಪಾಯಿ ಚಿಲ್ಲರೆ ವಾಪಸ್ ಸಿಗುತ್ತದೆ.',
    },
  },
  {
    id: 'q-math-m2',
    subject: 'math',
    lessonId: 'math-market-counting',
    question: {
      en: 'One basket has 12 eggs and another basket has 8 eggs. How many eggs are there altogether?',
      kn: 'ಒಂದು ಬುಟ್ಟಿಯಲ್ಲಿ 12 ಮೊಟ್ಟೆ ಮತ್ತು ಇನ್ನೊಂದರಲ್ಲಿ 8 ಮೊಟ್ಟೆ ಇದ್ದರೆ ಒಟ್ಟು ಎಷ್ಟು ಮೊಟ್ಟೆಗಳಾಗುತ್ತವೆ?',
    },
    options: [
      { en: '18 eggs', kn: '18 ಮೊಟ್ಟೆಗಳು' },
      { en: '20 eggs', kn: '20 ಮೊಟ್ಟೆಗಳು' },
      { en: '22 eggs', kn: '22 ಮೊಟ್ಟೆಗಳು' },
      { en: '4 eggs', kn: '4 ಮೊಟ್ಟೆಗಳು' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Adding 12 + 8 gives a total of 20 eggs.',
      kn: '12 + 8 ಕೂಡಿಸಿದರೆ ಒಟ್ಟು 20 ಮೊಟ್ಟೆಗಳಾಗುತ್ತವೆ.',
    },
  },
  {
    id: 'q-math-m3',
    subject: 'math',
    lessonId: 'math-market-counting',
    question: {
      en: 'A vegetable bag costs Rs 30. You give a Rs 100 note. How much change remains?',
      kn: 'ತರಕಾರಿ ಚೀಲದ ಬೆಲೆ 30 ರೂ. ನೀವು 100 ರೂ. ನೋಟು ಕೊಟ್ಟರೆ ಎಷ್ಟು ಚಿಲ್ಲರೆ ಉಳಿಯುತ್ತದೆ?',
    },
    options: [
      { en: 'Rs 60', kn: '60 ರೂಪಾಯಿ' },
      { en: 'Rs 70', kn: '70 ರೂಪಾಯಿ' },
      { en: 'Rs 80', kn: '80 ರೂಪಾಯಿ' },
      { en: 'Rs 30', kn: '30 ರೂಪಾಯಿ' },
    ],
    correctIndex: 1,
    explanation: {
      en: '100 - 30 = Rs 70 returned to you.',
      kn: '100 - 30 = 70 ರೂಪಾಯಿ ನಿಮಗೆ ವಾಪಸ್ ಸಿಗುತ್ತದೆ.',
    },
  },

  // MATHEMATICS - math-shapes (3)
  {
    id: 'q-math-s1',
    subject: 'math',
    lessonId: 'math-shapes',
    question: {
      en: 'How many straight sides and corners does a triangle have?',
      kn: 'ಒಂದು ತ್ರಿಭುಜಕ್ಕೆ ಎಷ್ಟು ನೇರ ಬದಿಗಳು ಮತ್ತು ಮೂಲೆಗಳು ಇರುತ್ತವೆ?',
    },
    options: [
      { en: '0 sides', kn: '0 ಬದಿಗಳು' },
      { en: '3 sides and 3 corners', kn: '3 ಬದಿಗಳು ಮತ್ತು 3 ಮೂಲೆಗಳು' },
      { en: '4 sides and 4 corners', kn: '4 ಬದಿಗಳು ಮತ್ತು 4 ಮೂಲೆಗಳು' },
      { en: '5 sides and 5 corners', kn: '5 ಬದಿಗಳು ಮತ್ತು 5 ಮೂಲೆಗಳು' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Every triangle has 3 straight sides and 3 corners.',
      kn: 'ಪ್ರತಿ ತ್ರಿಭುಜಕ್ಕೆ 3 ಬದಿಗಳು ಮತ್ತು 3 ಮೂಲೆಗಳು ಇರುತ್ತವೆ.',
    },
  },
  {
    id: 'q-math-s2',
    subject: 'math',
    lessonId: 'math-shapes',
    question: {
      en: 'Which shape has no corners at all, like a bullock cart wheel or full moon?',
      kn: 'ಗಾಡಿಯ ಚಕ್ರ ಅಥವಾ ಹುಣ್ಣಿಮೆಯ ಚಂದ್ರನಂತೆ ಮೂಲೆಗಳೇ ಇಲ್ಲದ ಆಕಾರ ಯಾವುದು?',
    },
    options: [
      { en: 'Square', kn: 'ಚೌಕ' },
      { en: 'Rectangle', kn: 'ಆಯತ' },
      { en: 'Circle', kn: 'ವೃತ್ತ' },
      { en: 'Triangle', kn: 'ತ್ರಿಭುಜ' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A circle is smoothly round all the way around and has 0 corners.',
      kn: 'ವೃತ್ತವು ಸಂಪೂರ್ಣವಾಗಿ ಗುಂಡಾಗಿದ್ದು, ಯಾವುದೇ ಮೂಲೆಗಳನ್ನು ಹೊಂದಿರುವುದಿಲ್ಲ.',
    },
  },
  {
    id: 'q-math-s3',
    subject: 'math',
    lessonId: 'math-shapes',
    question: {
      en: 'What makes a Square different from a Rectangle?',
      kn: 'ಚೌಕ ಮತ್ತು ಆಯತದ ನಡುವಿನ ಮುಖ್ಯ ವ್ಯತ್ಯಾಸವೇನು?',
    },
    options: [
      { en: 'A square has all 4 sides equal in length', kn: 'ಚೌಕದ ಎಲ್ಲಾ 4 ಬದಿಗಳೂ ಒಂದೇ ಉದ್ದವಿರುತ್ತವೆ' },
      { en: 'A square has 3 sides', kn: 'ಚೌಕಕ್ಕೆ 3 ಬದಿಗಳಿರುತ್ತವೆ' },
      { en: 'A rectangle is round', kn: 'ಆಯತವು ಗುಂಡಾಗಿರುತ್ತದೆ' },
      { en: 'A square has no corners', kn: 'ಚೌಕಕ್ಕೆ ಮೂಲೆಗಳಿಲ್ಲ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In a square all 4 sides are equal, while in a rectangle opposite sides are equal.',
      kn: 'ಚೌಕದಲ್ಲಿ ಎಲ್ಲಾ 4 ಬದಿಗಳು ಸಮನಾಗಿರುತ್ತವೆ; ಆಯತದಲ್ಲಿ ಎದುರು-ಬದುರು ಬದಿಗಳು ಸಮನಾಗಿರುತ್ತವೆ.',
    },
  },

  // ENGLISH - eng-greetings (3)
  {
    id: 'q-eng-g1',
    subject: 'english',
    lessonId: 'eng-greetings',
    question: {
      en: 'What polite English greeting should you say when you meet your teacher at 9:00 AM?',
      kn: 'ಬೆಳಿಗ್ಗೆ 9 ಗಂಟೆಗೆ ನಿಮ್ಮ ಶಿಕ್ಷಕರನ್ನು ಭೇಟಿಯಾದಾಗ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಏನು ಹೇಳಬೇಕು?',
    },
    options: [
      { en: 'Good morning', kn: 'Good morning (ಶುಭೋದಯ)' },
      { en: 'Good night', kn: 'Good night (ಶುಭ ರಾತ್ರಿ)' },
      { en: 'Goodbye', kn: 'Goodbye (ಹೋಗಿ ಬರುತ್ತೇನೆ)' },
      { en: 'Good afternoon', kn: 'Good afternoon (ಶುಭ ಮಧ್ಯಾಹ್ನ)' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'We say "Good morning" from sunrise until 12:00 noon.',
      kn: 'ಬೆಳಿಗ್ಗೆಯಿಂದ ಮಧ್ಯಾಹ್ನ 12 ಗಂಟೆಯವರೆಗೆ "Good morning" ಎಂದು ಹೇಳುತ್ತೇವೆ.',
    },
  },
  {
    id: 'q-eng-g2',
    subject: 'english',
    lessonId: 'eng-greetings',
    question: {
      en: 'Which polite phrase do you say after a friend shares a pencil with you?',
      kn: 'ಸ್ನೇಹಿತರು ನಿಮಗೆ ಪೆನ್ಸಿಲ್ ಕೊಟ್ಟು ಸಹಾಯ ಮಾಡಿದ ನಂತರ ಏನು ಹೇಳಬೇಕು?',
    },
    options: [
      { en: 'Excuse me', kn: 'Excuse me' },
      { en: 'Thank you', kn: 'Thank you (ಧನ್ಯವಾದಗಳು)' },
      { en: 'Good evening', kn: 'Good evening' },
      { en: 'Come here', kn: 'Come here' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Saying "Thank you" shows kindness and gratitude when someone helps you.',
      kn: 'ಯಾರಾದರೂ ಸಹಾಯ ಮಾಡಿದಾಗ "Thank you" ಎಂದು ಕೃತಜ್ಞತೆ ತಿಳಿಸಬೇಕು.',
    },
  },
  {
    id: 'q-eng-g3',
    subject: 'english',
    lessonId: 'eng-greetings',
    question: {
      en: 'Which word makes a request polite when asking for water: "____, give me a glass of water"?',
      kn: 'ನೀರು ಕೇಳುವಾಗ ವಿನಯದಿಂದ ಬಳಸುವ ಪದ ಯಾವುದು: "____, give me a glass of water"?',
    },
    options: [
      { en: 'Please', kn: 'Please (ದಯವಿಟ್ಟು)' },
      { en: 'Fast', kn: 'Fast (ಬೇಗ)' },
      { en: 'No', kn: 'No (ಬೇಡ)' },
      { en: 'Why', kn: 'Why (ಏಕೆ)' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Adding "Please" makes any request friendly and respectful.',
      kn: '"Please" ಪದವನ್ನು ಸೇರಿಸುವುದರಿಂದ ನಮ್ಮ ಮಾತು ವಿನಯಪೂರ್ಣವಾಗಿರುತ್ತದೆ.',
    },
  },

  // ENGLISH - eng-naming-words (3)
  {
    id: 'q-eng-n1',
    subject: 'english',
    lessonId: 'eng-naming-words',
    question: {
      en: 'In English grammar, what is a "Noun"?',
      kn: 'ಇಂಗ್ಲಿಷ್ ವ್ಯಾಕರಣದಲ್ಲಿ "Noun" (ನಾಮಪದ) ಎಂದರೇನು?',
    },
    options: [
      { en: 'A naming word for a person, place, animal, or thing', kn: 'ವ್ಯಕ್ತಿ, ಸ್ಥಳ, ಪ್ರಾಣಿ ಅಥವಾ ವಸ್ತುವಿನ ಹೆಸರು' },
      { en: 'Only a color word', kn: 'ಕೇವಲ ಬಣ್ಣದ ಹೆಸರು' },
      { en: 'Only a number', kn: 'ಕೇವಲ ಸಂಖ್ಯೆ' },
      { en: 'A question mark', kn: 'ಪ್ರಶ್ನಾರ್ಥಕ ಚಿಹ್ನೆ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A Noun names any person, place, animal, or object around us.',
      kn: 'ವ್ಯಕ್ತಿ, ಸ್ಥಳ, ಪ್ರಾಣಿ ಅಥವಾ ವಸ್ತುವಿನ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದವೇ ನಾಮಪದ (Noun).',
    },
  },
  {
    id: 'q-eng-n2',
    subject: 'english',
    lessonId: 'eng-naming-words',
    question: {
      en: 'Which of these words is the name of a place?',
      kn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಸ್ಥಳವನ್ನು ಸೂಚಿಸುವ ನಾಮಪದ ಯಾವುದು?',
    },
    options: [
      { en: 'School', kn: 'School (ಶಾಲೆ)' },
      { en: 'Jump', kn: 'Jump (ನೆಗೆ)' },
      { en: 'Happy', kn: 'Happy (ಸಂತೋಷ)' },
      { en: 'Slowly', kn: 'Slowly (ನಿಧಾನವಾಗಿ)' },
    ],
    correctIndex: 0,
    explanation: {
      en: '"School" is a place noun where children go to learn.',
      kn: '"School" (ಶಾಲೆ) ಎನ್ನುವುದು ಒಂದು ಸ್ಥಳದ ಹೆಸರಾಗಿದೆ.',
    },
  },
  {
    id: 'q-eng-n3',
    subject: 'english',
    lessonId: 'eng-naming-words',
    question: {
      en: 'What is the English naming word for "ಮರ"?',
      kn: '"ಮರ" ಎಂಬ ಕನ್ನಡ ಪದಕ್ಕೆ ಇಂಗ್ಲಿಷ್ ನಾಮಪದ ಯಾವುದು?',
    },
    options: [
      { en: 'River', kn: 'River' },
      { en: 'Tree', kn: 'Tree' },
      { en: 'Book', kn: 'Book' },
      { en: 'Stone', kn: 'Stone' },
    ],
    correctIndex: 1,
    explanation: {
      en: '"Tree" is the English noun for "ಮರ".',
      kn: '"ಮರ" ಎನ್ನುವುದನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ "Tree" ಎಂದು ಕರೆಯುತ್ತಾರೆ.',
    },
  },

  // ENGLISH - eng-action-sentences (3)
  {
    id: 'q-eng-a1',
    subject: 'english',
    lessonId: 'eng-action-sentences',
    question: {
      en: 'Which word in the sentence "Birds fly in the sky" is an Action Word (Verb)?',
      kn: '"Birds fly in the sky" ಎಂಬ ವಾಕ್ಯದಲ್ಲಿ ಕ್ರಿಯಾಪದ (Verb) ಯಾವುದು?',
    },
    options: [
      { en: 'Birds', kn: 'Birds' },
      { en: 'Sky', kn: 'Sky' },
      { en: 'Fly', kn: 'Fly (ಹಾರುವುದು)' },
      { en: 'The', kn: 'The' },
    ],
    correctIndex: 2,
    explanation: {
      en: '"Fly" tells us the action the birds are doing, so it is the Verb.',
      kn: '"Fly" (ಹಾರುವುದು) ಹಕ್ಕಿಗಳು ಮಾಡುವ ಕೆಲಸವನ್ನು ತೋರಿಸುವುದರಿಂದ ಅದು ಕ್ರಿಯಾಪದ.',
    },
  },
  {
    id: 'q-eng-a2',
    subject: 'english',
    lessonId: 'eng-action-sentences',
    question: {
      en: 'Which symbol should be placed at the end of a simple statement like "I read a book"?',
      kn: '"I read a book" ಎಂಬ ಸರಳ ವಾಕ್ಯದ ಕೊನೆಯಲ್ಲಿ ಯಾವ ಚಿಹ್ನೆ ಇಡಬೇಕು?',
    },
    options: [
      { en: 'Full stop (.)', kn: 'ಪೂರ್ಣವಿರಾಮ (.)' },
      { en: 'Plus sign (+)', kn: 'ಕೂಡುವ ಚಿಹ್ನೆ (+)' },
      { en: 'Percent (%)', kn: 'ಶೇಕಡಾ (%)' },
      { en: 'Equals (=)', kn: 'ಸಮ ಚಿಹ್ನೆ (=)' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Every complete English statement starts with a capital letter and ends with a full stop (.).',
      kn: 'ಪ್ರತಿ ಪೂರ್ಣ ವಾಕ್ಯವು ದೊಡ್ಡ ಅಕ್ಷರದಿಂದ ಶುರುವಾಗಿ ಪೂರ್ಣವಿರಾಮದಿಂದ (.) ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.',
    },
  },
  {
    id: 'q-eng-a3',
    subject: 'english',
    lessonId: 'eng-action-sentences',
    question: {
      en: 'Choose the correct simple sentence:',
      kn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಸರಿಯಾದ ಸರಳ ಇಂಗ್ಲಿಷ್ ವಾಕ್ಯವನ್ನು ಆರಿಸಿ:',
    },
    options: [
      { en: 'Water clean drink we.', kn: 'Water clean drink we.' },
      { en: 'We drink clean water.', kn: 'We drink clean water.' },
      { en: 'Drink water we clean.', kn: 'Drink water we clean.' },
      { en: 'Clean we water.', kn: 'Clean we water.' },
    ],
    correctIndex: 1,
    explanation: {
      en: '"We drink clean water." puts Subject (We) + Verb (drink) + Object (clean water) in clear order.',
      kn: '"We drink clean water." ಎನ್ನುವುದು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿರುವ ವಾಕ್ಯವಾಗಿದೆ.',
    },
  },

  // KANNADA - kan-swara-vyanjana (3)
  {
    id: 'q-kan-v1',
    subject: 'kannada',
    lessonId: 'kan-swara-vyanjana',
    question: {
      en: 'Which group of Kannada letters can be spoken freely without needing another letter?',
      kn: 'ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಸ್ವತಂತ್ರವಾಗಿ ಉಚ್ಚರಿಸಬಹುದಾದ ಅಕ್ಷರಗಳ ಗುಂಪು ಯಾವುದು?',
    },
    options: [
      { en: 'Swara (Vowels: ಅ – ಅಃ)', kn: 'ಸ್ವರಗಳು (ಅ – ಅಃ)' },
      { en: 'Numbers (1 – 9)', kn: 'ಸಂಖ್ಯೆಗಳು (1 – 9)' },
      { en: 'Punctuation marks', kn: 'ವಿರಾಮ ಚಿಹ್ನೆಗಳು' },
      { en: 'English symbols', kn: 'ಇಂಗ್ಲಿಷ್ ಚಿಹ್ನೆಗಳು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Swara (vowels) are spoken freely without stopping the breath.',
      kn: 'ಸ್ವರಗಳನ್ನು (ಅ ದಿಂದ ಅಃ) ಬೇರೆಯ ಅಕ್ಷರದ ಸಹಾಯವಿಲ್ಲದೆ ಸ್ವತಂತ್ರವಾಗಿ ಉಚ್ಚರಿಸಬಹುದು.',
    },
  },
  {
    id: 'q-kan-v2',
    subject: 'kannada',
    lessonId: 'kan-swara-vyanjana',
    question: {
      en: 'What do we get when we join the consonant "ಕ" with the long vowel "ಆ"?',
      kn: '"ಕ" ಎಂಬ ವ್ಯಂಜನಕ್ಕೆ "ಆ" ಸ್ವರದ ಚಿಹ್ನೆ ಸೇರಿದಾಗ ಯಾವ ಅಕ್ಷರವಾಗುತ್ತದೆ?',
    },
    options: [
      { en: 'ಕಿ', kn: 'ಕಿ' },
      { en: 'ಕಾ', kn: 'ಕಾ' },
      { en: 'ಕು', kn: 'ಕು' },
      { en: 'ಕೆ', kn: 'ಕೆ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Joining ಕ + ಆ creates ಕಾ, used in words like ಕಾಡು (forest).',
      kn: 'ಕ + ಆ ಸೇರಿದಾಗ "ಕಾ" ಆಗುತ್ತದೆ (ಉದಾ: ಕಾಡು).',
    },
  },
  {
    id: 'q-kan-v3',
    subject: 'kannada',
    lessonId: 'kan-swara-vyanjana',
    question: {
      en: 'What is the complete set of Kannada letters called?',
      kn: 'ಕನ್ನಡದ ಎಲ್ಲಾ ಅಕ್ಷರಗಳ ಗುಂಪನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Varnamale', kn: 'ವರ್ಣಮಾಲೆ' },
      { en: 'Gaade', kn: 'ಗಾದೆ' },
      { en: 'Kathe', kn: 'ಕಥೆ' },
      { en: 'Nadi', kn: 'ನದಿ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Varnamale means the complete alphabet of Kannada Swara and Vyanjana.',
      kn: 'ಕನ್ನಡದ ಸ್ವರ ಮತ್ತು ವ್ಯಂಜನಗಳ ಪೂರ್ಣ ಗುಂಪನ್ನು ವರ್ಣಮಾಲೆ ಎನ್ನುತ್ತಾರೆ.',
    },
  },

  // KANNADA - kan-proverbs (3)
  {
    id: 'q-kan-p1',
    subject: 'kannada',
    lessonId: 'kan-proverbs',
    question: {
      en: 'What does the Kannada proverb "ಹನಿ ಹನಿ ಗೂಡಿದರೆ ಹಳ್ಳ" teach us?',
      kn: '"ಹನಿ ಹನಿ ಗೂಡಿದರೆ ಹಳ್ಳ" ಎಂಬ ಗಾದೆ ಮಾತು ನಮಗೆ ಏನು ಕಲಿಸುತ್ತದೆ?',
    },
    options: [
      { en: 'Small steady efforts every day grow into big success', kn: 'ಪ್ರತಿದಿನದ ಸಣ್ಣ ಪ್ರಯತ್ನಗಳು ಒಟ್ಟಾಗಿ ದೊಡ್ಡ ಯಶಸ್ಸನ್ನು ತರುತ್ತವೆ' },
      { en: 'Never drink water', kn: 'ನೀರು ಕುಡಿಯಬೇಡಿ' },
      { en: 'Do not go outside in rain', kn: 'ಮಳೆಯಲ್ಲಿ ಹೊರಗೆ ಹೋಗಬೇಡಿ' },
      { en: 'Skip school on Mondays', kn: 'ಸೋಮವಾರ ಶಾಲೆಗೆ ಹೋಗಬೇಡಿ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Just as tiny raindrops join to create a stream, small daily study habits build strong knowledge.',
      kn: 'ಸಣ್ಣ ಮಳೆ ಹನಿಗಳು ಸೇರಿ ಹಳ್ಳವಾಗುವಂತೆ, ಪ್ರತಿದಿನದ ಚಿಕ್ಕ ಅಭ್ಯಾಸವು ದೊಡ್ಡ ಜ್ಞಾನವಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'q-kan-p2',
    subject: 'kannada',
    lessonId: 'kan-proverbs',
    question: {
      en: 'Which proverb celebrates honest farm labor bringing sweet rewards?',
      kn: 'ಪ್ರಾಮಾಣಿಕ ಶ್ರಮ ಮತ್ತು ದುಡಿಮೆಯಿಂದ ಒಳ್ಳೆಯ ಫಲ ಸಿಗುತ್ತದೆ ಎಂದು ಹೇಳುವ ಗಾದೆ ಯಾವುದು?',
    },
    options: [
      { en: 'ಕೈ ಕೆಸರಾದರೆ ಬಾಯಿ ಮೊಸರು', kn: 'ಕೈ ಕೆಸರಾದರೆ ಬಾಯಿ ಮೊಸರು' },
      { en: 'ಬೆಟ್ಟ ಅಗೆದು ಇಲಿ ಹಿಡಿದಂತೆ', kn: 'ಬೆಟ್ಟ ಅಗೆದು ಇಲಿ ಹಿಡಿದಂತೆ' },
      { en: 'ಕುಣಿಯಲಾರದವನು ನೆಲ ಡೊಂಕು ಎಂದ', kn: 'ಕುಣಿಯಲಾರದವನು ನೆಲ ಡೊಂಕು ಎಂದ' },
      { en: 'ಅತಿ ಆಸೆ ಗತಿಗೇಡು', kn: 'ಅತಿ ಆಸೆ ಗತಿಗೇಡು' },
    ],
    correctIndex: 0,
    explanation: {
      en: '"Kai kesaraadare baayi mosaru" honors farmers whose hard work in muddy soil feeds everyone.',
      kn: '"ಕೈ ಕೆಸರಾದರೆ ಬಾಯಿ ಮೊಸರು" ಎಂಬುದು ಶ್ರಮಪಟ್ಟು ದುಡಿಯುವವರ ಗೌರವವನ್ನು ತಿಳಿಸುತ್ತದೆ.',
    },
  },
  {
    id: 'q-kan-p3',
    subject: 'kannada',
    lessonId: 'kan-proverbs',
    question: {
      en: 'What is a short wise saying passed down through generations called in Kannada?',
      kn: 'ಹಿರಿಯರಿಂದ ತಲೆಮಾರುಗಳಿಂದ ಬಂದ ಅನುಭವದ ನುಡಿಗಳನ್ನು ಕನ್ನಡದಲ್ಲಿ ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
    },
    options: [
      { en: 'Gaade Maatu (Proverb)', kn: 'ಗಾದೆ ಮಾತು' },
      { en: 'Lekkha (Math)', kn: 'ಲೆಕ್ಕ' },
      { en: 'Chitra (Drawing)', kn: 'ಚಿತ್ರ' },
      { en: 'Gante (Hour)', kn: 'ಗಂಟೆ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Gaade Maatu (proverbs) share life wisdom in just a few memorable words.',
      kn: 'ಅನುಭವದ ಸಣ್ಣ ಮಾತುಗಳನ್ನು ಕನ್ನಡದಲ್ಲಿ ಗಾದೆ ಮಾತು ಎನ್ನುತ್ತಾರೆ.',
    },
  },

  // KANNADA - kan-story-nature (3)
  {
    id: 'q-kan-s1',
    subject: 'kannada',
    lessonId: 'kan-story-nature',
    question: {
      en: 'In "ಹಸಿರು ಮರ" (green tree), which word is the describing word (Adjective / ಗುಣವಾಚಕ)?',
      kn: '"ಹಸಿರು ಮರ" ಎಂಬ ಪದದಲ್ಲಿ ಗುಣವಾಚಕ (Adjective) ಯಾವುದು?',
    },
    options: [
      { en: 'ಹಸಿರು (Green)', kn: 'ಹಸಿರು' },
      { en: 'ಮರ (Tree)', kn: 'ಮರ' },
      { en: 'Both', kn: 'ಎರಡೂ' },
      { en: 'Neither', kn: 'ಯಾವುದೂ ಅಲ್ಲ' },
    ],
    correctIndex: 0,
    explanation: {
      en: '"ಹಸಿರು" (green) describes the color of the tree, so it is a describing word.',
      kn: '"ಹಸಿರು" ಮರದ ಬಣ್ಣವನ್ನು ತಿಳಿಸುವುದರಿಂದ ಅದು ಗುಣವಾಚಕವಾಗಿದೆ.',
    },
  },
  {
    id: 'q-kan-s2',
    subject: 'kannada',
    lessonId: 'kan-story-nature',
    question: {
      en: 'What does the Kannada word "ತಂಪಾದ ಗಾಳಿ" mean in English?',
      kn: '"ತಂಪಾದ ಗಾಳಿ" ಎಂಬ ಕನ್ನಡ ಪದಕ್ಕೆ ಇಂಗ್ಲಿಷ್ ಅರ್ಥವೇನು?',
    },
    options: [
      { en: 'Hot fire', kn: 'Hot fire' },
      { en: 'Cool breeze', kn: 'Cool breeze' },
      { en: 'Heavy rain', kn: 'Heavy rain' },
      { en: 'Tall mountain', kn: 'Tall mountain' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'ತಂಪಾದ means cool, and ಗಾಳಿ means breeze or wind.',
      kn: 'ತಂಪಾದ ಎಂದರೆ cool, ಗಾಳಿ ಎಂದರೆ breeze.',
    },
  },
  {
    id: 'q-kan-s3',
    subject: 'kannada',
    lessonId: 'kan-story-nature',
    question: {
      en: 'Why should we pause briefly at commas (,) and full stops (.) when reading a Kannada story aloud?',
      kn: 'ಕನ್ನಡ ಕಥೆಯನ್ನು ಗಟ್ಟಿಯಾಗಿ ಓದುವಾಗ ಅಲ್ಪವಿರಾಮ (,) ಮತ್ತು ಪೂರ್ಣವಿರಾಮದ (.) ಬಳಿ ಏಕೆ ನಿಲ್ಲಿಸಬೇಕು?',
    },
    options: [
      { en: 'So listeners understand each sentence clearly', kn: 'ಕೇಳುವವರಿಗೆ ಪ್ರತಿ ವಾಕ್ಯದ ಅರ್ಥ ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಯಲು' },
      { en: 'To close the book', kn: 'ಪುಸ್ತಕವನ್ನು ಮುಚ್ಚಲು' },
      { en: 'To skip half the story', kn: 'ಅರ್ಧ ಕಥೆಯನ್ನು ಬಿಡಲು' },
      { en: 'To erase the words', kn: 'ಪದಗಳನ್ನು ಅಳಿಸಲು' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pausing at punctuation makes reading natural, expressive, and easy to understand.',
      kn: 'ವಿರಾಮ ಚಿಹ್ನೆಗಳ ಬಳಿ ನಿಲ್ಲಿಸುವುದರಿಂದ ಓದು ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತು ಸುಂದರವಾಗಿ ಕೇಳಿಸುತ್ತದೆ.',
    },
  },
];
