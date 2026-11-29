import type { LocalizedText } from '../types/learning';

export type VoiceRecognitionSupport =
  | 'browser_supported'
  | 'experimental_audio_ai'
  | 'text_only_unsupported';

export type AiSupportLevel = 'full' | 'best_effort';

export type TtsSupportLevel = 'native' | 'bridge_only';

export interface MotherTongueOption {
  code: string;
  name: LocalizedText;
  nativeLabel: string;
  scriptHint: LocalizedText;
  webSpeechLocale: string | null;
  speechRecognitionLocale: string;
  fallbackSpeechLocales: string[];
  browserSpeechSupported: boolean;
  isExperimental?: boolean;
  capabilities: {
    voiceRecognition: VoiceRecognitionSupport;
    aiUnderstanding: AiSupportLevel;
    ttsOutput: TtsSupportLevel;
  };
  sampleQuestions: {
    text: string;
    meaningEn: string;
  }[];
  isOtherOption?: boolean;
  isCustom?: boolean;
}

export interface ResolvedSpeechProfile {
  primaryLocale: string;
  fallbackLocales: string[];
  browserSpeechNativelySupported: boolean;
  isExperimental: boolean;
  languageDisplayName: string;
}

const KNOWN_TRIBAL_SPEECH_PROFILES: Array<{
  keywords: string[];
  primaryLocale: string;
  fallbackLocales: string[];
}> = [
  {
    keywords: ['santali', 'santhali', 'hor', 'ol chiki', 'sat'],
    primaryLocale: 'sat-IN',
    fallbackLocales: ['hi-IN', 'bn-IN', 'or-IN', 'en-IN'],
  },
  {
    keywords: ['gondi', 'koitur', 'gon'],
    primaryLocale: 'gon-IN',
    fallbackLocales: ['hi-IN', 'kn-IN', 'te-IN', 'mr-IN', 'en-IN'],
  },
  {
    keywords: ['bhili', 'bhilodi', 'wagdi', 'garasia', 'bhb'],
    primaryLocale: 'bhb-IN',
    fallbackLocales: ['hi-IN', 'gu-IN', 'mr-IN', 'en-IN'],
  },
  {
    keywords: ['soliga', 'jenu kuruba', 'betta kuruba', 'kuruba', 'koraga', 'yerava', 'hakkipikki'],
    primaryLocale: 'kn-IN',
    fallbackLocales: ['hi-IN', 'en-IN'],
  },
  {
    keywords: ['tulu'],
    primaryLocale: 'tcy-IN',
    fallbackLocales: ['kn-IN', 'en-IN'],
  },
  {
    keywords: ['kodava', 'coorgi'],
    primaryLocale: 'kfa-IN',
    fallbackLocales: ['kn-IN', 'en-IN'],
  },
  {
    keywords: ['lambani', 'banjara', 'gor mati'],
    primaryLocale: 'kn-IN',
    fallbackLocales: ['hi-IN', 'te-IN', 'en-IN'],
  },
  {
    keywords: ['mundari', 'munda'],
    primaryLocale: 'unr-IN',
    fallbackLocales: ['hi-IN', 'bn-IN', 'en-IN'],
  },
  {
    keywords: ['ho'],
    primaryLocale: 'hoc-IN',
    fallbackLocales: ['hi-IN', 'or-IN', 'en-IN'],
  },
  {
    keywords: ['kurukh', 'oraon', 'kudux'],
    primaryLocale: 'kru-IN',
    fallbackLocales: ['hi-IN', 'en-IN'],
  },
  {
    keywords: ['korku'],
    primaryLocale: 'kfq-IN',
    fallbackLocales: ['hi-IN', 'mr-IN', 'en-IN'],
  },
  {
    keywords: ['halbi'],
    primaryLocale: 'hlb-IN',
    fallbackLocales: ['hi-IN', 'mr-IN', 'en-IN'],
  },
  {
    keywords: ['bodo'],
    primaryLocale: 'brx-IN',
    fallbackLocales: ['as-IN', 'hi-IN', 'en-IN'],
  },
  {
    keywords: ['khasi'],
    primaryLocale: 'kha-IN',
    fallbackLocales: ['en-IN', 'hi-IN'],
  },
  {
    keywords: ['garo'],
    primaryLocale: 'grt-IN',
    fallbackLocales: ['en-IN', 'bn-IN', 'hi-IN'],
  },
  {
    keywords: ['mizo', 'lushai'],
    primaryLocale: 'lus-IN',
    fallbackLocales: ['en-IN', 'hi-IN'],
  },
  {
    keywords: ['kokborok', 'tripuri'],
    primaryLocale: 'trp-IN',
    fallbackLocales: ['bn-IN', 'hi-IN', 'en-IN'],
  },
  {
    keywords: ['kui', 'kuvi', 'koya'],
    primaryLocale: 'or-IN',
    fallbackLocales: ['te-IN', 'hi-IN', 'en-IN'],
  },
];

