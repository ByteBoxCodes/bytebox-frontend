import React from "react";
import { Crown, type LucideIcon } from "lucide-react";
import {
  RisingCoderIcon,
  RisingCoderProIcon,
} from "@/features/rewards/components/RisingCoderBadge";
import {
  AvatarFrameIcon,
  AvatarFrameProIcon,
} from "@/features/rewards/components/AvatarFrame";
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
  DailyAceBadgeIcon,
  FirstTryAceIcon,
  GuardianCrestIcon,
  KnightCrestIcon,
  Streak100BadgeIcon,
  Streak365BadgeIcon,
  Streak50BadgeIcon,
} from "@/features/rewards/components/LeetCodeStyleBadges";

// Custom XP Icon Component
const XpIcon: React.FC<
  React.SVGProps<SVGSVGElement> & { className?: string }
> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    {...props}
  >
    <text
      x="12"
      y="16"
      textAnchor="middle"
      fontSize="12"
      fontWeight="900"
      fill="currentColor"
      fontFamily="system-ui, sans-serif"
    >
      XP
    </text>
  </svg>
);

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
      title: "100 XP",
      description: "Earn an immediate 100 XP to instantly boost your rank",
      icon: XpIcon,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
    },
    premium: {
      title: "300 XP",
      description:
        "Earn a massive 300 XP bonus to triple your progression speed",
      icon: XpIcon,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
    },
  },
  {
    tier: 2,
    xpRequired: 750,
    problemsRequired: 25,
    basic: {
      title: '"Rising Coder" Title',
      description:
        'Unlock the exclusive "Rising Coder" title to display on your profile',
      icon: RisingCoderIcon,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      type: "title",
    },
    premium: {
      title: '"Rising Coder" Animated Title',
      description:
        'An animated "Rising Coder" title with a vivid rainbow border effect',
      icon: RisingCoderProIcon,
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/30",
      type: "title",
    },
  },
  {
    tier: 3,
    xpRequired: 1500,
    problemsRequired: 50,
    basic: {
      title: "Avatar Border Frame",
      description:
        "A stylish gradient border frame to make your avatar stand out",
      icon: AvatarFrameIcon,
      color: "text-pink-500",
      bg: "bg-pink-500/10",
      border: "border-pink-500/30",
      type: "title",
    },
    premium: {
      title: "Animated Avatar Frame",
      description:
        "A premium animated avatar frame with a spinning glow effect",
      icon: AvatarFrameProIcon,
      color: "text-violet-500",
      bg: "bg-violet-500/10",
      border: "border-violet-500/30",
      type: "title",
    },
  },
  {
    tier: 4,
    xpRequired: 2500,
    problemsRequired: 80,
    basic: {
      title: "Algorithm Knight",
      description:
        "Sculpted silver-blue shield crest awarded to disciplined algorithm solvers",
      icon: KnightCrestIcon,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      type: "title",
    },
    premium: {
      title: "Byte Guardian Crest",
      description:
        "Animated crimson-gold guardian shield with rotating bevel edge",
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
      title: "ByteBox Elite Badge",
      description:
        "An animated elite badge with layered icons — the ultimate mark of mastery",
      icon: EliteBadgeIcon,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      type: "title",
    },
    premium: {
      title: "Free 1 Month Subscription",
      description:
        "Earn a free 1 month renewal of your PRO subscription as the ultimate pass reward",
      icon: Crown,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-400/40",
      type: "icon",
    },
  },
];

export const REWARD_MAP: Record<string, Reward> = {
  "100": MILESTONE_REWARDS[0].basic,
  "300": MILESTONE_REWARDS[0].premium,
  "rising-coder": MILESTONE_REWARDS[1].basic,
  "animated-rising-coder": MILESTONE_REWARDS[1].premium,
  "border-frame-1": MILESTONE_REWARDS[2].basic,
  "animated-border-frame": MILESTONE_REWARDS[2].premium,
  "algorithm-knight": MILESTONE_REWARDS[3].basic,
  "byte-guardian": MILESTONE_REWARDS[3].premium,
  "bytebox-elite": MILESTONE_REWARDS[4].basic,
  "free-1-month": MILESTONE_REWARDS[4].premium,
  "streak-50": {
    title: "50 Days Streak Badge",
    description:
      "Geometric emerald hexagon medallion for staying consistent across 50 coding days.",
    icon: Streak50BadgeIcon,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    type: "title",
  },
  "daily-ace": {
    title: "Daily Ace Medallion",
    description:
      "Violet faceted challenge crest earned by conquering daily algorithmic drills.",
    icon: DailyAceBadgeIcon,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    type: "title",
  },
  "streak-100": {
    title: "100 Days Milestone Badge",
    description:
      "Animated sapphire-cyan shield commemorating 100 days of problem-solving grit.",
    icon: Streak100BadgeIcon,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    type: "title",
  },
  "first-try-ace": {
    title: "First-Try Ace Crest",
    description:
      "Diamond-cut terminal badge for submitting clean accepted solutions on the first run.",
    icon: FirstTryAceIcon,
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    border: "border-teal-500/30",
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
  "streak-365": {
    title: "365 Days Annual Legend",
    description:
      "Flagship gold annual shield with a rotating specular rim for full-year dedication.",
    icon: Streak365BadgeIcon,
    color: "text-yellow-300",
    bg: "bg-yellow-500/10",
    border: "border-yellow-400/35",
    type: "title",
  },
  "bug-slayer": {
    title: "Bug Slayer",
    description:
      "Machined emerald hex badge earned by hunting down tricky edge cases.",
    icon: BugSlayerIcon,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    type: "title",
  },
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
  "code-architect": {
    title: "Code Architect (Animated)",
    description:
      "Animated cyan hexagonal title with a sleek metallic light sweep.",
    icon: CodeArchitectIcon,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    type: "title",
  },
  "speed-demon": {
    title: "Speed Demon (Animated)",
    description:
      "Animated amber hexagonal title awarded for rapid problem-solving streaks.",
    icon: SpeedDemonIcon,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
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
  "grandmaster-title": {
    title: "Grandmaster (Animated)",
    description:
      "Prestigious gold beveled hexagonal title reserved for top ByteBox solvers.",
    icon: GrandmasterIcon,
    color: "text-yellow-300",
    bg: "bg-yellow-500/10",
    border: "border-yellow-400/35",
    type: "title",
  },
  "emerald-matrix-frame": {
    title: "Emerald Matrix Frame",
    description:
      "Crisp emerald & teal bevel ring around your profile avatar.",
    icon: EmeraldMatrixAvatarFrame,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    type: "title",
  },
  "solar-flare-frame": {
    title: "Solar Flare Frame",
    description:
      "Warm amber & orange glowing avatar frame matching ByteBox signature style.",
    icon: SolarFlareAvatarFrame,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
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
