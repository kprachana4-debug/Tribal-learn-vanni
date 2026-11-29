import { useCallback, useEffect, useState } from 'react';
import type { StudentProgress, SubjectId } from '../types/learning';
import { loadProgressFromIdb, saveProgressToIdb } from '../utils/offlineDb';

const STORAGE_KEY = 'triballearn_vaani_progress_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  completedLessonIds: [],
  quizRecords: {},
  lessonQuizRecords: {},
  questionsAsked: 0,
  audioPlayedCount: 0,
};

function loadProgress(): StudentProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      quizRecords:
        parsed.quizRecords && typeof parsed.quizRecords === 'object'
          ? parsed.quizRecords
          : {},
      lessonQuizRecords:
        parsed.lessonQuizRecords && typeof parsed.lessonQuizRecords === 'object'
          ? parsed.lessonQuizRecords
          : {},
      questionsAsked:
        typeof parsed.questionsAsked === 'number' ? parsed.questionsAsked : 0,
      audioPlayedCount:
        typeof parsed.audioPlayedCount === 'number'
          ? parsed.audioPlayedCount
          : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useStudentProgress() {
  const [progress, setProgress] = useState<StudentProgress>(loadProgress);

  // Hydrate from IndexedDB on mount if localStorage was empty or partial
  useEffect(() => {
    let active = true;
    void loadProgressFromIdb().then((idbData) => {
      if (!active || !idbData) return;
      setProgress((prev) => {
        const mergedCompleted = Array.from(
          new Set([
            ...prev.completedLessonIds,
            ...(Array.isArray(idbData.completedLessonIds)
              ? idbData.completedLessonIds
              : []),
          ])
        );
        const mergedQuizRecords = {
          ...(idbData.quizRecords || {}),
          ...prev.quizRecords,
        };
        const mergedLessonQuizRecords = {
          ...(idbData.lessonQuizRecords || {}),
          ...prev.lessonQuizRecords,
        };
        const merged: StudentProgress = {
          completedLessonIds: mergedCompleted,
          quizRecords: mergedQuizRecords,
          lessonQuizRecords: mergedLessonQuizRecords,
          questionsAsked: Math.max(
            prev.questionsAsked,
            typeof idbData.questionsAsked === 'number'
              ? idbData.questionsAsked
              : 0
          ),
          audioPlayedCount: Math.max(
            prev.audioPlayedCount,
            typeof idbData.audioPlayedCount === 'number'
              ? idbData.audioPlayedCount
              : 0
          ),
        };
        return merged;
      });
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
    void saveProgressToIdb(progress);
  }, [progress]);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  }, []);

  const recordQuizScore = useCallback(
    (subjectKey: SubjectId | 'all', score: number, totalQuestions: number) => {
      setProgress((prev) => {
        const existing = prev.quizRecords[subjectKey];
        const prevBestRatio = existing
          ? existing.bestScore / Math.max(1, existing.totalQuestions)
          : -1;
        const newRatio = score / Math.max(1, totalQuestions);

        return {
          ...prev,
          quizRecords: {
            ...prev.quizRecords,
            [subjectKey]: {
              bestScore:
                newRatio >= prevBestRatio
                  ? score
                  : existing?.bestScore ?? score,
              totalQuestions:
                newRatio >= prevBestRatio
                  ? totalQuestions
                  : existing?.totalQuestions ?? totalQuestions,
              lastScore: score,
              attempts: (existing?.attempts ?? 0) + 1,
            },
          },
        };
      });
    },
    []
  );

  const recordLessonQuizScore = useCallback(
    (lessonId: string, score: number, totalQuestions: number) => {
      setProgress((prev) => {
        const existing = prev.lessonQuizRecords[lessonId];
        const prevBestRatio = existing
          ? existing.bestScore / Math.max(1, existing.totalQuestions)
          : -1;
        const newRatio = score / Math.max(1, totalQuestions);

        return {
          ...prev,
          lessonQuizRecords: {
            ...prev.lessonQuizRecords,
            [lessonId]: {
              bestScore:
                newRatio >= prevBestRatio
                  ? score
                  : existing?.bestScore ?? score,
              totalQuestions:
                newRatio >= prevBestRatio
                  ? totalQuestions
                  : existing?.totalQuestions ?? totalQuestions,
              lastScore: score,
              attempts: (existing?.attempts ?? 0) + 1,
            },
          },
        };
      });
    },
    []
  );

  const incrementQuestionsAsked = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      questionsAsked: prev.questionsAsked + 1,
    }));
  }, []);

  const incrementAudioPlayed = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      audioPlayedCount: prev.audioPlayedCount + 1,
    }));
  }, []);

  return {
    progress,
    toggleLessonComplete,
    recordQuizScore,
    recordLessonQuizScore,
    incrementQuestionsAsked,
    incrementAudioPlayed,
  };
}
