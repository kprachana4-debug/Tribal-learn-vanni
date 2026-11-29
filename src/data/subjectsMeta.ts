import type { SubjectId, SubjectMeta } from '../types/learning';

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_tribal_learning_1795843754069.jpg';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'science',
    name: { en: 'Science', kn: 'ವಿಜ್ಞಾನ' },
    shortDesc: {
      en: 'Plants, water cycle, clean drinking water, and everyday nature.',
      kn: 'ಸಸ್ಯಗಳು, ಜಲಚಕ್ರ, ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು ಮತ್ತು ದೈನಂದಿನ ವಿಜ್ಞಾನ.',
    },
    imageSrc: '/src/assets/images/subject_science_1795843754047.jpg',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-800',
    accentBorder: 'border-teal-200',
  },
  {
    id: 'math',
    name: { en: 'Mathematics', kn: 'ಗಣಿತ' },
    shortDesc: {
      en: 'Fractions, weekly market counting, and shapes around our village.',
      kn: 'ಭಿನ್ನರಾಶಿ, ಸಂತೆಯ ಲೆಕ್ಕಾಚಾರ ಮತ್ತು ನಮ್ಮ ಊರಿನ ಆಕಾರಗಳು.',
    },
    imageSrc: '/src/assets/images/subject_math_1795843754079.jpg',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-800',
    accentBorder: 'border-amber-200',
  },
  {
    id: 'english',
    name: { en: 'English', kn: 'ಇಂಗ್ಲಿಷ್' },
    shortDesc: {
      en: 'Everyday greetings, naming words, and simple action sentences.',
      kn: 'ದೈನಂದಿನ ಶುಭಾಶಯಗಳು, ನಾಮಪದಗಳು ಮತ್ತು ಸರಳ ಇಂಗ್ಲಿಷ್ ವಾಕ್ಯಗಳು.',
    },
    imageSrc: '/src/assets/images/subject_english_1795844287991.jpg',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-800',
    accentBorder: 'border-sky-200',
  },
  {
    id: 'kannada',
    name: { en: 'Kannada', kn: 'ಕನ್ನಡ' },
    shortDesc: {
      en: 'Vowels & consonants, nature proverbs, and friendly story reading.',
      kn: 'ಸ್ವರ-ವ್ಯಂಜನಗಳು, ಹಳ್ಳಿಯ ಗಾದೆಗಳು ಮತ್ತು ಸರಳ ಕಥೆ ಓದುವಿಕೆ.',
    },
    imageSrc: '/src/assets/images/subject_kannada_1795844287542.jpg',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-900',
    accentBorder: 'border-amber-200',
  },
  {
    id: 'social',
    name: { en: 'Social Studies', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ' },
    shortDesc: {
      en: 'Village Grama Panchayat, maps & directions, and community helpers.',
      kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ, ದಿಕ್ಕುಗಳು ಮತ್ತು ನಕ್ಷೆ ಹಾಗೂ ನಮ್ಮ ಊರಿನ ಸಹಾಯಕರು.',
    },
    imageSrc: '/src/assets/images/subject_social_1795844288193.jpg',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-900',
    accentBorder: 'border-teal-200',
  },
  {
    id: 'evs',
    name: { en: 'Environmental Studies', kn: 'ಪರಿಸರ ಅಧ್ಯಯನ' },
    shortDesc: {
      en: 'Forest ecosystems, composting soil, and saving water & trees.',
      kn: 'ಕಾಡಿನ ಜೀವವೈವಿಧ್ಯ, ಕಾಂಪೋಸ್ಟ್ ಗೊಬ್ಬರ ಹಾಗೂ ನೀರು ಮತ್ತು ಮರಗಳ ರಕ್ಷಣೆ.',
    },
    imageSrc: '/src/assets/images/subject_evs_1795844289075.jpg',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-800',
    accentBorder: 'border-emerald-200',
  },
  {
    id: 'gk',
    name: { en: 'General Knowledge', kn: 'ಸಾಮಾನ್ಯ ಜ್ಞಾನ' },
    shortDesc: {
      en: 'Rivers of Karnataka, state wildlife symbols, and solar energy.',
      kn: 'ಕರ್ನಾಟಕದ ನದಿಗಳು, ರಾಜ್ಯ ಪ್ರಾಣಿ-ಪಕ್ಷಿಗಳು ಮತ್ತು ಸೌರಶಕ್ತಿ.',
    },
    imageSrc: '/src/assets/images/subject_gk_1795843755382.jpg',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-900',
    accentBorder: 'border-emerald-200',
  },
  {
    id: 'computer',
    name: { en: 'Computer Basics', kn: 'ಕಂಪ್ಯೂಟರ್ ಮೂಲಭೂತ ಅಂಶಗಳು' },
    shortDesc: {
      en: 'Parts of a computer, keyboard & mouse skills, and staying safe online.',
      kn: 'ಕಂಪ್ಯೂಟರ್ ಭಾಗಗಳು, ಕೀಬೋರ್ಡ್ ಮತ್ತು ಮೌಸ್ ಬಳಕೆ ಹಾಗೂ ಸುರಕ್ಷಿತ ಇಂಟರ್ನೆಟ್.',
    },
    imageSrc: '/src/assets/images/subject_computer_1795844288779.jpg',
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-800',
    accentBorder: 'border-slate-300',
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectMeta> = SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SubjectId, SubjectMeta>
);
