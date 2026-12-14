import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Check,
  Coins,
  Crown,
  Gift,
  Lock,
  Shield,
  Sparkles,
  Ticket,
  Trophy,
  Zap,
} from "lucide-react";

import { REWARD_MAP, type Reward } from "@/constants/rewards";
import {
  BYTE_PASS_TIERS,
  PASS_CHAPTERS,
  type PassLevelTier,
} from "@/constants/bytePass";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import { useUserStats } from "@/hooks/useUserStats";
import { useIsPremium } from "@/hooks/useIsPremium";
import { useClaimReward, useGetMyRewards } from "@/hooks/useRewardHooks";
import { getLevelInfo } from "@/utils/levelUtils";
import { isAuthenticated } from "@/utils/isAuthenticated";
import type { IUserReward } from "@/types/rewards";

function findRewardMapKey(rewardTitle: string): string | undefined {
  return Object.entries(REWARD_MAP).find(
    ([, config]) => config.title === rewardTitle,
  )?.[0];
}

const TAG_ICON_MAP = {
  Coins,
  Perk: Shield,
  XP: Zap,
  Boost: Zap,
} as const;

function renderFallbackIcon(tag: string) {
  const Icon = TAG_ICON_MAP[tag as keyof typeof TAG_ICON_MAP] ?? Gift;
  return <Icon className="w-4 h-4" />;
}

