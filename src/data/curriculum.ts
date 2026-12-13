import { CurriculumLevel, Lesson } from "@/types/chess";

export const CURRICULUM_LEVELS: CurriculumLevel[] = [
  {
    level: 1,
    title: "Getting Started",
    description:
      "Master the 64-square coordinate system, ranks, files, diagonals, and how both armies set up.",
    lessons: [
      {
        id: "board-basics",
        title: "Learn How the Chessboard Works",
        subtitle: "64 squares, files, ranks, diagonals & starting setup",
        playable: true,
        xpReward: 120,
      },
    ],
  },
  {
    level: 2,
    title: "Learn the Six Pieces",
    description:
      "Individual hands-on mastery of every chess piece: movement, capturing, and special powers.",
    lessons: [
      {
        id: "piece-pawn",
        title: "The Pawn",
        subtitle: "Forward march, opening double-step & diagonal capture",
        playable: true,
        xpReward: 100,
        pieceFocus: "p",
      },
      {
        id: "piece-rook",
        title: "The Rook",
        subtitle: "Commanding open files and horizontal ranks",
        playable: true,
        xpReward: 100,
        pieceFocus: "r",
      },
      {
        id: "piece-knight",
        title: "The Knight",
        subtitle: "The L-shaped leap and jumping over obstacles",
        playable: true,
        xpReward: 120,
        pieceFocus: "n",
      },
      {
        id: "piece-bishop",
        title: "The Bishop",
        subtitle: "Long-range diagonal sweeps and color-bound control",
        playable: true,
        xpReward: 100,
        pieceFocus: "b",
      },
      {
        id: "piece-queen",
        title: "The Queen",
        subtitle: "The supreme piece combining Rook and Bishop power",
        playable: true,
        xpReward: 110,
        pieceFocus: "q",
      },
      {
        id: "piece-king",
        title: "The King",
        subtitle: "Single-square majesty and stepping away from danger",
        playable: true,
        xpReward: 110,
        pieceFocus: "k",
      },
    ],
  },
  {
    level: 3,
    title: "Understanding Chess Rules",
    description:
      "Check, checkmate, stalemate, castling, en passant, pawn promotion, and draw conditions.",
    lessons: [
      {
        id: "rules-special",
        title: "Check, Checkmate & Special Moves",
        subtitle: "Interactive drills on Check, Checkmate & Castling",
        playable: true,
        xpReward: 140,
      },
    ],
  },
  {
    level: 4,
    title: "Play Your First Game",
    description:
      "Guided opening principles, piece development, and playing a complete game with AI coaching.",
    lessons: [
      {
        id: "first-game-principles",
        title: "Golden Opening Principles",
        subtitle: "Control the center, develop knights & bishops, castle early",
        playable: false,
        xpReward: 150,
      },
    ],
  },
  {
    level: 5,
    title: "Chess Tactics",
    description:
      "Forks, pins, skewers, discovered attacks, deflection, and essential checkmate patterns.",
    lessons: [
      {
        id: "tactics-forks-pins",
        title: "Forks, Pins & Skewers",
        subtitle: "Double attacks that win material immediately",
        playable: false,
        xpReward: 160,
      },
    ],
  },
  {
    level: 6,
    title: "Openings & Strategy",
    description:
      "Italian Game, Ruy Lopez, Queen's Gambit, Sicilian Defense, and long-term positional strategy.",
    lessons: [
      {
        id: "openings-italian",
        title: "The Italian Game & Classical Openings",
        subtitle: "1.e4 e5 2.Nf3 Nc6 3.Bc4 — rapid development & f7 pressure",
        playable: false,
        xpReward: 180,
      },
    ],
  },
];

