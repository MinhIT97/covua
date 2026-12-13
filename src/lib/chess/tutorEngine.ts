import { Chess, Move } from "chess.js";
import { EngineEvaluation } from "@/lib/chess/stockfishService";
import { getPieceDisplayName } from "@/lib/chess/sandboxRules";
import { Locale, PieceType, Square } from "@/types/chess";

export interface TutorInsight {
  headline: string;
  explanation: string;
  quality: "great" | "good" | "inaccuracy" | "mistake" | "info";
  suggestedMoveSan?: string;
}

const CENTER_SQUARES = new Set(["d4", "e4", "d5", "e5"]);
const EXTENDED_CENTER = new Set([
  "c3",
  "d3",
  "e3",
  "f3",
  "c6",
  "d6",
  "e6",
  "f6",
  "c4",
  "f4",
  "c5",
  "f5",
]);

export function uciToSan(fen: string, uci: string | null): string | null {
  if (!uci || uci.length < 4) return null;
  try {
    const chess = new Chess(fen);
    const from = uci.slice(0, 2) as Square;
    const to = uci.slice(2, 4) as Square;
    const promotion =
      uci.length > 4 ? (uci[4] as "q" | "r" | "b" | "n") : undefined;
    const move = chess.move({ from, to, promotion });
    return move ? move.san : null;
  } catch {
    return null;
  }
}

/**
 * Evaluates a user's just-played move using real chess.js state + Stockfish cp swing.
 */