function inferTribalSpeechProfileFromName(name: string): {
  primaryLocale: string;
  fallbackLocales: string[];
} {
  const lower = name.trim().toLowerCase();
  if (lower) {
    for (const profile of KNOWN_TRIBAL_SPEECH_PROFILES) {
      if (profile.keywords.some((kw) => lower === kw || lower.includes(kw))) {
        return {
          primaryLocale: profile.primaryLocale,
          fallbackLocales: profile.fallbackLocales,
        };
      }
    }
  }
  return {
    primaryLocale: 'hi-IN',
    fallbackLocales: ['kn-IN', 'en-IN'],
  };
}

export function resolveSpeechProfileForLanguage(
  option: MotherTongueOption,
  typedOtherName?: string
): ResolvedSpeechProfile {
  if (option.code === 'en') {
    return {
      primaryLocale: 'en-IN',
      fallbackLocales: ['en-US', 'en-GB'],
      browserSpeechNativelySupported: true,
      isExperimental: false,
      languageDisplayName: option.name.en,
    };
  }
  if (option.code === 'kn') {
    return {
      primaryLocale: 'kn-IN',
      fallbackLocales: ['en-IN'],
      browserSpeechNativelySupported: true,
      isExperimental: false,
      languageDisplayName: option.name.en,
    };
  }

  if (option.isOtherOption) {
    const cleanOther = (typedOtherName || '').trim();
    const inferred = inferTribalSpeechProfileFromName(cleanOther);
    return {
      primaryLocale: inferred.primaryLocale,
      fallbackLocales: inferred.fallbackLocales,
      browserSpeechNativelySupported: false,
      isExperimental: true,
      languageDisplayName: cleanOther || option.name.en,
    };
  }

  if (option.isCustom) {
    const inferred = inferTribalSpeechProfileFromName(option.name.en);
    return {
      primaryLocale: option.speechRecognitionLocale || inferred.primaryLocale,
      fallbackLocales:
        option.fallbackSpeechLocales?.length > 0
          ? option.fallbackSpeechLocales
          : inferred.fallbackLocales,
      browserSpeechNativelySupported: false,
      isExperimental: true,
      languageDisplayName: option.name.en,
    };
  }

  return {
    primaryLocale: option.speechRecognitionLocale || 'hi-IN',
    fallbackLocales:
      option.fallbackSpeechLocales?.length > 0
        ? option.fallbackSpeechLocales
        : ['hi-IN', 'en-IN'],
    browserSpeechNativelySupported: Boolean(option.browserSpeechSupported),
    isExperimental: Boolean(option.isExperimental),
    languageDisplayName: option.name.en,
  };
}

