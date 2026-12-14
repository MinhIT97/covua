"use client";

import React, { useState } from "react";
import { Box, Eye, Grid2X2, RotateCcw } from "lucide-react";
import {
  BoardMap,
  BoardThemeId,
  CameraPreset,
  PieceColor,
  PieceSkinId,
  Square,
} from "@/types/chess";
import { BOARD_THEMES, PIECE_SKINS } from "@/lib/chess/themes";
import { useAcademyStore } from "@/store/useAcademyStore";
import { getT } from "@/lib/i18n/translations";
import { Chessboard3D } from "@/components/chess/Chessboard3D";
import { Chessboard2D } from "@/components/chess/Chessboard2D";

interface ChessStageProps {
  board: BoardMap;
  selectedSquare?: Square | null;
  legalMoves?: Square[];
  lastMove?: { from: Square; to: Square } | null;
  checkSquare?: Square | null;
  highlightSquares?: Square[];
  highlightTone?: "gold" | "sage" | "wood";
  targetSquares?: Square[];
  onSquareClick?: (square: Square) => void;
  onPieceDrop?: (from: Square, to: Square) => void;
  orientation?: PieceColor;
  interactive?: boolean;
  heightClass?: string;
  containerClassName?: string;
  caption?: string;
}

export const ChessStage: React.FC<ChessStageProps> = ({
  board,
  selectedSquare,
  legalMoves,
  lastMove,
  checkSquare,
  highlightSquares,
  highlightTone,
  targetSquares,
  onSquareClick,
  onPieceDrop,
  orientation = "w",
  interactive = true,
  heightClass = "h-[460px] sm:h-[540px] lg:h-[620px]",
  containerClassName = "",
  caption,
}) => {
  const {
    locale,
    boardMode,
    setBoardMode,
    showCoordinates,
    setShowCoordinates,
    boardTheme,
    setBoardTheme,
    pieceSkin,
    setPieceSkin,
  } = useAcademyStore();
  const t = getT(locale);

  const [cameraPreset, setCameraPreset] = useState<CameraPreset>(
    orientation === "b" ? "black" : "classic"
  );

  return (
    <div
      className={`academy-panel flex flex-col overflow-hidden ${containerClassName}`}
    >
      {/* Subtle Architectural Stage Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-1.5 border-b border-foreground/10 bg-inset px-2.5 py-1.5 sm:px-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setBoardMode("3d")}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[4px] px-2 py-1 text-xs font-medium transition ${
              boardMode === "3d"
                ? "bg-gold text-gold-contrast"
                : "bg-elevated text-muted hover:text-foreground"
            }`}
          >
            <Box className="h-3.5 w-3.5 shrink-0" />
            {t.stage.board3d}
          </button>
          <button
            type="button"
            onClick={() => setBoardMode("2d")}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[4px] px-2 py-1 text-xs font-medium transition ${
              boardMode === "2d"
                ? "bg-gold text-gold-contrast"
                : "bg-elevated text-muted hover:text-foreground"
            }`}
          >
            <Grid2X2 className="h-3.5 w-3.5 shrink-0" />
            {t.stage.board2d}
          </button>

          <button
            type="button"
            onClick={() => setShowCoordinates(!showCoordinates)}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] px-2 py-1 font-mono text-xs transition ${
              showCoordinates
                ? "bg-elevated text-foreground border border-foreground/15"
                : "bg-surface text-muted border border-transparent"
            }`}
            title="a-h, 1-8"
          >
            a1–h8
          </button>

          <select
            value={boardTheme}
            onChange={(e) => setBoardTheme(e.target.value as BoardThemeId)}
            aria-label={locale === "vi" ? "Chọn mẫu bàn cờ" : "Select Board"}
            title={locale === "vi" ? "Đổi mẫu bàn cờ" : "Change Chessboard"}
            className="max-w-[116px] truncate rounded-[4px] border border-foreground/15 bg-surface px-2 py-1 text-[11px] font-medium text-foreground focus:border-gold focus:outline-none sm:max-w-[138px] sm:text-xs"
          >
            {(Object.keys(BOARD_THEMES) as BoardThemeId[]).map((id) => {
              const b = BOARD_THEMES[id];
              return (
                <option key={id} value={id}>
                  {locale === "vi" ? b.nameVi ?? b.name : b.name}
                </option>
              );
            })}
          </select>

          <select
            value={pieceSkin}
            onChange={(e) => setPieceSkin(e.target.value as PieceSkinId)}
            aria-label={locale === "vi" ? "Chất liệu quân cờ" : "Piece Material"}
            title={locale === "vi" ? "Đổi chất liệu quân cờ" : "Change Piece Material"}
            className="max-w-[116px] truncate rounded-[4px] border border-foreground/15 bg-surface px-2 py-1 text-[11px] font-medium text-foreground focus:border-gold focus:outline-none sm:max-w-[138px] sm:text-xs"
          >
            {(Object.keys(PIECE_SKINS) as PieceSkinId[]).map((id) => {
              const s = PIECE_SKINS[id];
              return (
                <option key={id} value={id}>
                  {locale === "vi" ? s.nameVi : s.name}
                </option>
              );
            })}
          </select>
        </div>

        {boardMode === "3d" && (
          <div className="flex flex-wrap items-center gap-1">
            <Eye className="mr-0.5 hidden h-3.5 w-3.5 text-muted sm:block" />
            {(
              [
                { id: "classic", label: t.stage.viewClassic },
                { id: "white", label: t.stage.viewWhite },
                { id: "black", label: t.stage.viewBlack },
                { id: "top", label: t.stage.viewTop },
              ] as { id: CameraPreset; label: string }[]
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setCameraPreset(p.id)}
                className={`whitespace-nowrap rounded-[4px] px-2 py-1 text-[11px] transition sm:text-xs ${
                  cameraPreset === p.id
                    ? "bg-elevated text-gold border border-gold/40"
                    : "text-muted hover:bg-elevated hover:text-foreground"
                }`}
              >
                {p.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                setCameraPreset(orientation === "b" ? "black" : "classic")
              }
              title={t.stage.resetCamera}
              className="rounded-[4px] p-1 text-muted hover:bg-elevated hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Main 3D / 2D Canvas */}
      <div className={`relative w-full min-h-0 ${heightClass}`}>
        {boardMode === "3d" ? (
          <Chessboard3D
            board={board}
            selectedSquare={selectedSquare}
            legalMoves={legalMoves}
            lastMove={lastMove}
            checkSquare={checkSquare}
            highlightSquares={highlightSquares}
            highlightTone={highlightTone}
            targetSquares={targetSquares}
            onSquareClick={onSquareClick}
            onPieceDrop={onPieceDrop}
            cameraPreset={cameraPreset}
            orientation={orientation}
            showCoordinates={showCoordinates}
            boardThemeId={boardTheme}
            pieceSkinId={pieceSkin}
            interactive={interactive}
          />
        ) : (
          <Chessboard2D
            board={board}
            selectedSquare={selectedSquare}
            legalMoves={legalMoves}
            lastMove={lastMove}
            checkSquare={checkSquare}
            highlightSquares={highlightSquares}
            highlightTone={highlightTone}
            targetSquares={targetSquares}
            onSquareClick={onSquareClick}
            orientation={orientation}
            showCoordinates={showCoordinates}
            boardThemeId={boardTheme}
            pieceSkinId={pieceSkin}
            interactive={interactive}
          />
        )}
      </div>

      {caption && (
        <div className="shrink-0 border-t border-foreground/10 bg-inset px-3 py-1.5 text-center text-xs text-muted">
          {caption}
        </div>
      )}
    </div>
  );
};