export function explainPlayerMove(
  fenBefore: string,
  movePlayed: Move,
  evalBefore: EngineEvaluation | null,
  evalAfterOpponentPerspective: EngineEvaluation | null,
  locale: Locale = "en"
): TutorInsight {
  const chessAfter = new Chess(fenBefore);
  chessAfter.move(movePlayed);
  const pieceName = getPieceDisplayName(movePlayed.piece as PieceType, locale);

  if (chessAfter.isCheckmate()) {
    return {
      headline:
        locale === "vi"
          ? `Chiếu hết! (${movePlayed.san})`
          : `Checkmate! (${movePlayed.san})`,
      explanation:
        locale === "vi"
          ? `Dứt điểm quyết đoán! Quân ${pieceName} của bạn đã chiếu hết, không cho Vua đối phương bất kỳ đường thoát nào.`
          : `Decisive finish! Your ${pieceName} delivers checkmate, leaving the opponent's King with no escape.`,
      quality: "great",
    };
  }

  const scoreBefore = evalBefore ? evalBefore.evalCp : 0;
  const scoreAfter = evalAfterOpponentPerspective
    ? -evalAfterOpponentPerspective.evalCp
    : scoreBefore;
  const cpDelta = scoreAfter - scoreBefore;

  const bestSan = evalBefore?.bestMoveUci
    ? uciToSan(fenBefore, evalBefore.bestMoveUci)
    : null;

  const traits: string[] = [];
  if (movePlayed.flags.includes("k") || movePlayed.flags.includes("q")) {
    traits.push(
      locale === "vi"
        ? "Đã nhập thành đưa Vua vào vị trí an toàn và kích hoạt Xe."
        : "Castled to tuck your King into safety and activate your Rook."
    );
  }
  if (movePlayed.captured) {
    const capName = getPieceDisplayName(movePlayed.captured as PieceType, locale);
    traits.push(
      locale === "vi"
        ? `Bắt được quân ${capName} tại ô ${movePlayed.to}.`
        : `Captured a ${capName} on ${movePlayed.to}.`
    );
  }
  if (chessAfter.inCheck()) {
    traits.push(
      locale === "vi"
        ? "Chiếu Vua đối phương, buộc họ phải đối phó ngay lập tức."
        : "Put the opponent's King in check, forcing an immediate response."
    );
  }
  if (CENTER_SQUARES.has(movePlayed.to)) {
    traits.push(
      locale === "vi"
        ? `Chiếm lĩnh không gian trung tâm quan trọng tại ${movePlayed.to}.`
        : `Claimed key central space on ${movePlayed.to}.`
    );
  } else if (
    EXTENDED_CENTER.has(movePlayed.to) &&
    (movePlayed.piece === "n" || movePlayed.piece === "b")
  ) {
    traits.push(
      locale === "vi"
        ? `Phát triển quân ${pieceName} hướng về trung tâm.`
        : `Developed your ${pieceName} toward the center.`
    );
  }

  if (cpDelta <= -220) {
    return {
      headline:
        locale === "vi"
          ? `Sai lầm chiến thuật (${movePlayed.san})`
          : `Tactical Mistake (${movePlayed.san})`,
      explanation:
        locale === "vi"
          ? `${movePlayed.san} làm mất lợi thế lớn (${(cpDelta / 100).toFixed(
              1
            )} tốt). ${
              bestSan
                ? `Stockfish ưu tiên ${bestSan} để giữ thế chủ động hoặc bảo vệ quân.`
                : "Hãy kiểm tra các quân không có bảo vệ hoặc đe dọa của đối phương trước khi đi."
            }`
          : `${movePlayed.san} drops significant advantage (${(
              cpDelta / 100
            ).toFixed(1)} pawns). ${
              bestSan
                ? `Stockfish preferred ${bestSan} to maintain control or protect material.`
                : "Look for undefended pieces or opponent threats before committing."
            }`,
      quality: "mistake",
      suggestedMoveSan: bestSan ?? undefined,
    };
  }

  if (cpDelta <= -90) {
    return {
      headline:
        locale === "vi"
          ? `Nước chưa chuẩn (${movePlayed.san})`
          : `Inaccuracy (${movePlayed.san})`,
      explanation:
        locale === "vi"
          ? `${movePlayed.san} đi được nhưng hơi thụ động. ${
              bestSan
                ? `Nước ${bestSan} giúp duy trì áp lực mạnh hơn lên thế cờ.`
                : "Hãy ưu tiên phát triển quân và an toàn cho Vua."
            }`
          : `${movePlayed.san} is playable, though slightly passive. ${
              bestSan
                ? `Playing ${bestSan} kept stronger pressure on the position.`
                : "Try prioritizing piece development and king safety."
            }`,
      quality: "inaccuracy",
      suggestedMoveSan: bestSan ?? undefined,
    };
  }

  if (
    bestSan &&
    bestSan === movePlayed.san &&
    (cpDelta >= -15 || movePlayed.captured || chessAfter.inCheck())
  ) {
    return {
      headline:
        locale === "vi"
          ? `Nước đi tối ưu (${movePlayed.san})`
          : `Top Engine Move (${movePlayed.san})`,
      explanation:
        traits[0] ??
        (locale === "vi"
          ? `${movePlayed.san} trùng khớp lựa chọn hàng đầu của Stockfish, giúp các quân phối hợp chặt chẽ.`
          : `${movePlayed.san} matches Stockfish's top choice, keeping your pieces coordinated and active.`),
      quality: "great",
    };
  }

  return {
    headline:
      locale === "vi"
        ? `Nước đi chắc chắn (${movePlayed.san})`
        : `Solid Move (${movePlayed.san})`,
    explanation:
      traits.join(" ") ||
      (locale === "vi"
        ? `${movePlayed.san} giữ thế trận cân bằng, không để lộ điểm yếu chiến thuật.`
        : `${movePlayed.san} keeps a balanced position with no tactical weaknesses.`),
    quality: "good",
  };
}

/**
 * Generates a grounded contextual hint from the live board + Stockfish evaluation.
 */
