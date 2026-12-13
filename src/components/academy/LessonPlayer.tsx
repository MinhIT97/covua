"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Chess } from "chess.js";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { ChessStage } from "@/components/chess/ChessStage";
import {
  boardMapToPlacement,
  fenToBoardMap,
  getPieceDisplayName,
  getSandboxLegalMoves,
} from "@/lib/chess/sandboxRules";
import { getLocalizedLesson } from "@/data/curriculum.vi";
import { getT } from "@/lib/i18n/translations";
import { useAcademyStore } from "@/store/useAcademyStore";
import { BoardMap, Square } from "@/types/chess";

const LESSON_ORDER = [
  "board-basics",
  "piece-pawn",
  "piece-rook",
  "piece-knight",
  "piece-bishop",
  "piece-queen",
  "piece-king",
  "rules-special",
];

interface LessonPlayerProps {
  lessonId: string;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ lessonId }) => {
  const { locale, completedExercises, markExerciseDone, completeLesson } =
    useAcademyStore();
  const t = getT(locale);
  const lesson = getLocalizedLesson(lessonId, locale)!;

  const [stepIndex, setStepIndex] = useState(0);
  const exercise = lesson.exercises[stepIndex];

  const [board, setBoard] = useState<BoardMap>(() =>
    fenToBoardMap(exercise.placement)
  );
  const [selected, setSelected] = useState<Square | null>(
    exercise.focusSquare ?? null
  );
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(
    null
  );
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [showHint, setShowHint] = useState(false);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [demoCaption, setDemoCaption] = useState<string | null>(null);
  const [lessonCompletedModal, setLessonCompletedModal] = useState(false);

  // Reset exercise state when step or lesson changes
  useEffect(() => {
    const ex = lesson.exercises[stepIndex];
    setBoard(fenToBoardMap(ex.placement));
    setSelected(ex.focusSquare ?? null);
    setLastMove(null);
    setStatus("idle");
    setFeedback("");
    setShowHint(false);
    setIsDemoPlaying(false);
    setDemoCaption(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, stepIndex]);

  const useFullChessJs = exercise.id.startsWith("rules-");

  const legalMoves: Square[] = useMemo(() => {
    if (!selected || exercise.kind === "click-square") return [];
    if (useFullChessJs) {
      try {
        const c = new Chess(`${boardMapToPlacement(board)} w KQkq - 0 1`);
        return c
          .moves({ square: selected, verbose: true })
          .map((m) => m.to as Square);
      } catch {
        return getSandboxLegalMoves(board, selected);
      }
    }
    return getSandboxLegalMoves(board, selected);
  }, [board, selected, exercise.kind, useFullChessJs]);

  const remainingBlackTargets = useMemo(() => {
    return Object.entries(board)
      .filter(([, p]) => p && p.color === "b")
      .map(([sq]) => sq as Square);
  }, [board]);

  const targetIndicators: Square[] = useMemo(() => {
    if (exercise.kind === "move-piece" && exercise.requiredTargets) {
      return status === "correct" ? [] : exercise.requiredTargets;
    }
    if (exercise.kind === "capture-targets") {
      return remainingBlackTargets;
    }
    return [];
  }, [exercise, status, remainingBlackTargets]);

  const resetExercise = () => {
    setBoard(fenToBoardMap(exercise.placement));
    setSelected(exercise.focusSquare ?? null);
    setLastMove(null);
    setStatus("idle");
    setFeedback("");
    setDemoCaption(null);
    setIsDemoPlaying(false);
  };

  const handleCompleteExercise = (customSuccessMsg?: string) => {
    setStatus("correct");
    setFeedback(customSuccessMsg ?? exercise.successFeedback);
    markExerciseDone(lesson.id, exercise.id);
    if (stepIndex === lesson.exercises.length - 1) {
      completeLesson(lesson.id, lesson.xpReward);
    }
  };

  const executeMove = (from: Square, to: Square) => {
    if (status === "correct" || isDemoPlaying) return;

    const movingPiece = board[from];
    if (!movingPiece || movingPiece.color !== "w") return;

    let allowed: Square[] = [];
    let isCastling = false;

    if (useFullChessJs) {
      try {
        const c = new Chess(`${boardMapToPlacement(board)} w KQkq - 0 1`);
        const legalVerbose = c.moves({ square: from, verbose: true });
        allowed = legalVerbose.map((m) => m.to as Square);
        const match = legalVerbose.find((m) => m.to === to);
        if (match && (match.flags.includes("k") || match.flags.includes("q"))) {
          isCastling = true;
        }
      } catch {
        allowed = getSandboxLegalMoves(board, from);
      }
    } else {
      allowed = getSandboxLegalMoves(board, from);
    }

    if (!allowed.includes(to)) {
      setStatus("wrong");
      const pieceName = getPieceDisplayName(movingPiece.type, locale);
      setFeedback(
        locale === "vi"
          ? `Quân ${pieceName} không thể đi hợp lệ từ ${from} tới ${to}. ${exercise.wrongFeedback}`
          : `A ${pieceName} cannot legally move from ${from} to ${to}. ${exercise.wrongFeedback}`
      );
      return;
    }

    const nextBoard: BoardMap = { ...board };
    if (useFullChessJs && isCastling) {
      const c = new Chess(`${boardMapToPlacement(board)} w KQkq - 0 1`);
      c.move({ from, to });
      setBoard(fenToBoardMap(c.fen()));
    } else {
      delete nextBoard[from];
      nextBoard[to] = movingPiece;
      setBoard(nextBoard);
    }

    setLastMove({ from, to });

    if (exercise.kind === "move-piece") {
      const okFrom = !exercise.requiredFrom || exercise.requiredFrom === from;
      const okTo =
        !exercise.requiredTargets || exercise.requiredTargets.includes(to);
      if (okFrom && okTo) {
        setSelected(null);
        handleCompleteExercise();
      } else {
        setStatus("wrong");
        setFeedback(
          locale === "vi"
            ? `Nước đi (${from} → ${to}) hợp lệ, nhưng chưa đúng mục tiêu bài tập này. ${exercise.wrongFeedback}`
            : `That move (${from} → ${to}) is legal, but not the goal of this exercise. ${exercise.wrongFeedback}`
        );
        setTimeout(() => {
          setBoard(fenToBoardMap(exercise.placement));
          setSelected(exercise.focusSquare ?? null);
          setLastMove(null);
        }, 650);
      }
      return;
    }

    if (exercise.kind === "capture-targets") {
      const remaining = Object.entries(nextBoard).filter(
        ([, p]) => p && p.color === "b"
      );
      if (remaining.length === 0) {
        setSelected(null);
        handleCompleteExercise();
      } else {
        setSelected(to);
        setStatus("idle");
        setFeedback(
          locale === "vi"
            ? `Bắt quân tốt! Còn ${remaining.length} mục tiêu — hãy tiếp tục từ ${to}.`
            : `Great capture! ${remaining.length} target${
                remaining.length > 1 ? "s" : ""
              } remaining — keep going from ${to}.`
        );
      }
    }
  };

  const handleSquareClick = (sq: Square) => {
    if (isDemoPlaying || status === "correct") return;

    if (exercise.kind === "click-square") {
      if (exercise.targetSquares?.includes(sq)) {
        setSelected(sq);
        handleCompleteExercise();
      } else {
        setStatus("wrong");
        setFeedback(
          exercise.specificWrongHints?.[sq] ??
            (locale === "vi"
              ? `Bạn vừa chọn ${sq}. ${exercise.wrongFeedback}`
              : `You clicked ${sq}. ${exercise.wrongFeedback}`)
        );
      }
      return;
    }

    if (selected && legalMoves.includes(sq)) {
      executeMove(selected, sq);
      return;
    }

    const clickedPiece = board[sq];
    if (clickedPiece && clickedPiece.color === "w") {
      setSelected(sq === selected ? null : sq);
      return;
    }

    if (selected) {
      executeMove(selected, sq);
    } else {
      setStatus("wrong");
      setFeedback(t.academy.selectPieceFirst);
    }
  };

  const runDemo = () => {
    if (!exercise.demoSequence || exercise.demoSequence.length === 0) return;
    setIsDemoPlaying(true);
    setStatus("idle");
    setFeedback("");
    let currentBoard = fenToBoardMap(exercise.placement);
    setBoard(currentBoard);
    setSelected(exercise.demoSequence[0].from);

    let i = 0;
    const playStep = () => {
      const seq = exercise.demoSequence!;
      if (i >= seq.length) {
        setTimeout(() => {
          resetExercise();
        }, 1200);
        return;
      }
      const step = seq[i];
      setDemoCaption(step.caption);
      const piece = currentBoard[step.from];
      if (piece) {
        const next: BoardMap = { ...currentBoard };
        delete next[step.from];
        next[step.to] = piece;
        currentBoard = next;
        setBoard(next);
        setLastMove({ from: step.from, to: step.to });
        setSelected(step.to);
      }
      i += 1;
      setTimeout(playStep, 1100);
    };

    setTimeout(playStep, 550);
  };

  const nextLessonIdx = LESSON_ORDER.indexOf(lesson.id) + 1;
  const nextLessonId =
    nextLessonIdx > 0 && nextLessonIdx < LESSON_ORDER.length
      ? LESSON_ORDER[nextLessonIdx]
      : null;
  const nextLesson = nextLessonId
    ? getLocalizedLesson(nextLessonId, locale)
    : null;

  const doneCountInLesson = (completedExercises[lesson.id] ?? []).length;

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col px-4 py-2.5 sm:px-6 lg:min-h-0 lg:flex-1 lg:overflow-hidden">
      {/* Top Breadcrumb */}
      <div className="mb-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-2.5 py-1 text-xs font-medium text-[#F2EBDD] hover:bg-[#282C2F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.academy.allLessons}
          </Link>
          <div className="flex items-baseline gap-2.5">
            <h1 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
              {lesson.title}
            </h1>
            <span className="hidden text-[11px] uppercase tracking-[0.14em] text-[#C6A56B] md:inline">
              {lesson.levelTitle}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#A7A298]">
            {t.academy.exerciseLabel} {stepIndex + 1} / {lesson.exercises.length}
          </span>
          <span className="rounded-[4px] border border-[#C6A56B]/30 bg-[#202426] px-2.5 py-1 font-mono text-xs text-[#C6A56B]">
            +{lesson.xpReward} XP
          </span>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid flex-1 min-h-0 grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex min-h-0 flex-col lg:col-span-7 xl:col-span-8">
          <ChessStage
            board={board}
            selectedSquare={selected}
            legalMoves={legalMoves}
            lastMove={lastMove}
            highlightSquares={exercise.highlightSquares}
            highlightTone={exercise.highlightTone}
            targetSquares={targetIndicators}
            onSquareClick={handleSquareClick}
            onPieceDrop={(from, to) => {
              if (exercise.kind !== "click-square") {
                executeMove(from, to);
              }
            }}
            containerClassName="lg:flex-1 lg:min-h-0"
            heightClass="h-[340px] sm:h-[440px] lg:h-auto lg:flex-1"
            caption={
              demoCaption ??
              (exercise.kind === "click-square"
                ? t.academy.captionClickSquare
                : selected
                  ? `${t.academy.captionSelected} ${selected} ${t.academy.captionLegalDots}`
                  : t.academy.captionSelectPiece)
            }
          />
        </div>

        {/* Right: Structured Academy Tutor & Exercise Panel */}
        <div className="flex min-h-0 flex-col gap-3 lg:col-span-5 xl:col-span-4 lg:overflow-y-auto">
          <div className="academy-panel p-4">
            <div className="mb-2 flex items-center justify-between text-xs text-[#A7A298]">
              <span>{t.academy.lessonProgress}</span>
              <span className="font-mono text-[#8EAA83]">
                {doneCountInLesson}/{lesson.exercises.length} {t.academy.mastered}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {lesson.exercises.map((ex, i) => {
                const isDone = (completedExercises[lesson.id] ?? []).includes(
                  ex.id
                );
                const isCurrent = i === stepIndex;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setStepIndex(i)}
                    className={`h-2 rounded-full transition ${
                      isCurrent
                        ? "bg-[#C6A56B]"
                        : isDone
                          ? "bg-[#8EAA83]"
                          : "bg-[#282C2F] hover:bg-[#3A4044]"
                    }`}
                    title={`${t.academy.exerciseLabel} ${i + 1}: ${ex.title}`}
                  />
                );
              })}
            </div>
          </div>

          <div className="academy-panel flex flex-1 flex-col justify-between p-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-[4px] bg-[#282C2F] px-2.5 py-1 font-mono text-xs text-[#C6A56B]">
                  {t.academy.stepPrefix} {stepIndex + 1}: {exercise.title}
                </span>
                {exercise.kind === "capture-targets" && (
                  <span className="font-mono text-xs text-[#A7A298]">
                    {remainingBlackTargets.length} {t.academy.targetsLeft}
                  </span>
                )}
              </div>

              <p className="text-base leading-relaxed text-[#F2EBDD]">
                {exercise.prompt}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {exercise.demoSequence && exercise.demoSequence.length > 0 && (
                  <button
                    type="button"
                    onClick={runDemo}
                    disabled={isDemoPlaying}
                    className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#C6A56B]/40 bg-[#282C2F] px-3 py-2 text-xs font-semibold text-[#C6A56B] transition hover:bg-[#32373B] disabled:opacity-50"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {isDemoPlaying ? t.academy.demonstrating : t.academy.watchDemo}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowHint(!showHint)}
                  className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-3 py-2 text-xs font-medium text-[#F2EBDD] hover:bg-[#282C2F]"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-[#C6A56B]" />
                  {showHint ? t.academy.hideHint : t.academy.needHint}
                </button>

                <button
                  type="button"
                  onClick={resetExercise}
                  className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#F2EBDD]/10 bg-[#202426] px-3 py-2 text-xs font-medium text-[#A7A298] hover:text-[#F2EBDD]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.academy.reset}
                </button>
              </div>

              {showHint && (
                <div className="rounded-[5px] border border-[#C6A56B]/30 bg-[#1B1E21] p-3.5 text-sm text-[#F2EBDD]">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C6A56B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.academy.tutorHint}
                  </div>
                  {exercise.hint}
                </div>
              )}

              {feedback && (
                <div
                  className={`rounded-[5px] border p-4 text-sm ${
                    status === "correct"
                      ? "border-[#8EAA83]/50 bg-[#8EAA83]/15 text-[#F2EBDD]"
                      : status === "wrong"
                        ? "border-[#C26B63]/50 bg-[#C26B63]/15 text-[#F2EBDD]"
                        : "border-[#F2EBDD]/15 bg-[#1B1E21] text-[#F2EBDD]"
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2 font-semibold">
                    {status === "correct" && (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#8EAA83]" />
                        <span className="text-[#8EAA83]">{t.academy.correct}</span>
                      </>
                    )}
                    {status === "wrong" && (
                      <>
                        <XCircle className="h-4 w-4 text-[#C26B63]" />
                        <span className="text-[#C26B63]">{t.academy.wrong}</span>
                      </>
                    )}
                  </div>
                  <p className="leading-relaxed text-[#F2EBDD]/95">{feedback}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#F2EBDD]/10 pt-4">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-3.5 py-2 text-xs font-medium text-[#F2EBDD] disabled:opacity-40"
              >
                {t.academy.prev}
              </button>

              {stepIndex < lesson.exercises.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setStepIndex((i) => i + 1)}
                  className={`inline-flex items-center gap-1.5 rounded-[5px] px-4 py-2 text-xs font-semibold transition ${
                    status === "correct"
                      ? "bg-[#8EAA83] text-[#151719] hover:bg-[#9db993]"
                      : "border border-[#F2EBDD]/15 bg-[#282C2F] text-[#F2EBDD] hover:bg-[#33383C]"
                  }`}
                >
                  {status === "correct" ? t.academy.nextExercise : t.academy.skipStep}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setLessonCompletedModal(true)}
                  className={`inline-flex items-center gap-1.5 rounded-[5px] px-4 py-2 text-xs font-semibold transition ${
                    status === "correct"
                      ? "bg-[#C6A56B] text-[#151719]"
                      : "border border-[#C6A56B]/40 bg-[#282C2F] text-[#C6A56B]"
                  }`}
                >
                  <Award className="h-3.5 w-3.5" />
                  {t.academy.finishLesson}
                </button>
              )}
            </div>
          </div>

          <div className="academy-panel p-4 text-xs leading-relaxed text-[#A7A298]">
            <strong className="text-[#F2EBDD]">{t.academy.keyConcept}</strong>{" "}
            {lesson.summary}
          </div>
        </div>
      </div>

      {lessonCompletedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="academy-panel-elevated w-full max-w-md p-6">
            <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#C6A56B]/20 text-[#C6A56B]">
              <Award className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#F2EBDD]">
              {t.academy.lessonComplete}
            </h2>
            <p className="mt-2 text-sm text-[#A7A298]">
              {t.academy.earnedXp}{" "}
              <strong className="text-[#F2EBDD]">{lesson.title}</strong>{" "}
              {t.academy.andEarned}{" "}
              <span className="font-mono text-[#C6A56B]">+{lesson.xpReward} XP</span>.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              {nextLesson && (
                <Link
                  href={`/learn/${nextLesson.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-[#C6A56B] px-4 py-2.5 text-sm font-semibold text-[#151719]"
                >
                  {t.academy.nextLabel} {nextLesson.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <Link
                href="/play"
                className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-4 py-2.5 text-sm font-medium text-[#F2EBDD]"
              >
                {t.academy.testSkillsAi}
              </Link>
              <button
                type="button"
                onClick={() => setLessonCompletedModal(false)}
                className="py-2 text-xs text-[#A7A298] hover:text-[#F2EBDD]"
              >
                {t.academy.keepPracticing}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
