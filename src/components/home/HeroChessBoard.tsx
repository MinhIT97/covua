"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Chess } from "chess.js";
import { Play, RotateCcw } from "lucide-react";
import { ChessStage } from "@/components/chess/ChessStage";
import { fenToBoardMap } from "@/lib/chess/sandboxRules";
import { useAcademyStore } from "@/store/useAcademyStore";
import { getT } from "@/lib/i18n/translations";
import { Square } from "@/types/chess";

const SHOWCASE_MOVES = ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5"];

export const HeroChessBoard: React.FC = () => {
  const locale = useAcademyStore((s) => s.locale);
  const t = getT(locale);

  const chessRef = useRef(new Chess());
  const [fen, setFen] = useState(chessRef.current.fen());
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(
    null
  );
  const [isDemoRunning, setIsDemoRunning] = useState(false);
  const [customStatus, setCustomStatus] = useState<string | null>(null);

  const boardMap = useMemo(() => fenToBoardMap(fen), [fen]);

  const legalMoves = useMemo(() => {
    if (!selected) return [];
    const c = new Chess(fen);
    return c.moves({ square: selected, verbose: true }).map((m) => m.to as Square);
  }, [fen, selected]);

  const checkSquare = useMemo(() => {
    const c = new Chess(fen);
    if (!c.inCheck()) return null;
    const turn = c.turn();
    const grid = c.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = grid[r][f];
        if (cell && cell.type === "k" && cell.color === turn) {
          return cell.square as Square;
        }
      }
    }
    return null;
  }, [fen]);

  const tryMove = (from: Square, to: Square) => {
    const c = chessRef.current;
    try {
      const move = c.move({ from, to, promotion: "q" });
      if (move) {
        setFen(c.fen());
        setLastMove({ from, to });
        setSelected(null);
        const nextSide =
          locale === "vi"
            ? c.turn() === "w"
              ? "Trắng"
              : "Đen"
            : c.turn() === "w"
              ? "White"
              : "Black";
        setCustomStatus(
          c.isCheckmate()
            ? `${locale === "vi" ? "Chiếu hết!" : "Checkmate!"} ${move.san}`
            : c.inCheck()
              ? `${move.san} — ${locale === "vi" ? "Chiếu!" : "Check!"} ${nextSide}`
              : `${move.san} · ${nextSide}`
        );
        return true;
      }
    } catch {
      return false;
    }
    return false;
  };

  const handleSquareClick = (sq: Square) => {
    if (isDemoRunning) return;
    const c = chessRef.current;

    if (selected && legalMoves.includes(sq)) {
      tryMove(selected, sq);
      return;
    }

    const piece = c.get(sq);
    if (piece && piece.color === c.turn()) {
      setSelected(sq === selected ? null : sq);
      return;
    }
    setSelected(null);
  };

  const handlePieceDrop = (from: Square, to: Square) => {
    if (isDemoRunning) return;
    tryMove(from, to);
  };

  const handleReset = () => {
    setIsDemoRunning(false);
    chessRef.current = new Chess();
    setFen(chessRef.current.fen());
    setSelected(null);
    setLastMove(null);
    setCustomStatus(t.home.heroReset);
  };

  useEffect(() => {
    if (!isDemoRunning) return;
    chessRef.current = new Chess();
    setFen(chessRef.current.fen());
    setSelected(null);
    setLastMove(null);
    let idx = 0;

    const timer = setInterval(() => {
      if (idx >= SHOWCASE_MOVES.length) {
        setIsDemoRunning(false);
        setCustomStatus(t.home.heroShowcaseDone);
        clearInterval(timer);
        return;
      }
      const san = SHOWCASE_MOVES[idx];
      const m = chessRef.current.move(san);
      if (m) {
        setFen(chessRef.current.fen());
        setLastMove({ from: m.from as Square, to: m.to as Square });
        setCustomStatus(
          `${Math.floor(idx / 2) + 1}.${idx % 2 === 0 ? "" : ".."} ${m.san}`
        );
      }
      idx += 1;
    }, 900);

    return () => clearInterval(timer);
  }, [isDemoRunning, t.home.heroShowcaseDone]);

  return (
    <div className="flex flex-col gap-3">
      <ChessStage
        board={boardMap}
        selectedSquare={selected}
        legalMoves={legalMoves}
        lastMove={lastMove}
        checkSquare={checkSquare}
        onSquareClick={handleSquareClick}
        onPieceDrop={handlePieceDrop}
        heightClass="h-[430px] sm:h-[520px] lg:h-[570px]"
        caption={customStatus ?? t.home.heroReady}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="text-xs text-[#A7A298]">{t.home.heroTip}</div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDemoRunning(true)}
            disabled={isDemoRunning}
            className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#C6A56B]/35 bg-[#202426] px-3 py-1.5 text-xs font-medium text-[#C6A56B] transition hover:bg-[#282C2F] disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5" />
            {isDemoRunning ? t.home.playingShowcase : t.home.previewItalian}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#F2EBDD]/10 bg-[#202426] px-3 py-1.5 text-xs font-medium text-[#F2EBDD] transition hover:bg-[#282C2F]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.home.resetBoard}
          </button>
        </div>
      </div>
    </div>
  );
};
