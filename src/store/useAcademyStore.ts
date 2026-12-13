"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  BOARD_THEMES,
  PIECE_SKINS,
  UI_THEMES,
} from "@/lib/chess/themes";
import {
  BoardThemeId,
  Locale,
  PieceSkinId,
  RecentGameRecord,
  UiThemeId,
} from "@/types/chess";

interface AcademyState {
  locale: Locale;
  uiTheme: UiThemeId;
  xp: number;
  streakDays: number;
  completedLessons: string[];
  completedExercises: Record<string, string[]>;
  solvedPuzzles: string[];
  unlockedAchievements: string[];
  recentGames: RecentGameRecord[];

  boardMode: "3d" | "2d";
  showCoordinates: boolean;
  boardTheme: BoardThemeId;
  pieceSkin: PieceSkinId;

  setLocale: (locale: Locale) => void;
  setUiTheme: (theme: UiThemeId) => void;
  setBoardMode: (mode: "3d" | "2d") => void;
  setShowCoordinates: (show: boolean) => void;
  setBoardTheme: (theme: BoardThemeId) => void;
  setPieceSkin: (skin: PieceSkinId) => void;

  markExerciseDone: (lessonId: string, exerciseId: string) => void;
  completeLesson: (lessonId: string, xpReward: number) => void;
  markPuzzleSolved: (puzzleId: string, xpReward?: number) => void;
  recordGame: (record: RecentGameRecord, xpBonus?: number) => void;
}

export function computeLevelFromXp(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
} {
  const thresholds = [
    { level: 1, xp: 0, title: "Novice Initiate" },
    { level: 2, xp: 150, title: "Board Explorer" },
    { level: 3, xp: 380, title: "Piece Tactician" },
    { level: 4, xp: 700, title: "Club Contender" },
    { level: 5, xp: 1150, title: "Academy Scholar" },
    { level: 6, xp: 1800, title: "Master Strategist" },
  ];

  let current = thresholds[0];
  let next = thresholds[1];
  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i].xp) {
      current = thresholds[i];
      next = thresholds[i + 1] ?? {
        level: thresholds[i].level + 1,
        xp: thresholds[i].xp + 800,
        title: "Grandmaster",
      };
    }
  }
  return {
    level: current.level,
    title: current.title,
    currentLevelXp: xp - current.xp,
    nextLevelXp: next.xp - current.xp,
  };
}

export const useAcademyStore = create<AcademyState>()(
  persist(
    (set, get) => ({
      locale: "en",
      uiTheme: "imperial-gold",
      xp: 60,
      streakDays: 1,
      completedLessons: [],
      completedExercises: {},
      solvedPuzzles: [],
      unlockedAchievements: ["first-step"],
      recentGames: [],

      boardMode: "3d",
      showCoordinates: true,
      boardTheme: "walnut-maple",
      pieceSkin: "tournament-staunton",

      setLocale: (locale) => set({ locale }),
      setUiTheme: (uiTheme) => set({ uiTheme }),
      setBoardMode: (boardMode) => set({ boardMode }),
      setShowCoordinates: (showCoordinates) => set({ showCoordinates }),
      setBoardTheme: (boardTheme) => set({ boardTheme }),
      setPieceSkin: (pieceSkin) => set({ pieceSkin }),

      markExerciseDone: (lessonId, exerciseId) => {
        const prev = get().completedExercises[lessonId] ?? [];
        if (prev.includes(exerciseId)) return;
        set({
          completedExercises: {
            ...get().completedExercises,
            [lessonId]: [...prev, exerciseId],
          },
          xp: get().xp + 15,
        });
      },

      completeLesson: (lessonId, xpReward) => {
        const already = get().completedLessons.includes(lessonId);
        const nextLessons = already
          ? get().completedLessons
          : [...get().completedLessons, lessonId];
        const nextAchievements = new Set(get().unlockedAchievements);

        if (lessonId === "board-basics") nextAchievements.add("board-navigator");
        const pieceLessons = [
          "piece-pawn",
          "piece-rook",
          "piece-knight",
          "piece-bishop",
          "piece-queen",
          "piece-king",
        ];
        if (pieceLessons.every((id) => nextLessons.includes(id))) {
          nextAchievements.add("six-pieces-master");
        }

        set({
          completedLessons: nextLessons,
          xp: already ? get().xp : get().xp + xpReward,
          unlockedAchievements: Array.from(nextAchievements),
        });
      },

      markPuzzleSolved: (puzzleId, xpReward = 45) => {
        if (get().solvedPuzzles.includes(puzzleId)) return;
        const nextSolved = [...get().solvedPuzzles, puzzleId];
        const nextAchievements = new Set(get().unlockedAchievements);
        if (nextSolved.length >= 3) nextAchievements.add("tactical-eye");

        set({
          solvedPuzzles: nextSolved,
          xp: get().xp + xpReward,
          unlockedAchievements: Array.from(nextAchievements),
        });
      },

      recordGame: (record, xpBonus = 40) => {
        const nextAchievements = new Set(get().unlockedAchievements);
        if (record.result === "win") nextAchievements.add("first-victory");

        set({
          recentGames: [record, ...get().recentGames].slice(0, 12),
          xp: get().xp + (record.result === "win" ? xpBonus + 30 : xpBonus),
          unlockedAchievements: Array.from(nextAchievements),
        });
      },
    }),
    {
      name: "chess-academy-3d-v1",
      merge: (persistedState, currentState) => {
        const p = (persistedState as Partial<AcademyState>) ?? {};
        return {
          ...currentState,
          ...p,
          locale: p.locale === "en" || p.locale === "vi" ? p.locale : currentState.locale,
          uiTheme: p.uiTheme && p.uiTheme in UI_THEMES ? p.uiTheme : currentState.uiTheme,
          boardTheme:
            p.boardTheme && p.boardTheme in BOARD_THEMES
              ? p.boardTheme
              : currentState.boardTheme,
          pieceSkin:
            p.pieceSkin && p.pieceSkin in PIECE_SKINS
              ? p.pieceSkin
              : currentState.pieceSkin,
          completedLessons: Array.isArray(p.completedLessons)
            ? p.completedLessons
            : currentState.completedLessons,
          completedExercises:
            p.completedExercises && typeof p.completedExercises === "object"
              ? p.completedExercises
              : currentState.completedExercises,
          solvedPuzzles: Array.isArray(p.solvedPuzzles)
            ? p.solvedPuzzles
            : currentState.solvedPuzzles,
          unlockedAchievements: Array.isArray(p.unlockedAchievements)
            ? p.unlockedAchievements
            : currentState.unlockedAchievements,
          recentGames: Array.isArray(p.recentGames)
            ? p.recentGames
            : currentState.recentGames,
        };
      },
    }
  )
);
