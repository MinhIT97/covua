"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Lock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { getCurriculumLevels, getLocalizedLesson } from "@/data/curriculum.vi";
import { getT } from "@/lib/i18n/translations";
import { useAcademyStore } from "@/store/useAcademyStore";

const PIECE_SYMBOLS: Record<string, string> = {
  p: "♙",
  r: "♖",
  n: "♘",
  b: "♗",
  q: "♕",
  k: "♔",
};

export default function LearnCatalogPage() {
  const { locale, completedLessons } = useAcademyStore();
  const t = getT(locale);
  const levels = getCurriculumLevels(locale);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-foreground/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-gold">
              {t.academy.eyebrow}
            </div>
            <h1 className="font-serif text-4xl font-semibold text-foreground">
              {t.academy.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              {t.academy.subtitle}
            </p>
          </div>
          <Link
            href="/learn/board-basics"
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] bg-gold px-5 py-3 text-sm font-semibold text-gold-contrast"
          >
            <BookOpen className="h-4 w-4" />
            {t.academy.startLesson1}
          </Link>
        </div>

        <div className="space-y-8">
          {levels.map((lvl) => (
            <section key={lvl.level} className="space-y-4">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-gold">
                    {t.home.levelPrefix} {lvl.level}
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-foreground">
                    {lvl.title}
                  </h2>
                  <p className="text-sm text-muted">{lvl.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {lvl.lessons.map((item) => {
                  const full = getLocalizedLesson(item.id, locale);
                  const isDone = completedLessons.includes(item.id);
                  if (!item.playable || !full) {
                    return (
                      <div
                        key={item.id}
                        className="academy-panel flex flex-col justify-between p-5 opacity-60"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-muted">
                            <span>{t.academy.plannedModule}</span>
                            <Lock className="h-3.5 w-3.5" />
                          </div>
                          <h3 className="mt-2 font-serif text-xl font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-muted">
                            {item.subtitle}
                          </p>
                        </div>
                        <div className="mt-4 text-xs text-muted">
                          {t.academy.phase2Note}{" "}
                          <Link
                            href="/train"
                            className="text-gold underline"
                          >
                            {t.academy.trainingLink}
                          </Link>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.id}
                      href={`/learn/${item.id}`}
                      className="academy-panel group flex flex-col justify-between p-5 transition hover:border-gold/50 hover:bg-elevated"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {item.pieceFocus && (
                              <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-elevated text-xl text-gold">
                                {PIECE_SYMBOLS[item.pieceFocus]}
                              </span>
                            )}
                            <span className="font-mono text-xs text-gold">
                              +{item.xpReward} XP
                            </span>
                          </div>
                          {isDone ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-sage">
                              <CheckCircle2 className="h-4 w-4" />
                              {t.academy.completed}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-muted">
                              <Clock className="h-3.5 w-3.5" />
                              {full.durationMinutes} min
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground group-hover:text-gold">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-foreground/10 pt-3 text-xs font-semibold text-foreground">
                        <span>
                          {full.exercises.length} {t.academy.interactiveCount}
                        </span>
                        <span className="inline-flex items-center gap-1 text-gold">
                          {t.academy.startBtn} <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
