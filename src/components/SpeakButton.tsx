import { useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { speakText, stopSpeaking } from '../utils/speech';

interface SpeakButtonProps {
  id: string;
  text: string;
  language: string;
  languageName?: string;
  activeSpeechId: string | null;
  setActiveSpeechId: (id: string | null) => void;
  label: string;
  stopLabel?: string;
  rate?: number;
  cacheKey?: string;
  lessonId?: string;
  variant?: 'primary' | 'secondary' | 'compact';
  onPlayed?: () => void;
  onErrorNotice?: (msg: string) => void;
  disabled?: boolean;
}

export function SpeakButton({
  id,
  text,
  language,
  languageName,
  activeSpeechId,
  setActiveSpeechId,
  label,
  stopLabel,
  rate = 0.9,
  cacheKey,
  lessonId,
  variant = 'secondary',
  onPlayed,
  onErrorNotice,
  disabled = false,
}: SpeakButtonProps) {
  const [errorHint, setErrorHint] = useState<string | null>(null);
  const isSpeaking = activeSpeechId === id;

  const handleToggle = () => {
    if (disabled) return;
    setErrorHint(null);
    if (isSpeaking) {
      stopSpeaking();
      setActiveSpeechId(null);
      return;
    }

    onPlayed?.();
    speakText(text, language, {
      rate,
      cacheKey,
      lessonId,
      languageName,
      onStart: () => setActiveSpeechId(id),
      onEnd: () => setActiveSpeechId(null),
      onError: (reason) => {
        setActiveSpeechId(null);
        const msg =
          reason ||
          (language === 'kn'
            ? 'ಈ ಸಾಧನದಲ್ಲಿ ಧ್ವನಿ ಪ್ಲೇಬ್ಯಾಕ್ ಲಭ್ಯವಿಲ್ಲ.'
            : 'Voice playback is unavailable on this device.');
        setErrorHint(msg);
        onErrorNotice?.(msg);
      },
    });
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles =
    variant === 'primary'
      ? isSpeaking
        ? 'min-h-[48px] px-5 py-3 rounded-xl bg-amber-600 text-white hover:bg-amber-700 text-sm sm:text-base'
        : 'min-h-[48px] px-5 py-3 rounded-xl bg-teal-700 text-white hover:bg-teal-800 text-sm sm:text-base'
      : variant === 'compact'
        ? isSpeaking
          ? 'min-h-[44px] px-3.5 py-2 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 text-xs sm:text-sm'
          : 'min-h-[44px] px-3.5 py-2 rounded-xl bg-teal-50 text-teal-900 border border-teal-200 hover:bg-teal-100 text-xs sm:text-sm'
        : isSpeaking
          ? 'min-h-[48px] px-4 py-2.5 rounded-xl bg-amber-50 text-amber-900 border border-amber-300 text-sm sm:text-base'
          : 'min-h-[48px] px-4 py-2.5 rounded-xl bg-white text-teal-900 border border-slate-200 hover:border-teal-300 hover:bg-teal-50 text-sm sm:text-base';

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        disabled={disabled}
        onClick={handleToggle}
        aria-pressed={isSpeaking}
        className={`${baseStyles} ${variantStyles}`}
      >
        {isSpeaking ? (
          <>
            <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            <span>{stopLabel || (language === 'kn' ? 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ' : 'Stop Audio')}</span>
          </>
        ) : (
          <>
            <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>
      {errorHint ? (
        <span className="text-xs text-amber-800">{errorHint}</span>
      ) : null}
    </div>
  );
}
