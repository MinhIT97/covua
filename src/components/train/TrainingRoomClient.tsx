"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Chess } from "chess.js";
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Swords,
  XCircle,
} from "lucide-react";
import { ChessStage } from "@/components/chess/ChessStage";
import {
  getLocalizedPuzzles,
  translatePuzzleCategory,
  translatePuzzleDifficulty,
} from "@/data/puzzles.vi";
import { fenToBoardMap } from "@/lib/chess/sandboxRules";
import { getT } from "@/lib/i18n/translations";
import { useAcademyStore } from "@/store/useAcademyStore";
import { Puzzle, Square } from "@/types/chess";

const CATEGORIES: ("All" | Puzzle["category"])[] = [
  "All",
  "Mate in 1",
  "Mate in 2",
  "Fork",
  "Pin",
  "Save Your King",
  "Hanging Piece",
];

export const TrainingRoomClient: React.FC = () => {
  const { locale, solvedPuzzles, markPuzzleSolved } = useAcademyStore();
  const t = getT(locale);

  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [puzzleIdx, setPuzzleIdx] = useState(0);

  const allPuzzles = useMemo(() => getLocalizedPuzzles(locale), [locale]);
  const filteredPuzzles = useMemo(() => {
    if (categoryFilter === "All") return allPuzzles;
    return allPuzzles.filter((p) => p.category === categoryFilter);
  }, [allPuzzles, categoryFilter]);

  const puzzle = filteredPuzzles[puzzleIdx] ?? allPuzzles[0];

  const chessRef = useRef(new Chess(puzzle.fen));
  const [fen, setFen] = useState(puzzle.fen);
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(
    null
  );
  const [solutionStep, setSolutionStep] = useState(0);
  const [hintTier, setHintTier] = useState(0);
  const [status, setStatus] = useState<"playing" | "solved" | "wrong">("playing");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    chessRef.current = new Chess(puzzle.fen);
    setFen(puzzle.fen);
    setSelected(null);
    setLastMove(null);
    setSolutionStep(0);
    setHintTier(0);
    setStatus("playing");
    setFeedback("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [puzzle.id]);

  const boardMap = useMemo(() => fenToBoardMap(fen), [fen]);
  const game = useMemo(() => new Chess(fen), [fen]);

  const legalMoves = useMemo(() => {
    if (!selected || status === "solved") return [];
    return game
      .moves({ square: selected, verbose: true })
      .map((m) => m.to as Square);
  }, [game, selected, status]);

  const checkSquare = useMemo(() => {
    if (!game.inCheck()) return null;
    const turn = game.turn();
    const grid = game.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = grid[r][f];
        if (cell && cell.type === "k" && cell.color === turn) {
          return cell.square as Square;
        }
      }
    }
    return null;
  }, [game]);

  const tryMove = (from: Square, to: Square) => {
    if (status === "solved") return;
    const expectedUci = puzzle.solutionUci[solutionStep];
    const attemptUci = `${from}${to}`;

    let moveObj;
    try {
      moveObj = chessRef.current.move({ from, to, promotion: "q" });
    } catch {
      return;
    }
    if (!moveObj) return;

    if (attemptUci === expectedUci.slice(0, 4)) {
      setFen(chessRef.current.fen());
      setLastMove({ from, to });
      setSelected(null);

      const nextStep = solutionStep + 1;
      if (nextStep >= puzzle.solutionUci.length) {
        setStatus("solved");
        setFeedback(puzzle.explanation);
        markPuzzleSolved(puzzle.id, 45);
      } else {
        setStatus("playing");
        setFeedback(
          locale === "vi"
            ? "Nước đi chuẩn xác! Đen vừa đáp trả — hãy tung đòn kết liễu."
            : "Strong move! Black responds — find the finishing blow."
        );
        const replyUci = puzzle.solutionUci[nextStep];
        setTimeout(() => {
          const rf = replyUci.slice(0, 2) as Square;
          const rt = replyUci.slice(2, 4) as Square;
          const reply = chessRef.current.move({
            from: rf,
            to: rt,
            promotion: "q",
          });
          if (reply) {
            setFen(chessRef.current.fen());
            setLastMove({ from: rf, to: rt });
            setSolutionStep(nextStep + 1);
          }
        }, 550);
      }
    } else {
      chessRef.current.undo();
      setStatus("wrong");
      setSelected(null);
      setFeedback(`${moveObj.san} ${t.train.wrongMoveMsg}`);
    }
  };

  const handleSquareClick = (sq: Square) => {
    if (status === "solved") return;
    if (selected && legalMoves.includes(sq)) {
      tryMove(selected, sq);
      return;
    }
    const piece = game.get(sq);
    if (piece && piece.color === game.turn()) {
      setSelected(sq === selected ? null : sq);
      return;
    }
    setSelected(null);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col px-4 py-2.5 sm:px-6 lg:min-h-0 lg:flex-1 lg:overflow-hidden">
      <div className="mb-2 flex shrink-0 flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-3">
          <h1 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
            {t.train.title}
          </h1>
          <span className="hidden text-[11px] uppercase tracking-[0.14em] text-[#C6A56B] sm:inline">
            {t.train.eyebrow}
          </span>
        </div>
        <div className="font-mono text-xs text-[#8EAA83]">
          {solvedPuzzles.length} / {allPuzzles.length} {t.train.solvedCounter}
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-2.5 flex shrink-0 flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategoryFilter(cat);
              setPuzzleIdx(0);
            }}
            className={`rounded-[5px] px-3 py-1.5 text-xs font-medium transition ${
              categoryFilter === cat
                ? "bg-[#C6A56B] text-[#151719]"
                : "border border-[#F2EBDD]/10 bg-[#202426] text-[#A7A298] hover:text-[#F2EBDD]"
            }`}
          >
            {cat === "All"
              ? t.train.allCategories
              : translatePuzzleCategory(cat, locale)}
          </button>
        ))}
      </div>

      <div className="grid flex-1 min-h-0 grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex min-h-0 flex-col lg:col-span-7 xl:col-span-8">
          <ChessStage
            board={boardMap}
            selectedSquare={selected}
            legalMoves={legalMoves}
            lastMove={lastMove}
            checkSquare={checkSquare}
            onSquareClick={handleSquareClick}
            onPieceDrop={tryMove}
            containerClassName="lg:flex-1 lg:min-h-0"
            heightClass="h-[340px] sm:h-[440px] lg:h-auto lg:flex-1"
            caption={
              status === "solved" ? t.train.captionSolved : t.train.captionPlay
            }
          />
        </div>

        <div className="flex min-h-0 flex-col gap-3 lg:col-span-5 xl:col-span-4 lg:overflow-y-auto">
          <div className="academy-panel flex flex-1 flex-col justify-between p-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#282C2F] px-2.5 py-1 text-xs font-medium text-[#C6A56B]">
                  <Swords className="h-3.5 w-3.5" />
                  {translatePuzzleCategory(puzzle.category, locale)}
                </span>
                <span className="font-mono text-xs text-[#A7A298]">
                  {puzzle.rating} ·{" "}
                  {translatePuzzleDifficulty(puzzle.difficulty, locale)}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
                {puzzle.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#A7A298]">
                {puzzle.description}
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setHintTier((tier) => Math.min(3, tier + 1))}
                  disabled={hintTier >= 3 || status === "solved"}
                  className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#C6A56B]/35 bg-[#282C2F] px-3 py-2 text-xs font-semibold text-[#C6A56B] disabled:opacity-40"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  {hintTier === 0
                    ? t.train.getHint
                    : hintTier < 3
                      ? `${t.train.deeperHint} (${hintTier}/3)`
                      : t.train.allHintsShown}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    chessRef.current = new Chess(puzzle.fen);
                    setFen(puzzle.fen);
                    setSelected(null);
                    setLastMove(null);
                    setSolutionStep(0);
                    setStatus("playing");
                    setFeedback("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-3 py-2 text-xs text-[#F2EBDD]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.train.reset}
                </button>
              </div>

              {hintTier > 0 && (
                <div className="space-y-2 rounded-[5px] border border-[#C6A56B]/30 bg-[#1B1E21] p-3.5 text-xs text-[#F2EBDD]">
                  <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#C6A56B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.train.progressiveHints}
                  </div>
                  {puzzle.hints.slice(0, hintTier).map((h, i) => (
                    <p key={i} className="leading-relaxed">
                      <span className="font-mono text-[#C6A56B]">
                        #{i + 1}:
                      </span>{" "}
                      {h}
                    </p>
                  ))}
                </div>
              )}

              {feedback && (
                <div
                  className={`rounded-[5px] border p-4 text-sm ${
                    status === "solved"
                      ? "border-[#8EAA83]/50 bg-[#8EAA83]/15"
                      : status === "wrong"
                        ? "border-[#C26B63]/50 bg-[#C26B63]/15"
                        : "border-[#C6A56B]/40 bg-[#1B1E21]"
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2 font-semibold">
                    {status === "solved" && (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#8EAA83]" />
                        <span className="text-[#8EAA83]">
                          {t.train.solvedTitle}
                        </span>
                      </>
                    )}
                    {status === "wrong" && (
                      <>
                        <XCircle className="h-4 w-4 text-[#C26B63]" />
                        <span className="text-[#C26B63]">
                          {t.train.tryAgain}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-[#F2EBDD]/95">{feedback}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#F2EBDD]/10 pt-4">
              <button
                type="button"
                onClick={() =>
                  setPuzzleIdx(
                    (i) =>
                      (i - 1 + filteredPuzzles.length) % filteredPuzzles.length
                  )
                }
                className="rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-3.5 py-2 text-xs text-[#F2EBDD]"
              >
                {t.train.prev}
              </button>
              <span className="font-mono text-xs text-[#A7A298]">
                {puzzleIdx + 1} / {filteredPuzzles.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setPuzzleIdx((i) => (i + 1) % filteredPuzzles.length)
                }
                className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#C6A56B] px-4 py-2 text-xs font-semibold text-[#151719]"
              >
                {t.train.nextPuzzle}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
