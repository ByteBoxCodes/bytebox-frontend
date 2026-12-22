import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Check,
  Coins,
  Crown,
  Eye,
  Gift,
  Info,
  Loader2,
  Lock,
  RotateCcw,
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
import {
  useBytePassClaims,
  useClaimAllBytePass,
  useClaimBytePassTier,
  useClaimReward,
  useGetMyRewards,
} from "@/hooks/useRewardHooks";
import { getLevelInfo } from "@/utils/levelUtils";
import { isAuthenticated } from "@/utils/isAuthenticated";
import type { IUserReward } from "@/types/rewards";
import PageHeader from "@/components/common/PageHeader";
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

function findRewardMapKey(rewardTitle: string): string | undefined {
  return Object.entries(REWARD_MAP).find(
    ([, config]) => config.title === rewardTitle,
  )?.[0];
}

const TAG_ICON_MAP = {
  Coins,
  Restore: RotateCcw,
  XP: Zap,
} as const;

function renderFallbackIcon(tag: string) {
  const Icon = TAG_ICON_MAP[tag as keyof typeof TAG_ICON_MAP] ?? Gift;
  return <Icon className="w-4 h-4" />;
}

interface SelectedMilestoneInfo {
  reward: Reward;
  apiReward?: IUserReward;
  isPassTrack: boolean;
  isUnlocked: boolean;
  level: number;
  problemsRequired: number;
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
  isPassTierClaimed,
  problemsRequired,
  level,
  onInspect,
}: {
  label: string;
  tag: string;
  isPassTrack: boolean;
  isUnlocked: boolean;
  isPremiumUser: boolean;
  isAuth: boolean;
  milestoneReward?: Reward;
  apiReward?: IUserReward;
  isPassTierClaimed: boolean;
  problemsRequired?: number;
  level: number;
  onInspect?: () => void;
}) {
  const { mutate: claimReward, isPending: isMilestoneClaimPending } =
    useClaimReward();
  const { mutate: claimPassTier, isPending: isTierClaimPending } =
    useClaimBytePassTier();

  const lockedByPass = isPassTrack && !isPremiumUser;
  const isMilestone = Boolean(milestoneReward);
  const isClaimed = isMilestone
    ? (apiReward?.claimed ?? false)
    : isPassTierClaimed;
  const isEligible = isMilestone
    ? (apiReward?.eligible ?? isUnlocked)
    : isUnlocked;
  const canClaimMilestone = Boolean(
    isMilestone && apiReward && isEligible && !isClaimed && !lockedByPass,
  );
  const canClaimTier = Boolean(
    !isMilestone && isAuth && isEligible && !isClaimed && !lockedByPass,
  );
  const isPending = isMilestoneClaimPending || isTierClaimPending;

  return (
    <div
      className={`group flex items-center justify-between gap-2.5 rounded-xl border transition-all duration-150 ${
        isMilestone ? "px-3.5 py-2.5" : "px-3 py-2"
      } ${
        isClaimed
          ? isPassTrack
            ? "border-amber-500/35 bg-amber-500/[0.07]"
            : "border-emerald-500/35 bg-emerald-500/[0.06]"
          : canClaimMilestone || canClaimTier
            ? isPassTrack
              ? "border-amber-400/60 bg-amber-500/10 shadow-xs"
              : "border-orange-500/50 bg-orange-500/10 shadow-xs"
            : isPassTrack
              ? "border-amber-500/15 bg-card/75 dark:bg-[#16151a]"
              : "border-border dark:border-white/10 bg-card/85 dark:bg-[#16161a]"
      }`}
    >
      {/* Left: Icon + Clean Label */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className={`relative w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
            isClaimed
              ? isPassTrack
                ? "bg-amber-500/15 border-amber-500/30 text-amber-500"
                : "bg-emerald-500/15 border-emerald-500/30 text-emerald-500"
              : lockedByPass || !isUnlocked
                ? "bg-muted/70 dark:bg-white/[0.04] border-border dark:border-white/10 text-muted-foreground opacity-70"
                : milestoneReward
                  ? `${milestoneReward.bg} ${milestoneReward.border} ${milestoneReward.color}`
                  : tag === "Restore"
                    ? "bg-cyan-500/12 border-cyan-500/30 text-cyan-500"
                    : "bg-muted dark:bg-white/[0.06] border-border text-foreground"
          }`}
        >
          <div className="w-full h-full overflow-hidden rounded-lg flex items-center justify-center">
            {milestoneReward ? (
              milestoneReward.type === "title" ? (
                <div className="scale-[0.26] flex items-center justify-center pointer-events-none">
                  <milestoneReward.icon className="" />
                </div>
              ) : (
                <milestoneReward.icon className="w-4 h-4" />
              )
            ) : (
              renderFallbackIcon(tag)
            )}
          </div>

          {lockedByPass && (
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center">
              <Lock className="w-2 h-2" />
            </span>
          )}
        </div>

        <span
          className={`text-xs sm:text-[13px] font-semibold truncate ${
            isClaimed || canClaimMilestone || canClaimTier
              ? "text-foreground"
              : !isUnlocked || lockedByPass
                ? "text-muted-foreground"
                : "text-foreground"
          }`}
        >
          {label}
        </span>
      </div>

      {/* Right: View Preview / Tooltip / Claim */}
      <div className="flex items-center gap-1.5 shrink-0">
        {milestoneReward && onInspect && (
          <>
            <button
              type="button"
              onClick={onInspect}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-muted/70 dark:bg-white/[0.06] text-muted-foreground hover:text-foreground border border-border/60 dark:border-white/10 transition-colors cursor-pointer"
            >
              <Eye className="w-3 h-3" />
              <span className="hidden sm:inline">View</span>
            </button>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={onInspect}
                  aria-label={`Details for ${label}`}
                  className="w-6 h-6 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent
                side="top"
                className="max-w-[220px] text-xs p-2.5 space-y-1"
              >
                <p className="font-semibold">{milestoneReward.title}</p>
                <p className="opacity-85 leading-relaxed">
                  {milestoneReward.description}
                </p>
                {problemsRequired && (
                  <p className="text-[10px] font-semibold uppercase tracking-wider opacity-75 pt-0.5">
                    Requires Lvl {level} • {problemsRequired} solved
                  </p>
                )}
              </TooltipContent>
            </Tooltip>
          </>
        )}

        {isMilestone && canClaimMilestone && apiReward ? (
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
        ) : !isMilestone && canClaimTier ? (
          <button
            type="button"
            disabled={isPending}
            onClick={() =>
              claimPassTier({ level, track: isPassTrack ? "PASS" : "FREE" })
            }
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold text-white cursor-pointer disabled:opacity-60 ${
              isPassTrack
                ? "bg-linear-to-r from-amber-500 to-orange-500"
                : "bg-emerald-500 hover:bg-emerald-600"
            }`}
          >
            {isPending ? "..." : "Claim"}
          </button>
        ) : isClaimed ? (
          <span
            aria-label="Claimed"
            className={`w-6 h-6 rounded-md flex items-center justify-center ${
              isPassTrack
                ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        ) : lockedByPass ? (
          isAuth ? (
            <Link
              to="/pricing"
              title="Unlock with PRO Pass"
              className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 flex items-center justify-center transition-colors"
            >
              <Crown className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <Lock className="w-3.5 h-3.5 text-amber-500/70" />
          )
        ) : (
          <Lock className="w-3.5 h-3.5 text-muted-foreground/60" />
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
  const { data: passClaimsData } = useBytePassClaims();
  const isPremiumUser = useIsPremium();
  const { mutate: claimReward, isPending: isClaimPending } = useClaimReward();
  const { mutate: claimAllPass, isPending: isClaimAllPending } =
    useClaimAllBytePass();

  const [selectedChapter, setSelectedChapter] = useState<string>("ALL");
  const [selectedMilestone, setSelectedMilestone] =
    useState<SelectedMilestoneInfo | null>(null);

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
  const myRewards: IUserReward[] = useMemo(
    () => (Array.isArray(rewardsData?.data) ? rewardsData.data : []),
    [rewardsData],
  );

  const claimedTierSet = useMemo(() => {
    const set = new Set<string>();
    const list = passClaimsData?.data?.claims ?? [];
    list.forEach((c) => set.add(`${c.level}-${c.track}`));
    return set;
  }, [passClaimsData]);

  const claimableCount = useMemo(() => {
    if (!isAuth) return 0;
    let count = 0;

    for (const tier of BYTE_PASS_TIERS) {
      const levelReached = userLevel >= tier.level;
      if (!levelReached) continue;

      if (tier.milestone) {
        const milestoneUnlocked = userSolved >= tier.milestone.problemsRequired;
        if (!milestoneUnlocked) continue;

        const basicKey = findRewardMapKey(tier.milestone.basic.title);
        const basicApi = basicKey
          ? myRewards.find((r) => r.value === basicKey)
          : undefined;
        if (basicApi && !basicApi.claimed && basicApi.eligible) {
          count += 1;
        }

        if (isPremiumUser) {
          const proKey = findRewardMapKey(tier.milestone.premium.title);
          const proApi = proKey
            ? myRewards.find((r) => r.value === proKey)
            : undefined;
          if (proApi && !proApi.claimed && proApi.eligible) {
            count += 1;
          }
        }
      } else {
        if (
          tier.freeLabel &&
          tier.freeTag &&
          !claimedTierSet.has(`${tier.level}-FREE`)
        ) {
          count += 1;
        }
        if (isPremiumUser && !claimedTierSet.has(`${tier.level}-PASS`)) {
          count += 1;
        }
      }
    }

    return count;
  }, [isAuth, userLevel, userSolved, myRewards, isPremiumUser, claimedTierSet]);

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
    <TooltipProvider delayDuration={150}>
      <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
          <PageHeader
            icon={Ticket}
            title="Byte Pass"
            subtitle="Season 1 • Levels 1–50 progression"
            tooltip="Progress from Level 1 to 50 by earning XP. Collect XP, Byte Coins, Streak Restores, and click View on milestone rewards to preview badges, titles, and frames."
            tooltipLabel="About Byte Pass"
            rightContent={
              <>
                {isAuth && (
                  <div className="inline-flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
                    <span className="font-semibold text-foreground">
                      Lvl {userLevel}
                    </span>
                    <span className="opacity-40">•</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                      <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                      {totalPoints.toLocaleString()} XP
                    </span>
                  </div>
                )}

                {isPremiumUser ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-300">
                    <Crown className="w-3.5 h-3.5 fill-current" />
                    <span>PRO Active</span>
                  </span>
                ) : (
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-linear-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-xs hover:opacity-95 transition-opacity"
                  >
                    <Crown className="w-3.5 h-3.5" />
                    <span>Unlock PRO</span>
                  </Link>
                )}

                {isAuth && claimableCount > 0 && (
                  <button
                    type="button"
                    disabled={isClaimAllPending}
                    onClick={() => claimAllPass()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {isClaimAllPending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Collecting...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Collect All ({claimableCount})</span>
                      </>
                    )}
                  </button>
                )}
              </>
            }
          />

          {/* Slim Season Progress + Chapter Filter Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {PASS_CHAPTERS.map((ch) => (
                <button
                  key={ch.key}
                  type="button"
                  onClick={() => setSelectedChapter(ch.key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    selectedChapter === ch.key
                      ? "bg-foreground text-background border-foreground"
                      : "bg-card/80 dark:bg-white/[0.03] border-border dark:border-white/10 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {ch.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 min-w-[220px] lg:w-72">
              <div className="flex-1 h-2 rounded-full bg-muted dark:bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${passProgressPercent}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="h-full rounded-full bg-linear-to-r from-emerald-500 via-amber-400 to-orange-500"
                />
              </div>
              <span className="text-xs font-bold tabular-nums text-muted-foreground shrink-0">
                {userLevel}/50
              </span>
            </div>
          </div>

          {/* Column Headers (Desktop) */}
          <div className="hidden md:grid grid-cols-[1fr_68px_1fr] items-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border dark:border-white/10 bg-card/75 dark:bg-[#141417]/80">
              <Gift className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                Free
              </span>
            </div>

            <div className="text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Lvl
            </div>

            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10">
              <Crown className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                Pass
              </span>
            </div>
          </div>

          {/* Center Y-Axis 1–50 Track */}
          <div className="relative pb-10">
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

                const isLevelReached = userLevel >= tier.level;
                const isMilestoneUnlocked = tier.milestone
                  ? isLevelReached &&
                    userSolved >= tier.milestone.problemsRequired
                  : isLevelReached;
                const isCurrentLevel = userLevel === tier.level;

                return (
                  <div
                    key={tier.level}
                    className="relative grid grid-cols-1 md:grid-cols-[1fr_68px_1fr] gap-2.5 md:gap-3 items-center"
                  >
                    {/* Left: Free (blank on skipped levels) */}
                    {tier.freeLabel && tier.freeTag ? (
                      <div className="order-2 md:order-1 flex items-center">
                        <div className="flex-1 min-w-0">
                          <CompactTierSlot
                            label={tier.freeLabel}
                            tag={tier.freeTag}
                            isPassTrack={false}
                            isUnlocked={isMilestoneUnlocked}
                            isPremiumUser={isPremiumUser}
                            isAuth={isAuth}
                            milestoneReward={tier.milestone?.basic}
                            apiReward={basicApiReward}
                            isPassTierClaimed={claimedTierSet.has(
                              `${tier.level}-FREE`,
                            )}
                            problemsRequired={tier.milestone?.problemsRequired}
                            level={tier.level}
                            onInspect={
                              tier.milestone
                                ? () =>
                                    setSelectedMilestone({
                                      reward: tier.milestone!.basic,
                                      apiReward: basicApiReward,
                                      isPassTrack: false,
                                      isUnlocked: isMilestoneUnlocked,
                                      level: tier.level,
                                      problemsRequired:
                                        tier.milestone!.problemsRequired,
                                    })
                                : undefined
                            }
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className={`hidden md:block w-3 h-[2px] shrink-0 ${
                            isLevelReached
                              ? "bg-emerald-500/70"
                              : "bg-border dark:bg-white/10"
                          }`}
                        />
                      </div>
                    ) : (
                      <div className="hidden md:block md:order-1" />
                    )}

                    {/* Center Y-Axis Level Node */}
                    <div className="order-1 md:order-2 relative z-10 flex md:justify-center items-center gap-2">
                      <div
                        className={`flex items-center justify-center font-black border transition-all bg-(--bg-secondary) tabular-nums ${
                          tier.isMilestone
                            ? "w-10 h-10 rounded-xl text-xs"
                            : "w-8 h-8 rounded-full text-[11px]"
                        } ${
                          isLevelReached
                            ? "border-emerald-400 bg-emerald-500 text-white shadow-sm shadow-emerald-500/30"
                            : isCurrentLevel
                              ? "border-orange-500 text-orange-500 ring-3 ring-orange-500/20"
                              : tier.isMilestone
                                ? "border-amber-500/40 text-amber-500"
                                : "border-border dark:border-white/15 text-muted-foreground"
                        }`}
                      >
                        {tier.isMilestone && isMilestoneUnlocked ? (
                          <Trophy className="w-4 h-4" />
                        ) : (
                          tier.level
                        )}
                      </div>
                      <span className="md:hidden text-xs font-bold text-muted-foreground">
                        Level {tier.level}
                      </span>
                    </div>

                    {/* Right: Pass */}
                    <div className="order-3 flex items-center">
                      <div
                        aria-hidden="true"
                        className={`hidden md:block w-3 h-[2px] shrink-0 ${
                          isLevelReached && isPremiumUser
                            ? "bg-amber-400/80"
                            : "bg-border dark:bg-white/10"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <CompactTierSlot
                          label={tier.passLabel}
                          tag={tier.passTag}
                          isPassTrack={true}
                          isUnlocked={isMilestoneUnlocked}
                          isPremiumUser={isPremiumUser}
                          isAuth={isAuth}
                          milestoneReward={tier.milestone?.premium}
                          apiReward={premiumApiReward}
                          isPassTierClaimed={claimedTierSet.has(
                            `${tier.level}-PASS`,
                          )}
                          problemsRequired={tier.milestone?.problemsRequired}
                          level={tier.level}
                          onInspect={
                            tier.milestone
                              ? () =>
                                  setSelectedMilestone({
                                    reward: tier.milestone!.premium,
                                    apiReward: premiumApiReward,
                                    isPassTrack: true,
                                    isUnlocked: isMilestoneUnlocked,
                                    level: tier.level,
                                    problemsRequired:
                                      tier.milestone!.problemsRequired,
                                  })
                              : undefined
                          }
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Milestone Live Preview & Claim Modal */}
        <Dialog
          open={Boolean(selectedMilestone)}
          onOpenChange={(open) => {
            if (!open) setSelectedMilestone(null);
          }}
        >
          {selectedMilestone && (
            <DialogContent className="sm:max-w-md rounded-2xl border border-border bg-card overflow-hidden p-0">
              {/* Studio Showcase Preview Stage */}
              <div className="relative h-44 w-full bg-[#0b0c10] border-b border-border/60 dark:border-white/[0.06] flex items-center justify-center p-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_70%)]"
                />
                <div className="relative z-10 scale-115">
                  <selectedMilestone.reward.icon className="" />
                </div>
              </div>

              <div className="p-5 space-y-4">
                <DialogHeader className="text-left space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        selectedMilestone.isPassTrack
                          ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                          : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {selectedMilestone.isPassTrack ? (
                        <Crown className="w-2.5 h-2.5" />
                      ) : (
                        <Gift className="w-2.5 h-2.5" />
                      )}
                      {selectedMilestone.isPassTrack ? "PRO Pass" : "Free Track"}
                    </span>
                  </div>
                  <DialogTitle className="text-lg font-bold">
                    {selectedMilestone.reward.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm leading-relaxed">
                    {selectedMilestone.reward.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="rounded-xl bg-muted/50 dark:bg-white/[0.04] border border-border dark:border-white/10 p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Required Level</span>
                    <span className="font-bold text-foreground">
                      Level {selectedMilestone.level}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Problems Solved
                    </span>
                    <span className="font-bold text-foreground">
                      {selectedMilestone.problemsRequired} problems
                    </span>
                  </div>
                </div>

                <DialogFooter className="gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedMilestone(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-border text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    Close
                  </button>

                  {selectedMilestone.isPassTrack && !isPremiumUser ? (
                    <Link
                      to="/pricing"
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-linear-to-r from-amber-500 to-orange-500 text-white"
                    >
                      Unlock PRO Pass
                    </Link>
                  ) : selectedMilestone.apiReward &&
                    (selectedMilestone.apiReward.eligible ||
                      selectedMilestone.isUnlocked) &&
                    !selectedMilestone.apiReward.claimed ? (
                    <button
                      type="button"
                      disabled={isClaimPending}
                      onClick={() => {
                        claimReward(selectedMilestone.apiReward!.id);
                        setSelectedMilestone(null);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-white hover:bg-emerald-600 cursor-pointer disabled:opacity-60"
                    >
                      Claim Reward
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
