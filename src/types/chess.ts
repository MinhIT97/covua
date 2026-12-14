export type Locale = "en" | "vi";
export type UiThemeId =
  | "imperial-gold"
  | "charcoal-gold"
  | "royal-navy"
  | "emerald-salon"
  | "espresso-bronze"
  | "ivory-atelier";
export type PieceColor = "w" | "b";
export type PieceType = "p" | "n" | "b" | "r" | "q" | "k";

export type FileChar = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h";
export type RankChar = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";
export type Square = `${FileChar}${RankChar}`;

export interface PieceData {
  type: PieceType;
  color: PieceColor;
}

export type BoardMap = Partial<Record<Square, PieceData>>;

export type BoardThemeId =
  | "walnut-maple"
  | "ebony-boxwood"
  | "olive-cream"
  | "mahogany-cream"
  | "nordic-slate"
  | "royal-plate"
  | "infernal-frost"
  | "ocean-crest";
export type PieceSkinId =
  | "tournament-staunton"
  | "rosewood-ivory"
  | "marble-carrara"
  | "obsidian-gold"
  | "jade-alabaster"
  | "crystal-quartz";

export type PieceMaterialKind =
  | "wood"
  | "marble"
  | "metal"
  | "jade"
  | "crystal";

export interface BoardTheme {
  id: BoardThemeId;
  name: string;
  nameVi?: string;
  description: string;
  descriptionVi?: string;
  lightSquare: string;
  darkSquare: string;
  frameWood: string;
  frameAccent: string;
  unlockLevel: number;
  isSculptedModel?: boolean;
  modelUrl?: string;
  modelRotation?: [number, number, number];
  modelScale?: [number, number, number];
  modelPosition?: [number, number, number];
  useInlaidGridOverlay?: boolean;
}

export interface PieceSkin {
  id: PieceSkinId;
  name: string;
  nameVi: string;
  description: string;
  descriptionVi: string;
  materialKind: PieceMaterialKind;
  whiteColor: string;
  blackColor: string;
  whiteRoughness: number;
  blackRoughness: number;
  metalness: number;
  clearcoat: number;
  transmission?: number;
  envMapIntensity?: number;
  unlockLevel: number;
}

export type CameraPreset = "white" | "black" | "classic" | "top";

export type ExerciseKind =
  | "click-square"       // e.g. click e4, click any center square, click light square
  | "move-piece"         // e.g. move the Knight from d4 to f5
  | "capture-targets"    // e.g. capture all target enemy pieces in any order / sequence
  | "info-demo";         // guided interactive preview with next button

export interface DemoStep {
  from: Square;
  to: Square;
  caption: string;
}

export interface LessonExercise {
  id: string;
  title: string;
  prompt: string;
  kind: ExerciseKind;
  /** Partial board or full FEN placement string (first field of FEN) */
  placement: string;
  /** Turn to move in sandbox */
  turn?: PieceColor;
  /** Square to pre-highlight as focus */
  focusSquare?: Square;
  /** Extra highlight squares (e.g. rank/file/diagonal demonstration) */
  highlightSquares?: Square[];
  /** Highlight color semantic */
  highlightTone?: "gold" | "sage" | "wood";
  /** For click-square: accepted squares */
  targetSquares?: Square[];
  /** For move-piece: required move(s) */
  requiredFrom?: Square;
  requiredTargets?: Square[];
  /** Wrong-click / wrong-move contextual feedback */
  wrongFeedback: string;
  /** Specific feedback when hitting specific wrong patterns */
  specificWrongHints?: Record<string, string>;
  /** Success feedback */
  successFeedback: string;
  /** Progressive hint text */
  hint: string;
  /** Optional animated demonstration sequence */
  demoSequence?: DemoStep[];
}

export interface Lesson {
  id: string;
  levelNumber: number;
  levelTitle: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  xpReward: number;
  pieceFocus?: PieceType;
  summary: string;
  playable: boolean;
  exercises: LessonExercise[];
}

export interface CurriculumLevel {
  level: number;
  title: string;
  description: string;
  lessons: {
    id: string;
    title: string;
    subtitle: string;
    playable: boolean;
    xpReward: number;
    pieceFocus?: PieceType;
  }[];
}

export interface Puzzle {
  id: string;
  title: string;
  category:
    | "Mate in 1"
    | "Mate in 2"
    | "Fork"
    | "Pin"
    | "Save Your King"
    | "Hanging Piece";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  fen: string;
  /** Solution moves in UCI format e.g. ["e4f7"] or ["d1h5", "g7g6", "h5e5"] */
  solutionUci: string[];
  description: string;
  hints: [string, string, string];
  explanation: string;
}

export type AIDifficulty =
  | "beginner"
  | "easy"
  | "intermediate"
  | "advanced"
  | "expert";

export interface RecentGameRecord {
  id: string;
  dateIso: string;
  opponent: string;
  result: "win" | "loss" | "draw";
  reason: string;
  movesCount: number;
  accuracy: number;
  playerColor: PieceColor;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
}
