export type MiniGameId =
  | "output-guesser"
  | "bug-hunter"
  | "big-o-blitz"
  | "binary-flip";

const SCORE_STORAGE_KEY = "bytebox_minigame_best_scores";

export type GameBestScores = Partial<Record<MiniGameId, number>>;

export function getBestScores(): GameBestScores {
  try {
    const raw = localStorage.getItem(SCORE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GameBestScores) : {};
  } catch {
    return {};
  }
}

export function saveBestScore(gameId: MiniGameId, score: number): GameBestScores {
  const current = getBestScores();
  const prev = current[gameId] ?? 0;
  if (score > prev) {
    const updated = { ...current, [gameId]: score };
    localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }
  return current;
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
