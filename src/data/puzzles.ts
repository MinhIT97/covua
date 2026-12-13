import { Puzzle } from "@/types/chess";

export const TACTICAL_PUZZLES: Puzzle[] = [
  {
    id: "puz-mate1-backrank",
    title: "Back-Rank Finale",
    category: "Mate in 1",
    difficulty: "Beginner",
    rating: 650,
    fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    solutionUci: ["d1d8"],
    description:
      "Black's King is boxed in by its own Pawns on the 7th rank. Deliver checkmate in one move.",
    hints: [
      "Look at the 8th rank where the Black King sits.",
      "Your Rook controls the open d-file.",
      "Move the Rook from d1 to d8 for checkmate!",
    ],
    explanation:
      "1.Rd8# is a classic Back-Rank Checkmate — the King has no flight square because f7, g7, and h7 are blocked.",
  },
  {
    id: "puz-mate1-queen",
    title: "Scholar's Kiss",
    category: "Mate in 1",
    difficulty: "Beginner",
    rating: 720,
    fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    solutionUci: ["h5f7"],
    description:
      "Your Queen and Bishop both aim at the weakest square near the Black King (f7). Finish the game in one move!",
    hints: [
      "The f7 Pawn is only defended by the Black King.",
      "Because your Bishop on c4 supports f7, the King cannot capture your Queen there.",
      "Capture on f7 with your Queen: Qxf7#.",
    ],
    explanation:
      "1.Qxf7# delivers Scholar's Mate! The Bishop on c4 defends the Queen so the Black King cannot take it.",
  },
  {
    id: "puz-fork-knight",
    title: "Capture the Undefended Queen",
    category: "Hanging Piece",
    difficulty: "Beginner",
    rating: 780,
    fen: "4k3/8/8/3q4/8/2N5/8/4K3 w - - 0 1",
    solutionUci: ["c3d5"],
    description:
      "Black's Queen stepped onto a square guarded by your Knight. Capture the Queen immediately!",
    hints: [
      "Look at every square your Knight on c3 can jump to.",
      "Black's Queen on d5 is completely undefended.",
      "Capture the Queen with Nxd5!",
    ],
    explanation:
      "1.Nxd5! Always scan whether a high-value enemy piece has stepped onto one of your Knight's L-shaped squares.",
  },
  {
    id: "puz-fork-real",
    title: "The Royal Knight Fork",
    category: "Fork",
    difficulty: "Intermediate",
    rating: 1050,
    fen: "r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1",
    solutionUci: ["d5c7"],
    description:
      "Attack two major pieces at the exact same time! Find the Knight move that checks the King AND attacks the Rook.",
    hints: [
      "Look for a square that is an L-shape away from both e8 and a8.",
      "Square c7 hits both the King on e8 and the Rook on a8.",
      "Play Nc7+ to fork the King and Rook!",
    ],
    explanation:
      "1.Nc7+! Because Black must move their King out of check, your Knight captures the Rook on a8 on the very next turn.",
  },
  {
    id: "puz-hanging-bishop",
    title: "Spot the Hanging Pawn",
    category: "Hanging Piece",
    difficulty: "Beginner",
    rating: 760,
    fen: "rnbqk1nr/pppp1ppp/8/2b1p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
    solutionUci: ["f3e5"],
    description:
      "Black forgot to defend a central Pawn. Capture the undefended target cleanly!",
    hints: [
      "Check which Black Pawn has no defender guarding it.",
      "The e5 Pawn is unprotected because Black's Knight hasn't moved to c6.",
      "Capture on e5 with your Knight: Nxe5.",
    ],
    explanation:
      "1.Nxe5 wins a free central Pawn! Always check if your opponent's latest move left something undefended.",
  },
  {
    id: "puz-pin-rook",
    title: "Absolute Pin",
    category: "Pin",
    difficulty: "Intermediate",
    rating: 1100,
    fen: "4k3/4q3/8/8/8/8/3R4/4K3 w - - 0 1",
    solutionUci: ["d2e2"],
    description:
      "Black's Queen stands directly in front of their King on the e-file. Pin the Queen to the King!",
    hints: [
      "A Pin traps a piece because moving it would expose the King behind it.",
      "Slide your Rook onto the e-file to align with the Queen and King.",
      "Play Re2! The Black Queen cannot move off the e-file.",
    ],
    explanation:
      "1.Re2! creates an absolute pin: Black's Queen is frozen on the e-file and will be captured next move.",
  },
  {
    id: "puz-save-king",
    title: "Save Your King",
    category: "Save Your King",
    difficulty: "Beginner",
    rating: 740,
    fen: "4k3/8/8/8/8/8/4r3/4K2R w - - 0 1",
    solutionUci: ["e1e2"],
    description:
      "Your King is in check from the Black Rook on e2. Find the strongest legal way out of check!",
    hints: [
      "Look at the attacking Black Rook on e2 — is any piece defending it?",
      "Since e2 is undefended, your King can capture the attacker directly.",
      "Play Kxe2 to escape check and win the Rook!",
    ],
    explanation:
      "1.Kxe2! Always check if you can safely capture the piece giving check before retreating.",
  },
  {
    id: "puz-mate2-battery",
    title: "Rook Battery Checkmate",
    category: "Mate in 2",
    difficulty: "Advanced",
    rating: 1280,
    fen: "3r2k1/5ppp/8/8/8/8/4R1PP/4R1K1 w - - 0 1",
    solutionUci: ["e2e8", "d8e8", "e1e8"],
    description:
      "Double Rooks on an open file create overwhelming force. Sacrifice the first Rook on the 8th rank to deliver Mate in 2!",
    hints: [
      "Your Rooks are lined up behind each other on the e-file (a Battery).",
      "Send the lead Rook to e8+ — Black is forced to capture it with their Rook.",
      "Play 1.Re8+ Rxe8 2.Rxe8#!",
    ],
    explanation:
      "1.Re8+! forces 1...Rxe8, clearing the way for 2.Rxe8# back-rank checkmate!",
  },
];
