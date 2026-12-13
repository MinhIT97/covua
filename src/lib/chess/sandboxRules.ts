import {
  BoardMap,
  FileChar,
  Locale,
  PieceColor,
  PieceData,
  PieceType,
  RankChar,
  Square,
} from "@/types/chess";

export const FILES: FileChar[] = ["a", "b", "c", "d", "e", "f", "g", "h"];
export const RANKS: RankChar[] = ["8", "7", "6", "5", "4", "3", "2", "1"];

export function squareToCoords(sq: Square): { file: number; rank: number } {
  const file = FILES.indexOf(sq[0] as FileChar);
  const rank = parseInt(sq[1], 10) - 1; // 0 = rank 1, 7 = rank 8
  return { file, rank };
}

export function coordsToSquare(file: number, rank: number): Square | null {
  if (file < 0 || file > 7 || rank < 0 || rank > 7) return null;
  return `${FILES[file]}${rank + 1}` as Square;
}

export function isLightSquare(sq: Square): boolean {
  const { file, rank } = squareToCoords(sq);
  return (file + rank) % 2 === 1;
}

/**
 * Parses either a full FEN string or just the piece-placement field
 * into a BoardMap (works even for partial boards without kings).
 */
export function fenToBoardMap(fenOrPlacement: string): BoardMap {
  const placement = fenOrPlacement.trim().split(/\s+/)[0];
  const rows = placement.split("/");
  const board: BoardMap = {};

  for (let r = 0; r < Math.min(8, rows.length); r++) {
    const rankNum = 8 - r;
    let fileIdx = 0;
    for (const ch of rows[r]) {
      if (ch >= "1" && ch <= "8") {
        fileIdx += parseInt(ch, 10);
      } else {
        const sq = coordsToSquare(fileIdx, rankNum - 1);
        if (sq) {
          const color: PieceColor = ch === ch.toUpperCase() ? "w" : "b";
          const type = ch.toLowerCase() as PieceType;
          board[sq] = { type, color };
        }
        fileIdx += 1;
      }
    }
  }
  return board;
}

export function boardMapToPlacement(board: BoardMap): string {
  const rows: string[] = [];
  for (let r = 7; r >= 0; r--) {
    let rowStr = "";
    let empty = 0;
    for (let f = 0; f < 8; f++) {
      const sq = coordsToSquare(f, r)!;
      const piece = board[sq];
      if (!piece) {
        empty += 1;
      } else {
        if (empty > 0) {
          rowStr += String(empty);
          empty = 0;
        }
        rowStr +=
          piece.color === "w"
            ? piece.type.toUpperCase()
            : piece.type.toLowerCase();
      }
    }
    if (empty > 0) rowStr += String(empty);
    rows.push(rowStr);
  }
  return rows.join("/");
}

/**
 * Returns raw attacked squares for a piece (used to test King safety in sandbox drills).
 */
function getAttackedSquaresByPiece(
  board: BoardMap,
  from: Square,
  piece: PieceData
): Square[] {
  const { file, rank } = squareToCoords(from);
  const targets: Square[] = [];

  if (piece.type === "p") {
    const dir = piece.color === "w" ? 1 : -1;
    for (const df of [-1, 1]) {
      const sq = coordsToSquare(file + df, rank + dir);
      if (sq) targets.push(sq);
    }
    return targets;
  }

  if (piece.type === "n") {
    const jumps = [
      [1, 2],
      [2, 1],
      [-1, 2],
      [-2, 1],
      [1, -2],
      [2, -1],
      [-1, -2],
      [-2, -1],
    ];
    for (const [df, dr] of jumps) {
      const sq = coordsToSquare(file + df, rank + dr);
      if (sq) targets.push(sq);
    }
    return targets;
  }

  if (piece.type === "k") {
    for (let df = -1; df <= 1; df++) {
      for (let dr = -1; dr <= 1; dr++) {
        if (df === 0 && dr === 0) continue;
        const sq = coordsToSquare(file + df, rank + dr);
        if (sq) targets.push(sq);
      }
    }
    return targets;
  }

  const dirs: [number, number][] = [];
  if (piece.type === "r" || piece.type === "q") {
    dirs.push([1, 0], [-1, 0], [0, 1], [0, -1]);
  }
  if (piece.type === "b" || piece.type === "q") {
    dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
  }

  for (const [df, dr] of dirs) {
    let f = file + df;
    let r = rank + dr;
    while (f >= 0 && f <= 7 && r >= 0 && r <= 7) {
      const sq = coordsToSquare(f, r)!;
      targets.push(sq);
      if (board[sq]) break; // blocked after first piece
      f += df;
      r += dr;
    }
  }
  return targets;
}

