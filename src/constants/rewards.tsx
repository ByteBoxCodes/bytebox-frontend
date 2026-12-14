import React from "react";
import { type LucideIcon } from "lucide-react";
import { RisingCoderIcon } from "@/features/rewards/components/RisingCoderBadge";
import { EliteBadgeIcon } from "@/features/rewards/components/EliteBadge";
import {
  BugSlayerIcon,
  CodeArchitectIcon,
  EmeraldMatrixAvatarFrame,
  GrandmasterIcon,
  NightOwlIcon,
  RoyalGoldAvatarFrame,
  SolarFlareAvatarFrame,
  SpeedDemonIcon,
  StreakLegendIcon,
} from "@/features/rewards/components/ExtraCollectibles";
import {
  BinaryTitanIcon,
  FirstTryAceIcon,
  GuardianCrestIcon,
  KnightCrestIcon,
  Streak15BadgeIcon,
  Streak30BadgeIcon,
  Streak7BadgeIcon,
} from "@/features/rewards/components/LeetCodeStyleBadges";

export interface Reward {
  title: string;
  description: string;
  icon: LucideIcon | React.FC<{ className?: string }>;
  color: string;
  bg: string;
  border: string;
  type?: "icon" | "title";
}

export interface MilestoneReward {
  tier: number;
  xpRequired: number;
  problemsRequired: number;
  basic: Reward;
  premium: Reward;
}

export const MILESTONE_REWARDS: MilestoneReward[] = [
  {
    tier: 1,
    xpRequired: 250,
    problemsRequired: 10,
    basic: {
      title: "First-Try Ace Crest",
      description:
        "Diamond-cut terminal badge for submitting clean accepted solutions on the first run.",
      icon: FirstTryAceIcon,
      color: "text-teal-400",
      bg: "bg-teal-500/10",
      border: "border-teal-500/30",
      type: "title",
    },
    premium: {
      title: "Code Architect (Animated)",
      description:
        "Animated cyan hexagonal title with a rotating metallic border rim.",
      icon: CodeArchitectIcon,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/30",
      type: "title",
    },
  },
  {
    tier: 2,
    xpRequired: 750,
    problemsRequired: 25,
    basic: {
      title: "Bug Slayer",
      description:
        "Machined emerald hex title earned by hunting down tricky edge cases.",
      icon: BugSlayerIcon,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      type: "title",
    },
    premium: {
      title: "Solar Flare Frame",
      description:
        "Warm amber & orange animated avatar frame matching ByteBox signature style.",
      icon: SolarFlareAvatarFrame,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
      type: "title",
    },
  },
  {
    tier: 3,
    xpRequired: 1500,
    problemsRequired: 50,
    basic: {
      title: "Emerald Matrix Frame",
      description:
        "Crisp emerald & teal bevel ring around your profile avatar.",
      icon: EmeraldMatrixAvatarFrame,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      type: "title",
    },
    premium: {
      title: "Speed Demon (Animated)",
      description:
        "Animated amber hexagonal title awarded for rapid problem-solving streaks.",
      icon: SpeedDemonIcon,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
      type: "title",
    },
  },
  {
    tier: 4,
    xpRequired: 2500,
    problemsRequired: 80,
    basic: {
      title: '"Rising Coder" Title',
      description:
        'Unlock the exclusive "Rising Coder" title to display on your profile.',
      icon: RisingCoderIcon,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      type: "title",
    },
    premium: {
      title: "Byte Guardian Crest",
      description:
        "Animated crimson-gold guardian shield crest with a rotating bevel rim.",
      icon: GuardianCrestIcon,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/30",
      type: "title",
    },
  },
  {
    tier: 5,
    xpRequired: 4000,
    problemsRequired: 120,
    basic: {
      title: "Algorithm Knight",
      description:
        "Sculpted silver-blue shield crest awarded to disciplined algorithm solvers.",
      icon: KnightCrestIcon,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      type: "title",
    },
    premium: {
      title: "Grandmaster (Animated)",
      description:
        "Prestigious gold beveled hexagonal title reserved for top ByteBox solvers.",
      icon: GrandmasterIcon,
      color: "text-yellow-300",
      bg: "bg-yellow-500/10",
      border: "border-yellow-400/35",
      type: "title",
    },
  },
];

export const REWARD_MAP: Record<string, Reward> = {
  // ── Byte Pass Free & PRO Milestones (Levels 10–50) ───────────────────
  "first-try-ace": MILESTONE_REWARDS[0].basic,
  "code-architect": MILESTONE_REWARDS[0].premium,
  "bug-slayer": MILESTONE_REWARDS[1].basic,
  "solar-flare-frame": MILESTONE_REWARDS[1].premium,
  "emerald-matrix-frame": MILESTONE_REWARDS[2].basic,
  "speed-demon": MILESTONE_REWARDS[2].premium,
  "rising-coder": MILESTONE_REWARDS[3].basic,
  "byte-guardian": MILESTONE_REWARDS[3].premium,
  "algorithm-knight": MILESTONE_REWARDS[4].basic,
  "grandmaster-title": MILESTONE_REWARDS[4].premium,

  // ── Streak Collectible Badges (7, 15, 30 Day Streaks) ─────────────────
  "streak-7": {
    title: "7 Days Streak Badge",
    description:
      "Complete a 7-day coding streak to unlock and redeem this emerald hexagon badge.",
    icon: Streak7BadgeIcon,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    type: "title",
  },
  "streak-15": {
    title: "15 Days Streak Badge",
    description:
      "Complete a 15-day coding streak to unlock and redeem this animated cyan shield badge.",
    icon: Streak15BadgeIcon,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    type: "title",
  },
  "streak-30": {
    title: "30 Days Streak Badge",
    description:
      "Complete a 30-day coding streak to unlock and redeem this animated gold trophy badge.",
    icon: Streak30BadgeIcon,
    color: "text-yellow-300",
    bg: "bg-yellow-500/10",
    border: "border-yellow-400/35",
    type: "title",
  },

  // ── Additional Collectible Titles, Badges & Avatar Frames ─────────────
  "night-owl": {
    title: "Night Owl",
    description:
      "Violet beveled hex badge for developers who ship solutions after midnight.",
    icon: NightOwlIcon,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    type: "title",
  },
  "binary-titan": {
    title: "Binary Titan Crest",
    description:
      "Animated molten-orange hexagon badge forged for systems & graph masters.",
    icon: BinaryTitanIcon,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    type: "title",
  },
  "bytebox-elite": {
    title: "ByteBox Elite Badge",
    description:
      "An animated gold hexagonal title — a signature mark of mastery.",
    icon: EliteBadgeIcon,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    type: "title",
  },
  "streak-legend": {
    title: "Streak Legend (Animated)",
    description:
      "Glowing crimson-orange hexagonal title celebrating relentless daily streaks.",
    icon: StreakLegendIcon,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/30",
    type: "title",
  },
  "royal-gold-frame": {
    title: "Royal Gold Frame",
    description:
      "Luxury animated gold halo frame topped with a subtle crown emblem.",
    icon: RoyalGoldAvatarFrame,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-400/35",
    type: "title",
  },
};
