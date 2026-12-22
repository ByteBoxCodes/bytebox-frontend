import api from "@/lib/axios";
import type {
  IBytePassClaimsData,
  IShopData,
  IShopRedemptionRecord,
  IUserReward,
} from "@/types/rewards";

export const getMyRewards = async (): Promise<{
  data: IUserReward[];
  success: boolean;
}> => {
  const response = await api.get("/rewards/my");
  return response.data;
};

export const getPublicRewards = async (
  username: string,
): Promise<{ data: IUserReward[]; success: boolean }> => {
  const response = await api.get(`/rewards/public/${username}`);
  return response.data;
};

export const claimReward = async (rewardId: string) => {
  const response = await api.post(`/rewards/claim/${rewardId}`);
  return response.data;
};

export const equipReward = async (
  rewardId: string,
  action: "equip" | "unequip",
) => {
  const response = await api.put(`/rewards/${action}/${rewardId}`);
  return response.data;
};

export const restoreStreak = async (): Promise<{
  data: {
    currentStreak: number;
    maxStreak: number;
    streakRestores: number;
    recoverableStreak: number;
  };
  success: boolean;
  message: string;
}> => {
  const response = await api.post("/rewards/streak-restore");
  return response.data;
};

export const getBytePassClaims = async (): Promise<{
  data: IBytePassClaimsData;
  success: boolean;
}> => {
  const response = await api.get("/byte-pass/claims");
  return response.data;
};

export const claimBytePassTier = async (
  level: number,
  track: "FREE" | "PASS",
) => {
  const response = await api.post("/byte-pass/claim", { level, track });
  return response.data;
};

export const claimAllBytePass = async (): Promise<{
  data: {
    totalClaimed: number;
    claimedTierCount: number;
    claimedMilestoneCount: number;
    xpEarned: number;
    coinsEarned: number;
    restoresEarned: number;
    streakRestores: number;
    byteCoins: number;
    points: number;
    levelAfter: number;
  };
  success: boolean;
  message: string;
}> => {
  const response = await api.post("/byte-pass/claim-all");
  return response.data;
};

export const getMyShopData = async (): Promise<{
  data: IShopData;
  success: boolean;
}> => {
  const response = await api.get("/shop/my");
  return response.data;
};

export const redeemShopItem = async (
  itemId: string,
): Promise<{
  data: {
    availableCoins: number;
    streakRestores: number;
    record: IShopRedemptionRecord;
  };
  success: boolean;
  message: string;
}> => {
  const response = await api.post("/shop/redeem", { itemId });
  return response.data;
};
