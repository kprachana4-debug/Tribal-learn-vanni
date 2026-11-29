import { useCallback, useEffect, useState } from 'react';
import type { Language } from '../types/learning';
import {
  downloadLessonsForOffline,
  ensureOfflineSeeded,
  getOfflinePackMeta,
  getStoredOfflineMetaSync,
  type DownloadProgressState,
  type OfflinePackMeta,
} from '../utils/offlineDb';

export function useOfflinePack() {
  const [packMeta, setPackMeta] = useState<OfflinePackMeta>(
    getStoredOfflineMetaSync
  );
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] =
    useState<DownloadProgressState | null>(null);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void ensureOfflineSeeded().then(async () => {
      const meta = await getOfflinePackMeta();
      if (active) setPackMeta(meta);
    });

    const handleUpdated = (evt: Event) => {
      const customEvt = evt as CustomEvent<OfflinePackMeta>;
      if (customEvt.detail && active) {
        setPackMeta(customEvt.detail);
      }
    };

    window.addEventListener('vaani-offline-pack-updated', handleUpdated);
    return () => {
      active = false;
      window.removeEventListener('vaani-offline-pack-updated', handleUpdated);
    };
  }, []);

  const downloadLessons = useCallback(
    async (language: Language, selectedLanguageCode?: string) => {
      setIsDownloading(true);
      setDownloadFeedback(null);
      setDownloadProgress({
        percent: 5,
        stage: 'fetching',
        detail:
          language === 'kn'
            ? 'ಆಫ್‌ಲೈನ್ ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ...'
            : 'Starting offline download...',
      });
      try {
        const res = await downloadLessonsForOffline({
          selectedLanguageCode,
          uiLang: language,
          onProgress: (prog) => setDownloadProgress(prog),
        });
        setPackMeta(res.meta);
        if (selectedLanguageCode === 'gon') {
          setDownloadFeedback(
            `${res.meta.lessonCount} path aani ${res.meta.quizCount} quiz offline kiye device te bachai ata.`
          );
        } else {
          setDownloadFeedback(
            language === 'kn'
              ? `${res.meta.lessonCount} ಪಾಠಗಳು ಮತ್ತು ${res.meta.quizCount} ರಸಪ್ರಶ್ನೆಗಳು ಆಫ್‌ಲೈನ್‌ಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ.`
              : `Saved ${res.meta.lessonCount} lessons, ${res.meta.quizCount} quizzes, and offline Q&A to this device.`
          );
        }
        return true;
      } catch {
        if (selectedLanguageCode === 'gon') {
          setDownloadFeedback(
            'Offline bachaye te badha varta. Phir te kosis kima.'
          );
        } else {
          setDownloadFeedback(
            language === 'kn'
              ? 'ಆಫ್‌ಲೈನ್ ಉಳಿಸುವಲ್ಲಿ ದೋಷ ಉಂಟಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
              : 'Could not complete offline save on this browser. Please try again.'
          );
        }
        return false;
      } finally {
        setIsDownloading(false);
        window.setTimeout(() => {
          setDownloadProgress(null);
        }, 1200);
      }
    },
    []
  );

  return {
    packMeta,
    isDownloading,
    downloadProgress,
    downloadFeedback,
    downloadLessons,
  };
}
