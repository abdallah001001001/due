export interface TrainItem {
  id: string;
  wort: string;
  artikel?: "der" | "die" | "das" | string;
  plural?: string;
  bedeutung: string;
  beispiel: string;
}

export interface CategoryData {
  id: string;
  label: string;
  icon: string;
}

export interface ScoreTrack {
  id: string;
  word: string;
  correct: number;
  wrong: number;
}

// Leitner system progress
export interface LeitnerProgress {
  id: string;
  box: 1 | 2 | 3;
  lastPracticed: number;
}

export type TrainMode = "smart_study" | "artikel" | "builder" | "fill_blank" | "browse_list" | "statistics";

export type DifficultyLevel = "easy" | "medium" | "hard";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt: string;
  icon: string;
}
