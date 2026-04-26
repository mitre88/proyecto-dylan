"use client";

import { useCallback, useEffect, useState } from "react";
import type { ProgressState } from "@/types";

const STORAGE_KEY = "proyecto-dylan-progress-v1";

const DEFAULT_STATE: ProgressState = {
  xp: 0,
  completedLessons: [],
  completedChallenges: [],
  earnedGems: [],
  avatar: { color: "#5DBB46", name: "Dylan" },
};

function readStorage(): ProgressState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      avatar: { ...DEFAULT_STATE.avatar, ...(parsed.avatar ?? {}) },
      completedLessons: parsed.completedLessons ?? [],
      completedChallenges: parsed.completedChallenges ?? [],
      earnedGems: parsed.earnedGems ?? [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function writeStorage(state: ProgressState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage(state);
  }, [state, hydrated]);

  const addXP = useCallback((amount: number) => {
    setState((s) => ({ ...s, xp: s.xp + amount }));
  }, []);

  const completeLesson = useCallback(
    (id: string, xp: number = 25) => {
      setState((s) => {
        if (s.completedLessons.includes(id)) return s;
        return {
          ...s,
          xp: s.xp + xp,
          completedLessons: [...s.completedLessons, id],
        };
      });
    },
    [],
  );

  const completeChallenge = useCallback(
    (id: string, xp: number) => {
      setState((s) => {
        if (s.completedChallenges.includes(id)) return s;
        return {
          ...s,
          xp: s.xp + xp,
          completedChallenges: [...s.completedChallenges, id],
        };
      });
    },
    [],
  );

  const earnGem = useCallback((gemId: string) => {
    setState((s) => {
      if (s.earnedGems.includes(gemId)) return s;
      return { ...s, earnedGems: [...s.earnedGems, gemId] };
    });
  }, []);

  const setAvatar = useCallback((avatar: Partial<ProgressState["avatar"]>) => {
    setState((s) => ({ ...s, avatar: { ...s.avatar, ...avatar } }));
  }, []);

  const setLastVisited = useCallback(
    (last: NonNullable<ProgressState["lastVisited"]>) => {
      setState((s) => ({ ...s, lastVisited: last }));
    },
    [],
  );

  const reset = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const isLessonDone = useCallback(
    (id: string) => state.completedLessons.includes(id),
    [state.completedLessons],
  );

  const isChallengeDone = useCallback(
    (id: string) => state.completedChallenges.includes(id),
    [state.completedChallenges],
  );

  const hasGem = useCallback(
    (id: string) => state.earnedGems.includes(id),
    [state.earnedGems],
  );

  return {
    state,
    hydrated,
    addXP,
    completeLesson,
    completeChallenge,
    earnGem,
    setAvatar,
    setLastVisited,
    reset,
    isLessonDone,
    isChallengeDone,
    hasGem,
  };
}
