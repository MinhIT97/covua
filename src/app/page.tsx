"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  Flame,
  Globe,
  Sparkles,
  Swords,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroChessBoard } from "@/components/home/HeroChessBoard";
import { getCurriculumLevels, getLocalizedLesson } from "@/data/curriculum.vi";
import { getLocalizedPuzzles, translatePuzzleCategory } from "@/data/puzzles.vi";
import { getT } from "@/lib/i18n/translations";
import { useAcademyStore } from "@/store/useAcademyStore";

const POPULAR_IDS = [
  "board-basics",
  "piece-knight",
  "piece-pawn",
  "rules-special",
];

export default function HomePage() {
  const {
    locale,
    completedLessons,
    xp,
    streakDays,
    recentGames,
    unlockedAchievements,
  } = useAcademyStore();

  const t = getT(locale);
  const levels = getCurriculumLevels(locale);
  const dailyPuzzle = getLocalizedPuzzles(locale)[0];

  const playableOrder = [
    "board-basics",
    "piece-pawn",
    "piece-rook",
    "piece-knight",
    "piece-bishop",
    "piece-queen",
    "piece-king",
    "rules-special",
  ];
  const nextLessonId =
    playableOrder.find((id) => !completedLessons.includes(id)) ?? "board-basics";
  const nextLesson = getLocalizedLesson(nextLessonId, locale)!;

  const achievementsMeta =
    locale === "vi"
      ? [
          {
            id: "first-step",
            name: "Bước Đầu Tiên",
            desc: "Gia nhập Chess Academy 3D",
          },
          {
            id: "board-navigator",
            name: "Hoa Tiêu Bàn Cờ",
            desc: "Hoàn thành bài Cơ bản bàn cờ",
          },
          {
            id: "six-pieces-master",
            name: "Bậc Thầy 6 Quân",
            desc: "Hoàn thành toàn bộ 6 bài quân cờ",
          },
          {
            id: "first-victory",
            name: "Chiến Thắng Đầu Tay",
            desc: "Đánh bại Stockfish AI",
          },
        ]
      : [
          {
            id: "first-step",
            name: "First Step",
            desc: "Entered Chess Academy 3D",
          },
          {
            id: "board-navigator",
            name: "Board Navigator",
            desc: "Completed Chessboard Basics",
          },
          {
            id: "six-pieces-master",
            name: "Six Pieces Master",
            desc: "Mastered all 6 chess pieces",
          },
          {
            id: "first-victory",
            name: "First Victory",
            desc: "Defeated Stockfish AI",
          },
        ];

  return (
    <div className="min-h-screen bg-[#151719] text-[#F2EBDD]">
      <Navbar />

      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:py-12">
        {/* HERO — CHESS WORLD */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-[4px] border border-[#C6A56B]/30 bg-[#202426] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[#C6A56B]">
              <span>{t.home.badge}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#F2EBDD] sm:text-5xl xl:text-6xl">
                {t.home.heroTitleStart}{" "}
                <span className="text-[#C6A56B]">{t.home.heroTitleGold}</span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#A7A298] sm:text-lg">
                {t.home.heroDesc}
              </p>
            </div>

            {/* 4 Primary Actions */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                href={`/learn/${nextLessonId}`}
                className="inline-flex items-center justify-between rounded-[6px] bg-[#C6A56B] px-5 py-3.5 text-sm font-semibold text-[#151719] transition hover:bg-[#d3b47d]"
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  {t.home.ctaStartLearning}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/play"
                className="inline-flex items-center justify-between rounded-[6px] border border-[#F2EBDD]/15 bg-[#202426] px-5 py-3.5 text-sm font-semibold text-[#F2EBDD] transition hover:border-[#C6A56B]/50 hover:bg-[#282C2F]"
              >
                <span className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#C6A56B]" />
                  {t.home.ctaPlayAi}
                </span>
                <ArrowRight className="h-4 w-4 text-[#A7A298]" />
              </Link>

              <Link
                href="/multiplayer"
                className="inline-flex items-center justify-between rounded-[6px] border border-[#F2EBDD]/10 bg-[#202426] px-5 py-3 text-sm font-medium text-[#F2EBDD] transition hover:border-[#F2EBDD]/25 hover:bg-[#282C2F]"
              >
                <span className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#8EAA83]" />
                  {t.home.ctaPlayOnline}
                </span>
                <ArrowRight className="h-4 w-4 text-[#A7A298]" />
              </Link>

              <Link
                href="/learn"
                className="inline-flex items-center justify-between rounded-[6px] border border-[#F2EBDD]/10 bg-[#202426] px-5 py-3 text-sm font-medium text-[#F2EBDD] transition hover:border-[#F2EBDD]/25 hover:bg-[#282C2F]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#B58B62]" />
                  {t.home.ctaExplore}
                </span>
                <ArrowRight className="h-4 w-4 text-[#A7A298]" />
              </Link>
            </div>

            {/* Quick Stats Strip */}
            <div className="grid grid-cols-3 gap-3 border-t border-[#F2EBDD]/10 pt-5">
              <div>
                <div className="font-mono text-xl font-semibold text-[#F2EBDD]">
                  {completedLessons.length}/8
                </div>
                <div className="text-xs text-[#A7A298]">{t.home.statModules}</div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-[#C6A56B]">
                  {xp} XP
                </div>
                <div className="text-xs text-[#A7A298]">{t.home.statXp}</div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-mono text-xl font-semibold text-[#8EAA83]">
                  <Flame className="h-4 w-4" />
                  {streakDays}d
                </div>
                <div className="text-xs text-[#A7A298]">{t.home.statStreak}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HeroChessBoard />
          </div>
        </section>

        {/* CONTINUE LEARNING */}
        <section className="mt-12 academy-panel p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#C6A56B]">
                {t.home.continueLabel} · {nextLesson.levelTitle}
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
                {nextLesson.title}
              </h2>
              <p className="text-sm text-[#A7A298]">{nextLesson.subtitle}</p>
            </div>
            <Link
              href={`/learn/${nextLesson.id}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-[6px] bg-[#8EAA83] px-5 py-3 text-sm font-semibold text-[#151719] transition hover:bg-[#9db993]"
            >
              {t.home.resumeLesson}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* LEARNING JOURNEY (Levels 1-6) */}
        <section className="mt-14">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.14em] text-[#A7A298]">
                {t.home.journeyEyebrow}
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#F2EBDD]">
                {t.home.journeyTitle}
              </h2>
            </div>
            <Link
              href="/learn"
              className="text-sm font-medium text-[#C6A56B] hover:underline"
            >
              {t.home.openCurriculum}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {levels.map((lvl) => {
              const playableCount = lvl.lessons.filter((l) => l.playable).length;
              const doneCount = lvl.lessons.filter((l) =>
                completedLessons.includes(l.id)
              ).length;
              return (
                <div
                  key={lvl.level}
                  className="academy-panel flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#C6A56B]">
                        {t.home.levelPrefix} 0{lvl.level}
                      </span>
                      <span className="font-mono text-xs text-[#A7A298]">
                        {doneCount}/{lvl.lessons.length} {t.home.doneLabel}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#F2EBDD]">
                      {lvl.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A7A298]">
                      {lvl.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F2EBDD]/10 pt-3">
                    <span className="text-xs text-[#A7A298]">
                      {playableCount > 0
                        ? `${playableCount} ${t.home.interactiveModules}`
                        : t.home.phase2Label}
                    </span>
                    {playableCount > 0 ? (
                      <Link
                        href={`/learn/${lvl.lessons[0].id}`}
                        className="text-xs font-semibold text-[#C6A56B] hover:underline"
                      >
                        {t.home.enterLevel}
                      </Link>
                    ) : (
                      <Link
                        href="/learn"
                        className="text-xs text-[#A7A298] hover:text-[#F2EBDD]"
                      >
                        {t.home.previewLabel}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* POPULAR LESSONS + DAILY CHALLENGE */}
        <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="mb-4 font-serif text-2xl font-semibold text-[#F2EBDD]">
              {t.home.popularTitle}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {POPULAR_IDS.map((id) => {
                const lesson = getLocalizedLesson(id, locale)!;
                const isDone = completedLessons.includes(id);
                return (
                  <Link
                    key={id}
                    href={`/learn/${id}`}
                    className="academy-panel flex flex-col justify-between p-4 transition hover:border-[#C6A56B]/45"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#A7A298]">
                        <span>{lesson.levelTitle.split("—")[0]}</span>
                        {isDone ? (
                          <span className="inline-flex items-center gap-1 text-[#8EAA83]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {t.home.completedBadge}
                          </span>
                        ) : (
                          <span className="font-mono text-[#C6A56B]">
                            +{lesson.xpReward} XP
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-[#F2EBDD]">
                        {lesson.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A7A298]">
                        {lesson.subtitle}
                      </p>
                    </div>
                    <div className="mt-4 text-xs font-medium text-[#C6A56B]">
                      {t.home.practice3d}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
              {t.home.dailyTitle}
            </h2>
            <div className="academy-panel flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#282C2F] px-2.5 py-1 text-xs font-medium text-[#C6A56B]">
                    <Swords className="h-3.5 w-3.5" />
                    {translatePuzzleCategory(dailyPuzzle.category, locale)}
                  </span>
                  <span className="font-mono text-xs text-[#A7A298]">
                    {t.home.ratingLabel} {dailyPuzzle.rating}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F2EBDD]">
                  {dailyPuzzle.title}
                </h3>
                <p className="mt-2 text-sm text-[#A7A298]">
                  {dailyPuzzle.description}
                </p>
              </div>
              <Link
                href="/train"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#C6A56B]/40 bg-[#282C2F] px-4 py-3 text-sm font-semibold text-[#C6A56B] transition hover:bg-[#C6A56B] hover:text-[#151719]"
              >
                {t.home.solveTraining}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS & RECENT GAMES */}
        <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="academy-panel p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
                {t.home.achievementsTitle}
              </h2>
              <Link
                href="/dashboard"
                className="text-xs text-[#C6A56B] hover:underline"
              >
                {t.home.viewDashboard}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {achievementsMeta.map((ach) => {
                const earned = unlockedAchievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`rounded-[5px] border p-3 ${
                      earned
                        ? "border-[#C6A56B]/35 bg-[#282C2F]"
                        : "border-[#F2EBDD]/10 bg-[#1B1E21] opacity-55"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Award
                        className={`h-4 w-4 ${
                          earned ? "text-[#C6A56B]" : "text-[#A7A298]"
                        }`}
                      />
                      <span className="text-sm font-semibold text-[#F2EBDD]">
                        {ach.name}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#A7A298]">{ach.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="academy-panel p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
                {t.home.recentGamesTitle}
              </h2>
              <Link
                href="/play"
                className="text-xs text-[#C6A56B] hover:underline"
              >
                {t.home.playNewGame}
              </Link>
            </div>
            {recentGames.length === 0 ? (
              <div className="flex flex-col items-start justify-between gap-3 rounded-[5px] border border-dashed border-[#F2EBDD]/15 bg-[#1B1E21] p-5">
                <p className="text-sm text-[#A7A298]">{t.home.noGames}</p>
                <Link
                  href="/play"
                  className="inline-flex items-center gap-2 rounded-[5px] bg-[#282C2F] px-3.5 py-2 text-xs font-semibold text-[#F2EBDD] hover:bg-[#32373B]"
                >
                  {t.home.startFirstMatch}
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {recentGames.slice(0, 4).map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between rounded-[5px] border border-[#F2EBDD]/10 bg-[#1B1E21] px-3.5 py-2.5 text-sm"
                  >
                    <div>
                      <span className="font-medium text-[#F2EBDD]">
                        vs {g.opponent}
                      </span>
                      <span className="ml-2 text-xs text-[#A7A298]">
                        ({g.movesCount} · {g.reason})
                      </span>
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold uppercase ${
                        g.result === "win"
                          ? "text-[#8EAA83]"
                          : g.result === "loss"
                            ? "text-[#C26B63]"
                            : "text-[#C6A56B]"
                      }`}
                    >
                      {g.result}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