export const DEFAULT_MOTHER_TONGUES: MotherTongueOption[] = [
  {
    code: 'en',
    name: { en: 'English', kn: 'ಇಂಗ್ಲಿಷ್' },
    nativeLabel: 'English',
    scriptHint: {
      en: 'Simple classroom English',
      kn: 'ಸರಳ ಶಾಲಾ ಇಂಗ್ಲಿಷ್',
    },
    webSpeechLocale: 'en-IN',
    speechRecognitionLocale: 'en-IN',
    fallbackSpeechLocales: ['en-US', 'en-GB'],
    browserSpeechSupported: true,
    capabilities: {
      voiceRecognition: 'browser_supported',
      aiUnderstanding: 'full',
      ttsOutput: 'native',
    },
    sampleQuestions: [
      {
        text: 'How do bees help mango and pumpkin plants grow fruit?',
        meaningEn: 'How do bees help mango and pumpkin plants grow fruit?',
      },
      {
        text: 'What does a Grama Panchayat do for our village?',
        meaningEn: 'What does a Grama Panchayat do for our village?',
      },
      {
        text: 'What are the four main parts of a computer?',
        meaningEn: 'What are the four main parts of a computer?',
      },
    ],
  },
  {
    code: 'kn',
    name: { en: 'Kannada', kn: 'ಕನ್ನಡ' },
    nativeLabel: 'ಕನ್ನಡ (Kannada)',
    scriptHint: {
      en: 'Kannada script or Roman Kannada',
      kn: 'ಕನ್ನಡ ಲಿಪಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರಗಳಲ್ಲಿ ಕನ್ನಡ',
    },
    webSpeechLocale: 'kn-IN',
    speechRecognitionLocale: 'kn-IN',
    fallbackSpeechLocales: ['en-IN'],
    browserSpeechSupported: true,
    capabilities: {
      voiceRecognition: 'browser_supported',
      aiUnderstanding: 'full',
      ttsOutput: 'native',
    },
    sampleQuestions: [
      {
        text: 'ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಆಹಾರ ಹೇಗೆ ತಯಾರಿಸುತ್ತವೆ?',
        meaningEn: 'How do plants make food from sunlight?',
      },
      {
        text: 'ಮಳೆನೀರು ಕೊಯ್ಲು ಎಂದರೇನು ಮತ್ತು ಅದು ಹಳ್ಳಿಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
        meaningEn: 'What is rainwater harvesting and how does it help a village?',
      },
      {
        text: 'ಭಿನ್ನರಾಶಿ 1/4 ಎಂದರೆ ಏನು?',
        meaningEn: 'What does the fraction 1/4 mean?',
      },
    ],
  },
  {
    code: 'sat',
    name: { en: 'Santali', kn: 'ಸಂತಾಲಿ' },
    nativeLabel: 'Santali (ᱥᱟᱱᱛᱟᱲᱤ) — Experimental',
    scriptHint: {
      en: 'Speak into the microphone (experimental) or type in Roman Santali, Devanagari, or Ol Chiki',
      kn: 'ಮೈಕ್ ಮೂಲಕ ಸಂತಾಲಿಯಲ್ಲಿ ಮಾತನಾಡಿ (ಪ್ರಾಯೋಗಿಕ) ಅಥವಾ ರೋಮನ್/ದೇವನಾಗರಿ/ಓಲ್ ಚಿಕಿಯಲ್ಲಿ ಬರೆಯಿರಿ',
    },
    webSpeechLocale: null,
    speechRecognitionLocale: 'sat-IN',
    fallbackSpeechLocales: ['hi-IN', 'bn-IN', 'or-IN', 'en-IN'],
    browserSpeechSupported: false,
    isExperimental: true,
    capabilities: {
      voiceRecognition: 'experimental_audio_ai',
      aiUnderstanding: 'best_effort',
      ttsOutput: 'bridge_only',
    },
    sampleQuestions: [
      {
        text: 'Dare ched leka ber marsal te jomak teiyar-a?',
        meaningEn: 'How do trees/plants make food with sunlight?',
      },
      {
        text: 'Dak jorok do ched leka hoyok-a?',
        meaningEn: 'How does rain happen?',
      },
      {
        text: 'Computer re CPU do ched kami-a?',
        meaningEn: 'What work does the CPU do in a computer?',
      },
    ],
  },
  {
    code: 'gon',
    name: { en: 'Gondi', kn: 'ಗೊಂಡಿ' },
    nativeLabel: 'Gondi (गोंडी) — Experimental',
    scriptHint: {
      en: 'Speak into the microphone (experimental) or type in Roman Gondi or Devanagari',
      kn: 'ಮೈಕ್ ಮೂಲಕ ಗೊಂಡಿಯಲ್ಲಿ ಮಾತನಾಡಿ (ಪ್ರಾಯೋಗಿಕ) ಅಥವಾ ರೋಮನ್/ದೇವನಾಗರಿಯಲ್ಲಿ ಬರೆಯಿರಿ',
    },
    webSpeechLocale: null,
    speechRecognitionLocale: 'gon-IN',
    fallbackSpeechLocales: ['hi-IN', 'kn-IN', 'te-IN', 'mr-IN', 'en-IN'],
    browserSpeechSupported: false,
    isExperimental: true,
    capabilities: {
      voiceRecognition: 'experimental_audio_ai',
      aiUnderstanding: 'best_effort',
      ttsOutput: 'bridge_only',
    },
    sampleQuestions: [
      {
        text: 'Marak suraj na ujed te bhojan bahun tayar kintan?',
        meaningEn: 'How do trees make food with sunlight?',
      },
      {
        text: 'Pir bahun varta?',
        meaningEn: 'How does rain come?',
      },
      {
        text: 'Gaon na Gram Panchayat bata kam kintad?',
        meaningEn: 'What work does the village Gram Panchayat do?',
      },
    ],
  },
  {
    code: 'bhb',
    name: { en: 'Bhili', kn: 'ಭೀಲಿ' },
    nativeLabel: 'Bhili (भीली) — Experimental',
    scriptHint: {
      en: 'Speak into the microphone (experimental) or type in Roman Bhili or Devanagari',
      kn: 'ಮೈಕ್ ಮೂಲಕ ಭೀಲಿಯಲ್ಲಿ ಮಾತನಾಡಿ (ಪ್ರಾಯೋಗಿಕ) ಅಥವಾ ರೋಮನ್/ದೇವನಾಗರಿಯಲ್ಲಿ ಬರೆಯಿರಿ',
    },
    webSpeechLocale: null,
    speechRecognitionLocale: 'bhb-IN',
    fallbackSpeechLocales: ['hi-IN', 'gu-IN', 'mr-IN', 'en-IN'],
    browserSpeechSupported: false,
    isExperimental: true,
    capabilities: {
      voiceRecognition: 'experimental_audio_ai',
      aiUnderstanding: 'best_effort',
      ttsOutput: 'bridge_only',
    },
    sampleQuestions: [
      {
        text: 'Jhad suraj na tadka thi khavanu kem banave?',
        meaningEn: 'How do plants make food from sunlight?',
      },
      {
        text: 'Varsad kem pade chhe?',
        meaningEn: 'Why/how does rain fall?',
      },
      {
        text: 'Khetar ma chhan-khatar kem banavavu?',
        meaningEn: 'How do we make compost manure for the farm?',
      },
    ],
  },
  {
    code: 'other',
    name: { en: 'Other Tribal Language', kn: 'ಇತರ ಬುಡಕಟ್ಟು ಭಾಷೆ' },
    nativeLabel: 'Other Tribal Language — Experimental',
    scriptHint: {
      en: 'Speak into the microphone (experimental) or type your question. You can optionally enter your language name below.',
      kn: 'ಮೈಕ್ ಮೂಲಕ ಮಾತನಾಡಿ (ಪ್ರಾಯೋಗಿಕ) ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ. ಬೇಕಿದ್ದರೆ ಕೆಳಗೆ ಭಾಷೆಯ ಹೆಸರು ಬರೆಯಿರಿ.',
    },
    webSpeechLocale: null,
    speechRecognitionLocale: 'hi-IN',
    fallbackSpeechLocales: ['kn-IN', 'en-IN'],
    browserSpeechSupported: false,
    isExperimental: true,
    capabilities: {
      voiceRecognition: 'experimental_audio_ai',
      aiUnderstanding: 'best_effort',
      ttsOutput: 'bridge_only',
    },
    sampleQuestions: [
      {
        text: 'How do trees grow food from sunlight?',
        meaningEn: 'Ask about plants and sunlight in your language',
      },
      {
        text: 'Where does rain come from?',
        meaningEn: 'Ask about the water cycle in your language',
      },
    ],
    isOtherOption: true,
  },
];