export function isSquareAttacked(
  board: BoardMap,
  square: Square,
  byColor: PieceColor
): boolean {
  for (const [sqKey, piece] of Object.entries(board) as [
    Square,
    PieceData | undefined,
  ][]) {
    if (!piece || piece.color !== byColor) continue;
    const attacked = getAttackedSquaresByPiece(board, sqKey, piece);
    if (attacked.includes(square)) return true;
  }
  return false;
}

/**
 * Computes authentic legal destination squares for partial-board beginner drills.
 * Enforces blocking, captures, pawn double-push, and King safety (cannot step into check).
 */
export function getSandboxLegalMoves(board: BoardMap, from: Square): Square[] {
  const piece = board[from];
  if (!piece) return [];

  const { file, rank } = squareToCoords(from);
  const legal: Square[] = [];

  if (piece.type === "p") {
    const dir = piece.color === "w" ? 1 : -1;
    const startRank = piece.color === "w" ? 1 : 6;

    const oneStep = coordsToSquare(file, rank + dir);
    if (oneStep && !board[oneStep]) {
      legal.push(oneStep);
      const twoStep = coordsToSquare(file, rank + dir * 2);
      if (rank === startRank && twoStep && !board[twoStep]) {
        legal.push(twoStep);
      }
    }

    for (const df of [-1, 1]) {
      const diag = coordsToSquare(file + df, rank + dir);
      if (diag && board[diag] && board[diag]!.color !== piece.color) {
        legal.push(diag);
      }
    }
    return legal;
  }

  if (piece.type === "n") {
    const jumps = [
      [1, 2],
      [2, 1],
      [-1, 2],
      [-2, 1],
      [1, -2],
      [2, -1],
      [-1, -2],
      [-2, -1],
    ];
    for (const [df, dr] of jumps) {
      const sq = coordsToSquare(file + df, rank + dr);
      if (sq && (!board[sq] || board[sq]!.color !== piece.color)) {
        legal.push(sq);
      }
    }
    return legal;
  }

  if (piece.type === "k") {
    const enemy: PieceColor = piece.color === "w" ? "b" : "w";
    for (let df = -1; df <= 1; df++) {
      for (let dr = -1; dr <= 1; dr++) {
        if (df === 0 && dr === 0) continue;
        const sq = coordsToSquare(file + df, rank + dr);
        if (!sq) continue;
        if (board[sq] && board[sq]!.color === piece.color) continue;
        // Simulate king move and check safety
        const nextBoard: BoardMap = { ...board };
        delete nextBoard[from];
        nextBoard[sq] = piece;
        if (!isSquareAttacked(nextBoard, sq, enemy)) {
          legal.push(sq);
        }
      }
    }
    return legal;
  }

  // Sliding pieces (Rook, Bishop, Queen)
  const dirs: [number, number][] = [];
  if (piece.type === "r" || piece.type === "q") {
    dirs.push([1, 0], [-1, 0], [0, 1], [0, -1]);
  }
  if (piece.type === "b" || piece.type === "q") {
    dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
  }

  for (const [df, dr] of dirs) {
    let f = file + df;
    let r = rank + dr;
    while (f >= 0 && f <= 7 && r >= 0 && r <= 7) {
      const sq = coordsToSquare(f, r)!;
      const occupant = board[sq];
      if (!occupant) {
        legal.push(sq);
      } else {
        if (occupant.color !== piece.color) {
          legal.push(sq);
        }
        break;
      }
      f += df;
      r += dr;
    }
  }

  return legal;
}

export function getPieceDisplayName(
  type: PieceType,
  locale: Locale = "en"
): string {
  if (locale === "vi") {
    switch (type) {
      case "p":
        return "Tốt";
      case "r":
        return "Xe";
      case "n":
        return "Mã";
      case "b":
        return "Tượng";
      case "q":
        return "Hậu";
      case "k":
        return "Vua";
    }
  }
  switch (type) {
    case "p":
      return "Pawn";
    case "r":
      return "Rook";
    case "n":
      return "Knight";
    case "b":
      return "Bishop";
    case "q":
      return "Queen";
    case "k":
      return "King";
  }
}

export function getPieceValue(type: PieceType): number {
  switch (type) {
    case "p":
      return 1;
    case "n":
      return 3;
    case "b":
      return 3;
    case "r":
      return 5;
    case "q":
      return 9;
    case "k":
      return 0;
  }
}
