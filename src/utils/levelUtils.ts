export interface LevelInfo {
  level: number;
  currentPoints: number;
  levelXp: number;
  pointsForNextLevel: number;
  progressPercent: number;
}

/**
 * Derives level and XP progress within the current level from total XP points
 * using the backend curve (Level L -> L+1 requires 10 + L * 3 XP).
 * Uses backend-provided level and levelXp when supplied.
 */
export function getLevelInfo(
  totalPoints: number = 0,
  level?: number,
  levelXp?: number,
): LevelInfo {
  let resolvedLevel = level ?? 1;
  let resolvedLevelXp = levelXp ?? 0;

  if (level === undefined || levelXp === undefined) {
    let remaining = Math.max(0, totalPoints);
    let lvl = 1;
    while (lvl < 50) {
      const needed = 10 + lvl * 3;
      if (remaining >= needed) {
        remaining -= needed;
        lvl += 1;
      } else {
        break;
      }
    }
    resolvedLevel = lvl;
    resolvedLevelXp = remaining;
  }

  const pointsForNextLevel = resolvedLevel * 3 + 10;
  const rawProgress =
    pointsForNextLevel > 0 ? (resolvedLevelXp / pointsForNextLevel) * 100 : 0;
  const progressPercent = Math.round(Math.min(100, Math.max(0, rawProgress)));

  return {
    level: resolvedLevel,
    currentPoints: totalPoints,
    levelXp: resolvedLevelXp,
    pointsForNextLevel,
    progressPercent,
  };
}
