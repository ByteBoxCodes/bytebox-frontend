import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
  Check,
  Coins,
  Crown,
  Flame,
  Info,
  Lock,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import { MILESTONE_REWARDS, REWARD_MAP, type Reward } from "@/constants/rewards";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import { useUserStats } from "@/hooks/useUserStats";
import { useIsPremium } from "@/hooks/useIsPremium";
import {
  useClaimReward,
  useEquipReward,
  useGetMyRewards,
} from "@/hooks/useRewardHooks";
import { getLevelInfo } from "@/utils/levelUtils";
import { isAuthenticated } from "@/utils/isAuthenticated";
import type { IUserReward } from "@/types/rewards";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type CollectibleCategory = "ALL" | "BADGE" | "TITLE" | "AVATAR";
type CollectibleStatus = "ALL" | "UNLOCKED" | "EQUIPPED";

interface CollectibleItem {
  key: string;
  reward: Reward;
  category: Exclude<CollectibleCategory, "ALL">;
  isPro: boolean;
  requiredLevel?: number;
  problemsRequired?: number;
  requiredStreak?: number;
  shopCost?: number;
}

function findRewardKey(title: string): string {
  return (
    Object.entries(REWARD_MAP).find(([, cfg]) => cfg.title === title)?.[0] ??
    title
  );
}

function inferCategory(key: string): Exclude<CollectibleCategory, "ALL"> {
  if (key.endsWith("-frame")) {
    return "AVATAR";
  }
  if (
    key.startsWith("streak-") ||
    key === "algorithm-knight" ||
    key === "byte-guardian" ||
    key === "first-try-ace" ||
    key === "binary-titan"
  ) {
    return "BADGE";
  }
  return "TITLE";
}

const EXTRA_COLLECTIBLES: CollectibleItem[] = [
  {
    key: "streak-7",
    reward: REWARD_MAP["streak-7"],
    category: "BADGE",
    isPro: false,
    requiredStreak: 7,
  },
  {
    key: "night-owl",
    reward: REWARD_MAP["night-owl"],
    category: "TITLE",
    isPro: false,
    requiredLevel: 12,
    problemsRequired: 15,
  },
  {
    key: "streak-15",
    reward: REWARD_MAP["streak-15"],
    category: "BADGE",
    isPro: false,
    requiredStreak: 15,
  },
  {
    key: "streak-30",
    reward: REWARD_MAP["streak-30"],
    category: "BADGE",
    isPro: false,
    requiredStreak: 30,
  },
  {
    key: "streak-legend",
    reward: REWARD_MAP["streak-legend"],
    category: "TITLE",
    isPro: false,
    requiredStreak: 50,
  },
  {
    key: "bytebox-elite",
    reward: REWARD_MAP["bytebox-elite"],
    category: "TITLE",
    isPro: false,
    problemsRequired: 100,
  },
  {
    key: "binary-titan",
    reward: REWARD_MAP["binary-titan"],
    category: "BADGE",
    isPro: false,
    shopCost: 280,
  },
  {
    key: "royal-gold-frame",
    reward: REWARD_MAP["royal-gold-frame"],
    category: "AVATAR",
    isPro: false,
    shopCost: 620,
  },
];

const COLLECTIBLES: CollectibleItem[] = [
  ...MILESTONE_REWARDS.flatMap((m) => {
    const level = m.tier * 10;
    const items: CollectibleItem[] = [];

    if (m.basic.type === "title") {
      const key = findRewardKey(m.basic.title);
      items.push({
        key,
        reward: m.basic,
        category: inferCategory(key),
        isPro: false,
        requiredLevel: level,
        problemsRequired: m.problemsRequired,
      });
    }

    if (m.premium.type === "title") {
      const key = findRewardKey(m.premium.title);
      items.push({
        key,
        reward: m.premium,
        category: inferCategory(key),
        isPro: true,
        requiredLevel: level,
        problemsRequired: m.problemsRequired,
      });
    }

    return items;
  }),
  ...EXTRA_COLLECTIBLES,
].sort(
  (a, b) =>
    (a.requiredStreak ??
      a.requiredLevel ??
      a.problemsRequired ??
      a.shopCost ??
      0) -
    (b.requiredStreak ??
      b.requiredLevel ??
      b.problemsRequired ??
      b.shopCost ??
      0),
);

const CATEGORY_TABS: { key: CollectibleCategory; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "BADGE", label: "Badges" },
  { key: "TITLE", label: "Titles" },
  { key: "AVATAR", label: "Avatar Frames" },
];

