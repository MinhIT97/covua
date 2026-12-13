"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Chess, Move } from "chess.js";
import {
  Bot,
  Clock,
  Cpu,
  Flag,
  HelpCircle,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  Undo2,
} from "lucide-react";
import { ChessStage } from "@/components/chess/ChessStage";
import { fenToBoardMap, getPieceValue } from "@/lib/chess/sandboxRules";
import {
  EngineEvaluation,
  stockfishService,
} from "@/lib/chess/stockfishService";
import {
  TutorInsight,
  answerTutorQuestion,
  buildGroundedHint,
  explainPlayerMove,
} from "@/lib/chess/tutorEngine";
import { getT } from "@/lib/i18n/translations";
import { useAcademyStore } from "@/store/useAcademyStore";
import { AIDifficulty, PieceColor, PieceType, Square } from "@/types/chess";

const DIFFICULTY_ELOS: Record<AIDifficulty, string> = {
  beginner: "~650",
  easy: "~950",
  intermediate: "~1350",
  advanced: "~1750",
  expert: "~2200+",
};

const PIECE_UNICODE: Record<PieceColor, Record<PieceType, string>> = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" },
};

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export const PlayAIClient: React.FC = () => {
  const { locale, recordGame } = useAcademyStore();
  const t = getT(locale);

  const chessRef = useRef(new Chess());
  const [fen, setFen] = useState(chessRef.current.fen());
  const [difficulty, setDifficulty] = useState<AIDifficulty>("beginner");
  const [playerColor, setPlayerColor] = useState<PieceColor>("w");
  const [orientation, setOrientation] = useState<PieceColor>("w");
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(
    null
  );
  const [isAiThinking, setIsAiThinking] = useState(false);

  const [pendingPromo, setPendingPromo] = useState<{
    from: Square;
    to: Square;
  } | null>(null);

  const [timeLimitSec, setTimeLimitSec] = useState<number>(600);
  const [whiteClock, setWhiteClock] = useState(600);
  const [blackClock, setBlackClock] = useState(600);
  const [resignedBy, setResignedBy] = useState<PieceColor | null>(null);
  const [timeoutWinner, setTimeoutWinner] = useState<PieceColor | null>(null);
  const gameRecordedRef = useRef(false);

  const [moveLog, setMoveLog] = useState<
    { san: string; color: PieceColor; quality?: TutorInsight["quality"] }[]
  >([]);
  const [latestEval, setLatestEval] = useState<EngineEvaluation | null>(null);
  const [tutorInsight, setTutorInsight] = useState<TutorInsight | null>(null);
  const [tutorQuestion, setTutorQuestion] = useState("");

  const activeInsight: TutorInsight = tutorInsight ?? {
    headline: t.play.coachReady,
    explanation: t.play.coachReadyDesc,
    quality: "info",
  };

  const game = useMemo(() => new Chess(fen), [fen]);
  const boardMap = useMemo(() => fenToBoardMap(fen), [fen]);

  const isGameOver =
    game.isGameOver() || resignedBy !== null || timeoutWinner !== null;

  const legalMoves = useMemo(() => {
    if (!selected || isGameOver) return [];
    return game
      .moves({ square: selected, verbose: true })
      .map((m) => m.to as Square);
  }, [game, selected, isGameOver]);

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

  const { capturedByWhite, capturedByBlack, materialDiff } = useMemo(() => {
    const startCounts: Record<PieceType, number> = {
      p: 8,
      n: 2,
      b: 2,
      r: 2,
      q: 1,
      k: 1,
    };
    const currW: Record<PieceType, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };
    const currB: Record<PieceType, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };

    const grid = game.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = grid[r][f];
        if (!cell) continue;
        if (cell.color === "w") currW[cell.type] += 1;
        else currB[cell.type] += 1;
      }
    }

    const capW: PieceType[] = [];
    const capB: PieceType[] = [];
    let scoreW = 0;
    let scoreB = 0;
    (["q", "r", "b", "n", "p"] as PieceType[]).forEach((pt) => {
      const lostB = Math.max(0, startCounts[pt] - currB[pt]);
      const lostW = Math.max(0, startCounts[pt] - currW[pt]);
      for (let i = 0; i < lostB; i++) capW.push(pt);
      for (let i = 0; i < lostW; i++) capB.push(pt);
      scoreW += currW[pt] * getPieceValue(pt);
      scoreB += currB[pt] * getPieceValue(pt);
    });

    return {
      capturedByWhite: capW,
      capturedByBlack: capB,
      materialDiff: scoreW - scoreB,
    };
  }, [game]);

  const gameResultInfo = useMemo(() => {
    if (resignedBy) {
      const winner: PieceColor = resignedBy === "w" ? "b" : "w";
      return {
        winner,
        reason: locale === "vi" ? "Đầu hàng" : "Resignation",
        label:
          winner === playerColor
            ? locale === "vi"
              ? "Bạn Thắng (Đối phương đầu hàng)"
              : "You Won by Resignation"
            : locale === "vi"
              ? "Stockfish Thắng (Bạn đã đầu hàng)"
              : "Stockfish Won (Resigned)",
      };
    }
    if (timeoutWinner) {
      return {
        winner: timeoutWinner,
        reason: locale === "vi" ? "Hết giờ" : "Time Out",
        label:
          timeoutWinner === playerColor
            ? locale === "vi"
              ? "Bạn Thắng Do Hết Giờ"
              : "You Won on Time"
            : locale === "vi"
              ? "Hết Giờ — Stockfish Thắng"
              : "Time Expired — Stockfish Wins",
      };
    }
    if (game.isCheckmate()) {
      const winner: PieceColor = game.turn() === "w" ? "b" : "w";
      return {
        winner,
        reason: locale === "vi" ? "Chiếu hết" : "Checkmate",
        label:
          winner === playerColor
            ? locale === "vi"
              ? "Chiếu Hết! Bạn Đã Đánh Bại Stockfish!"
              : "Checkmate! You Defeated Stockfish!"
            : locale === "vi"
              ? "Chiếu Hết — Stockfish Thắng"
              : "Checkmate — Stockfish Wins",
      };
    }
    if (game.isStalemate()) {
      return {
        winner: null,
        reason: locale === "vi" ? "Hòa Pat" : "Stalemate",
        label: locale === "vi" ? "Hòa Cờ (Thế Pat)" : "Draw by Stalemate",
      };
    }
    if (game.isThreefoldRepetition()) {
      return {
        winner: null,
        reason: locale === "vi" ? "Lặp lại 3 lần" : "Threefold Repetition",
        label: locale === "vi" ? "Hòa Do Lặp Thế 3 Lần" : "Draw by Repetition",
      };
    }
    if (game.isInsufficientMaterial()) {
      return {
        winner: null,
        reason: locale === "vi" ? "Thiếu lực chiếu hết" : "Insufficient Material",
        label:
          locale === "vi"
            ? "Hòa — Không Đủ Quân Chiếu Hết"
            : "Draw — Insufficient Material",
      };
    }
    if (game.isDraw()) {
      return {
        winner: null,
        reason: locale === "vi" ? "Luật 50 nước" : "50-Move Rule",
        label: locale === "vi" ? "Hòa Cờ" : "Draw",
      };
    }
    return null;
  }, [game, resignedBy, timeoutWinner, playerColor, locale]);

  useEffect(() => {
    if (!gameResultInfo || gameRecordedRef.current) return;
    gameRecordedRef.current = true;
    const playerMoves = moveLog.filter((m) => m.color === playerColor);
    const greatOrGood = playerMoves.filter(
      (m) => m.quality === "great" || m.quality === "good"
    ).length;
    const accuracy =
      playerMoves.length > 0
        ? Math.round((greatOrGood / playerMoves.length) * 100)
        : 85;

    recordGame({
      id: `game-${Date.now()}`,
      dateIso: new Date().toISOString(),
      opponent: `Stockfish (${t.play.difficulties[difficulty].label})`,
      result:
        gameResultInfo.winner === null
          ? "draw"
          : gameResultInfo.winner === playerColor
            ? "win"
            : "loss",
      reason: gameResultInfo.reason,
      movesCount: Math.ceil(moveLog.length / 2),
      accuracy,
      playerColor,
    });
  }, [gameResultInfo, moveLog, playerColor, difficulty, recordGame, t.play.difficulties]);

  useEffect(() => {
    if (isGameOver || timeLimitSec === 0 || moveLog.length === 0) return;
    const activeTurn = game.turn();
    const timer = setInterval(() => {
      if (activeTurn === "w") {
        setWhiteClock((c) => {
          if (c <= 1) {
            setTimeoutWinner("b");
            return 0;
          }
          return c - 1;
        });
      } else {
        setBlackClock((c) => {
          if (c <= 1) {
            setTimeoutWinner("w");
            return 0;
          }
          return c - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [game, isGameOver, timeLimitSec, moveLog.length]);

  const triggerAiTurn = useCallback(
    async (currentFen: string, diff: AIDifficulty) => {
      const c = new Chess(currentFen);
      if (c.isGameOver()) return;
      setIsAiThinking(true);
      try {
        const evalRes = await stockfishService.analyzePosition(currentFen, diff);
        setLatestEval(evalRes);
        if (
          evalRes.bestMoveUci &&
          chessRef.current.fen() === currentFen &&
          !chessRef.current.isGameOver()
        ) {
          const from = evalRes.bestMoveUci.slice(0, 2) as Square;
          const to = evalRes.bestMoveUci.slice(2, 4) as Square;
          const promo =
            evalRes.bestMoveUci.length > 4
              ? (evalRes.bestMoveUci[4] as "q" | "r" | "b" | "n")
              : "q";
          const moved = chessRef.current.move({ from, to, promotion: promo });
          if (moved) {
            setFen(chessRef.current.fen());
            setLastMove({ from, to });
            setMoveLog((prev) => [
              ...prev,
              { san: moved.san, color: moved.color },
            ]);
          }
        }
      } finally {
        setIsAiThinking(false);
      }
    },
    []
  );

  useEffect(() => {
    if (
      moveLog.length === 0 &&
      !isGameOver &&
      game.turn() !== playerColor &&
      !isAiThinking
    ) {
      triggerAiTurn(fen, difficulty);
    }
  }, [fen, game, playerColor, difficulty, moveLog.length, isGameOver, isAiThinking, triggerAiTurn]);

  const commitPlayerMove = async (
    from: Square,
    to: Square,
    promotion?: "q" | "r" | "b" | "n"
  ) => {
    const fenBefore = chessRef.current.fen();
    const evalBefore = latestEval;

    let played: Move | null = null;
    try {
      played = chessRef.current.move({ from, to, promotion: promotion ?? "q" });
    } catch {
      return;
    }
    if (!played) return;

    const fenAfter = chessRef.current.fen();
    setFen(fenAfter);
    setSelected(null);
    setPendingPromo(null);
    setLastMove({ from, to });

    let quality: TutorInsight["quality"] = "good";
    if (!chessRef.current.isGameOver()) {
      const quickEvalAfter = await stockfishService.analyzePosition(
        fenAfter,
        "intermediate",
        6
      );
      setLatestEval(quickEvalAfter);
      const insight = explainPlayerMove(
        fenBefore,
        played,
        evalBefore,
        quickEvalAfter,
        locale
      );
      quality = insight.quality;
      setTutorInsight(insight);
    } else {
      const insight = explainPlayerMove(
        fenBefore,
        played,
        evalBefore,
        null,
        locale
      );
      quality = insight.quality;
      setTutorInsight(insight);
    }

    setMoveLog((prev) => [
      ...prev,
      { san: played!.san, color: played!.color, quality },
    ]);

    if (!chessRef.current.isGameOver()) {
      await triggerAiTurn(fenAfter, difficulty);
    }
  };

  const tryInitiateMove = (from: Square, to: Square) => {
    if (isGameOver || isAiThinking || game.turn() !== playerColor) return;
    const piece = game.get(from);
    if (!piece || piece.color !== playerColor) return;

    const matchingMoves = game
      .moves({ square: from, verbose: true })
      .filter((m) => m.to === to);
    if (matchingMoves.length === 0) return;

    if (matchingMoves.some((m) => m.promotion)) {
      setPendingPromo({ from, to });
      return;
    }
    void commitPlayerMove(from, to);
  };

  const handleSquareClick = (sq: Square) => {
    if (isGameOver || isAiThinking || game.turn() !== playerColor) return;

    if (selected && legalMoves.includes(sq)) {
      tryInitiateMove(selected, sq);
      return;
    }

    const piece = game.get(sq);
    if (piece && piece.color === playerColor) {
      setSelected(sq === selected ? null : sq);
      return;
    }
    setSelected(null);
  };

  const handleRestart = (newColor: PieceColor = playerColor, newTime = timeLimitSec) => {
    chessRef.current = new Chess();
    setFen(chessRef.current.fen());
    setSelected(null);
    setLastMove(null);
    setPendingPromo(null);
    setMoveLog([]);
    setLatestEval(null);
    setResignedBy(null);
    setTimeoutWinner(null);
    setWhiteClock(newTime);
    setBlackClock(newTime);
    setOrientation(newColor);
    gameRecordedRef.current = false;
    setTutorInsight({
      headline: locale === "vi" ? "Ván Đấu Mới Sẵn Sàng" : "Fresh Match Started",
      explanation:
        newColor === "w"
          ? locale === "vi"
            ? "Bạn cầm quân Trắng! Hãy kiểm soát trung tâm (e4 hoặc d4) và phát triển Mã, Tượng sớm."
            : "You are playing White! Aim for the center (e4 or d4) and develop your Knights and Bishops early."
          : locale === "vi"
            ? "Bạn cầm quân Đen! Stockfish sẽ đi nước mở màn trước."
            : "You are playing Black! Stockfish will open first.",
      quality: "info",
    });
  };

  const handleUndo = () => {
    if (isAiThinking || moveLog.length === 0 || isGameOver) return;
    const c = chessRef.current;
    let popped = 0;
    if (c.turn() === playerColor && moveLog.length >= 2) {
      c.undo();
      c.undo();
      popped = 2;
    } else if (moveLog.length >= 1) {
      c.undo();
      popped = 1;
    }
    if (popped > 0) {
      setFen(c.fen());
      setSelected(null);
      setLastMove(null);
      setMoveLog((prev) => prev.slice(0, prev.length - popped));
      setTutorInsight({
        headline: locale === "vi" ? "Đã Đi Lại Nước" : "Move Taken Back",
        explanation:
          locale === "vi"
            ? "Đã khôi phục thế cờ trước đó. Hãy cân nhắc phương án tốt hơn."
            : "Position restored. Take your time to evaluate alternatives.",
        quality: "info",
      });
    }
  };

  const handleAskHint = async () => {
    if (isGameOver) return;
    const evalRes = await stockfishService.analyzePosition(fen, "advanced", 8);
    setLatestEval(evalRes);
    const hintText = buildGroundedHint(fen, evalRes, locale);
    setTutorInsight({
      headline: locale === "vi" ? "Gợi Ý Từ Stockfish" : "Grounded Engine Hint",
      explanation: hintText,
      quality: "info",
    });
  };

  const handleAskQuestion = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    let evalRes = latestEval;
    if (!evalRes) {
      evalRes = await stockfishService.analyzePosition(fen, "intermediate", 7);
      setLatestEval(evalRes);
    }
    const answer = answerTutorQuestion(trimmed, fen, evalRes, locale);
    setTutorInsight({
      headline: locale === "vi" ? "Giải Đáp Từ Gia Sư" : "Tutor Answer",
      explanation: answer,
      quality: "info",
    });
    setTutorQuestion("");
  };

  const movePairs = useMemo(() => {
    const pairs: { num: number; w?: string; b?: string }[] = [];
    for (let i = 0; i < moveLog.length; i += 2) {
      pairs.push({
        num: i / 2 + 1,
        w: moveLog[i]?.san,
        b: moveLog[i + 1]?.san,
      });
    }
    return pairs;
  }, [moveLog]);

  const evalDisplay = useMemo(() => {
    if (!latestEval) return "0.0";
    if (latestEval.mateIn !== null) {
      const sign = game.turn() === "w" ? 1 : -1;
      const m = latestEval.mateIn * sign;
      return `M${Math.abs(m)}`;
    }
    const sign = game.turn() === "w" ? 1 : -1;
    const pawns = (latestEval.evalCp * sign) / 100;
    return `${pawns >= 0 ? "+" : ""}${pawns.toFixed(1)}`;
  }, [latestEval, game]);

  const playerMovesCount = moveLog.filter((m) => m.color === playerColor).length;
  const goodMovesCount = moveLog.filter(
    (m) =>
      m.color === playerColor &&
      (m.quality === "great" || m.quality === "good")
  ).length;
  const mistakesCount = moveLog.filter(
    (m) => m.color === playerColor && m.quality === "mistake"
  ).length;
  const accuracyPct =
    playerMovesCount > 0
      ? Math.round((goodMovesCount / playerMovesCount) * 100)
      : 100;

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col px-4 py-2.5 sm:px-6 lg:min-h-0 lg:flex-1 lg:overflow-hidden">
      {/* Header & Settings Bar */}
      <div className="mb-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <h1 className="whitespace-nowrap font-serif text-xl font-semibold text-[#F2EBDD] sm:text-2xl">
            {t.play.title}
          </h1>
          <span className="hidden whitespace-nowrap text-[11px] uppercase tracking-[0.14em] text-[#C6A56B] xl:inline">
            {t.play.eyebrow}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(DIFFICULTY_ELOS) as AIDifficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDifficulty(d)}
              className={`whitespace-nowrap rounded-[5px] px-2.5 py-1 text-xs font-medium transition ${
                difficulty === d
                  ? "bg-[#C6A56B] text-[#151719]"
                  : "border border-[#F2EBDD]/10 bg-[#202426] text-[#A7A298] hover:text-[#F2EBDD]"
              }`}
              title={`${t.play.difficulties[d].desc} (${DIFFICULTY_ELOS[d]})`}
            >
              {t.play.difficulties[d].label}
            </button>
          ))}

          <select
            value={playerColor}
            onChange={(e) => {
              const c = e.target.value as PieceColor;
              setPlayerColor(c);
              handleRestart(c, timeLimitSec);
            }}
            className="rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-2.5 py-1.5 text-xs text-[#F2EBDD]"
          >
            <option value="w">{t.play.playWhite}</option>
            <option value="b">{t.play.playBlack}</option>
          </select>

          <select
            value={timeLimitSec}
            onChange={(e) => {
              const tl = parseInt(e.target.value, 10);
              setTimeLimitSec(tl);
              handleRestart(playerColor, tl);
            }}
            className="rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] px-2.5 py-1.5 text-xs text-[#F2EBDD]"
          >
            <option value={600}>{t.play.min10}</option>
            <option value={300}>{t.play.min5}</option>
            <option value={0}>{t.play.untimed}</option>
          </select>
        </div>
      </div>

      <div className="grid flex-1 min-h-0 grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="flex min-h-0 flex-col gap-2 lg:col-span-7 xl:col-span-8">
          {/* Opponent Info & Clock */}
          <div className="academy-panel flex shrink-0 items-center justify-between px-3.5 py-1.5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#282C2F] text-[#C6A56B]">
                <Cpu className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#F2EBDD]">
                  Stockfish · {t.play.difficulties[difficulty].label}{" "}
                  <span className="font-mono text-xs text-[#A7A298]">
                    ({DIFFICULTY_ELOS[difficulty]})
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-[#A7A298]">
                  {(playerColor === "w" ? capturedByBlack : capturedByWhite).map(
                    (pt, idx) => (
                      <span key={idx} className="text-sm text-[#F2EBDD]">
                        {PIECE_UNICODE[playerColor][pt]}
                      </span>
                    )
                  )}
                  {isAiThinking && (
                    <span className="ml-2 text-[#C6A56B]">
                      {t.play.calculating}
                    </span>
                  )}
                </div>
              </div>
            </div>
            {timeLimitSec > 0 && (
              <div className="flex items-center gap-1.5 rounded-[4px] bg-[#151719] px-3 py-1 font-mono text-sm font-semibold text-[#F2EBDD]">
                <Clock className="h-3.5 w-3.5 text-[#A7A298]" />
                {formatClock(playerColor === "w" ? blackClock : whiteClock)}
              </div>
            )}
          </div>

          <ChessStage
            board={boardMap}
            selectedSquare={selected}
            legalMoves={legalMoves}
            lastMove={lastMove}
            checkSquare={checkSquare}
            onSquareClick={handleSquareClick}
            onPieceDrop={tryInitiateMove}
            orientation={orientation}
            containerClassName="lg:flex-1 lg:min-h-0"
            heightClass="h-[340px] sm:h-[440px] lg:h-auto lg:flex-1"
            caption={
              gameResultInfo
                ? gameResultInfo.label
                : isAiThinking
                  ? t.play.aiThinking
                  : game.turn() === playerColor
                    ? game.inCheck()
                      ? t.play.kingInCheck
                      : t.play.yourMove
                    : t.play.waitingAi
            }
          />

          {/* Player Info & Clock */}
          <div className="academy-panel flex shrink-0 items-center justify-between px-3.5 py-1.5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#C6A56B]/20 font-serif text-lg text-[#C6A56B]">
                {playerColor === "w" ? "♔" : "♚"}
              </div>
              <div>
                <div className="text-sm font-semibold text-[#F2EBDD]">
                  {playerColor === "w" ? t.play.youWhite : t.play.youBlack}
                  {materialDiff !== 0 && (
                    <span className="ml-2 font-mono text-xs text-[#8EAA83]">
                      {materialDiff > 0 && playerColor === "w"
                        ? `+${materialDiff}`
                        : materialDiff < 0 && playerColor === "b"
                          ? `+${Math.abs(materialDiff)}`
                          : ""}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  {(playerColor === "w" ? capturedByWhite : capturedByBlack).map(
                    (pt, idx) => (
                      <span key={idx} className="text-sm text-[#A7A298]">
                        {PIECE_UNICODE[playerColor === "w" ? "b" : "w"][pt]}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {timeLimitSec > 0 && (
              <div className="flex items-center gap-1.5 rounded-[4px] bg-[#151719] px-3 py-1 font-mono text-sm font-semibold text-[#C6A56B]">
                <Clock className="h-3.5 w-3.5" />
                {formatClock(playerColor === "w" ? whiteClock : blackClock)}
              </div>
            )}
          </div>
        </div>

        {/* Right: Controls, Move List & Grounded AI Chess Tutor */}
        <div className="flex min-h-0 flex-col gap-2.5 lg:col-span-5 xl:col-span-4">
          <div className="academy-panel grid shrink-0 grid-cols-4 gap-2 p-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={isAiThinking || moveLog.length === 0 || isGameOver}
              className="flex flex-col items-center gap-1 rounded-[4px] bg-[#282C2F] py-2 text-xs text-[#F2EBDD] hover:bg-[#33383C] disabled:opacity-40"
            >
              <Undo2 className="h-4 w-4" />
              {t.play.undo}
            </button>
            <button
              type="button"
              onClick={() => setOrientation((o) => (o === "w" ? "b" : "w"))}
              className="flex flex-col items-center gap-1 rounded-[4px] bg-[#282C2F] py-2 text-xs text-[#F2EBDD] hover:bg-[#33383C]"
            >
              <RotateCcw className="h-4 w-4" />
              {t.play.flip}
            </button>
            <button
              type="button"
              onClick={handleAskHint}
              disabled={isGameOver}
              className="flex flex-col items-center gap-1 rounded-[4px] bg-[#282C2F] py-2 text-xs text-[#C6A56B] hover:bg-[#33383C] disabled:opacity-40"
            >
              <HelpCircle className="h-4 w-4" />
              {t.play.hint}
            </button>
            <button
              type="button"
              onClick={() =>
                isGameOver
                  ? handleRestart(playerColor, timeLimitSec)
                  : setResignedBy(playerColor)
              }
              className="flex flex-col items-center gap-1 rounded-[4px] bg-[#282C2F] py-2 text-xs text-[#C26B63] hover:bg-[#33383C]"
            >
              <Flag className="h-4 w-4" />
              {isGameOver ? t.play.newBtn : t.play.resign}
            </button>
          </div>

          <div className="academy-panel flex shrink-0 flex-col gap-2.5 p-3.5">
            <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-[#C6A56B]" />
                <span className="font-serif text-lg font-semibold text-[#F2EBDD]">
                  {t.play.tutorTitle}
                </span>
              </div>
              <span className="rounded-[4px] bg-[#151719] px-2 py-0.5 font-mono text-xs text-[#C6A56B]">
                {t.play.evalLabel} {evalDisplay}
              </span>
            </div>

            <div
              className={`rounded-[5px] border p-3 text-sm ${
                activeInsight.quality === "great"
                  ? "border-[#8EAA83]/45 bg-[#8EAA83]/10"
                  : activeInsight.quality === "mistake"
                    ? "border-[#C26B63]/45 bg-[#C26B63]/10"
                    : "border-[#F2EBDD]/10 bg-[#1B1E21]"
              }`}
            >
              <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#C6A56B]">
                <Sparkles className="h-3.5 w-3.5" />
                {activeInsight.headline}
              </div>
              <p className="leading-relaxed text-[#F2EBDD]/95">
                {activeInsight.explanation}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[t.play.quickEval, t.play.quickCastle, t.play.quickHint].map(
                (q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void handleAskQuestion(q)}
                    className="rounded-[4px] border border-[#F2EBDD]/10 bg-[#282C2F] px-2.5 py-1 text-[11px] text-[#A7A298] hover:text-[#F2EBDD]"
                  >
                    {q}
                  </button>
                )
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleAskQuestion(tutorQuestion);
              }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <MessageSquare className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#A7A298]" />
                <input
                  value={tutorQuestion}
                  onChange={(e) => setTutorQuestion(e.target.value)}
                  placeholder={t.play.askPlaceholder}
                  className="w-full rounded-[5px] border border-[#F2EBDD]/10 bg-[#151719] py-2 pl-8 pr-3 text-xs text-[#F2EBDD] placeholder:text-[#A7A298]/60 focus:border-[#C6A56B] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                aria-label="Ask Tutor"
                className="rounded-[5px] bg-[#C6A56B] p-2 text-[#151719]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

          <div className="academy-panel flex min-h-0 flex-1 flex-col p-3.5">
            <div className="mb-2 flex shrink-0 items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A7A298]">
                {t.play.moveHistory}
              </span>
              <span className="font-mono text-xs text-[#A7A298]">
                {moveLog.length} {t.play.ply}
              </span>
            </div>
            <div className="min-h-[120px] flex-1 overflow-y-auto rounded-[4px] border border-[#F2EBDD]/10 bg-[#151719] p-2 font-mono text-xs">
              {movePairs.length === 0 ? (
                <div className="p-3 text-center text-[#A7A298]">
                  {t.play.movesEmpty}
                </div>
              ) : (
                <div className="space-y-1">
                  {movePairs.map((pair) => (
                    <div
                      key={pair.num}
                      className="grid grid-cols-12 items-center rounded px-2 py-1 hover:bg-[#202426]"
                    >
                      <span className="col-span-2 text-[#A7A298]">
                        {pair.num}.
                      </span>
                      <span className="col-span-5 text-[#F2EBDD]">{pair.w}</span>
                      <span className="col-span-5 text-[#A7A298]">
                        {pair.b ?? ""}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {gameResultInfo && (
            <div className="academy-panel-elevated shrink-0 border-[#C6A56B]/40 p-3.5">
              <div className="flex items-center gap-2 text-[#C6A56B]">
                <Trophy className="h-5 w-5" />
                <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
                  {gameResultInfo.label}
                </h2>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-[4px] bg-[#151719] p-2">
                  <div className="font-mono text-lg font-semibold text-[#8EAA83]">
                    {accuracyPct}%
                  </div>
                  <div className="text-[11px] text-[#A7A298]">
                    {t.play.accuracy}
                  </div>
                </div>
                <div className="rounded-[4px] bg-[#151719] p-2">
                  <div className="font-mono text-lg font-semibold text-[#F2EBDD]">
                    {goodMovesCount}
                  </div>
                  <div className="text-[11px] text-[#A7A298]">
                    {t.play.solidBest}
                  </div>
                </div>
                <div className="rounded-[4px] bg-[#151719] p-2">
                  <div className="font-mono text-lg font-semibold text-[#C26B63]">
                    {mistakesCount}
                  </div>
                  <div className="text-[11px] text-[#A7A298]">
                    {t.play.mistakes}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleRestart(playerColor, timeLimitSec)}
                  className="flex-1 rounded-[5px] bg-[#C6A56B] py-2 text-xs font-semibold text-[#151719]"
                >
                  {t.play.rematch}
                </button>
                <Link
                  href="/train"
                  className="flex-1 rounded-[5px] border border-[#F2EBDD]/15 bg-[#202426] py-2 text-center text-xs font-medium text-[#F2EBDD]"
                >
                  {t.play.trainingRoom}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {pendingPromo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="academy-panel-elevated w-full max-w-sm p-5">
            <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
              {t.play.promoteTitle}
            </h2>
            <p className="mt-1 text-xs text-[#A7A298]">
              {t.play.promoteDesc} {pendingPromo.to}:
            </p>
            <div className="mt-4 grid grid-cols-4 gap-2.5">
              {(["q", "r", "b", "n"] as const).map((promo) => (
                <button
                  key={promo}
                  type="button"
                  onClick={() =>
                    void commitPlayerMove(
                      pendingPromo.from,
                      pendingPromo.to,
                      promo
                    )
                  }
                  className="flex flex-col items-center gap-1 rounded-[5px] border border-[#C6A56B]/30 bg-[#202426] py-3 text-3xl text-[#F2EBDD] hover:border-[#C6A56B] hover:bg-[#282C2F]"
                >
                  <span>{PIECE_UNICODE[playerColor][promo]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
