"use client";

import React from "react";
import {
  BoardMap,
  BoardThemeId,
  PieceColor,
  PieceSkinId,
  PieceType,
  Square,
} from "@/types/chess";
import { getSafeBoardTheme, getSafePieceSkin } from "@/lib/chess/themes";
import {
  FILES,
  RANKS,
  isLightSquare,
} from "@/lib/chess/sandboxRules";

interface Chessboard2DProps {
  board: BoardMap;
  selectedSquare?: Square | null;
  legalMoves?: Square[];
  lastMove?: { from: Square; to: Square } | null;
  checkSquare?: Square | null;
  highlightSquares?: Square[];
  highlightTone?: "gold" | "sage" | "wood";
  targetSquares?: Square[];
  onSquareClick?: (square: Square) => void;
  orientation?: PieceColor;
  showCoordinates?: boolean;
  boardThemeId?: BoardThemeId;
  pieceSkinId?: PieceSkinId;
  interactive?: boolean;
}

const PIECE_UNICODE: Record<PieceColor, Record<PieceType, string>> = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" },
};

const PIECE_GLYPHS: Record<PieceType, React.ReactNode> = {
  p: (
    <path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" />
  ),
  r: (
    <path d="M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5l-3 3v12l2 3H12l2-3V17l-3-3z" />
  ),
  n: (
    <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" />
  ),
  b: (
    <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2zm6-4c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2zM25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z" />
  ),
  q: (
    <path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26zm0 3c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0zM6 12a2 2 0 1 1 4 0 2 2 0 1 1-4 0zm10-4a2 2 0 1 1 4 0 2 2 0 1 1-4 0zm9 0a2 2 0 1 1 4 0 2 2 0 1 1-4 0zm10 4a2 2 0 1 1 4 0 2 2 0 1 1-4 0z" />
  ),
  k: (
    <path d="M22.5 11.63V6M20 8h5M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" />
  ),
};

export const Chessboard2D: React.FC<Chessboard2DProps> = ({
  board,
  selectedSquare = null,
  legalMoves = [],
  lastMove = null,
  checkSquare = null,
  highlightSquares = [],
  highlightTone = "gold",
  targetSquares = [],
  onSquareClick,
  orientation = "w",
  showCoordinates = true,
  boardThemeId = "walnut-maple",
  pieceSkinId = "tournament-staunton",
  interactive = true,
}) => {
  const theme = getSafeBoardTheme(boardThemeId);
  const skin = getSafePieceSkin(pieceSkinId);
  const legalSet = new Set(legalMoves);
  const highlightSet = new Set(highlightSquares);
  const targetSet = new Set(targetSquares);

  const orderedRanks = orientation === "w" ? RANKS : [...RANKS].reverse();
  const orderedFiles = orientation === "w" ? FILES : [...FILES].reverse();

  const highlightOverlay =
    highlightTone === "sage"
      ? "rgba(142, 170, 131, 0.42)"
      : highlightTone === "wood"
        ? "rgba(181, 139, 98, 0.42)"
        : "rgba(198, 165, 107, 0.42)";

  return (
    <div
      className="flex h-full w-full items-center justify-center rounded-[6px] bg-background p-2 sm:p-3"
      style={{ containerType: "size" }}
    >
      <div
        className="aspect-square rounded-[4px] p-2 sm:p-3 shadow-2xl"
        style={{
          width: "min(96cqw, 96cqh, 660px)",
          height: "min(96cqw, 96cqh, 660px)",
          backgroundColor: theme.frameWood,
          border: `1px solid ${theme.frameAccent}55`,
        }}
      >
        <div className="grid h-full w-full grid-cols-8 grid-rows-8 overflow-hidden border border-[#C6A56B]/40">
          {orderedRanks.map((rank, rIdx) =>
            orderedFiles.map((file, fIdx) => {
              const sq = `${file}${rank}` as Square;
              const light = isLightSquare(sq);
              const piece = board[sq];
              const isSelected = selectedSquare === sq;
              const isLegal = legalSet.has(sq);
              const isLast = lastMove?.from === sq || lastMove?.to === sq;
              const isCheck = checkSquare === sq;
              const isHighlighted = highlightSet.has(sq);
              const isTarget = targetSet.has(sq);

              return (
                <button
                  key={sq}
                  type="button"
                  disabled={!interactive}
                  onClick={() => interactive && onSquareClick?.(sq)}
                  aria-label={`Square ${sq}${
                    piece
                      ? ` ${piece.color === "w" ? "White" : "Black"} ${piece.type}`
                      : ""
                  }`}
                  className="relative flex items-center justify-center focus:outline-none"
                  style={{
                    backgroundColor: light ? theme.lightSquare : theme.darkSquare,
                  }}
                >
                  {isLast && !isSelected && (
                    <span className="pointer-events-none absolute inset-0 bg-[#C6A56B]/30" />
                  )}
                  {isHighlighted && (
                    <span
                      className="pointer-events-none absolute inset-0"
                      style={{ backgroundColor: highlightOverlay }}
                    />
                  )}
                  {isSelected && (
                    <span className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-[#C6A56B] bg-[#C6A56B]/30" />
                  )}
                  {isCheck && (
                    <span className="pointer-events-none absolute inset-0 bg-[#C26B63]/55" />
                  )}
                  {isTarget && (
                    <span className="pointer-events-none absolute h-[74%] w-[74%] rounded-full border-2 border-[#C6A56B]" />
                  )}

                  {showCoordinates && fIdx === 0 && (
                    <span
                      className="pointer-events-none absolute left-1 top-0.5 font-mono text-[10px] font-semibold opacity-75"
                      style={{ color: light ? theme.darkSquare : theme.lightSquare }}
                    >
                      {rank}
                    </span>
                  )}
                  {showCoordinates && rIdx === 7 && (
                    <span
                      className="pointer-events-none absolute bottom-0.5 right-1 font-mono text-[10px] font-semibold opacity-75"
                      style={{ color: light ? theme.darkSquare : theme.lightSquare }}
                    >
                      {file}
                    </span>
                  )}

                  {piece && (
                    <svg
                      viewBox="0 0 45 45"
                      className="relative z-10 h-[78%] w-[78%] drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]"
                      aria-label={PIECE_UNICODE[piece.color][piece.type]}
                    >
                      <g
                        fill={piece.color === "w" ? skin.whiteColor : skin.blackColor}
                        stroke={piece.color === "w" ? "#2E2419" : "#D6C5A3"}
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {PIECE_GLYPHS[piece.type]}
                      </g>
                    </svg>
                  )}

                  {isLegal && !piece && (
                    <span className="pointer-events-none relative z-20 h-3.5 w-3.5 rounded-full bg-[#8EAA83]/90 shadow-sm" />
                  )}
                  {isLegal && piece && (
                    <span className="pointer-events-none absolute inset-1 z-20 rounded-full border-[3px] border-[#C26B63]/90" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
