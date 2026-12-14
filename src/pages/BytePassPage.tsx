import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Check,
  Crown,
  Gift,
  Lock,
  Sparkles,
  Ticket,
  Trophy,
  Zap,
} from "lucide-react";

import {
  MILESTONE_LEVELS,
  MILESTONE_REWARDS,
  REWARD_MAP,
  type Reward,
} from "@/constants/rewards";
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

function PassRewardTile({
  reward,
  apiReward,
  isPremiumTier,
  isPremiumUser,
  isTierReached,
  isAuth,
}: {
  reward: Reward;
  apiReward?: IUserReward;
  isPremiumTier: boolean;
  isPremiumUser: boolean;
  isTierReached: boolean;
  isAuth: boolean;
}) {
  const Icon = reward.icon;
  const { mutate: claimReward, isPending } = useClaimReward();

  const lockedByPass = isPremiumTier && !isPremiumUser;
  const isClaimed = apiReward?.claimed ?? false;
  const isEligible = apiReward?.eligible ?? isTierReached;
  const canClaim = Boolean(apiReward && isEligible && !isClaimed && !lockedByPass);

  return (
    <div
      className={`relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-200 overflow-hidden h-full ${
        isClaimed
          ? "border-emerald-500/40 bg-emerald-500/10"
          : canClaim
            ? isPremiumTier
              ? "border-amber-400/60 bg-linear-to-br from-amber-500/15 via-orange-500/10 to-card shadow-lg shadow-amber-500/10"
              : "border-orange-500/50 bg-linear-to-br from-orange-500/12 to-card shadow-lg shadow-orange-500/10"
            : lockedByPass
              ? "border-amber-500/20 bg-card/60 dark:bg-[#161518]/80"
              : "border-border dark:border-white/10 bg-card/85 dark:bg-[#19191d]/90"
      }`}
    >
      {/* Top Tier Accent Strip */}
      <div
        className={`absolute top-0 inset-x-0 h-1 ${
          isClaimed
            ? "bg-emerald-500"
            : isPremiumTier
              ? "bg-linear-to-r from-amber-400 via-orange-500 to-rose-500"
              : "bg-linear-to-r from-zinc-400/60 to-zinc-500/30 dark:from-white/25 dark:to-white/5"
        }`}
      />

      <div className="flex items-start gap-3.5 pt-1">
        {/* Reward Icon / Title Preview */}
        <div
          className={`relative w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${
            isClaimed
              ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-500"
              : lockedByPass || !isTierReached
                ? "bg-muted/70 dark:bg-white/[0.05] border-border dark:border-white/10 text-muted-foreground opacity-75"
                : `${reward.bg} ${reward.border} ${reward.color}`
          }`}
        >
          {reward.type === "title" ? (
            <div className="scale-[0.55] flex items-center justify-center pointer-events-none">
              <Icon className="" />
            </div>
          ) : (
            <Icon className="w-6 h-6" />
          )}

          {lockedByPass && (
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <Lock className="w-2.5 h-2.5" />
            </span>
          )}
        </div>

        {/* Title & Description */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded ${
                isPremiumTier
                  ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {isPremiumTier ? "PRO Pass" : "Free"}
            </span>
            {isClaimed && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                <Check className="w-3 h-3 stroke-[3]" />
                Claimed
              </span>
            )}
          </div>

          <h3 className="text-sm font-bold text-foreground mt-1 truncate">
            {reward.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
            {reward.description}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-4 pt-3 border-t border-border/50 dark:border-white/[0.06] flex items-center justify-between gap-2">
        {!isAuth ? (
          <Link
            to="/login"
            className="text-xs font-semibold text-orange-500 hover:underline"
          >
            Login to claim →
          </Link>
        ) : isClaimed ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Check className="w-3.5 h-3.5" />
            Unlocked in inventory
          </span>
        ) : lockedByPass ? (
          <Link
            to="/pricing"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
          >
            <Crown className="w-3.5 h-3.5" />
            Unlock with PRO Pass
          </Link>
        ) : canClaim && apiReward ? (
          <button
            type="button"
            disabled={isPending}
            onClick={() => claimReward(apiReward.id)}
            className={`w-full py-1.5 px-3 rounded-xl text-xs font-bold text-white transition-opacity cursor-pointer disabled:opacity-60 ${
              isPremiumTier
                ? "bg-linear-to-r from-amber-500 to-orange-500 shadow-sm shadow-amber-500/25"
                : "bg-emerald-500 hover:bg-emerald-600 shadow-sm shadow-emerald-500/25"
            }`}
          >
            {isPending ? "Claiming..." : "Claim Reward"}
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Lock className="w-3 h-3" />
            {isTierReached ? "Complete milestone tasks" : "Locked"}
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

  const token = localStorage.getItem("token");
  const currentUser = token ? (profileData?.data ?? profileData) : null;
  const stats = statsRaw?.data ?? statsRaw;

  const userLevel = currentUser?.level ?? 1;
  const totalPoints = currentUser?.points ?? 0;
  const levelXp = currentUser?.levelXp ?? 0;
  const userSolved = stats?.totalSolvedProblems ?? 0;

  const levelInfo = getLevelInfo(totalPoints, userLevel, levelXp);
  const myRewards: IUserReward[] = rewardsData?.data ?? [];

  const maxPassLevel = MILESTONE_LEVELS[MILESTONE_LEVELS.length - 1];
  const passProgressPercent = Math.min(
    100,
    Math.round((userLevel / maxPassLevel) * 100),
  );

  return (
    <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
      {/* Ambient Pass Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px]
                   bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),transparent_65%)]
                   dark:bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.18),transparent_62%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Top Byte Pass Hero Banner */}
        <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#161619]/90 backdrop-blur-md p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/25">
                <Ticket className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground">
                    Byte Pass
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-orange-500/12 border border-orange-500/30 text-orange-600 dark:text-orange-400">
                    <Sparkles className="w-3 h-3" />
                    Season 1
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-xl">
                  Earn XP by solving coding challenges to climb pass tiers.
                  Unlock Free rewards on the left track and exclusive PRO
                  cosmetics on the right track.
                </p>
              </div>
            </div>

            {/* Right Pass Status / Upgrade CTA */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {isAuth && (
                <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-muted/60 dark:bg-white/[0.04] border border-border dark:border-white/10">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Your XP Level
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-base font-black text-foreground tabular-nums">
                        Lvl {levelInfo.level}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 tabular-nums">
                        <Zap className="w-3.5 h-3.5 fill-current" />
                        {totalPoints.toLocaleString()} XP
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {isPremiumUser ? (
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-amber-500/20 to-orange-500/15 border border-amber-400/40 text-amber-600 dark:text-amber-300 text-xs font-bold">
                  <Crown className="w-4 h-4 fill-current" />
                  <span>PRO Pass Active</span>
                </div>
              ) : (
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-orange-500/25 hover:opacity-95 transition-opacity"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade to Byte Pass PRO</span>
                </Link>
              )}
            </div>
          </div>

          {/* Overall Season XP Progress Bar */}
          <div className="mt-5 pt-4 border-t border-border/60 dark:border-white/[0.08]">
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span className="text-muted-foreground">
                Pass Progression (Level {userLevel} / {maxPassLevel})
              </span>
              <span className="text-foreground tabular-nums">
                {passProgressPercent}% Complete
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-muted dark:bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${passProgressPercent}%` }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="h-full rounded-full bg-linear-to-r from-emerald-500 via-amber-400 to-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Column Track Headers (Desktop) */}
        <div className="hidden md:grid grid-cols-[1fr_110px_1fr] gap-4 items-center px-1">
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border dark:border-white/10 bg-card/70 dark:bg-white/[0.03]">
            <Gift className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-black uppercase tracking-wider text-foreground">
              Free Pass Track
            </span>
            <span className="ml-auto text-[11px] text-muted-foreground">
              Earned via XP
            </span>
          </div>

          <div className="text-center text-[11px] font-black uppercase tracking-widest text-muted-foreground">
            Tier
          </div>

          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-amber-500/30 bg-linear-to-r from-amber-500/12 to-orange-500/10">
            <Crown className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-300">
              Premium Pass Track
            </span>
            <span className="ml-auto text-[11px] font-semibold text-amber-600/80 dark:text-amber-300/80">
              {isPremiumUser ? "Unlocked" : "PRO Pass"}
            </span>
          </div>
        </div>

        {/* Dual-Track Tiers */}
        <div className="relative space-y-6 pb-8">
          {MILESTONE_REWARDS.map((milestone, idx) => {
            const basicKey = findRewardMapKey(milestone.basic.title);
            const premiumKey = findRewardMapKey(milestone.premium.title);

            const basicApiReward = myRewards.find((r) => r.value === basicKey);
            const premiumApiReward = myRewards.find(
              (r) => r.value === premiumKey,
            );

            const reached =
              userLevel >= milestone.level &&
              userSolved >= milestone.problemsRequired;

            return (
              <motion.div
                key={milestone.level}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="grid grid-cols-1 md:grid-cols-[1fr_110px_1fr] gap-4 items-stretch"
              >
                {/* Free Track Card */}
                <div className="order-2 md:order-1">
                  <PassRewardTile
                    reward={milestone.basic}
                    apiReward={basicApiReward}
                    isPremiumTier={false}
                    isPremiumUser={isPremiumUser}
                    isTierReached={reached}
                    isAuth={isAuth}
                  />
                </div>

                {/* Center XP Level Tier Node */}
                <div className="order-1 md:order-2 flex md:flex-col items-center justify-between md:justify-center gap-2 px-3 py-2 md:py-0 rounded-xl md:rounded-none bg-muted/40 md:bg-transparent border md:border-0 border-border">
                  <div
                    className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center font-black border transition-all ${
                      reached
                        ? "bg-emerald-500 text-white border-emerald-400 shadow-lg shadow-emerald-500/25"
                        : "bg-card dark:bg-[#1b1b20] text-foreground border-border dark:border-white/15"
                    }`}
                  >
                    {reached ? (
                      <Trophy className="w-5 h-5" />
                    ) : (
                      <>
                        <span className="text-[9px] uppercase leading-none opacity-70">
                          LVL
                        </span>
                        <span className="text-base leading-tight">
                          {milestone.level}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="text-right md:text-center">
                    <p className="text-xs font-bold text-foreground">
                      Tier {idx + 1}
                    </p>
                    <p className="text-[10px] text-muted-foreground whitespace-nowrap">
                      Lvl {milestone.level} • {milestone.problemsRequired} solved
                    </p>
                  </div>
                </div>

                {/* Premium Pass Track Card */}
                <div className="order-3">
                  <PassRewardTile
                    reward={milestone.premium}
                    apiReward={premiumApiReward}
                    isPremiumTier={true}
                    isPremiumUser={isPremiumUser}
                    isTierReached={reached}
                    isAuth={isAuth}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
