import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  claimAllBytePass,
  claimBytePassTier,
  claimReward,
  equipReward,
  getBytePassClaims,
  getMyRewards,
  getMyShopData,
  getPublicRewards,
  redeemShopItem,
  restoreStreak,
} from "@/apis/rewardApi";
import { isAuthenticated } from "@/utils/isAuthenticated";

function getErrorMessage(error: unknown, fallback: string) {
  const err = error as { response?: { data?: { message?: string } }; message?: string };
  return err?.response?.data?.message || err?.message || fallback;
}

// Fetch rewards for the logged-in user
export const useGetMyRewards = () => {
  return useQuery({
    queryKey: ["myRewards"],
    queryFn: getMyRewards,
    enabled: isAuthenticated(),
  });
};

// Fetch rewards for a public user profile
export const useGetPublicRewards = (username: string, enabled: boolean) => {
  return useQuery({
    queryKey: ["publicRewards", username],
    queryFn: () => getPublicRewards(username),
    enabled,
  });
};

export const useClaimReward = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (rewardId: string) => claimReward(rewardId),
    onSuccess: () => {
      toast.success("Reward claimed!");
      queryClient.invalidateQueries({ queryKey: ["myRewards"] });
      queryClient.invalidateQueries({ queryKey: ["header-profile"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["userStats"] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to claim reward"));
    },
  });
};

export const useEquipReward = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      rewardId,
      action,
    }: {
      rewardId: string;
      action: "equip" | "unequip";
    }) => equipReward(rewardId, action),
    onSuccess: (_, vars) => {
      toast.success(
        vars.action === "equip" ? "Reward equipped!" : "Reward unequipped",
      );
      queryClient.invalidateQueries({ queryKey: ["myRewards"] });
      queryClient.invalidateQueries({ queryKey: ["header-profile"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to update reward"));
    },
  });
};

export const useRestoreStreak = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: restoreStreak,
    onSuccess: (res) => {
      toast.success(
        `Streak restored to ${res?.data?.currentStreak ?? ""} days!`,
      );
      queryClient.invalidateQueries({ queryKey: ["header-profile"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["userStats"] });
      queryClient.invalidateQueries({ queryKey: ["myRewards"] });
      queryClient.invalidateQueries({ queryKey: ["bytePassClaims"] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Unable to restore streak"));
    },
  });
};

export const useBytePassClaims = () => {
  return useQuery({
    queryKey: ["bytePassClaims"],
    queryFn: getBytePassClaims,
    enabled: isAuthenticated(),
  });
};

export const useClaimBytePassTier = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ level, track }: { level: number; track: "FREE" | "PASS" }) =>
      claimBytePassTier(level, track),
    onSuccess: (res) => {
      const rewardType = res?.data?.rewardType;
      const amount = res?.data?.amount;
      if (rewardType === "STREAK_RESTORE") {
        toast.success(`Collected ${amount}× Streak Restore!`);
      } else if (rewardType === "COINS") {
        toast.success(`Collected ${amount} Byte Coins!`);
      } else {
        toast.success(`Collected +${amount} XP!`);
      }
      queryClient.invalidateQueries({ queryKey: ["bytePassClaims"] });
      queryClient.invalidateQueries({ queryKey: ["header-profile"] });
      queryClient.invalidateQueries({ queryKey: ["myRewards"] });
      queryClient.invalidateQueries({ queryKey: ["shopData"] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Unable to claim Byte Pass reward"));
    },
  });
};

export const useClaimAllBytePass = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: claimAllBytePass,
    onSuccess: (res) => {
      const d = res?.data;
      if (!d || d.totalClaimed === 0) {
        toast.info("All unlocked Byte Pass rewards are already collected.");
      } else {
        const parts: string[] = [];
        if (d.xpEarned > 0) parts.push(`+${d.xpEarned} XP`);
        if (d.coinsEarned > 0) parts.push(`${d.coinsEarned} BC`);
        if (d.restoresEarned > 0) parts.push(`${d.restoresEarned}× Restore`);
        if (d.claimedMilestoneCount > 0) {
          parts.push(
            `${d.claimedMilestoneCount} milestone${d.claimedMilestoneCount > 1 ? "s" : ""}`,
          );
        }
        toast.success(
          `Collected ${d.totalClaimed} reward${d.totalClaimed > 1 ? "s" : ""}${parts.length ? `: ${parts.join(", ")}` : "!"}`,
        );
      }
      queryClient.invalidateQueries({ queryKey: ["bytePassClaims"] });
      queryClient.invalidateQueries({ queryKey: ["header-profile"] });
      queryClient.invalidateQueries({ queryKey: ["myRewards"] });
      queryClient.invalidateQueries({ queryKey: ["shopData"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Unable to collect Byte Pass rewards"));
    },
  });
};

export const useMyShopData = () => {
  return useQuery({
    queryKey: ["shopData"],
    queryFn: getMyShopData,
    enabled: isAuthenticated(),
  });
};

export const useRedeemShopItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (itemId: string) => redeemShopItem(itemId),
    onSuccess: (res) => {
      toast.success(res?.message || "Reward redeemed!");
      queryClient.invalidateQueries({ queryKey: ["shopData"] });
      queryClient.invalidateQueries({ queryKey: ["myRewards"] });
      queryClient.invalidateQueries({ queryKey: ["header-profile"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Unable to redeem item"));
    },
  });
};
