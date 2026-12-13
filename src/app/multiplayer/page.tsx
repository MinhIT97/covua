"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Chess } from "chess.js";
import { Copy, Globe, RotateCcw, Shield, Users } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ChessStage } from "@/components/chess/ChessStage";
import { fenToBoardMap } from "@/lib/chess/sandboxRules";
import { getT } from "@/lib/i18n/translations";
import { useAcademyStore } from "@/store/useAcademyStore";
import { Square } from "@/types/chess";

export default function MultiplayerPage() {
  const locale = useAcademyStore((s) => s.locale);
  const t = getT(locale);

  const chessRef = useRef(new Chess());
  const [fen, setFen] = useState(chessRef.current.fen());
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(
    null
  );
  const [roomCode, setRoomCode] = useState("ACADEMY-4829");
  const [copied, setCopied] = useState(false);

  const boardMap = useMemo(() => fenToBoardMap(fen), [fen]);
  const legalMoves = useMemo(() => {
    if (!selected) return [];
    return new Chess(fen)
      .moves({ square: selected, verbose: true })
      .map((m) => m.to as Square);
  }, [fen, selected]);

  const handleMove = (from: Square, to: Square) => {
    try {
      const m = chessRef.current.move({ from, to, promotion: "q" });
      if (m) {
        setFen(chessRef.current.fen());
        setLastMove({ from, to });
        setSelected(null);
      }
    } catch {
      // ignore invalid
    }
  };

  const handleSquareClick = (sq: Square) => {
    if (selected && legalMoves.includes(sq)) {
      handleMove(selected, sq);
      return;
    }
    const piece = chessRef.current.get(sq);
    if (piece && piece.color === chessRef.current.turn()) {
      setSelected(sq === selected ? null : sq);
      return;
    }
    setSelected(null);
  };

  const copyInvite = () => {
    navigator.clipboard?.writeText(
      `${typeof window !== "undefined" ? window.location.origin : ""}/multiplayer?room=${roomCode}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const turnLabel =
    locale === "vi"
      ? chessRef.current.turn() === "w"
        ? "Quân Trắng"
        : "Quân Đen"
      : chessRef.current.turn() === "w"
        ? "White"
        : "Black";

  return (
    <div className="flex min-h-screen flex-col bg-[#151719] text-[#F2EBDD] lg:h-dvh lg:overflow-hidden">
      <Navbar />
      <main className="mx-auto flex w-full max-w-[1600px] flex-col px-4 py-2.5 sm:px-6 lg:min-h-0 lg:flex-1 lg:overflow-hidden">
        <div className="mb-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-3">
            <h1 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
              {t.multiplayer.title}
            </h1>
            <span className="hidden text-[11px] uppercase tracking-[0.14em] text-[#8EAA83] sm:inline">
              {t.multiplayer.eyebrow}
            </span>
          </div>
          <Link
            href="/play"
            className="inline-flex items-center gap-2 rounded-[5px] bg-[#C6A56B] px-3.5 py-1.5 text-xs font-semibold text-[#151719]"
          >
            {t.multiplayer.playAiNow}
          </Link>
        </div>

        <div className="grid flex-1 min-h-0 grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex min-h-0 flex-col lg:col-span-7 xl:col-span-8">
            <ChessStage
              board={boardMap}
              selectedSquare={selected}
              legalMoves={legalMoves}
              lastMove={lastMove}
              onSquareClick={handleSquareClick}
              onPieceDrop={handleMove}
              containerClassName="lg:flex-1 lg:min-h-0"
              heightClass="h-[340px] sm:h-[440px] lg:h-auto lg:flex-1"
              caption={`${t.multiplayer.otbCaption} · ${turnLabel} ${t.multiplayer.toMove}`}
            />
          </div>

          <div className="min-h-0 space-y-3 lg:col-span-5 xl:col-span-4 lg:overflow-y-auto">
            <div className="academy-panel p-5">
              <div className="flex items-center gap-2 text-[#C6A56B]">
                <Users className="h-4 w-4" />
                <h2 className="font-serif text-2xl font-semibold text-[#F2EBDD]">
                  {t.multiplayer.privateTitle}
                </h2>
              </div>
              <p className="mt-2 text-sm text-[#A7A298]">
                {t.multiplayer.privateDesc}
              </p>

              <div className="mt-4 flex items-center gap-2">
                <input
                  readOnly
                  value={roomCode}
                  className="w-full rounded-[5px] border border-[#F2EBDD]/15 bg-[#151719] px-3 py-2 font-mono text-sm text-[#F2EBDD]"
                />
                <button
                  type="button"
                  onClick={() =>
                    setRoomCode(
                      `ACADEMY-${Math.floor(1000 + Math.random() * 9000)}`
                    )
                  }
                  className="shrink-0 rounded-[5px] border border-[#F2EBDD]/15 bg-[#282C2F] px-3 py-2 text-xs font-medium text-[#F2EBDD]"
                >
                  {t.multiplayer.newCode}
                </button>
                <button
                  type="button"
                  onClick={copyInvite}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-[5px] bg-[#C6A56B] px-3 py-2 text-xs font-semibold text-[#151719]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? t.multiplayer.copied : t.multiplayer.invite}
                </button>
              </div>
            </div>

            <div className="academy-panel p-5">
              <div className="flex items-center gap-2 text-[#8EAA83]">
                <Globe className="h-4 w-4" />
                <h2 className="font-serif text-xl font-semibold text-[#F2EBDD]">
                  {t.multiplayer.queuesTitle}
                </h2>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {[
                  { name: "Blitz", time: "5 + 0" },
                  { name: "Rapid", time: "10 + 0" },
                  { name: "Classical", time: "15 + 10" },
                ].map((q) => (
                  <div
                    key={q.name}
                    className="rounded-[5px] border border-[#F2EBDD]/10 bg-[#1B1E21] p-3 text-center"
                  >
                    <div className="text-sm font-semibold text-[#F2EBDD]">
                      {q.name}
                    </div>
                    <div className="font-mono text-xs text-[#C6A56B]">
                      {q.time}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-2.5 rounded-[5px] border border-[#C6A56B]/25 bg-[#1B1E21] p-3 text-xs text-[#A7A298]">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A56B]" />
                <span>
                  <strong className="text-[#F2EBDD]">
                    {t.multiplayer.phase3Title}
                  </strong>{" "}
                  {t.multiplayer.phase3Desc}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  chessRef.current = new Chess();
                  setFen(chessRef.current.fen());
                  setSelected(null);
                  setLastMove(null);
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-[5px] border border-[#F2EBDD]/15 bg-[#282C2F] py-2.5 text-xs font-medium text-[#F2EBDD] hover:bg-[#32373B]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.multiplayer.resetOtb}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
