import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getLeaderboard, type LeaderboardParams } from "@/apis/leaderboardApi";

export const useGetLeaderboard = (params: LeaderboardParams = {}) => {
  const { page = 0, size = 10, sortBy = "points", search = "" } = params;
  return useQuery({
    queryKey: ["leaderboard", page, size, sortBy, search],
    queryFn: () => getLeaderboard({ page, size, sortBy, search }),
    placeholderData: keepPreviousData,
  });
};
