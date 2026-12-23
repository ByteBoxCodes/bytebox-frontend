import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  completeCodeSpeedLevel,
  getCodeSpeedLevels,
  type ICodeSpeedCompletePayload,
} from "@/apis/codeSpeedApi";

export const useCodeSpeedLevels = () => {
  return useQuery({
    queryKey: ["code-speed"],
    queryFn: getCodeSpeedLevels,
  });
};

export const useCompleteCodeSpeedLevel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ICodeSpeedCompletePayload) =>
      completeCodeSpeedLevel(payload),
    onSuccess: (result) => {
      if (result.firstTimeClear && result.xpEarned > 0) {
        toast.success(
          `Level ${result.levelNumber} cleared! +${result.xpEarned} XP earned`,
          {
            description: result.unlockedNextLevel
              ? `Level ${result.unlockedNextLevel} is now unlocked!`
              : "All Code Speed levels mastered!",
          }
        );
      } else {
        toast.success(`Level ${result.levelNumber} completed!`, {
          description: `Best speed: ${result.bestWpm} WPM • ${result.bestAccuracy}% accuracy`,
        });
      }

      queryClient.invalidateQueries({ queryKey: ["code-speed"] });
      queryClient.invalidateQueries({ queryKey: ["header-profile"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["userStats"] });
      queryClient.invalidateQueries({ queryKey: ["bytePassClaims"] });
      queryClient.invalidateQueries({ queryKey: ["myRewards"] });
      queryClient.invalidateQueries({ queryKey: ["myShop"] });
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
    },
    onError: (err: { response?: { data?: { message?: string } }; message?: string }) => {
      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to save Code Speed result"
      );
    },
  });
};