function CompactTierSlot({
  label,
  tag,
  isPassTrack,
  isUnlocked,
  isPremiumUser,
  isAuth,
  milestoneReward,
  apiReward,
  problemsRequired,
  level,
}: {
  label: string;
  tag: string;
  isPassTrack: boolean;
  isUnlocked: boolean;
  isPremiumUser: boolean;
  isAuth: boolean;
  milestoneReward?: Reward;
  apiReward?: IUserReward;
  problemsRequired?: number;
  level: number;
}) {
  const { mutate: claimReward, isPending } = useClaimReward();

  const lockedByPass = isPassTrack && !isPremiumUser;
  const isClaimed = apiReward?.claimed ?? false;
  const isEligible = apiReward?.eligible ?? isUnlocked;
  const canClaim = Boolean(
    milestoneReward && apiReward && isEligible && !isClaimed && !lockedByPass,
  );

  const isMilestone = Boolean(milestoneReward);

  return (
    <div
      className={`group relative flex items-center justify-between gap-2.5 rounded-xl border transition-all duration-150 ${
        isMilestone ? "px-3.5 py-2.5" : "px-3 py-2"
      } ${
        isClaimed || (!isMilestone && isUnlocked && !lockedByPass)
          ? isPassTrack
            ? "border-amber-500/35 bg-amber-500/[0.08]"
            : "border-emerald-500/35 bg-emerald-500/[0.07]"
          : canClaim
            ? isPassTrack
              ? "border-amber-400/60 bg-linear-to-r from-amber-500/15 to-card shadow-sm shadow-amber-500/10"
              : "border-orange-500/55 bg-linear-to-r from-orange-500/12 to-card shadow-sm shadow-orange-500/10"
            : isPassTrack
              ? "border-amber-500/15 bg-card/70 dark:bg-[#16151a]/85"
              : "border-border/80 dark:border-white/10 bg-card/80 dark:bg-[#16161a]/85"
      }`}
    >
      {/* Left: Icon + Short Label */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className={`relative w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
            isClaimed || (!isMilestone && isUnlocked && !lockedByPass)
              ? isPassTrack
                ? "bg-amber-500/15 border-amber-500/30 text-amber-500"
                : "bg-emerald-500/15 border-emerald-500/30 text-emerald-500"
              : lockedByPass || !isUnlocked
                ? "bg-muted/70 dark:bg-white/[0.04] border-border dark:border-white/10 text-muted-foreground opacity-75"
                : milestoneReward
                  ? `${milestoneReward.bg} ${milestoneReward.border} ${milestoneReward.color}`
                  : "bg-muted dark:bg-white/[0.06] border-border text-foreground"
          }`}
        >
          {milestoneReward ? (
            milestoneReward.type === "title" ? (
              <div className="scale-[0.42] flex items-center justify-center pointer-events-none">
                <milestoneReward.icon className="" />
              </div>
            ) : (
              <milestoneReward.icon className="w-4 h-4" />
            )
          ) : (
            renderFallbackIcon(tag)
          )}

          {lockedByPass && (
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xs">
              <Lock className="w-2 h-2" />
            </span>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className={`text-xs sm:text-[13px] font-bold truncate ${
                isClaimed || (!isMilestone && isUnlocked && !lockedByPass)
                  ? "text-foreground"
                  : !isUnlocked || lockedByPass
                    ? "text-muted-foreground"
                    : "text-foreground"
              }`}
            >
              {label}
            </span>
            {isMilestone && (
              <span
                className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0 ${
                  isPassTrack
                    ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                    : "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                }`}
              >
                {tag}
              </span>
            )}
          </div>
          {isMilestone && problemsRequired && (
            <p className="text-[10px] text-muted-foreground truncate">
              Lvl {level} • {problemsRequired} solved
            </p>
          )}
        </div>
      </div>

      {/* Right: Compact Status / Claim Pill */}
      <div className="shrink-0">
        {isMilestone && canClaim && apiReward ? (
          <button
            type="button"
            disabled={isPending}
            onClick={() => claimReward(apiReward.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold text-white cursor-pointer disabled:opacity-60 ${
              isPassTrack
                ? "bg-linear-to-r from-amber-500 to-orange-500"
                : "bg-emerald-500 hover:bg-emerald-600"
            }`}
          >
            {isPending ? "..." : "Claim"}
          </button>
        ) : isClaimed || (!isMilestone && isUnlocked && !lockedByPass) ? (
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${
              isPassTrack
                ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
            }`}
          >
            <Check className="w-3 h-3 stroke-[3]" />
            {isClaimed ? "Claimed" : "Unlocked"}
          </span>
        ) : lockedByPass ? (
          isAuth ? (
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 hover:underline px-1.5 py-0.5"
            >
              <Crown className="w-3 h-3" />
              PRO
            </Link>
          ) : (
            <Lock className="w-3.5 h-3.5 text-amber-500/70" />
          )
        ) : (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
            <Lock className="w-3 h-3" />
            {tag !== "Milestone" ? tag : `Lv ${level}`}
          </span>
        )}
      </div>
    </div>
  );
}

export default function BytePassPage() {
  const isAuth = isAuthenticated();
  const { data: profileData } = useGetHeaderProfile();
  const { data: statsRaw } = useUserStats();
  const { data: rewardsData } = useGetMyRewards();
  const isPremiumUser = useIsPremium();

  const [selectedChapter, setSelectedChapter] = useState<string>("ALL");

  const token = localStorage.getItem("token");
  const currentUser = token ? (profileData?.data ?? profileData) : null;
  const stats = statsRaw?.data ?? statsRaw;

  const totalPoints = currentUser?.points ?? 0;
  const levelInfo = getLevelInfo(
    totalPoints,
    currentUser?.level,
    currentUser?.levelXp,
  );
  const userLevel = levelInfo.level;
  const userSolved = stats?.totalSolvedProblems ?? 0;
  const myRewards: IUserReward[] = rewardsData?.data ?? [];

  const passProgressPercent = Math.min(
    100,
    Math.max(0, Math.round((userLevel / 50) * 100)),
  );

  const visibleTiers = useMemo(() => {
    const chapter = PASS_CHAPTERS.find((c) => c.key === selectedChapter);
    if (!chapter || chapter.key === "ALL") return BYTE_PASS_TIERS;
    return BYTE_PASS_TIERS.filter(
      (t) => t.level >= chapter.from && t.level <= chapter.to,
    );
  }, [selectedChapter]);

  return (
    <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[300px]
                   bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.10),transparent_65%)]
                   dark:bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),transparent_62%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Clean Byte Pass Header Summary Card */}
        <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#141417]/95 backdrop-blur-md p-5 sm:p-6 shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-linear-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-orange-500/20">
                <Ticket className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    Byte Pass
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-500/10 border border-orange-500/25 text-orange-600 dark:text-orange-400">
                    <Sparkles className="w-3 h-3" />
                    Levels 1–50
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Earn XP to level up from 1 to 50 — claim Free rewards on the
                  left and Pass rewards on the right.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {isAuth && (
                <div className="flex items-center gap-4 px-4 py-2 rounded-xl bg-muted/50 dark:bg-white/[0.04] border border-border dark:border-white/10">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Level
                    </p>
                    <p className="text-sm font-black text-foreground tabular-nums">
                      Lvl {userLevel}
                    </p>
                  </div>
                  <div className="w-px h-6 bg-border dark:bg-white/10" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Next Level
                    </p>
                    <p className="text-xs font-bold text-foreground tabular-nums">
                      {levelInfo.levelXp}/{levelInfo.pointsForNextLevel} XP
                    </p>
                  </div>
                  <div className="w-px h-6 bg-border dark:bg-white/10" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Total XP
                    </p>
                    <p className="inline-flex items-center gap-1 text-sm font-black text-amber-500 tabular-nums">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      {totalPoints.toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              {isPremiumUser ? (
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/12 border border-amber-500/35 text-amber-600 dark:text-amber-300 text-xs font-bold">
                  <Crown className="w-4 h-4 fill-current" />
                  <span>PRO Pass Active</span>
                </div>
              ) : (
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 hover:opacity-95 transition-opacity"
                >
                  <Crown className="w-4 h-4" />
                  <span>Unlock PRO Pass</span>
                </Link>
              )}
            </div>
          </div>

          {/* Season Progress Bar + Chapter Tabs */}
          <div className="mt-5 pt-4 border-t border-border/60 dark:border-white/[0.08] space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span className="text-muted-foreground">
                  Pass Progress (Level {userLevel} / 50)
                </span>
                <span className="font-bold text-foreground tabular-nums">
                  {passProgressPercent}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted dark:bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${passProgressPercent}%` }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  className="h-full rounded-full bg-linear-to-r from-emerald-500 via-amber-400 to-orange-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {PASS_CHAPTERS.map((ch) => (
                  <button
                    key={ch.key}
                    type="button"
                    onClick={() => setSelectedChapter(ch.key)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedChapter === ch.key
                        ? "bg-orange-500 text-white shadow-xs"
                        : "bg-muted/70 dark:bg-white/[0.04] text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-muted-foreground">
                Showing {visibleTiers.length} levels
              </span>
            </div>
          </div>
        </div>

        {/* Column Track Headers (Desktop) */}
        <div className="hidden md:grid grid-cols-[1fr_76px_1fr] items-center gap-3">
          <div className="flex items-center justify-between px-4 py-2 rounded-xl border border-border dark:border-white/10 bg-card/75 dark:bg-[#141417]/80">
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                Free Track
              </span>
            </div>
            <span className="text-[11px] text-muted-foreground">
              XP Progression
            </span>
          </div>

          <div className="text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Level
          </div>

          <div className="flex items-center justify-between px-4 py-2 rounded-xl border border-amber-500/30 bg-linear-to-r from-amber-500/10 to-orange-500/10">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                Pass Track
              </span>
            </div>
            <span className="text-[11px] font-semibold text-amber-600/80 dark:text-amber-300/80">
              {isPremiumUser ? "PRO Unlocked" : "PRO Pass"}
            </span>
          </div>
        </div>

        {/* Compact 1–50 Y-Axis Game Pass Timeline */}
        <div className="relative pb-10">
          {/* Continuous Center Y-Axis Spine (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-[3px] rounded-full bg-border dark:bg-white/10 overflow-hidden"
          >
            <div
              className="w-full rounded-full bg-linear-to-b from-emerald-500 via-amber-400 to-orange-500 transition-all duration-500"
              style={{ height: `${passProgressPercent}%` }}
            />
          </div>

          <div className="space-y-2.5">
            {visibleTiers.map((tier: PassLevelTier) => {
              const basicKey = tier.milestone
                ? findRewardMapKey(tier.milestone.basic.title)
                : undefined;
              const premiumKey = tier.milestone
                ? findRewardMapKey(tier.milestone.premium.title)
                : undefined;

              const basicApiReward = basicKey
                ? myRewards.find((r) => r.value === basicKey)
                : undefined;
              const premiumApiReward = premiumKey
                ? myRewards.find((r) => r.value === premiumKey)
                : undefined;

              const isUnlocked = tier.milestone
                ? userLevel >= tier.level &&
                  userSolved >= tier.milestone.problemsRequired
                : userLevel >= tier.level;
              const isCurrentLevel = userLevel === tier.level;

              return (
                <div
                  key={tier.level}
                  className="relative grid grid-cols-1 md:grid-cols-[1fr_76px_1fr] gap-2.5 md:gap-3 items-center"
                >
                  {/* Left: Free Reward */}
                  <div className="order-2 md:order-1 flex items-center">
                    <div className="flex-1 min-w-0">
                      <CompactTierSlot
                        label={tier.freeLabel}
                        tag={tier.freeTag}
                        isPassTrack={false}
                        isUnlocked={isUnlocked}
                        isPremiumUser={isPremiumUser}
                        isAuth={isAuth}
                        milestoneReward={tier.milestone?.basic}
                        apiReward={basicApiReward}
                        problemsRequired={tier.milestone?.problemsRequired}
                        level={tier.level}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className={`hidden md:block w-3.5 h-[2px] shrink-0 ${
                        isUnlocked
                          ? "bg-emerald-500/70"
                          : "bg-border dark:bg-white/10"
                      }`}
                    />
                  </div>

                  {/* Center Y-Axis Level Node */}
                  <div className="order-1 md:order-2 relative z-10 flex md:justify-center items-center gap-2">
                    <div
                      className={`flex items-center justify-center font-black border transition-all bg-(--bg-secondary) tabular-nums ${
                        tier.isMilestone
                          ? "w-10 h-10 rounded-xl text-xs"
                          : "w-8 h-8 rounded-full text-[11px]"
                      } ${
                        isUnlocked
                          ? "border-emerald-400 bg-emerald-500 text-white shadow-sm shadow-emerald-500/30"
                          : isCurrentLevel
                            ? "border-orange-500 text-orange-500 ring-3 ring-orange-500/20"
                            : tier.isMilestone
                              ? "border-amber-500/40 text-amber-500"
                              : "border-border dark:border-white/15 text-muted-foreground"
                      }`}
                    >
                      {tier.isMilestone && isUnlocked ? (
                        <Trophy className="w-4 h-4" />
                      ) : (
                        tier.level
                      )}
                    </div>
                    <span className="md:hidden text-xs font-bold text-muted-foreground">
                      Level {tier.level}
                      {tier.isMilestone ? " • Milestone" : ""}
                    </span>
                  </div>

                  {/* Right: Pass Reward */}
                  <div className="order-3 flex items-center">
                    <div
                      aria-hidden="true"
                      className={`hidden md:block w-3.5 h-[2px] shrink-0 ${
                        isUnlocked && isPremiumUser
                          ? "bg-amber-400/80"
                          : "bg-border dark:bg-white/10"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <CompactTierSlot
                        label={tier.passLabel}
                        tag={tier.passTag}
                        isPassTrack={true}
                        isUnlocked={isUnlocked}
                        isPremiumUser={isPremiumUser}
                        isAuth={isAuth}
                        milestoneReward={tier.milestone?.premium}
                        apiReward={premiumApiReward}
                        problemsRequired={tier.milestone?.problemsRequired}
                        level={tier.level}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