export function buildGroundedHint(
  fen: string,
  evalResult: EngineEvaluation | null,
  locale: Locale = "en"
): string {
  const chess = new Chess(fen);
  if (chess.isGameOver()) {
    return locale === "vi"
      ? "Ván đấu đã kết thúc. Bạn có thể xem lại biên bản hoặc bắt đầu ván mới."
      : "The game has concluded. Review the move list or start a fresh board.";
  }

  const lines: string[] = [];
  if (chess.inCheck()) {
    lines.push(
      locale === "vi"
        ? "Vua của bạn đang bị chiếu — bạn phải chắn đường chiếu, ăn quân đang chiếu hoặc di chuyển Vua."
        : "Your King is in check — you must block, capture the attacker, or move the King."
    );
  }

  if (evalResult?.bestMoveUci) {
    const uci = evalResult.bestMoveUci;
    const from = uci.slice(0, 2) as Square;
    const to = uci.slice(2, 4) as Square;
    const piece = chess.get(from);
    if (piece) {
      const pieceName = getPieceDisplayName(piece.type as PieceType, locale);
      const targetPiece = chess.get(to);
      if (evalResult.mateIn && evalResult.mateIn > 0) {
        lines.push(
          locale === "vi"
            ? `Có thế chiếu hết cưỡng bức trong ${evalResult.mateIn} nước! Hãy chú ý quân ${pieceName} ở ${from}.`
            : `There is a forced checkmate in ${evalResult.mateIn}! Look closely at your ${pieceName} on ${from}.`
        );
      } else if (targetPiece) {
        lines.push(
          locale === "vi"
            ? `Hãy cân nhắc bắt quân có lợi bằng quân ${pieceName} tại ô ${from}.`
            : `Consider looking for an advantageous capture with your ${pieceName} on ${from}.`
        );
      } else {
        lines.push(
          locale === "vi"
            ? `Stockfish gợi ý kích hoạt quân ${pieceName} từ ${from} tới ${to}.`
            : `Stockfish recommends activating your ${pieceName} from ${from} toward ${to}.`
        );
      }
    }
  } else {
    lines.push(
      locale === "vi"
        ? "Hãy tìm các quân địch không có bảo vệ, các nước chiếu hoặc phát triển quân nhẹ."
        : "Look for undefended enemy pieces, checks, or undeveloped minor pieces."
    );
  }

  return lines.join(" ");
}

/**
 * Answers beginner questions grounded in the real chess.js state.
 */
