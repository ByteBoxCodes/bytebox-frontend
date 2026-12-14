import { REWARD_MAP } from "@/constants/rewards";
import type { IUserReward } from "@/types/rewards";

export const BADGE_VALUES = new Set([
  "first-try-ace",
  "algorithm-knight",
  "byte-guardian",
  "streak-7",
  "streak-15",
  "streak-30",
  "binary-titan",
]);

export const AVATAR_VALUES = new Set([
  "emerald-matrix-frame",
  "solar-flare-frame",
  "royal-gold-frame",
]);

export function resolveRewardCategory(
  value: string,
  fallbackType?: string,
): "TITLE" | "BADGE" | "AVATAR" {
  if (BADGE_VALUES.has(value)) return "BADGE";
  if (AVATAR_VALUES.has(value) || value.endsWith("-frame")) return "AVATAR";
  if (fallbackType === "BADGE" || fallbackType === "AVATAR") {
    return fallbackType;
  }
  return "TITLE";
}

/**
 * Normalizes backend rewards into TITLE / BADGE / AVATAR categories, removes deprecated
 * entries not present in REWARD_MAP, and fills any missing catalog entries as locked
 * so all three Achievement sections stay complete even before backend catalog sync.
 */
export function normalizeRewardsWithCatalog(
  apiRewards: IUserReward[],
): IUserReward[] {
  const byValue = new Map<string, IUserReward>();

  for (const reward of apiRewards) {
    if (!REWARD_MAP[reward.value]) continue;
    byValue.set(reward.value, {
      ...reward,
      type: resolveRewardCategory(reward.value, reward.type),
    });
  }

  for (const [value, cfg] of Object.entries(REWARD_MAP)) {
    if (!byValue.has(value)) {
      byValue.set(value, {
        id: value,
        name: cfg.title,
        type: resolveRewardCategory(value),
        value,
        conditionType: "LEVEL",
        conditionValue: 1,
        eligible: false,
        claimed: false,
        equipped: false,
        shopOnly: value === "binary-titan" || value === "royal-gold-frame",
      });
    }
  }

  return Array.from(byValue.values());
}