const CUSTOM_LANG_STORAGE_KEY = 'triballearn_vaani_custom_languages_v1';

export function loadConfiguredLanguages(): MotherTongueOption[] {
  if (typeof window === 'undefined') return DEFAULT_MOTHER_TONGUES;
  try {
    const raw = window.localStorage.getItem(CUSTOM_LANG_STORAGE_KEY);
    if (!raw) return DEFAULT_MOTHER_TONGUES;
    const parsed = JSON.parse(raw) as MotherTongueOption[];
    if (!Array.isArray(parsed)) return DEFAULT_MOTHER_TONGUES;
    const validCustom = parsed
      .filter(
        (item) =>
          item &&
          typeof item.code === 'string' &&
          typeof item.nativeLabel === 'string' &&
          item.name?.en
      )
      .map((item) => {
        const inferred = inferTribalSpeechProfileFromName(item.name.en);
        return {
          ...item,
          isExperimental: true,
          isCustom: true,
          webSpeechLocale: null,
          speechRecognitionLocale:
            item.speechRecognitionLocale || inferred.primaryLocale,
          fallbackSpeechLocales:
            Array.isArray(item.fallbackSpeechLocales) &&
            item.fallbackSpeechLocales.length > 0
              ? item.fallbackSpeechLocales
              : inferred.fallbackLocales,
          browserSpeechSupported: false,
          capabilities: {
            voiceRecognition: 'experimental_audio_ai' as const,
            aiUnderstanding: 'best_effort' as const,
            ttsOutput: 'bridge_only' as const,
          },
        };
      });
    return [...DEFAULT_MOTHER_TONGUES, ...validCustom];
  } catch {
    return DEFAULT_MOTHER_TONGUES;
  }
}