function formatRequirementText(item: CollectibleItem): string {
  if (item.shopCost) {
    return `${item.shopCost} BC • Shop`;
  }
  if (item.requiredStreak) {
    return `${item.requiredStreak}-day streak`;
  }
  if (item.requiredLevel && item.problemsRequired !== undefined) {
    return `Lvl ${item.requiredLevel} • ${item.problemsRequired} solved`;
  }
  if (item.problemsRequired !== undefined) {
    return `${item.problemsRequired} solved`;
  }
  return `Lvl ${item.requiredLevel ?? 1}`;
}

export default function RewardsPage() {
  const isAuth = isAuthenticated();
  const { data: profileData } = useGetHeaderProfile();
  const { data: statsRaw } = useUserStats();
  const { data: rewardsData } = useGetMyRewards();
  const isPremiumUser = useIsPremium();

  const { mutate: claimReward, isPending: isClaimPending } = useClaimReward();
  const { mutate: equipReward, isPending: isEquipPending } = useEquipReward();

  const [category, setCategory] = useState<CollectibleCategory>("ALL");
  const [statusFilter, setStatusFilter] = useState<CollectibleStatus>("ALL");
  const [selectedItem, setSelectedItem] = useState<CollectibleItem | null>(null);

  const token = localStorage.getItem("token");
  const currentUser = token ? (profileData?.data ?? profileData) : null;
  const stats = statsRaw?.data ?? statsRaw;

  const userLevel = getLevelInfo(
    currentUser?.points ?? 0,
    currentUser?.level,
    currentUser?.levelXp,
  ).level;
  const userSolved = stats?.totalSolvedProblems ?? 0;
  const userMaxStreak = Math.max(
    currentUser?.maxStreak ?? 0,
    currentUser?.currentStreak ?? 0,
    stats?.maxStreak ?? 0,
    stats?.currentStreak ?? 0,
  );
  const myRewards: IUserReward[] = useMemo(
    () => (Array.isArray(rewardsData?.data) ? rewardsData.data : []),
    [rewardsData],
  );

  const apiRewardMap = useMemo(() => {
    const map = new Map<string, IUserReward>();
    myRewards.forEach((r) => map.set(r.value, r));
    return map;
  }, [myRewards]);

  const unlockedCount = COLLECTIBLES.filter((item) => {
    const api = apiRewardMap.get(item.key);
    return Boolean(api?.claimed || api?.eligible);
  }).length;

  const filteredItems = useMemo(() => {
    return COLLECTIBLES.filter((item) => {
      if (category !== "ALL" && item.category !== category) return false;
      const api = apiRewardMap.get(item.key);
      if (statusFilter === "UNLOCKED") {
        return Boolean(api?.claimed || api?.eligible);
      }
      if (statusFilter === "EQUIPPED") {
        return Boolean(api?.equipped);
      }
      return true;
    });
  }, [category, statusFilter, apiRewardMap]);

  const selectedApi = selectedItem
    ? apiRewardMap.get(selectedItem.key)
    : undefined;

  return (
    <TooltipProvider delayDuration={150}>
      <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* Clean Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-(--border-primary) dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/12 border border-orange-500/25 flex items-center justify-center text-orange-500 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    Rewards
                  </h1>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        aria-label="About Rewards"
                        className="text-muted-foreground hover:text-foreground transition-colors cursor-help"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="max-w-xs text-xs">
                      Collect badges, titles, and avatar frames via Byte Pass
                      levels, streaks, solved problems, or ByteBox Shop
                      purchases. Equip unlocked rewards anytime.
                    </TooltipContent>
                  </Tooltip>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Collectible badges, titles, and avatar frames
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <div className="leading-none">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                    Collected
                  </span>
                  <span className="text-sm sm:text-base font-black text-amber-600 dark:text-amber-300 tabular-nums">
                    {isAuth
                      ? `${unlockedCount}/${COLLECTIBLES.length}`
                      : `0/${COLLECTIBLES.length}`}
                  </span>
                </div>
              </div>

              {!isPremiumUser && (
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-xs hover:opacity-95 transition-opacity"
                >
                  <Crown className="w-3.5 h-3.5" />
                  <span>Unlock PRO</span>
                </Link>
              )}
            </div>
          </div>

          {/* Filter Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    category === tab.key
                      ? "bg-foreground text-background border-foreground"
                      : "bg-card/80 dark:bg-white/[0.03] border-border dark:border-white/10 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center p-1 rounded-xl bg-muted/70 dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.08] w-max">
              {(["ALL", "UNLOCKED", "EQUIPPED"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    statusFilter === st
                      ? "bg-orange-500 text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {st === "ALL"
                    ? "All"
                    : st === "UNLOCKED"
                      ? "Unlocked"
                      : "Equipped"}
                </button>
              ))}
            </div>
          </div>

          {/* Collectibles Grid */}
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border dark:border-white/15 py-16 text-center">
              <Award className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-70" />
              <p className="text-sm font-medium text-muted-foreground">
                No collectibles match this filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-8">
              {filteredItems.map((item, idx) => {
                const api = apiRewardMap.get(item.key);
                const lockedByPro = item.isPro && !isPremiumUser;
                const isClaimed = api?.claimed ?? false;
                const isEquipped = api?.equipped ?? false;
                const conditionMet = item.shopCost
                  ? false
                  : item.requiredStreak
                    ? userMaxStreak >= item.requiredStreak
                    : userLevel >= (item.requiredLevel ?? 1) &&
                      userSolved >= (item.problemsRequired ?? 0);
                const isEligible = api?.eligible ?? conditionMet;
                const canClaim = Boolean(
                  !item.shopCost &&
                    api &&
                    isEligible &&
                    !isClaimed &&
                    !lockedByPro,
                );

                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: Math.min(idx * 0.04, 0.24),
                    }}
                    className={`group flex flex-col rounded-2xl border overflow-hidden shadow-sm transition-all duration-200 ${
                      isEquipped
                        ? "border-emerald-500/45 bg-card/95 dark:bg-[#161a18] shadow-emerald-500/10"
                        : canClaim
                          ? "border-orange-500/45 bg-card/95 dark:bg-[#18161a] shadow-orange-500/10"
                          : "border-border dark:border-white/10 bg-card/90 dark:bg-[#16161a] hover:border-orange-500/35 hover:shadow-lg"
                    }`}
                  >
                    {/* Visual Showcase Stage */}
                    <div
                      onClick={() => setSelectedItem(item)}
                      className="relative h-40 w-full bg-[#0b0c10] border-b border-border/60 dark:border-white/[0.06] flex items-center justify-center p-4 overflow-hidden cursor-pointer"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_70%)]"
                      />

                      <div className="relative z-10 transition-transform duration-300 group-hover:scale-105">
                        <item.reward.icon className="" />
                      </div>

                      {/* Tier Pill (Top Left) */}
                      <span
                        className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                          item.shopCost
                            ? "bg-amber-500/20 border-amber-400/40 text-amber-300"
                            : item.isPro
                              ? "bg-amber-500/20 border-amber-400/40 text-amber-300"
                              : "bg-white/10 border-white/15 text-zinc-200"
                        }`}
                      >
                        {item.shopCost ? (
                          <>
                            <ShoppingBag className="w-2.5 h-2.5" />
                            Shop
                          </>
                        ) : item.isPro ? (
                          <>
                            <Crown className="w-2.5 h-2.5" />
                            PRO
                          </>
                        ) : (
                          "Free"
                        )}
                      </span>

                      {/* Info Tooltip (Top Right) */}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem(item);
                            }}
                            aria-label={`Details for ${item.reward.title}`}
                            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white/90 backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Info className="w-3.5 h-3.5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          className="max-w-[230px] text-xs space-y-1 p-2.5"
                        >
                          <p className="font-semibold">{item.reward.title}</p>
                          <p className="opacity-85 leading-relaxed">
                            {item.reward.description}
                          </p>
                          <p className="text-[10px] font-semibold uppercase tracking-wider opacity-75 pt-0.5">
                            {formatRequirementText(item)}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    {/* Minimal Card Footer */}
                    <div className="p-4 flex flex-col gap-3">
                      <h3 className="text-sm sm:text-[15px] font-bold text-foreground truncate">
                        {item.reward.title}
                      </h3>

                      <div className="flex items-center justify-between gap-2">
                        {isEquipped ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/12 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            Equipped
                          </span>
                        ) : isClaimed ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-muted dark:bg-white/[0.06] text-foreground text-xs font-semibold">
                            Collected
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground tabular-nums">
                            {item.shopCost ? (
                              <>
                                <Coins className="w-3 h-3 text-amber-500" />
                                {item.shopCost} BC
                              </>
                            ) : item.requiredStreak ? (
                              <>
                                <Flame className="w-3 h-3 text-orange-400" />
                                {item.requiredStreak}-day streak
                              </>
                            ) : (
                              <>
                                <Lock className="w-3 h-3" />
                                {formatRequirementText(item)}
                              </>
                            )}
                          </span>
                        )}

                        {!isAuth ? (
                          <Link
                            to="/login"
                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-muted text-foreground hover:bg-muted/80"
                          >
                            Login
                          </Link>
                        ) : canClaim && api ? (
                          <button
                            type="button"
                            disabled={isClaimPending}
                            onClick={() => claimReward(api.id)}
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-linear-to-r from-orange-500 to-amber-500 text-white shadow-xs hover:opacity-95 cursor-pointer disabled:opacity-60"
                          >
                            {isClaimPending ? "..." : "Claim"}
                          </button>
                        ) : isClaimed && api && item.category !== "BADGE" ? (
                          <button
                            type="button"
                            disabled={isEquipPending}
                            onClick={() =>
                              equipReward({
                                rewardId: api.id,
                                action: isEquipped ? "unequip" : "equip",
                              })
                            }
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer disabled:opacity-60 ${
                              isEquipped
                                ? "border border-border text-muted-foreground hover:text-foreground"
                                : "bg-foreground text-background hover:opacity-90"
                            }`}
                          >
                            {isEquipped ? "Unequip" : "Equip"}
                          </button>
                        ) : isClaimed ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-emerald-500/12 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                            Unlocked
                          </span>
                        ) : item.shopCost ? (
                          <Link
                            to="/shop"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/12 border border-amber-500/30 text-amber-600 dark:text-amber-300 hover:bg-amber-500/20"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            Buy in Shop
                          </Link>
                        ) : lockedByPro ? (
                          <Link
                            to="/pricing"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/12 border border-amber-500/30 text-amber-600 dark:text-amber-300 hover:bg-amber-500/20"
                          >
                            <Crown className="w-3 h-3" />
                            PRO
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedItem(item)}
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-muted/70 text-muted-foreground hover:text-foreground cursor-pointer"
                          >
                            Details
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Collectible Info & Action Dialog */}
        <Dialog
          open={Boolean(selectedItem)}
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null);
          }}
        >
          {selectedItem && (
            <DialogContent className="sm:max-w-md rounded-2xl border border-border bg-card overflow-hidden p-0">
              <div className="relative h-40 w-full bg-[#0b0c10] border-b border-border/60 dark:border-white/[0.06] flex items-center justify-center p-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_70%)]"
                />
                <div className="relative z-10 scale-110">
                  <selectedItem.reward.icon className="" />
                </div>
              </div>

              <div className="p-5 space-y-4">
                <DialogHeader className="text-left space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        selectedItem.shopCost || selectedItem.isPro
                          ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {selectedItem.shopCost
                        ? "Shop Exclusive"
                        : selectedItem.isPro
                          ? "PRO Reward"
                          : "Free Reward"}
                    </span>
                  </div>
                  <DialogTitle className="text-lg font-bold">
                    {selectedItem.reward.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm leading-relaxed">
                    {selectedItem.reward.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="rounded-xl bg-muted/50 dark:bg-white/[0.04] border border-border dark:border-white/10 p-3.5 space-y-1.5 text-xs">
                  {selectedItem.shopCost ? (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shop Price</span>
                      <span className="font-bold text-amber-500">
                        {selectedItem.shopCost} Byte Coins
                      </span>
                    </div>
                  ) : selectedItem.requiredStreak ? (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Required Streak
                      </span>
                      <span className="font-bold text-foreground">
                        {selectedItem.requiredStreak}-day streak
                      </span>
                    </div>
                  ) : (
                    <>
                      {selectedItem.requiredLevel && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Required Level
                          </span>
                          <span className="font-bold text-foreground">
                            Level {selectedItem.requiredLevel}
                          </span>
                        </div>
                      )}
                      {selectedItem.problemsRequired !== undefined && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Problems Solved
                          </span>
                          <span className="font-bold text-foreground">
                            {selectedItem.problemsRequired} problems
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </div>

                <DialogFooter className="gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-border text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    Close
                  </button>

                  {selectedItem.shopCost && !selectedApi?.claimed ? (
                    <Link
                      to="/shop"
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-linear-to-r from-orange-500 to-amber-500 text-white"
                    >
                      Buy in Shop ({selectedItem.shopCost} BC)
                    </Link>
                  ) : selectedItem.isPro && !isPremiumUser ? (
                    <Link
                      to="/pricing"
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-linear-to-r from-amber-500 to-orange-500 text-white"
                    >
                      Unlock PRO Pass
                    </Link>
                  ) : selectedApi &&
                    selectedApi.eligible &&
                    !selectedApi.claimed &&
                    !selectedItem.shopCost ? (
                    <button
                      type="button"
                      disabled={isClaimPending}
                      onClick={() => {
                        claimReward(selectedApi.id);
                        setSelectedItem(null);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-linear-to-r from-orange-500 to-amber-500 text-white cursor-pointer"
                    >
                      Claim Collectible
                    </button>
                  ) : selectedApi &&
                    selectedApi.claimed &&
                    selectedItem.category !== "BADGE" ? (
                    <button
                      type="button"
                      disabled={isEquipPending}
                      onClick={() => {
                        equipReward({
                          rewardId: selectedApi.id,
                          action: selectedApi.equipped ? "unequip" : "equip",
                        });
                        setSelectedItem(null);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-foreground text-background cursor-pointer"
                    >
                      {selectedApi.equipped ? "Unequip" : "Equip on Profile"}
                    </button>
                  ) : null}
                </DialogFooter>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </TooltipProvider>
  );
}
