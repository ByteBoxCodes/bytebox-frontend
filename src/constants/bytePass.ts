import { MILESTONE_REWARDS, type MilestoneReward } from "@/constants/rewards";

export interface PassLevelTier {
  level: number;
  isMilestone: boolean;
  milestone?: MilestoneReward;
  freeLabel: string;
  freeTag: string;
  passLabel: string;
  passTag: string;
}

const FREE_CYCLE = [
  { label: "+10 XP", tag: "XP" },
  { label: "25 Byte Coins", tag: "Coins" },
  { label: "+15 XP", tag: "XP" },
  { label: "40 Byte Coins", tag: "Coins" },
  { label: "Streak Shield", tag: "Perk" },
  { label: "+20 XP", tag: "XP" },
  { label: "50 Byte Coins", tag: "Coins" },
  { label: "+25 XP", tag: "XP" },
  { label: "Supply Crate", tag: "Crate" },
];

const PASS_CYCLE = [
  { label: "+30 XP", tag: "XP" },
  { label: "75 Byte Coins", tag: "Coins" },
  { label: "XP Boost 2×", tag: "Boost" },
  { label: "100 Byte Coins", tag: "Coins" },
  { label: "2× Streak Shield", tag: "Perk" },
  { label: "+50 XP", tag: "XP" },
  { label: "150 Byte Coins", tag: "Coins" },
  { label: "PRO Cache", tag: "Crate" },
  { label: "200 Byte Coins", tag: "Coins" },
];

const MILESTONE_BY_LEVEL = new Map<number, MilestoneReward>(
  MILESTONE_REWARDS.map((m, idx) => [(idx + 1) * 10, m]),
);

export const BYTE_PASS_TIERS: PassLevelTier[] = Array.from(
  { length: 50 },
  (_, index) => {
    const level = index + 1;
    const milestone = MILESTONE_BY_LEVEL.get(level);

    if (milestone) {
      return {
        level,
        isMilestone: true,
        milestone,
        freeLabel: milestone.basic.title,
        freeTag: "Milestone",
        passLabel: milestone.premium.title,
        passTag: "PRO Milestone",
      };
    }

    const freeItem = FREE_CYCLE[index % FREE_CYCLE.length];
    const passItem = PASS_CYCLE[index % PASS_CYCLE.length];

    return {
      level,
      isMilestone: false,
      freeLabel: freeItem.label,
      freeTag: freeItem.tag,
      passLabel: passItem.label,
      passTag: passItem.tag,
    };
  },
);

export const PASS_CHAPTERS = [
  { key: "ALL", label: "All 1–50", from: 1, to: 50 },
  { key: "1-10", label: "Lv 1–10", from: 1, to: 10 },
  { key: "11-20", label: "Lv 11–20", from: 11, to: 20 },
  { key: "21-30", label: "Lv 21–30", from: 21, to: 30 },
  { key: "31-40", label: "Lv 31–40", from: 31, to: 40 },
  { key: "41-50", label: "Lv 41–50", from: 41, to: 50 },
] as const;
