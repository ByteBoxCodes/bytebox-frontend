import api from "@/lib/axios";

export interface LeaderboardUser {
  username: string;
  name: string;
  avatarUrl?: string;
  points: number;
  level?: number;
  levelXp?: number;
  totalProblemsolved?: number;
  isPremium?: boolean;
  isPremiumUser?: boolean;
  premium?: boolean;
  activeTitle?: string;
  activeAvatar?: string;
  activeCard?: string;
  rank?: number;
}

export interface LeaderboardPageData {
  content: LeaderboardUser[];
  topThree: LeaderboardUser[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface LeaderboardParams {
  page?: number;
  size?: number;
  sortBy?: "points" | "solved";
  search?: string;
}

export const getLeaderboard = async ({
  page = 0,
  size = 10,
  sortBy = "points",
  search = "",
}: LeaderboardParams = {}): Promise<LeaderboardPageData> => {
  const response = await api.get("/users/leaderboard", {
    params: {
      page,
      size,
      sortBy,
      ...(search.trim() ? { search: search.trim() } : {}),
    },
  });
  return response.data.data;
};
