"use client";

import { Chess } from "chess.js";
import { AIDifficulty } from "@/types/chess";

export interface EngineEvaluation {
  bestMoveUci: string | null;
  evalCp: number; // Centipawns from side-to-move perspective (positive = side-to-move better)
  mateIn: number | null; // Positive = side-to-move mates in N, negative = gets mated in N
  pv: string[];
  source: "stockfish" | "fallback";
}

interface DifficultyConfig {
  skillLevel: number;
  depth: number;
  movetime: number;
  randomness: number; // probability of picking top-2/3 suboptimal move on Beginner/Easy
}

export const DIFFICULTY_CONFIGS: Record<AIDifficulty, DifficultyConfig> = {
  beginner: { skillLevel: 0, depth: 2, movetime: 180, randomness: 0.45 },
  easy: { skillLevel: 4, depth: 4, movetime: 250, randomness: 0.25 },
  intermediate: { skillLevel: 9, depth: 7, movetime: 400, randomness: 0.08 },
  advanced: { skillLevel: 15, depth: 11, movetime: 650, randomness: 0 },
  expert: { skillLevel: 20, depth: 14, movetime: 950, randomness: 0 },
};

const PIECE_SCORES: Record<string, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

function evaluateBoardHeuristic(chess: Chess): number {
  if (chess.isCheckmate()) {
    return chess.turn() === "w" ? -99999 : 99999;
  }
  if (chess.isDraw()) return 0;

  let score = 0;
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const cell = board[r][f];
      if (!cell) continue;
      let val = PIECE_SCORES[cell.type] || 0;
      // Central bonus
      const centerDist = Math.abs(3.5 - f) + Math.abs(3.5 - r);
      val += Math.round((4 - centerDist) * 6);
      score += cell.color === "w" ? val : -val;
    }
  }
  return chess.turn() === "w" ? score : -score;
}

function fallbackBestMove(fen: string): EngineEvaluation {
  const chess = new Chess(fen);
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) {
    return {
      bestMoveUci: null,
      evalCp: evaluateBoardHeuristic(chess),
      mateIn: chess.isCheckmate() ? 0 : null,
      pv: [],
      source: "fallback",
    };
  }

  let bestScore = -Infinity;
  let bestMove = moves[0];

  for (const m of moves) {
    chess.move(m);
    let replyBest = -Infinity;
    if (chess.isCheckmate()) {
      replyBest = -99999;
    } else if (chess.isDraw()) {
      replyBest = 0;
    } else {
      const replies = chess.moves({ verbose: true });
      for (const r of replies.slice(0, 24)) {
        chess.move(r);
        const s = evaluateBoardHeuristic(chess);
        if (s > replyBest) replyBest = s;
        chess.undo();
      }
      if (replies.length === 0) replyBest = evaluateBoardHeuristic(chess);
    }
    const ourScore = -replyBest;
    chess.undo();

    if (ourScore > bestScore) {
      bestScore = ourScore;
      bestMove = m;
    }
  }

  const uci = `${bestMove.from}${bestMove.to}${bestMove.promotion ?? ""}`;
  return {
    bestMoveUci: uci,
    evalCp: Math.max(-2000, Math.min(2000, bestScore)),
    mateIn: null,
    pv: [uci],
    source: "fallback",
  };
}

class StockfishService {
  private worker: Worker | null = null;
  private isReady = false;
  private initPromise: Promise<boolean> | null = null;
  private queue: Promise<void> = Promise.resolve();

  private async ensureWorker(): Promise<boolean> {
    if (typeof window === "undefined" || typeof Worker === "undefined") {
      return false;
    }
    if (this.worker && this.isReady) return true;
    if (this.initPromise) return this.initPromise;

    this.initPromise = new Promise<boolean>((resolve) => {
      try {
        const w = new Worker("/stockfish/stockfish-19-lite-single.js");
        const timeout = setTimeout(() => {
          resolve(false);
        }, 4500);

        const onInitMsg = (e: MessageEvent<string>) => {
          const line = typeof e.data === "string" ? e.data : String(e.data);
          if (line.includes("uciok")) {
            w.postMessage("isready");
          } else if (line.includes("readyok")) {
            clearTimeout(timeout);
            w.removeEventListener("message", onInitMsg);
            this.worker = w;
            this.isReady = true;
            resolve(true);
          }
        };

        w.addEventListener("message", onInitMsg);
        w.addEventListener("error", () => {
          clearTimeout(timeout);
          resolve(false);
        });
        w.postMessage("uci");
      } catch {
        resolve(false);
      }
    });

    return this.initPromise;
  }