export const LESSONS: Record<string, Lesson> = {
  "board-basics": {
    id: "board-basics",
    levelNumber: 1,
    levelTitle: "Level 1 — Getting Started",
    title: "Learn How the Chessboard Works",
    subtitle: "Master the 64 squares, files, ranks, diagonals, and initial piece setup.",
    durationMinutes: 5,
    xpReward: 120,
    summary:
      "Every square on a chessboard has a unique coordinate address made of a letter (file) and a number (rank). Learn to read the board effortlessly.",
    playable: true,
    exercises: [
      {
        id: "bb-1",
        title: "Light on the Right (64 Squares)",
        prompt:
          "A chessboard has 8×8 = 64 alternating light and dark squares. Remember the rule: 'White on the right!' Click the bottom-right corner square (h1) from White's perspective.",
        kind: "click-square",
        placement: "8/8/8/8/8/8/8/8",
        highlightSquares: ["a1", "a8", "h8"],
        highlightTone: "wood",
        targetSquares: ["h1"],
        wrongFeedback:
          "That isn't h1. Look along the bottom row (Rank 1) all the way to the rightmost column (File h).",
        specificWrongHints: {
          a1: "a1 is the bottom-left dark corner. Find the bottom-right light corner (h1).",
          h8: "h8 is the top-right corner! Move down to Rank 1 for h1.",
        },
        successFeedback:
          "Spot on! h1 is always a light square in the bottom-right corner when setting up a chessboard.",
        hint: "Find column 'h' on the right edge and row '1' at the bottom.",
      },
      {
        id: "bb-2",
        title: "Files: Vertical Columns (a–h)",
        prompt:
          "Vertical columns are called Files and are labeled a through h from left to right. We've highlighted the e-file. Click square e4 on the e-file.",
        kind: "click-square",
        placement: "8/8/8/8/8/8/8/8",
        highlightSquares: ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8"],
        highlightTone: "gold",
        targetSquares: ["e4"],
        wrongFeedback:
          "Stay on the highlighted e-file and count up to the 4th row from the bottom.",
        successFeedback:
          "Excellent! e4 is one of the most famous squares in chess — right in the heart of the board.",
        hint: "Follow the highlighted 'e' column up to rank 4.",
      },
      {
        id: "bb-3",
        title: "Ranks: Horizontal Rows (1–8)",
        prompt:
          "Horizontal rows are called Ranks, numbered 1 to 8 from White's side toward Black's side. Rank 4 is highlighted. Click square d4.",
        kind: "click-square",
        placement: "8/8/8/8/8/8/8/8",
        highlightSquares: ["a4", "b4", "c4", "d4", "e4", "f4", "g4", "h4"],
        highlightTone: "gold",
        targetSquares: ["d4"],
        wrongFeedback:
          "Check the file letter at the bottom: d is the 4th column from the left, on the highlighted 4th rank.",
        successFeedback:
          "Great! Together, d4 and e4 form the cornerstone of White's central territory.",
        hint: "Look at the intersection of column 'd' and the highlighted 4th row.",
      },
      {
        id: "bb-4",
        title: "Diagonals & The Sweet Center",
        prompt:
          "Slanted lines of same-colored squares are Diagonals. The 4 middle squares (d4, e4, d5, e5) form the Center — the high ground of chess. Click any one of the 4 center squares.",
        kind: "click-square",
        placement: "8/8/8/8/8/8/8/8",
        highlightSquares: ["a1", "b2", "c3", "d4", "e5", "f6", "g7", "h8"],
        highlightTone: "sage",
        targetSquares: ["d4", "e4", "d5", "e5"],
        wrongFeedback:
          "Aim for the exact 2×2 square in the middle of the board: d4, e4, d5, or e5.",
        successFeedback:
          "Well done! Controlling the center gives your pieces maximum mobility across all diagonals and files.",
        hint: "Look at files d and e, ranks 4 and 5.",
      },
      {
        id: "bb-5",
        title: "Initial Setup: Queen on Her Color",
        prompt:
          "All 32 pieces are now in their starting positions! White starts on ranks 1–2, Black on ranks 7–8. Rule of thumb: 'Queen goes on her own color.' Click the White Queen's starting square (d1).",
        kind: "click-square",
        placement: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR",
        highlightSquares: ["d1", "e1"],
        highlightTone: "gold",
        targetSquares: ["d1"],
        wrongFeedback:
          "Notice the two tallest royal pieces in the center of Rank 1: d1 is a light square (White Queen), e1 is a dark square (White King).",
        specificWrongHints: {
          e1: "e1 holds the White King! The White Queen stands next to him on the light square d1.",
          d8: "d8 is the Black Queen! Find the White Queen on Rank 1.",
        },
        successFeedback:
          "Perfect! White's Queen starts on light square d1, and Black's Queen starts on dark square d8.",
        hint: "Look at Rank 1, column 'd' — right next to the King on e1.",
      },
    ],
  },

  "piece-pawn": {
    id: "piece-pawn",
    levelNumber: 2,
    levelTitle: "Level 2 — Learn the Six Pieces",
    title: "The Pawn",
    subtitle: "Small but mighty foot soldiers: forward march and diagonal strikes.",
    durationMinutes: 4,
    xpReward: 100,
    pieceFocus: "p",
    summary:
      "Pawns move straight forward one square (or two squares on their very first move) and capture diagonally forward one square.",
    playable: true,
    exercises: [
      {
        id: "pawn-1",
        title: "Step Forward",
        prompt:
          "A Pawn moves straight forward one square at a time — never backward. Move the White Pawn from e3 to e4.",
        kind: "move-piece",
        placement: "8/8/8/8/8/4P3/8/8",
        turn: "w",
        focusSquare: "e3",
        requiredFrom: "e3",
        requiredTargets: ["e4"],
        wrongFeedback:
          "Select the Pawn on e3 and move it one square straight forward to e4.",
        successFeedback:
          "Nice! Pawns march straight ahead one square onto empty squares.",
        hint: "Click the Pawn on e3, then click the highlighted square e4.",
        demoSequence: [{ from: "e3", to: "e4", caption: "Pawn advances 1 square forward" }],
      },
      {
        id: "pawn-2",
        title: "Opening Two-Square Leap",
        prompt:
          "On its very first move from its starting rank (Rank 2 for White), a Pawn has the option to advance TWO squares! Move the e2 Pawn all the way to e4.",
        kind: "move-piece",
        placement: "8/8/8/8/8/8/4P3/8",
        turn: "w",
        focusSquare: "e2",
        requiredFrom: "e2",
        requiredTargets: ["e4"],
        wrongFeedback:
          "From e2, you can move either 1 square (e3) or 2 squares (e4). For this drill, jump 2 squares to e4!",
        successFeedback:
          "Great opening move! 1.e4 is the most popular first move in chess history.",
        hint: "Click the Pawn on e2, then select e4.",
        demoSequence: [{ from: "e2", to: "e4", caption: "First-move double step to e4" }],
      },
      {
        id: "pawn-3",
        title: "Diagonal Capture",
        prompt:
          "Pawns move straight, but they CAPTURE diagonally forward one square! Capture the Black Pawn on e5 with your Pawn on d4.",
        kind: "move-piece",
        placement: "8/8/8/4p3/3P4/8/8/8",
        turn: "w",
        focusSquare: "d4",
        requiredFrom: "d4",
        requiredTargets: ["e5"],
        wrongFeedback:
          "Capture diagonally forward! Select your Pawn on d4 and land on the enemy Pawn at e5.",
        successFeedback:
          "Clean capture! Unlike all other pieces, a Pawn captures differently than it moves.",
        hint: "Click d4, then click the enemy Pawn on e5.",
        demoSequence: [{ from: "d4", to: "e5", caption: "Pawn captures diagonally forward" }],
      },
      {
        id: "pawn-4",
        title: "Blocked Front, Open Side",
        prompt:
          "When an enemy piece stands directly in front of a Pawn (e5), the Pawn is blocked from moving straight ahead! Instead, capture the undefended Black Pawn on f5.",
        kind: "move-piece",
        placement: "8/8/8/4pp2/4P3/8/8/8",
        turn: "w",
        focusSquare: "e4",
        requiredFrom: "e4",
        requiredTargets: ["f5"],
        wrongFeedback:
          "The Black Pawn on e5 blocks your forward path. Look diagonally forward-right to f5!",
        successFeedback:
          "Mastered! Pawns cannot capture straight ahead — only one square diagonally forward.",
        hint: "Select the Pawn on e4 and capture diagonally on f5.",
      },
    ],
  },

  "piece-rook": {
    id: "piece-rook",
    levelNumber: 2,
    levelTitle: "Level 2 — Learn the Six Pieces",
    title: "The Rook",
    subtitle: "Towering castle strength sliding along files and ranks.",
    durationMinutes: 4,
    xpReward: 100,
    pieceFocus: "r",
    summary:
      "The Rook moves any number of unoccupied squares horizontally (along ranks) or vertically (along files).",
    playable: true,
    exercises: [
      {
        id: "rook-1",
        title: "Vertical File Charge",
        prompt:
          "Rooks slide in straight lines — up, down, left, or right — as far as the path is clear. Move your Rook from a1 all the way up the a-file to a7.",
        kind: "move-piece",
        placement: "8/8/8/8/8/8/8/R7",
        turn: "w",
        focusSquare: "a1",
        requiredFrom: "a1",
        requiredTargets: ["a7"],
        wrongFeedback:
          "Slide the Rook straight up the a-file to square a7.",
        successFeedback:
          "Awesome! The 7th rank is a classic target for Rooks.",
        hint: "Click the Rook on a1, then click a7 near the top left.",
        demoSequence: [{ from: "a1", to: "a7", caption: "Rook sweeps up the open a-file" }],
      },
      {
        id: "rook-2",
        title: "Horizontal Rank Sweep",
        prompt:
          "Now sweep across the 7th rank to capture the Black Pawn on g7!",
        kind: "move-piece",
        placement: "8/R5p1/8/8/8/8/8/8",
        turn: "w",
        focusSquare: "a7",
        requiredFrom: "a7",
        requiredTargets: ["g7"],
        wrongFeedback:
          "Move horizontally along Rank 7 from a7 onto the Black Pawn at g7.",
        successFeedback:
          "Direct hit! Rooks control entire lines across the board.",
        hint: "Click a7, then click the Black Pawn on g7.",
      },
      {
        id: "rook-3",
        title: "Blocked Paths",
        prompt:
          "Rooks cannot jump over pieces. Your Rook on d1 is blocked by a friendly Pawn on d3, so it cannot reach d6 directly. Instead, slide to the open e1 square to prepare a file attack.",
        kind: "move-piece",
        placement: "8/8/8/8/8/3P4/8/3R4",
        turn: "w",
        focusSquare: "d1",
        requiredFrom: "d1",
        requiredTargets: ["e1"],
        wrongFeedback:
          "Because your Pawn blocks d3, move your Rook sideways to e1 where the e-file is completely open!",
        successFeedback:
          "Smart positional thinking! Always place Rooks on open files.",
        hint: "Click d1, then click e1 directly to its right.",
      },
      {
        id: "rook-4",
        title: "Two-Move Rook Hunt",
        prompt:
          "Capture BOTH Black Pawns! First capture one, then sweep straight to the second.",
        kind: "capture-targets",
        placement: "8/3p4/8/8/8/8/8/R2p4",
        turn: "w",
        focusSquare: "a1",
        wrongFeedback:
          "Move along the rank or file to capture one of the Black Pawns.",
        successFeedback:
          "Clean sweep! Notice how Rooks smoothly connect horizontal and vertical captures.",
        hint: "Capture d1 first, then go straight up the d-file to d7!",
      },
    ],
  },

  "piece-knight": {
    id: "piece-knight",
    levelNumber: 2,
    levelTitle: "Level 2 — Learn the Six Pieces",
    title: "The Knight",
    subtitle: "The agile L-shaped jumper — the only piece that leaps over others.",
    durationMinutes: 5,
    xpReward: 120,
    pieceFocus: "n",
    summary:
      "The Knight moves in an 'L' shape: two squares in one cardinal direction and one square perpendicular. It is the only piece capable of jumping over other pieces.",
    playable: true,
    exercises: [
      {
        id: "knight-1",
        title: "The L-Shaped Leap",
        prompt:
          "The Knight moves in an L shape: 2 squares in one direction and 1 square perpendicular to it. Notice how every legal Knight jump changes square color! Move your Knight from d4 to f5.",
        kind: "move-piece",
        placement: "8/8/8/8/3N4/8/8/8",
        turn: "w",
        focusSquare: "d4",
        requiredFrom: "d4",
        requiredTargets: ["f5"],
        wrongFeedback:
          "Count 2 squares right (d4 → f4) and 1 square up (f4 → f5) to land on f5.",
        successFeedback:
          "Perfect L-shape! Two squares across and one square up lands cleanly on f5.",
        hint: "Click the Knight on d4, then click f5 (2 right, 1 up).",
        demoSequence: [
          { from: "d4", to: "f5", caption: "2 squares right + 1 square up = L-shape" },
          { from: "f5", to: "e3", caption: "2 squares down + 1 square left = L-shape" },
        ],
      },
      {
        id: "knight-2",
        title: "Jumping Over the Wall",
        prompt:
          "No wall can stop a Knight! Even surrounded by Pawns, your Knight on g1 can leap straight over them. Develop your Knight to f3.",
        kind: "move-piece",
        placement: "8/8/8/8/8/8/5PPP/6N1",
        turn: "w",
        focusSquare: "g1",
        requiredFrom: "g1",
        requiredTargets: ["f3"],
        wrongFeedback:
          "Jump right over the White Pawns on rank 2! From g1, move 2 up and 1 left to f3.",
        successFeedback:
          "Brilliant! Knights thrive early in the game because they can jump straight out behind the pawn line.",
        hint: "Click g1, then click the central-leaning square f3.",
        demoSequence: [{ from: "g1", to: "f3", caption: "Leaps cleanly over friendly Pawns" }],
      },
      {
        id: "knight-3",
        title: "Capturing on the Landing Square",
        prompt:
          "Knights only capture the piece on the square they LAND on — never pieces they jump over. Leap from d4 to capture the Black Rook on e6!",
        kind: "move-piece",
        placement: "8/8/4r3/3p4/3N4/8/8/8",
        turn: "w",
        focusSquare: "d4",
        requiredFrom: "d4",
        requiredTargets: ["e6"],
        wrongFeedback:
          "Ignore the Pawn on d5 and jump straight over it (2 up, 1 right) onto the Rook at e6!",
        successFeedback:
          "Got the Rook! Jumping over the Pawn left it untouched while winning a valuable Rook.",
        hint: "Click d4, then click e6.",
      },
      {
        id: "knight-4",
        title: "Knight Tour Challenge",
        prompt:
          "Capture all 3 Black Pawns using L-shaped Knight jumps!",
        kind: "capture-targets",
        placement: "8/8/4p3/2p5/4p3/2N5/8/8",
        turn: "w",
        focusSquare: "c3",
        wrongFeedback:
          "Use L-shaped jumps (2+1) to hop from Pawn to Pawn.",
        successFeedback:
          "Masterful Knight coordination! You've conquered the trickiest piece in chess.",
        hint: "Follow the L-shaped path: c3 → e4 → c5 → e6!",
      },
    ],
  },

  "piece-bishop": {
    id: "piece-bishop",
    levelNumber: 2,
    levelTitle: "Level 2 — Learn the Six Pieces",
    title: "The Bishop",
    subtitle: "Diagonal sharpshooters locked forever to one square color.",
    durationMinutes: 4,
    xpReward: 100,
    pieceFocus: "b",
    summary:
      "Bishops slide any distance diagonally. Because they move diagonally, a Light-Squared Bishop stays on light squares for the entire game.",
    playable: true,
    exercises: [
      {
        id: "bishop-1",
        title: "Long Diagonal Glide",
        prompt:
          "Bishops glide diagonally any number of open squares. Slide your Bishop from c1 to g5 along the long diagonal.",
        kind: "move-piece",
        placement: "8/8/8/8/8/8/8/2B5",
        turn: "w",
        focusSquare: "c1",
        requiredFrom: "c1",
        requiredTargets: ["g5"],
        wrongFeedback:
          "Follow the dark diagonal up and right from c1 (c1 → d2 → e3 → f4 → g5).",
        successFeedback:
          "Smooth! Notice how every square along c1–g5 is a dark square.",
        hint: "Click c1, then click g5.",
        demoSequence: [{ from: "c1", to: "g5", caption: "Glides smoothly along dark squares" }],
      },
      {
        id: "bishop-2",
        title: "Color-Bound Property",
        prompt:
          "Because Bishops only move diagonally, they can NEVER switch square colors. Use your Light-Squared Bishop on f1 to capture the Black Pawn on b5.",
        kind: "move-piece",
        placement: "8/8/8/1p6/8/8/8/5B2",
        turn: "w",
        focusSquare: "f1",
        requiredFrom: "f1",
        requiredTargets: ["b5"],
        wrongFeedback:
          "Slide up-left along the light diagonal from f1 all the way to b5.",
        successFeedback:
          "Exact strike! Having both a light-squared and dark-squared Bishop together is a huge advantage.",
        hint: "Click f1, then click the Black Pawn on b5.",
      },
      {
        id: "bishop-3",
        title: "Blocked vs Open Diagonal",
        prompt:
          "A friendly Pawn on d3 blocks your c1 Bishop's rightward diagonal. Move your Bishop the other way to a3!",
        kind: "move-piece",
        placement: "8/8/8/8/8/3P4/8/2B5",
        turn: "w",
        focusSquare: "c1",
        requiredFrom: "c1",
        requiredTargets: ["a3"],
        wrongFeedback:
          "Since d3 is occupied by your own Pawn, look up-left from c1 toward a3.",
        successFeedback:
          "Great awareness! Good players keep their Pawns off the same color as their Bishop when possible.",
        hint: "Click c1, then click a3 on the left edge.",
      },
      {
        id: "bishop-4",
        title: "Diagonal Sweep",
        prompt:
          "Capture BOTH Black targets diagonally with your Bishop!",
        kind: "capture-targets",
        placement: "8/6p1/8/8/3B4/8/1p6/8",
        turn: "w",
        focusSquare: "d4",
        wrongFeedback:
          "Both targets lie on the a1–h8 light diagonal! Slide along the diagonal to capture each one.",
        successFeedback:
          "Outstanding! Your Bishop sliced across the entire board in two moves.",
        hint: "Capture b2 or g7 first, then sweep all the way back to the other!",
      },
    ],
  },

  "piece-queen": {
    id: "piece-queen",
    levelNumber: 2,
    levelTitle: "Level 2 — Learn the Six Pieces",
    title: "The Queen",
    subtitle: "The most powerful piece — combining Rook and Bishop movement.",
    durationMinutes: 4,
    xpReward: 110,
    pieceFocus: "q",
    summary:
      "The Queen moves any number of unobstructed squares horizontally, vertically, or diagonally. Handle her carefully — losing your Queen is usually devastating.",
    playable: true,
    exercises: [
      {
        id: "queen-1",
        title: "Royal Reach",
        prompt:
          "The Queen combines the powers of the Rook and Bishop! From d1, slide diagonally to h5.",
        kind: "move-piece",
        placement: "8/8/8/8/8/8/8/3Q4",
        turn: "w",
        focusSquare: "d1",
        requiredFrom: "d1",
        requiredTargets: ["h5"],
        wrongFeedback:
          "Slide your Queen diagonally up-right from d1 to h5.",
        successFeedback:
          "Notice how many squares a Queen controls at once — up to 27 squares from the center!",
        hint: "Click d1, then click h5 on the right edge.",
        demoSequence: [
          { from: "d1", to: "h5", caption: "Moves like a Bishop diagonally" },
          { from: "h5", to: "h8", caption: "Moves like a Rook vertically" },
        ],
      },
      {
        id: "queen-2",
        title: "Straight & Diagonal Precision",
        prompt:
          "Capture the Black Rook on d8 straight up the d-file with your Queen on d3.",
        kind: "move-piece",
        placement: "3r4/8/8/8/8/3Q4/8/8",
        turn: "w",
        focusSquare: "d3",
        requiredFrom: "d3",
        requiredTargets: ["d8"],
        wrongFeedback:
          "Use your Queen's Rook-like vertical movement along the d-file to capture d8.",
        successFeedback:
          "Boom! A Queen switches seamlessly between lines and diagonals.",
        hint: "Click d3, then click the Rook on d8.",
      },
      {
        id: "queen-3",
        title: "Three-Target Queen Sweep",
        prompt:
          "Combine diagonal and straight-line Queen power to capture all 3 Black Pawns in 3 moves!",
        kind: "capture-targets",
        placement: "7p/8/8/8/3p4/8/8/Q2p4",
        turn: "w",
        focusSquare: "a1",
        wrongFeedback:
          "Look at the straight and diagonal lines from your Queen's square to the remaining Pawns.",
        successFeedback:
          "Effortless dominance! Remember: keep your Queen safe from smaller pieces early in real games.",
        hint: "Capture d1 horizontally, then d4 vertically, then h8 diagonally!",
      },
    ],
  },

  "piece-king": {
    id: "piece-king",
    levelNumber: 2,
    levelTitle: "Level 2 — Learn the Six Pieces",
    title: "The King",
    subtitle: "The heart of your army — 1 square in any direction, never into danger.",
    durationMinutes: 4,
    xpReward: 110,
    pieceFocus: "k",
    summary:
      "The King moves 1 square in any direction (horizontally, vertically, or diagonally) — but can NEVER move onto a square attacked by an enemy piece.",
    playable: true,
    exercises: [
      {
        id: "king-1",
        title: "One Royal Step",
        prompt:
          "The King moves one square in any direction. Step your King forward from e1 to e2.",
        kind: "move-piece",
        placement: "8/8/8/8/8/8/8/4K3",
        turn: "w",
        focusSquare: "e1",
        requiredFrom: "e1",
        requiredTargets: ["e2"],
        wrongFeedback:
          "Step one square directly forward from e1 to e2.",
        successFeedback:
          "Great! In the endgame, your King becomes an active fighting piece.",
        hint: "Click the King on e1, then click e2.",
        demoSequence: [{ from: "e1", to: "e2", caption: "King steps 1 square forward" }],
      },
      {
        id: "king-2",
        title: "King Captures",
        prompt:
          "The King can capture any undefended adjacent enemy piece. Capture the Black Pawn on d5 with your King on e4.",
        kind: "move-piece",
        placement: "8/8/8/3p4/4K3/8/8/8",
        turn: "w",
        focusSquare: "e4",
        requiredFrom: "e4",
        requiredTargets: ["d5"],
        wrongFeedback:
          "Step diagonally one square from e4 onto the Black Pawn at d5.",
        successFeedback:
          "Clean capture! Because the Pawn is undefended, the King takes it safely.",
        hint: "Click e4, then click d5.",
      },
      {
        id: "king-3",
        title: "Never Step Into Check!",
        prompt:
          "Look carefully! Black's Rook on a5 attacks the entire 5th rank (a5–h5). Notice that d5, e5, and f5 are NOT highlighted as legal moves because the King cannot step into check. Step safely to f4 instead.",
        kind: "move-piece",
        placement: "8/8/8/r7/4K3/8/8/8",
        turn: "w",
        focusSquare: "e4",
        highlightSquares: ["b5", "c5", "d5", "e5", "f5", "g5", "h5"],
        highlightTone: "wood",
        requiredFrom: "e4",
        requiredTargets: ["f4"],
        wrongFeedback:
          "Move your King one square right to f4 — safely out of the Rook's 5th-rank line of fire.",
        successFeedback:
          "Rule mastered! A King can never voluntarily move into an attacked square.",
        hint: "Click e4, then click f4.",
      },
    ],
  },

  "rules-special": {
    id: "rules-special",
    levelNumber: 3,
    levelTitle: "Level 3 — Understanding Chess Rules",
    title: "Check, Checkmate & Castling",
    subtitle: "Recognize attacks on the King, deliver checkmate, and tuck your King safely.",
    durationMinutes: 5,
    xpReward: 140,
    summary:
      "Learn the ultimate objective of chess: Checkmate! Plus see how Castling protects your King while activating a Rook.",
    playable: true,
    exercises: [
      {
        id: "rules-1",
        title: "Deliver Check",
        prompt:
          "Putting the enemy King under attack is called Check. Move your Rook from e1 to e7 to put the Black King on e8 in Check!",
        kind: "move-piece",
        placement: "4k3/8/8/8/8/8/8/4R2K",
        turn: "w",
        focusSquare: "e1",
        requiredFrom: "e1",
        requiredTargets: ["e7"],
        wrongFeedback:
          "Slide your Rook up the e-file to e7 so it directly attacks the Black King on e8.",
        successFeedback:
          "Check! Black must immediately respond to protect their King.",
        hint: "Click the Rook on e1 and move to e7.",
      },
      {
        id: "rules-2",
        title: "Back-Rank Checkmate",
        prompt:
          "When the King is in check and has NO legal escape, it is Checkmate — the game ends immediately! Black's own Pawns trap their King on g8. Move your Rook from a1 to a8 for Checkmate!",
        kind: "move-piece",
        placement: "6k1/5ppp/8/8/8/8/8/R5K1",
        turn: "w",
        focusSquare: "a1",
        requiredFrom: "a1",
        requiredTargets: ["a8"],
        wrongFeedback:
          "Slide your Rook all the way to the 8th rank (a8) so the Black King has nowhere to escape!",
        successFeedback:
          "Checkmate! Notice how the Black Pawns on f7, g7, and h7 block their own King's escape.",
        hint: "Click the Rook on a1 and move to a8.",
      },
      {
        id: "rules-3",
        title: "Castling for King Safety",
        prompt:
          "Castling is the only move where two pieces move at once: your King slides 2 squares toward a Rook, and the Rook hops over. Click g1 to castle Kingside!",
        kind: "move-piece",
        placement: "4k3/8/8/8/8/8/5PPP/4K2R",
        turn: "w",
        focusSquare: "e1",
        requiredFrom: "e1",
        requiredTargets: ["g1"],
        wrongFeedback:
          "Select the White King on e1 and move TWO squares right to g1 to castle.",
        successFeedback:
          "Castled! Your King is tucked safely behind Pawns while the Rook enters the center.",
        hint: "Click the King on e1, then click g1.",
      },
    ],
  },
};
