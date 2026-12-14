import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Crown,
  Gift,
  Lock,
  Sparkles,
  Ticket,
  Trophy,
  Zap,
} from "lucide-react";

import {
  MILESTONE_REWARDS,
  REWARD_MAP,
  type MilestoneReward,
  type Reward,
} from "@/constants/rewards";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import { useUserStats } from "@/hooks/useUserStats";
import { useIsPremium } from "@/hooks/useIsPremium";
import { useClaimReward, useGetMyRewards } from "@/hooks/useRewardHooks";
import { isAuthenticated } from "@/utils/isAuthenticated";
import type { IUserReward } from "@/types/rewards";

function findRewardMapKey(rewardTitle: string): string | undefined {
  return Object.entries(REWARD_MAP).find(
    ([, config]) => config.title === rewardTitle,
  )?.[0];
}

function PassRewardCard({
  reward,
  apiReward,
  isPassTrack,
  isPremiumUser,
  isTierReached,
  isAuth,
  milestone,
}: {
  reward: Reward;
  apiReward?: IUserReward;
  isPassTrack: boolean;
  isPremiumUser: boolean;
  isTierReached: boolean;
  isAuth: boolean;
  milestone: MilestoneReward;
}) {
  const Icon = reward.icon;
  const { mutate: claimReward, isPending } = useClaimReward();

  const lockedByPass = isPassTrack && !isPremiumUser;
  const isClaimed = apiReward?.claimed ?? false;
  const isEligible = apiReward?.eligible ?? isTierReached;
  const canClaim = Boolean(
    apiReward && isEligible && !isClaimed && !lockedByPass,
  );

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border p-4 sm:p-5 transition-all duration-200 h-full ${
        isClaimed
          ? "border-emerald-500/35 bg-emerald-500/[0.06] dark:bg-emerald-500/[0.07]"
          : canClaim
            ? isPassTrack
              ? "border-amber-400/55 bg-linear-to-br from-amber-500/12 via-orange-500/[0.06] to-card shadow-lg shadow-amber-500/10"
              : "border-orange-500/45 bg-linear-to-br from-orange-500/10 to-card shadow-lg shadow-orange-500/10"
            : isPassTrack
              ? "border-amber-500/20 bg-card/75 dark:bg-[#16151a]/90"
              : "border-border dark:border-white/10 bg-card/85 dark:bg-[#16161a]/90"
      }`}
    >
      {/* Top Row: Icon + Tier Tag + Status */}
      <div className="flex items-start gap-3.5">
        <div
          className={`relative w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-200 group-hover:scale-105 ${
            isClaimed
              ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-500"
              : lockedByPass || !isTierReached
                ? "bg-muted/70 dark:bg-white/[0.04] border-border dark:border-white/10 text-muted-foreground opacity-75"
                : `${reward.bg} ${reward.border} ${reward.color}`
          }`}
        >
          {reward.type === "title" ? (
            <div className="scale-[0.52] flex items-center justify-center pointer-events-none">
              <Icon className="" />
            </div>
          ) : (
            <Icon className="w-5 h-5" />
          )}

          {lockedByPass && (
            <span className="absolute -bottom-1 -right-1 w-4.5 h-4.5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xs">
              <Lock className="w-2.5 h-2.5" />
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                isPassTrack
                  ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {isPassTrack ? (
                <>
                  <Crown className="w-2.5 h-2.5" />
                  Pass
                </>
              ) : (
                "Free"
              )}
            </span>

            {isClaimed ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                Claimed
              </span>
            ) : isTierReached && !lockedByPass ? (
              <span className="text-[11px] font-semibold text-orange-500">
                Ready
              </span>
            ) : null}
          </div>

          <h3 className="text-sm font-bold text-foreground mt-1.5 truncate">
            {reward.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5 leading-relaxed">
            {reward.description}
          </p>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-4 pt-3 border-t border-border/50 dark:border-white/[0.06] flex items-center justify-between gap-2">
        {!isAuth ? (
          <Link
            to="/login"
            className="text-xs font-semibold text-orange-500 hover:underline"
          >
            Sign in to unlock →
          </Link>
        ) : isClaimed ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Added to your collection
          </span>
        ) : lockedByPass ? (
          <Link
            to="/pricing"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
          >
            <Crown className="w-3.5 h-3.5" />
            Requires Byte Pass PRO
          </Link>
        ) : canClaim && apiReward ? (
          <button
            type="button"
            disabled={isPending}
            onClick={() => claimReward(apiReward.id)}
            className={`w-full py-1.5 px-3 rounded-xl text-xs font-bold text-white transition-opacity cursor-pointer disabled:opacity-60 ${
              isPassTrack
                ? "bg-linear-to-r from-amber-500 to-orange-500 shadow-sm shadow-amber-500/20"
                : "bg-emerald-500 hover:bg-emerald-600 shadow-sm shadow-emerald-500/20"
            }`}
          >
            {isPending ? "Claiming..." : "Claim Reward"}
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <Lock className="w-3 h-3" />
            Reach {milestone.xpRequired.toLocaleString()} XP &amp;{" "}
            {milestone.problemsRequired} solved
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

  const totalPoints = currentUser?.points ?? 0;
  const userSolved = stats?.totalSolvedProblems ?? 0;
  const myRewards: IUserReward[] = rewardsData?.data ?? [];

  const maxPassXp =
    MILESTONE_REWARDS[MILESTONE_REWARDS.length - 1].xpRequired;
  const passProgressPercent = Math.min(
    100,
    Math.max(0, Math.round((totalPoints / maxPassXp) * 100)),
  );

  // Determine the next unreached tier to highlight as active target on the Y-axis spine
  const activeTier =
    MILESTONE_REWARDS.find(
      (m) => !(totalPoints >= m.xpRequired && userSolved >= m.problemsRequired),
    )?.tier ?? null;

  return (
    <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
      {/* Subtle Top Radial Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[320px]
                   bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.10),transparent_65%)]
                   dark:bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),transparent_62%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Clean Header Summary Card */}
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
                    Season 1
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Earn XP by solving problems to unlock Free rewards on the left
                  and Pass rewards on the right.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {isAuth && (
                <div className="flex items-center gap-4 px-4 py-2 rounded-xl bg-muted/50 dark:bg-white/[0.04] border border-border dark:border-white/10">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Total XP
                    </p>
                    <p className="inline-flex items-center gap-1 text-sm font-black text-amber-500 tabular-nums">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      {totalPoints.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-px h-6 bg-border dark:bg-white/10" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Solved
                    </p>
                    <p className="text-sm font-black text-foreground tabular-nums">
                      {userSolved}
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

          {/* Horizontal XP Progress Bar */}
          <div className="mt-5 pt-4 border-t border-border/60 dark:border-white/[0.08]">
            <div className="flex items-center justify-between text-xs font-medium mb-2">
              <span className="text-muted-foreground">
                Season Progress ({totalPoints.toLocaleString()} /{" "}
                {maxPassXp.toLocaleString()} XP)
              </span>
              <span className="font-bold text-foreground tabular-nums">
                {passProgressPercent}%
              </span>
            </div>
            <div className="relative h-2 w-full rounded-full bg-muted dark:bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${passProgressPercent}%` }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="h-full rounded-full bg-linear-to-r from-emerald-500 via-amber-400 to-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Track Column Headers (Desktop) */}
        <div className="hidden md:grid grid-cols-[1fr_112px_1fr] items-center gap-4">
          <div className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-border dark:border-white/10 bg-card/75 dark:bg-[#141417]/80">
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                Free Rewards
              </span>
            </div>
            <span className="text-[11px] text-muted-foreground">
              Unlocked via XP
            </span>
          </div>

          <div className="text-center text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            XP Tier
          </div>

          <div className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-amber-500/30 bg-linear-to-r from-amber-500/10 to-orange-500/10">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                Pass Rewards
              </span>
            </div>
            <span className="text-[11px] font-semibold text-amber-600/80 dark:text-amber-300/80">
              {isPremiumUser ? "PRO Unlocked" : "PRO Pass"}
            </span>
          </div>
        </div>

        {/* Vertical Y-Axis Timeline + Left (Free) / Right (Pass) Tracks */}
        <div className="relative pb-10">
          {/* Continuous Center Y-Axis Track (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-[3px] rounded-full bg-border dark:bg-white/10 overflow-hidden"
          >
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${passProgressPercent}%` }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="w-full rounded-full bg-linear-to-b from-emerald-500 via-amber-400 to-orange-500"
            />
          </div>

          <div className="space-y-8">
            {MILESTONE_REWARDS.map((milestone, idx) => {
              const basicKey = findRewardMapKey(milestone.basic.title);
              const premiumKey = findRewardMapKey(milestone.premium.title);

              const basicApiReward = myRewards.find(
                (r) => r.value === basicKey,
              );
              const premiumApiReward = myRewards.find(
                (r) => r.value === premiumKey,
              );

              const reached =
                totalPoints >= milestone.xpRequired &&
                userSolved >= milestone.problemsRequired;
              const isCurrentTarget = milestone.tier === activeTier;

              return (
                <motion.div
                  key={milestone.tier}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                  className="relative grid grid-cols-1 md:grid-cols-[1fr_112px_1fr] gap-4 items-center"
                >
                  {/* Left Side: Free Reward */}
                  <div className="order-2 md:order-1 relative flex items-center">
                    <div className="flex-1">
                      <PassRewardCard
                        reward={milestone.basic}
                        apiReward={basicApiReward}
                        isPassTrack={false}
                        isPremiumUser={isPremiumUser}
                        isTierReached={reached}
                        isAuth={isAuth}
                        milestone={milestone}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className={`hidden md:block w-6 h-[2px] shrink-0 ${
                        reached
                          ? "bg-emerald-500/70"
                          : isCurrentTarget
                            ? "bg-orange-500/60"
                            : "bg-border dark:bg-white/10"
                      }`}
                    />
                  </div>

                  {/* Center Y-Axis Tier Node */}
                  <div className="order-1 md:order-2 relative z-10 flex md:flex-col items-center justify-between md:justify-center gap-2 px-3 py-2 md:p-0 rounded-xl md:rounded-none bg-card/80 md:bg-transparent border md:border-0 border-border">
                    <div
                      className={`relative w-12 h-12 rounded-2xl flex flex-col items-center justify-center font-black border transition-all bg-(--bg-secondary) ${
                        reached
                          ? "border-emerald-400 bg-emerald-500 text-white ring-4 ring-emerald-500/15 shadow-lg shadow-emerald-500/20"
                          : isCurrentTarget
                            ? "border-orange-500 text-orange-500 ring-4 ring-orange-500/20 shadow-md"
                            : "border-border dark:border-white/15 text-muted-foreground"
                      }`}
                    >
                      {reached ? (
                        <Trophy className="w-5 h-5" />
                      ) : (
                        <>
                          <span className="text-[9px] uppercase leading-none opacity-75">
                            TIER
                          </span>
                          <span className="text-sm leading-tight">
                            {milestone.tier}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="md:px-2 md:py-0.5 md:rounded-full md:bg-(--bg-secondary) md:border md:border-border/80 dark:md:border-white/10 text-right md:text-center">
                      <p className="text-[11px] font-bold text-foreground leading-tight tabular-nums">
                        {milestone.xpRequired.toLocaleString()} XP
                      </p>
                      <p className="text-[10px] text-muted-foreground whitespace-nowrap leading-tight">
                        {milestone.problemsRequired} solved
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Pass Reward */}
                  <div className="order-3 relative flex items-center">
                    <div
                      aria-hidden="true"
                      className={`hidden md:block w-6 h-[2px] shrink-0 ${
                        reached && isPremiumUser
                          ? "bg-amber-400/80"
                          : isCurrentTarget
                            ? "bg-orange-500/60"
                            : "bg-border dark:bg-white/10"
                      }`}
                    />
                    <div className="flex-1">
                      <PassRewardCard
                        reward={milestone.premium}
                        apiReward={premiumApiReward}
                        isPassTrack={true}
                        isPremiumUser={isPremiumUser}
                        isTierReached={reached}
                        isAuth={isAuth}
                        milestone={milestone}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