  public analyzePosition(
    fen: string,
    difficulty: AIDifficulty = "intermediate",
    overrideDepth?: number
  ): Promise<EngineEvaluation> {
    const run = async (): Promise<EngineEvaluation> => {
      const ok = await this.ensureWorker();
      if (!ok || !this.worker) {
        return fallbackBestMove(fen);
      }

      const cfg = DIFFICULTY_CONFIGS[difficulty];
      const depth = overrideDepth ?? cfg.depth;

      // Occasional beginner human-like imperfection on very low settings
      if (cfg.randomness > 0 && Math.random() < cfg.randomness) {
        const chess = new Chess(fen);
        const legal = chess.moves({ verbose: true });
        if (legal.length > 1) {
          // Prefer captures or center moves sometimes, else random legal
          const nonBlunderPool = legal.slice(0, Math.min(legal.length, 8));
          const pick =
            nonBlunderPool[Math.floor(Math.random() * nonBlunderPool.length)];
          const uci = `${pick.from}${pick.to}${pick.promotion ?? ""}`;
          return {
            bestMoveUci: uci,
            evalCp: evaluateBoardHeuristic(chess),
            mateIn: null,
            pv: [uci],
            source: "stockfish",
          };
        }
      }

      return new Promise<EngineEvaluation>((resolve) => {
        const worker = this.worker!;
        let latestCp = 0;
        let latestMate: number | null = null;
        let latestPv: string[] = [];
        let settled = false;

        const timeout = setTimeout(() => {
          if (settled) return;
          settled = true;
          worker.removeEventListener("message", onMsg);
          worker.postMessage("stop");
          resolve(fallbackBestMove(fen));
        }, Math.max(3000, cfg.movetime + 2500));

        const onMsg = (e: MessageEvent<string>) => {
          const line = typeof e.data === "string" ? e.data : String(e.data);
          if (line.startsWith("info ") && line.includes(" score ")) {
            const cpMatch = line.match(/score cp (-?\d+)/);
            const mateMatch = line.match(/score mate (-?\d+)/);
            const pvMatch = line.match(/ pv (.+)$/);
            if (cpMatch) {
              latestCp = parseInt(cpMatch[1], 10);
              latestMate = null;
            } else if (mateMatch) {
              latestMate = parseInt(mateMatch[1], 10);
              latestCp = latestMate > 0 ? 10000 : -10000;
            }
            if (pvMatch) {
              latestPv = pvMatch[1].trim().split(/\s+/).slice(0, 6);
            }
          } else if (line.startsWith("bestmove ")) {
            if (settled) return;
            settled = true;
            clearTimeout(timeout);
            worker.removeEventListener("message", onMsg);
            const parts = line.split(/\s+/);
            const bm = parts[1] && parts[1] !== "(none)" ? parts[1] : null;
            resolve({
              bestMoveUci: bm,
              evalCp: latestCp,
              mateIn: latestMate,
              pv: latestPv,
              source: "stockfish",
            });
          }
        };

        worker.addEventListener("message", onMsg);
        worker.postMessage(`setoption name Skill Level value ${cfg.skillLevel}`);
        worker.postMessage(`position fen ${fen}`);
        worker.postMessage(`go depth ${depth} movetime ${cfg.movetime}`);
      });
    };

    const next = this.queue.then(run, run);
    this.queue = next.then(
      () => undefined,
      () => undefined
    );
    return next;
  }

  public terminate() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.isReady = false;
      this.initPromise = null;
    }
  }
}

export const stockfishService = new StockfishService();