export function answerTutorQuestion(
  question: string,
  fen: string,
  evalResult: EngineEvaluation | null,
  locale: Locale = "en"
): string {
  const q = question.toLowerCase();
  const chess = new Chess(fen);
  const turnLabel =
    locale === "vi"
      ? chess.turn() === "w"
        ? "Trắng"
        : "Đen"
      : chess.turn() === "w"
        ? "White"
        : "Black";
  const legalCount = chess.moves().length;

  if (
    q.includes("eval") ||
    q.includes("winning") ||
    q.includes("who is better") ||
    q.includes("ưu thế") ||
    q.includes("thắng") ||
    q.includes("đánh giá")
  ) {
    if (evalResult?.mateIn !== null && evalResult?.mateIn !== undefined) {
      const side =
        evalResult.mateIn > 0
          ? turnLabel
          : locale === "vi"
            ? turnLabel === "Trắng"
              ? "Đen"
              : "Trắng"
            : turnLabel === "White"
              ? "Black"
              : "White";
      return locale === "vi"
        ? `${side} có đòn chiếu hết cưỡng bức trong ${Math.abs(
            evalResult.mateIn
          )} nước theo tính toán của Stockfish.`
        : `${side} has a forced checkmate in ${Math.abs(
            evalResult.mateIn
          )} move(s) according to Stockfish.`;
    }
    const cp = (evalResult?.evalCp ?? 0) / 100;
    const whitePerspective = chess.turn() === "w" ? cp : -cp;
    if (Math.abs(whitePerspective) < 0.35) {
      return locale === "vi"
        ? `Thế cờ đang khá cân bằng (${
            whitePerspective >= 0 ? "+" : ""
          }${whitePerspective.toFixed(2)}). Hãy tập trung phát triển quân và giữ an toàn Vua.`
        : `The position is roughly equal (${
            whitePerspective >= 0 ? "+" : ""
          }${whitePerspective.toFixed(
            2
          )}). Focus on piece activity and king safety.`;
    }
    const leader =
      locale === "vi"
        ? whitePerspective > 0
          ? "Trắng"
          : "Đen"
        : whitePerspective > 0
          ? "White"
          : "Black";
    return locale === "vi"
      ? `${leader} đang nắm ưu thế khoảng ${Math.abs(whitePerspective).toFixed(
          2
        )} tốt. Hãy đẩy mạnh hoạt động quân nhưng đừng để hở quân bảo vệ.`
      : `${leader} holds an advantage of ${Math.abs(whitePerspective).toFixed(
          2
        )} pawns. Look to press active pieces without leaving defenders behind.`;
  }

  if (
    (q.includes("check") && !q.includes("checkmate")) ||
    q.includes("chiếu")
  ) {
    if (chess.inCheck()) {
      return locale === "vi"
        ? `Vua ${turnLabel} đang bị chiếu! Có ${legalCount} nước hợp lệ để thoát chiếu (ăn quân chiếu, chắn hoặc chạy Vua).`
        : `${turnLabel}'s King is currently in check! There are ${legalCount} legal ways to get out of check (capture, block, or step to safety).`;
    }
    const checkingMoves = chess
      .moves({ verbose: true })
      .filter((m) => m.san.includes("+") || m.san.includes("#"));
    if (locale === "vi") {
      return checkingMoves.length > 0
        ? `Hiện chưa có Vua nào bị chiếu, nhưng ${turnLabel} có ${checkingMoves.length} nước chiếu khả thi (ví dụ ${checkingMoves[0].san}).`
        : `Hiện không có Vua nào bị chiếu và cũng chưa có nước chiếu ngay trong lượt này.`;
    }
    return checkingMoves.length > 0
      ? `Neither King is in check right now, though ${turnLabel} has ${checkingMoves.length} legal checking move(s) available (such as ${checkingMoves[0].san}).`
      : `Neither King is in check, and there are no immediate checks available on this turn.`;
  }

  if (q.includes("castle") || q.includes("castling") || q.includes("nhập thành")) {
    const castleMoves = chess
      .moves({ verbose: true })
      .filter((m) => m.flags.includes("k") || m.flags.includes("q"));
    if (castleMoves.length > 0) {
      return locale === "vi"
        ? `${turnLabel} hiện có thể nhập thành (${castleMoves
            .map((m) => m.san)
            .join(", ")}). Vua sẽ bước 2 ô về phía Xe và Xe nhảy qua đầu Vua.`
        : `Castling is legal right now for ${turnLabel} (${castleMoves
            .map((m) => m.san)
            .join(
              ", "
            )}). It moves the King two squares toward the Rook and hops the Rook over.`;
    }
    return locale === "vi"
      ? `${turnLabel} hiện chưa thể nhập thành (do Vua/Xe đã di chuyển, có quân chắn giữa hoặc Vua đi qua ô bị chiếu).`
      : `Castling is not currently legal for ${turnLabel} (either the King/Rook has moved, pieces block the path, or the King would pass through check).`;
  }

  if (
    q.includes("hint") ||
    q.includes("best") ||
    q.includes("next") ||
    q.includes("gợi ý") ||
    q.includes("nên đi")
  ) {
    return buildGroundedHint(fen, evalResult, locale);
  }

  if (locale === "vi") {
    return `Đến lượt ${turnLabel} với ${legalCount} nước đi hợp lệ. ${buildGroundedHint(
      fen,
      evalResult,
      locale
    )}`;
  }

  return `It is ${turnLabel} to move with ${legalCount} legal moves. ${buildGroundedHint(
    fen,
    evalResult,
    locale
  )}`;
}
