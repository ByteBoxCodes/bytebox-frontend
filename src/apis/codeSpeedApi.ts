import api from "@/lib/axios";

export interface ICodeSpeedLevel {
  levelNumber: number;
  title: string;
  difficulty: "Beginner" | "Easy" | "Medium" | "Hard" | "Master" | string;
  language: string;
  timeLimitSeconds: number;
  xpReward: number;
  snippet: string;
  unlocked: boolean;
  completed: boolean;
  bestWpm: number | null;
  bestAccuracy: number | null;
  bestTimeLeftSeconds: number | null;
}

export interface ICodeSpeedState {
  authenticated: boolean;
  highestUnlockedLevel: number;
  completedCount: number;
  totalLevels: number;
  totalXpEarned: number;
  userPoints: number;
  userLevel: number;
  userLevelXp: number;
  levels: ICodeSpeedLevel[];
}

export interface ICodeSpeedCompletePayload {
  levelNumber: number;
  elapsedSeconds: number;
  wpm: number;
  accuracy: number;
  typedCode: string;
}

export interface ICodeSpeedCompleteResult {
  levelNumber: number;
  firstTimeClear: boolean;
  xpEarned: number;
  totalPoints: number;
  userLevel: number;
  userLevelXp: number;
  highestUnlockedLevel: number;
  unlockedNextLevel: number | null;
  bestWpm: number;
  bestAccuracy: number;
  bestTimeLeftSeconds: number;
}

export const getCodeSpeedLevels = async (): Promise<ICodeSpeedState> => {
  const res = await api.get<{ data: ICodeSpeedState }>("/code-speed/levels");
  return res.data.data;
};

export const completeCodeSpeedLevel = async (
  payload: ICodeSpeedCompletePayload
): Promise<ICodeSpeedCompleteResult> => {
  const res = await api.post<{ data: ICodeSpeedCompleteResult }>(
    "/code-speed/complete",
    payload
  );
  return res.data.data;
};
