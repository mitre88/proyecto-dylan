export type BlockVariant =
  | "grass"
  | "dirt"
  | "stone"
  | "diamond"
  | "gold"
  | "redstone"
  | "water"
  | "lava"
  | "wood"
  | "leaves"
  | "sand"
  | "ice"
  | "obsidian"
  | "emerald";

export type GemKind =
  | "diamond"
  | "emerald"
  | "gold"
  | "redstone"
  | "iron"
  | "lapis"
  | "amethyst"
  | "netherite";

export type Biome =
  | "plains"
  | "forest"
  | "desert"
  | "jungle"
  | "ocean"
  | "village"
  | "snow"
  | "mountain"
  | "nether"
  | "end";

export interface Lesson {
  id: string;
  title: string;
  emoji: string;
  /** Markdown-light text. We render plain paragraphs separated by blank lines. */
  body: string;
  /** Optional code example shown in a pixel terminal. */
  example?: {
    language: "python" | "javascript" | "shell" | "text";
    code: string;
    /** Output the example produces, shown after a fake prompt. */
    output?: string;
  };
}

export type Challenge =
  | QuizChallenge
  | DragDropChallenge
  | FillBlankChallenge
  | PredictChallenge;

interface BaseChallenge {
  id: string;
  title: string;
  prompt: string;
  /** XP reward when completed correctly. */
  xp: number;
}

export interface QuizChallenge extends BaseChallenge {
  kind: "quiz";
  options: string[];
  /** Index of the correct option. */
  correct: number;
  explanation: string;
}

export interface DragDropChallenge extends BaseChallenge {
  kind: "dragdrop";
  /** Lines in the order Dylan must reach. */
  correctOrder: string[];
  /** Hint shown above the puzzle. */
  hint?: string;
  explanation: string;
}

export interface FillBlankChallenge extends BaseChallenge {
  kind: "fillblank";
  /** Use ___ to mark the blank. */
  template: string;
  /** Acceptable answers (case-insensitive, trimmed). */
  answers: string[];
  language: "python" | "javascript" | "shell" | "text";
  explanation: string;
}

export interface PredictChallenge extends BaseChallenge {
  kind: "predict";
  language: "python" | "javascript";
  code: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface World {
  id: number;
  slug: string;
  name: string;
  biome: Biome;
  block: BlockVariant;
  tagline: string;
  intro: string;
  lessons: Lesson[];
  challenges: Challenge[];
  gem: GemKind;
  reward: string;
}

export interface ProgressState {
  xp: number;
  completedLessons: string[];
  completedChallenges: string[];
  earnedGems: string[];
  avatar: { color: string; name: string };
  lastVisited?: { worldSlug: string; type: "lesson" | "challenge"; id: string };
}
