"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Award, Check, Flame, Palette, Swords, Trophy } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ChessStage } from "@/components/chess/ChessStage";
import { BOARD_THEMES, PIECE_SKINS } from "@/lib/chess/themes";
import { fenToBoardMap } from "@/lib/chess/sandboxRules";
import { getT } from "@/lib/i18n/translations";
import { computeLevelFromXp, useAcademyStore } from "@/store/useAcademyStore";
import { BoardThemeId, PieceSkinId } from "@/types/chess";

export default function DashboardPage() {
  const {
    locale,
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
    <div className="min-h-screen bg-[#151719] text-[#F2EBDD]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-[#C6A56B]">
              {t.dashboard.eyebrow}
            </div>
            <h1 className="font-serif text-4xl font-semibold text-[#F2EBDD]">
              {levelInfo.title} · {t.home.levelPrefix} {levelInfo.level}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/learn"
              className="rounded-[5px] bg-[#C6A56B] px-4 py-2 text-sm font-semibold text-[#151719]"
            >
              {t.dashboard.continueAcademy}
            </Link>
            <Link
              href="/play"
              className="rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-4 py-2 text-sm font-medium text-[#F2EBDD]"
            >
              {t.dashboard.playStockfish}
            </Link>
          </div>
        </div>

        {/* Top Stats Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="academy-panel p-4">
            <div className="text-xs text-[#A7A298]">{t.dashboard.estElo}</div>
            <div className="mt-1 font-mono text-2xl font-semibold text-[#C6A56B]">
              {estimatedElo}
            </div>
            <div className="mt-1 text-xs text-[#A7A298]">
              {t.dashboard.eloSub}
            </div>
          </div>
          <div className="academy-panel p-4">
            <div className="text-xs text-[#A7A298]">
              {t.dashboard.lessonsDone}
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold text-[#F2EBDD]">
              {completedLessons.length} / 8
            </div>
            <div className="mt-1 text-xs text-[#8EAA83]">
              {t.dashboard.coreCurriculum}
            </div>
          </div>
          <div className="academy-panel p-4">
            <div className="text-xs text-[#A7A298]">
              {t.dashboard.puzzlesSolved}
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold text-[#F2EBDD]">
              {solvedPuzzles.length}
            </div>
            <div className="mt-1 text-xs text-[#A7A298]">
              {t.dashboard.tacticalRoom}
            </div>
          </div>
          <div className="academy-panel p-4">
            <div className="text-xs text-[#A7A298]">
              {t.dashboard.streakRecord}
            </div>
            <div className="mt-1 flex items-center gap-2 font-mono text-2xl font-semibold text-[#8EAA83]">
              <Flame className="h-5 w-5" />
              {streakDays}d
            </div>
            <div className="mt-1 font-mono text-xs text-[#A7A298]">
              {wins}W · {draws}D · {losses}L
            </div>
          </div>
        </div>

        {/* XP Progress */}
        <div className="mt-6 academy-panel p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-[#F2EBDD]">
              {t.dashboard.xpProgress} ({xp} {t.dashboard.totalXp})
            </span>
            <span className="font-mono text-xs text-[#C6A56B]">
              {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp}{" "}
              {t.dashboard.toLevel} {levelInfo.level + 1}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#151719]">
            <div
              className="h-full bg-[#C6A56B] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* 3D Workshop */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="academy-panel p-5">
              <div className="mb-4 flex items-center gap-2">
                <Palette className="h-4 w-4 text-[#C6A56B]" />
                <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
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
                          ? "border-[#C6A56B] bg-[#282C2F]"
                          : "border-[#F2EBDD]/10 bg-[#1B1E21] hover:border-[#F2EBDD]/25"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 overflow-hidden rounded-[3px] border border-[#F2EBDD]/20">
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
                          <div className="text-sm font-semibold text-[#F2EBDD]">
                            {theme.name}
                          </div>
                          <div className="text-xs text-[#A7A298]">
                            {theme.description}
                          </div>
                        </div>
                      </div>
                      {active && (
                        <Check className="h-4 w-4 shrink-0 text-[#C6A56B]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="academy-panel p-5">
              <div className="mb-4 flex items-center gap-2">
                <Trophy className="h-4 w-4 text-[#C6A56B]" />
                <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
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
                          ? "border-[#C6A56B] bg-[#282C2F]"
                          : "border-[#F2EBDD]/10 bg-[#1B1E21] hover:border-[#F2EBDD]/25"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 overflow-hidden rounded-full border border-[#F2EBDD]/20">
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
                          <div className="text-sm font-semibold text-[#F2EBDD]">
                            {s.name}
                          </div>
                          <div className="text-xs text-[#A7A298]">
                            {s.description}
                          </div>
                        </div>
                      </div>
                      {active && (
                        <Check className="h-4 w-4 shrink-0 text-[#C6A56B]" />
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
            <Award className="h-4 w-4 text-[#C6A56B]" />
            <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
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
                      ? "border-[#C6A56B]/40 bg-[#282C2F]"
                      : "border-[#F2EBDD]/10 bg-[#1B1E21] opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-semibold text-[#F2EBDD]">
                      {ach.title}
                    </span>
                    {unlocked ? (
                      <span className="rounded-[4px] bg-[#8EAA83]/20 px-2 py-0.5 text-[11px] font-medium text-[#8EAA83]">
                        {t.dashboard.unlocked}
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#A7A298]">
                        {t.dashboard.locked}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#A7A298]">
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
            <Swords className="h-4 w-4 text-[#8EAA83]" />
            <h2 className="font-serif text-xl font-semibold text-[#F2EBDD]">
              {t.dashboard.missions}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-[5px] border border-[#F2EBDD]/10 bg-[#1B1E21] p-3.5 text-sm">
              <div className="font-medium text-[#F2EBDD]">
                {locale === "vi"
                  ? "Hoàn thành 1 bài học quân cờ"
                  : "Complete a Piece Lesson"}
              </div>
              <div className="mt-1 text-xs text-[#A7A298]">
                +100 XP ·{" "}
                {completedLessons.length > 0
                  ? t.academy.completed
                  : "0/1"}
              </div>
            </div>
            <div className="rounded-[5px] border border-[#F2EBDD]/10 bg-[#1B1E21] p-3.5 text-sm">
              <div className="font-medium text-[#F2EBDD]">
                {locale === "vi"
                  ? "Giải 2 thế cờ chiến thuật"
                  : "Solve 2 Tactical Puzzles"}
              </div>
              <div className="mt-1 text-xs text-[#A7A298]">
                +90 XP · {Math.min(2, solvedPuzzles.length)}/2
              </div>
            </div>
            <div className="rounded-[5px] border border-[#F2EBDD]/10 bg-[#1B1E21] p-3.5 text-sm">
              <div className="font-medium text-[#F2EBDD]">
                {locale === "vi"
                  ? "Đấu trọn 1 ván với Stockfish"
                  : "Finish a Match vs Stockfish"}
              </div>
              <div className="mt-1 text-xs text-[#A7A298]">
                +70 XP · {recentGames.length > 0 ? t.academy.completed : "0/1"}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