export function saveCustomLanguage(
  englishName: string,
  nativeScriptLabel: string,
  regionHint: string
): MotherTongueOption[] {
  const cleanEn = englishName.trim();
  const cleanNative = nativeScriptLabel.trim() || cleanEn;
  const slug = cleanEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const inferred = inferTribalSpeechProfileFromName(cleanEn);

  const newEntry: MotherTongueOption = {
    code: `custom-${slug || Date.now()}`,
    name: { en: cleanEn, kn: cleanEn },
    nativeLabel:
      cleanNative === cleanEn
        ? `${cleanEn} — Experimental`
        : `${cleanNative} (${cleanEn}) — Experimental`,
    scriptHint: {
      en:
        regionHint.trim() ||
        `Speak into the microphone (experimental) or type your question in ${cleanEn}`,
      kn:
        regionHint.trim() ||
        `ಮೈಕ್ ಮೂಲಕ ಮಾತನಾಡಿ (ಪ್ರಾಯೋಗಿಕ) ಅಥವಾ ${cleanEn} ಭಾಷೆಯಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ`,
    },
    webSpeechLocale: null,
    speechRecognitionLocale: inferred.primaryLocale,
    fallbackSpeechLocales: inferred.fallbackLocales,
    browserSpeechSupported: false,
    isExperimental: true,
    capabilities: {
      voiceRecognition: 'experimental_audio_ai',
      aiUnderstanding: 'best_effort',
      ttsOutput: 'bridge_only',
    },
    sampleQuestions: [
      {
        text: `How do plants make food?`,
        meaningEn: `Ask in ${cleanEn} or simple words`,
      },
    ],
    isCustom: true,
  };

  try {
    const existingRaw = window.localStorage.getItem(CUSTOM_LANG_STORAGE_KEY);
    const existing: MotherTongueOption[] = existingRaw
      ? JSON.parse(existingRaw)
      : [];
    const nextCustom = [
      ...existing.filter((x) => x.code !== newEntry.code),
      newEntry,
    ];
    window.localStorage.setItem(
      CUSTOM_LANG_STORAGE_KEY,
      JSON.stringify(nextCustom)
    );
    return [...DEFAULT_MOTHER_TONGUES, ...nextCustom];
  } catch {
    return [...DEFAULT_MOTHER_TONGUES, newEntry];
  }
}

export function removeCustomLanguage(code: string): MotherTongueOption[] {
  try {
    const existingRaw = window.localStorage.getItem(CUSTOM_LANG_STORAGE_KEY);
    const existing: MotherTongueOption[] = existingRaw
      ? JSON.parse(existingRaw)
      : [];
    const nextCustom = existing.filter((x) => x.code !== code);
    window.localStorage.setItem(
      CUSTOM_LANG_STORAGE_KEY,
      JSON.stringify(nextCustom)
    );
    return [...DEFAULT_MOTHER_TONGUES, ...nextCustom];
  } catch {
    return DEFAULT_MOTHER_TONGUES;
  }
}
