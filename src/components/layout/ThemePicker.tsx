"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Palette, Sparkles, X } from "lucide-react";
import {
  BOARD_THEMES,
  PIECE_SKINS,
  UI_THEMES,
  getUiThemeLabel,
} from "@/lib/chess/themes";
import { useAcademyStore } from "@/store/useAcademyStore";
import { BoardThemeId, PieceSkinId, UiThemeId } from "@/types/chess";

const SHORT_BOARD_NAMES: Record<BoardThemeId, { en: string; vi: string }> = {
  "walnut-maple": { en: "Walnut", vi: "Óc Chó" },
  "ebony-boxwood": { en: "Ebony", vi: "Gỗ Mun" },
  "olive-cream": { en: "Olive", vi: "Ô-Liu" },
  "mahogany-cream": { en: "Mahogany", vi: "Gỗ Gụ" },
  "nordic-slate": { en: "Slate", vi: "Đá Phiến" },
  "royal-plate": { en: "3D Royal", vi: "3D Huy Hiệu" },
  "infernal-frost": { en: "3D Fire/Ice", vi: "3D Băng Hỏa" },
  "ocean-crest": { en: "3D Ocean", vi: "3D Đại Dương" },
};

const SHORT_PIECE_NAMES: Record<PieceSkinId, { en: string; vi: string }> = {
  "tournament-staunton": { en: "Boxwood", vi: "Gỗ Mun" },
  "rosewood-ivory": { en: "Rosewood", vi: "Cẩm Lai" },
  "marble-carrara": { en: "Marble", vi: "Cẩm Thạch" },
  "obsidian-gold": { en: "24K Gold", vi: "Vàng 24K" },
  "jade-alabaster": { en: "Jade", vi: "Ngọc Bích" },
  "crystal-quartz": { en: "Crystal", vi: "Pha Lê" },
};

