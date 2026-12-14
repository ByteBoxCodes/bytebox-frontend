export interface IUserReward {
  id: string;
  name: string;
  type: "XP" | "TITLE" | "AVATAR" | "BADGE" | "CARD" | string;
  value: string;
  conditionType: string;
  conditionValue: number;
  conditionType2?: string;
  conditionValue2?: number;
  eligible: boolean;
  claimed: boolean;
  equipped: boolean;
  premiumRequired?: boolean;
  shopOnly?: boolean;
}

export interface IBytePassClaim {
  level: number;
  track: "FREE" | "PASS";
  rewardType: string;
  amount: number;
}

export interface IBytePassClaimsData {
  claims: IBytePassClaim[];
  streakRestores: number;
  recoverableStreak: number;
  byteCoins: number;
}

export interface IShopRedemptionRecord {
  id: string;
  itemId: string;
  title: string;
  cost: number;
  category: string;
  redeemedAt: string;
  code?: string;
  status: string;
}

export interface IShopData {
  availableCoins: number;
  redemptions: IShopRedemptionRecord[];
}
