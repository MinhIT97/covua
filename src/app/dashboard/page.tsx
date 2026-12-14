"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Award, Check, Flame, Palette, Sparkles, Swords, Trophy } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ChessStage } from "@/components/chess/ChessStage";
import {
  BOARD_THEMES,
  PIECE_SKINS,
  UI_THEMES,
  getUiThemeLabel,
} from "@/lib/chess/themes";
import { fenToBoardMap } from "@/lib/chess/sandboxRules";
import { getT } from "@/lib/i18n/translations";
import { computeLevelFromXp, useAcademyStore } from "@/store/useAcademyStore";
import { BoardThemeId, PieceSkinId, UiThemeId } from "@/types/chess";

export default function DashboardPage() {
  const {
    locale,
    uiTheme,
    setUiTheme,
    xp,
    streakDays,
    completedLessons,
    solvedPuzzles,
    unlockedAchievements,
    recentGames,
    boardTheme,
    setBoardTheme,
    pieceSkin,
    setPieceSkin,
  } = useAcademyStore();
  const t = getT(locale);

  const levelInfo = computeLevelFromXp(xp);
  const progressPct = Math.min(
    100,
    Math.round(
      (levelInfo.currentLevelXp / Math.max(1, levelInfo.nextLevelXp)) * 100
    )
  );

  const previewBoard = useMemo(
    () =>
      fenToBoardMap(
        "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R"
      ),
    []
  );

  const wins = recentGames.filter((g) => g.result === "win").length;
  const draws = recentGames.filter((g) => g.result === "draw").length;
  const losses = recentGames.filter((g) => g.result === "loss").length;
  const estimatedElo =
    800 + completedLessons.length * 45 + solvedPuzzles.length * 30 + wins * 25;

  const achievementsList =
    locale === "vi"
      ? [
          {
            id: "first-step",
            title: "Bước Đầu Tiên",
            description: "Gia nhập Chess Academy 3D và bắt đầu hành trình.",
          },
          {
            id: "board-navigator",
            title: "Hoa Tiêu Bàn Cờ",
            description: "Hoàn thành Cấp độ 1: Cách hoạt động của bàn cờ.",
          },
          {
            id: "six-pieces-master",
            title: "Bậc Thầy 6 Quân",
            description: "Hoàn thành đủ 6 bài học di chuyển quân cờ.",
          },
          {
            id: "tactical-eye",
            title: "Đôi Mắt Chiến Thuật",
            description: "Giải ít nhất 3 thế cờ trong Phòng Luyện Tập.",
          },
          {
            id: "first-victory",
            title: "Chiến Thắng Đầu Tay",
            description: "Thắng trọn vẹn một ván đấu trước Stockfish AI.",
          },
        ]
      : [
          {
            id: "first-step",
            title: "First Step",
            description: "Joined Chess Academy 3D and began your journey.",
          },
          {
            id: "board-navigator",
            title: "Board Navigator",
            description:
              "Completed Level 1: Learn How the Chessboard Works.",
          },
          {
            id: "six-pieces-master",
            title: "Six Pieces Master",
            description: "Completed all six individual piece movement lessons.",
          },
          {
            id: "tactical-eye",
            title: "Tactical Eye",
            description:
              "Solved at least 3 verified tactical puzzles in the Training Room.",
          },
          {
            id: "first-victory",
            title: "First Victory",
            description: "Won a complete chess game against Stockfish AI.",
          },
        ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-gold">
              {t.dashboard.eyebrow}
            </div>
            <h1 className="font-serif text-4xl font-semibold text-foreground">
              {levelInfo.title} · {t.home.levelPrefix} {levelInfo.level}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/learn"
              className="rounded-[5px] bg-gold px-4 py-2 text-sm font-semibold text-gold-contrast"
            >
              {t.dashboard.continueAcademy}
            </Link>
            <Link
              href="/play"
              className="rounded-[5px] border border-foreground/15 bg-surface px-4 py-2 text-sm font-medium text-foreground"
            >
              {t.dashboard.playStockfish}
            </Link>
          </div>
        </div>

        {/* Top Stats Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="academy-panel p-4">
            <div className="text-xs text-muted">{t.dashboard.estElo}</div>
            <div className="mt-1 font-mono text-2xl font-semibold text-gold">
              {estimatedElo}
            </div>
            <div className="mt-1 text-xs text-muted">
              {t.dashboard.eloSub}
            </div>
          </div>
          <div className="academy-panel p-4">
            <div className="text-xs text-muted">
              {t.dashboard.lessonsDone}
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold text-foreground">
              {completedLessons.length} / 8
            </div>
            <div className="mt-1 text-xs text-sage">
              {t.dashboard.coreCurriculum}
            </div>
          </div>
          <div className="academy-panel p-4">
            <div className="text-xs text-muted">
              {t.dashboard.puzzlesSolved}
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold text-foreground">
              {solvedPuzzles.length}
            </div>
            <div className="mt-1 text-xs text-muted">
              {t.dashboard.tacticalRoom}
            </div>
          </div>
          <div className="academy-panel p-4">
            <div className="text-xs text-muted">
              {t.dashboard.streakRecord}
            </div>
            <div className="mt-1 flex items-center gap-2 font-mono text-2xl font-semibold text-sage">
              <Flame className="h-5 w-5" />
              {streakDays}d
            </div>
            <div className="mt-1 font-mono text-xs text-muted">
              {wins}W · {draws}D · {losses}L
            </div>
          </div>
        </div>

        {/* XP Progress */}
        <div className="mt-6 academy-panel p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">
              {t.dashboard.xpProgress} ({xp} {t.dashboard.totalXp})
            </span>
            <span className="font-mono text-xs text-gold">
              {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp}{" "}
              {t.dashboard.toLevel} {levelInfo.level + 1}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-background">
            <div
              className="h-full bg-gold transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* 3D Workshop */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="academy-panel p-5">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold" />
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  {locale === "vi" ? "Tông Màu Giao Diện" : "UI Color Themes"}
                </h2>
              </div>
              <div className="space-y-2.5">
                {(Object.keys(UI_THEMES) as UiThemeId[]).map((id) => {
                  const preset = UI_THEMES[id];
                  const active = uiTheme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setUiTheme(id);
                        setBoardTheme(preset.recommendedBoard);
                        setPieceSkin(preset.recommendedPiece);
                      }}
                      className={`flex w-full items-center justify-between rounded-[5px] border p-3 text-left transition ${
                        active
                          ? "border-gold bg-elevated"
                          : "border-foreground/10 bg-inset hover:border-foreground/25"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-10 shrink-0 overflow-hidden rounded-[3px] border border-foreground/20">
                          <span
                            className="h-full w-1/3"
                            style={{ backgroundColor: preset.bgPrimary }}
                          />
                          <span
                            className="h-full w-1/3"
                            style={{ backgroundColor: preset.bgSurface }}
                          />
                          <span
                            className="h-full w-1/3"
                            style={{ backgroundColor: preset.accentGold }}
                          />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-foreground">
                            {getUiThemeLabel(preset, locale)}
                          </div>
                          <div className="text-xs text-muted">
                            {locale === "vi"
                              ? preset.descriptionVi
                              : preset.description}
                          </div>
                        </div>
                      </div>
                      {active && (
                        <Check className="h-4 w-4 shrink-0 text-gold" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="academy-panel p-5">
              <div className="mb-4 flex items-center gap-2">
                <Palette className="h-4 w-4 text-gold" />
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  {t.dashboard.boardWoods}
                </h2>
              </div>
              <div className="space-y-2.5">
                {(Object.keys(BOARD_THEMES) as BoardThemeId[]).map((id) => {
                  const theme = BOARD_THEMES[id];
                  const active = boardTheme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setBoardTheme(id)}
                      className={`flex w-full items-center justify-between rounded-[5px] border p-3 text-left transition ${
                        active
                          ? "border-gold bg-elevated"
                          : "border-foreground/10 bg-inset hover:border-foreground/25"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 overflow-hidden rounded-[3px] border border-foreground/20">
                          <span
                            className="h-full w-1/2"
                            style={{ backgroundColor: theme.lightSquare }}
                          />
                          <span
                            className="h-full w-1/2"
                            style={{ backgroundColor: theme.darkSquare }}
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <span>
                              {locale === "vi"
                                ? theme.nameVi ?? theme.name
                                : theme.name}
                            </span>
                            {theme.isSculptedModel && (
                              <span className="rounded bg-gold/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-gold">
                                3D MODEL
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-muted">
                            {locale === "vi"
                              ? theme.descriptionVi ?? theme.description
                              : theme.description}
                          </div>
                        </div>
                      </div>
                      {active && (
                        <Check className="h-4 w-4 shrink-0 text-gold" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="academy-panel p-5">
              <div className="mb-4 flex items-center gap-2">
                <Trophy className="h-4 w-4 text-gold" />
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  {t.dashboard.pieceFinishes}
                </h2>
              </div>
              <div className="space-y-2.5">
                {(Object.keys(PIECE_SKINS) as PieceSkinId[]).map((id) => {
                  const s = PIECE_SKINS[id];
                  const active = pieceSkin === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPieceSkin(id)}
                      className={`flex w-full items-center justify-between rounded-[5px] border p-3 text-left transition ${
                        active
                          ? "border-gold bg-elevated"
                          : "border-foreground/10 bg-inset hover:border-foreground/25"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 overflow-hidden rounded-full border border-foreground/20">
                          <span
                            className="h-full w-1/2"
                            style={{ backgroundColor: s.whiteColor }}
                          />
                          <span
                            className="h-full w-1/2"
                            style={{ backgroundColor: s.blackColor }}
                          />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-foreground">
                            {locale === "vi" ? s.nameVi : s.name}
                          </div>
                          <div className="text-xs text-muted">
                            {locale === "vi" ? s.descriptionVi : s.description}
                          </div>
                        </div>
                      </div>
                      {active && (
                        <Check className="h-4 w-4 shrink-0 text-gold" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ChessStage
              board={previewBoard}
              interactive={false}
              heightClass="h-[460px] lg:h-[560px]"
              caption={t.dashboard.workshopCaption}
            />
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-8 academy-panel p-5">
          <div className="mb-4 flex items-center gap-2">
            <Award className="h-4 w-4 text-gold" />
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              {t.dashboard.achievements}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {achievementsList.map((ach) => {
              const unlocked = unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`rounded-[5px] border p-4 ${
                    unlocked
                      ? "border-gold/40 bg-elevated"
                      : "border-foreground/10 bg-inset opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-semibold text-foreground">
                      {ach.title}
                    </span>
                    {unlocked ? (
                      <span className="rounded-[4px] bg-sage/20 px-2 py-0.5 text-[11px] font-medium text-sage">
                        {t.dashboard.unlocked}
                      </span>
                    ) : (
                      <span className="text-[11px] text-muted">
                        {t.dashboard.locked}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {ach.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Missions */}
        <div className="mt-6 academy-panel p-5">
          <div className="mb-3 flex items-center gap-2">
            <Swords className="h-4 w-4 text-sage" />
            <h2 className="font-serif text-xl font-semibold text-foreground">
              {t.dashboard.missions}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-[5px] border border-foreground/10 bg-inset p-3.5 text-sm">
              <div className="font-medium text-foreground">
                {locale === "vi"
                  ? "Hoàn thành 1 bài học quân cờ"
                  : "Complete a Piece Lesson"}
              </div>
              <div className="mt-1 text-xs text-muted">
                +100 XP ·{" "}
                {completedLessons.length > 0
                  ? t.academy.completed
                  : "0/1"}
              </div>
            </div>
            <div className="rounded-[5px] border border-foreground/10 bg-inset p-3.5 text-sm">
              <div className="font-medium text-foreground">
                {locale === "vi"
                  ? "Giải 2 thế cờ chiến thuật"
                  : "Solve 2 Tactical Puzzles"}
              </div>
              <div className="mt-1 text-xs text-muted">
                +90 XP · {Math.min(2, solvedPuzzles.length)}/2
              </div>
            </div>
            <div className="rounded-[5px] border border-foreground/10 bg-inset p-3.5 text-sm">
              <div className="font-medium text-foreground">
                {locale === "vi"
                  ? "Đấu trọn 1 ván với Stockfish"
                  : "Finish a Match vs Stockfish"}
              </div>
              <div className="mt-1 text-xs text-muted">
                +70 XP · {recentGames.length > 0 ? t.academy.completed : "0/1"}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