export const ThemePicker: React.FC = () => {
  const {
    locale,
    uiTheme,
    setUiTheme,
    boardTheme,
    setBoardTheme,
    pieceSkin,
    setPieceSkin,
  } = useAcademyStore();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const applyUiPresetWithBoard = (id: UiThemeId) => {
    const preset = UI_THEMES[id];
    setUiTheme(id);
    setBoardTheme(preset.recommendedBoard);
    setPieceSkin(preset.recommendedPiece);
  };

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={locale === "vi" ? "Chọn giao diện màu" : "Choose theme"}
        title={locale === "vi" ? "Giao diện & Bàn cờ" : "Themes & Board"}
        className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[5px] border px-2.5 text-xs font-medium transition ${
          open
            ? "border-gold bg-elevated text-gold"
            : "border-foreground/15 bg-surface text-foreground hover:border-gold/50"
        }`}
      >
        <Palette className="h-3.5 w-3.5 text-gold" />
        <span className="hidden sm:inline">
          {locale === "vi" ? "Giao diện" : "Theme"}
        </span>
      </button>

      {open && (
        <div className="academy-panel-elevated fixed right-3 top-14 z-50 flex max-h-[82vh] w-[calc(100vw-24px)] max-w-[400px] flex-col overflow-hidden sm:absolute sm:right-0 sm:top-10 sm:w-[400px]">
          <div className="flex shrink-0 items-center justify-between border-b border-foreground/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="font-serif text-base font-semibold text-foreground">
                {locale === "vi"
                  ? "Phối Màu & Bàn Cờ 3D"
                  : "Atmosphere & 3D Studio"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded p-1 text-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="overflow-y-auto p-4">

          {/* 5 UI Color Themes */}
          <div className="mb-4">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
              {locale === "vi" ? "Tông màu giao diện" : "UI Color Theme"}
            </div>
            <div className="space-y-1.5">
              {(Object.keys(UI_THEMES) as UiThemeId[]).map((id) => {
                const preset = UI_THEMES[id];
                const active = uiTheme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => applyUiPresetWithBoard(id)}
                    className={`flex w-full items-center justify-between rounded-[5px] border px-2.5 py-2 text-left transition ${
                      active
                        ? "border-gold bg-surface"
                        : "border-foreground/10 bg-inset hover:border-foreground/25"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-6 w-9 shrink-0 overflow-hidden rounded-[3px] border border-foreground/20">
                        <span
                          className="h-full w-1/3"
                          style={{ backgroundColor: preset.bgPrimary }}
                        />
                        <span
                          className="h-full w-1/3"
                          style={{ backgroundColor: preset.bgSurface }}
                        />
                        <span
                          className="h-full w-1/3"
                          style={{ backgroundColor: preset.accentGold }}
                        />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-foreground">
                          {getUiThemeLabel(preset, locale)}
                        </div>
                        <div className="text-[11px] text-muted">
                          {locale === "vi"
                            ? preset.descriptionVi
                            : preset.description}
                        </div>
                      </div>
                    </div>
                    {active && <Check className="h-4 w-4 shrink-0 text-gold" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 8 3D Boards (5 Woods + 3 Sculpted GLB Models) */}
          <div className="mb-4">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
              {locale === "vi" ? "Mẫu bàn cờ (Gỗ & 3D Điêu Khắc)" : "Chessboards (Woods & 3D Models)"}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(BOARD_THEMES) as BoardThemeId[]).map((id) => {
                const b = BOARD_THEMES[id];
                const active = boardTheme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setBoardTheme(id)}
                    title={locale === "vi" ? b.nameVi ?? b.name : b.name}
                    className={`flex items-center justify-between gap-2 rounded-[5px] border px-2 py-1.5 text-left transition ${
                      active
                        ? "border-gold bg-surface"
                        : "border-foreground/10 bg-inset hover:border-foreground/25"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <div className="flex h-5 w-5 shrink-0 overflow-hidden rounded-[3px] border border-foreground/20">
                        <span
                          className="h-full w-1/2"
                          style={{ backgroundColor: b.lightSquare }}
                        />
                        <span
                          className="h-full w-1/2"
                          style={{ backgroundColor: b.darkSquare }}
                        />
                      </div>
                      <span className="truncate text-[11px] font-medium text-foreground">
                        {locale === "vi"
                          ? SHORT_BOARD_NAMES[id].vi
                          : SHORT_BOARD_NAMES[id].en}
                      </span>
                    </div>
                    {b.isSculptedModel && (
                      <span className="shrink-0 rounded bg-gold/20 px-1 py-0.5 font-mono text-[9px] font-semibold text-gold">
                        GLB
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Piece Finishes */}
          <div>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
              {locale === "vi" ? "Chất liệu quân cờ" : "Piece Finish"}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(PIECE_SKINS) as PieceSkinId[]).map((id) => {
                const p = PIECE_SKINS[id];
                const active = pieceSkin === id;
                const isCrystal = p.materialKind === "crystal";
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPieceSkin(id)}
                    title={locale === "vi" ? p.nameVi : p.name}
                    className={`flex items-center gap-2 rounded-[5px] border px-2 py-1.5 text-left transition ${
                      active
                        ? "border-gold bg-surface"
                        : "border-foreground/10 bg-inset hover:border-foreground/25"
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 shrink-0 overflow-hidden rounded-full border border-foreground/25 ${
                        isCrystal ? "opacity-80 ring-1 ring-white/40" : ""
                      }`}
                    >
                      <span
                        className="h-full w-1/2"
                        style={{ backgroundColor: p.whiteColor }}
                      />
                      <span
                        className="h-full w-1/2"
                        style={{ backgroundColor: p.blackColor }}
                      />
                    </div>
                    <span className="truncate text-[11px] font-medium text-foreground">
                      {locale === "vi"
                        ? SHORT_PIECE_NAMES[id].vi
                        : SHORT_PIECE_NAMES[id].en}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          </div>
        </div>
      )}
    </div>
  );
};
