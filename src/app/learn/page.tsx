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
    <div className="min-h-screen bg-[#151719] text-[#F2EBDD]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#F2EBDD]/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-[#C6A56B]">
              {t.academy.eyebrow}
            </div>
            <h1 className="font-serif text-4xl font-semibold text-[#F2EBDD]">
              {t.academy.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#A7A298]">
              {t.academy.subtitle}
            </p>
          </div>
          <Link
            href="/learn/board-basics"
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] bg-[#C6A56B] px-5 py-3 text-sm font-semibold text-[#151719]"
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
                  <span className="font-mono text-xs uppercase tracking-wider text-[#C6A56B]">
                    {t.home.levelPrefix} {lvl.level}
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
                    {lvl.title}
                  </h2>
                  <p className="text-sm text-[#A7A298]">{lvl.description}</p>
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
                          <div className="flex items-center justify-between text-xs text-[#A7A298]">
                            <span>{t.academy.plannedModule}</span>
                            <Lock className="h-3.5 w-3.5" />
                          </div>
                          <h3 className="mt-2 font-serif text-xl font-semibold text-[#F2EBDD]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#A7A298]">
                            {item.subtitle}
                          </p>
                        </div>
                        <div className="mt-4 text-xs text-[#A7A298]">
                          {t.academy.phase2Note}{" "}
                          <Link
                            href="/train"
                            className="text-[#C6A56B] underline"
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
                      className="academy-panel group flex flex-col justify-between p-5 transition hover:border-[#C6A56B]/50 hover:bg-[#24282B]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {item.pieceFocus && (
                              <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#282C2F] text-xl text-[#C6A56B]">
                                {PIECE_SYMBOLS[item.pieceFocus]}
                              </span>
                            )}
                            <span className="font-mono text-xs text-[#C6A56B]">
                              +{item.xpReward} XP
                            </span>
                          </div>
                          {isDone ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8EAA83]">
                              <CheckCircle2 className="h-4 w-4" />
                              {t.academy.completed}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-[#A7A298]">
                              <Clock className="h-3.5 w-3.5" />
                              {full.durationMinutes} min
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F2EBDD] group-hover:text-[#C6A56B]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#A7A298]">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#F2EBDD]/10 pt-3 text-xs font-semibold text-[#F2EBDD]">
                        <span>
                          {full.exercises.length} {t.academy.interactiveCount}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#C6A56B]">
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
