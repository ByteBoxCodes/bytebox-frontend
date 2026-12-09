import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Crown,
  Flame,
  Search,
  User,
  Users,
  X,
  Zap,
} from "lucide-react";

import { useGetLeaderboard } from "@/hooks/useGetLeaderboard";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import LeaderboardSkeleton from "@/fallback/LeaderboardSkeleton";
import { REWARD_MAP } from "@/constants/rewards";
import RankBadge from "@/components/common/RankBadge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface LeaderboardUser {
  username: string;
  name: string;
  avatarUrl?: string;
  points: number;
  level?: number;
  levelXp?: number;
  totalProblemsolved?: number;
  isPremium?: boolean;
  isPremiumUser?: boolean;
  premium?: boolean;
  activeTitle?: string;
  activeAvatar?: string;
  activeCard?: string;
}

type SortMode = "points" | "solved";
type FilterMode = "all" | "pro";

const PODIUM_STYLES = {
  1: {
    label: "1st",
    crownClass:
      "w-7 h-7 sm:w-8 sm:h-8 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.55)]",
    avatarSize: "w-18 h-18 sm:w-22 sm:h-22",
    avatarRing:
      "ring-4 ring-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.35)]",
    pedestalClass:
      "h-28 sm:h-34 w-24 sm:w-32 bg-linear-to-b from-orange-500 via-orange-600/90 to-orange-950/75 border-t border-x border-orange-400/50 shadow-[0_-8px_28px_rgba(249,115,22,0.25)]",
    pedestalText: "text-2xl sm:text-3xl font-black text-orange-100/85",
  },
  2: {
    label: "2nd",
    crownClass:
      "w-6 h-6 text-slate-400 dark:text-slate-300 fill-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.35)]",
    avatarSize: "w-14 h-14 sm:w-18 sm:h-18",
    avatarRing:
      "ring-3 ring-slate-300 dark:ring-slate-400 shadow-[0_0_14px_rgba(148,163,184,0.25)]",
    pedestalClass:
      "h-20 sm:h-24 w-22 sm:w-28 bg-linear-to-b from-zinc-300 via-zinc-400/85 to-zinc-700/60 dark:from-zinc-400 dark:via-zinc-500/80 dark:to-zinc-800/75 border-t border-x border-zinc-200/60 dark:border-zinc-300/35",
    pedestalText:
      "text-xl sm:text-2xl font-black text-zinc-800/70 dark:text-zinc-950/60",
  },
  3: {
    label: "3rd",
    crownClass:
      "w-6 h-6 text-amber-600 fill-amber-600 drop-shadow-[0_0_8px_rgba(217,119,6,0.4)]",
    avatarSize: "w-14 h-14 sm:w-18 sm:h-18",
    avatarRing: "ring-3 ring-amber-600 shadow-[0_0_14px_rgba(217,119,6,0.25)]",
    pedestalClass:
      "h-14 sm:h-18 w-22 sm:w-28 bg-linear-to-b from-amber-600 via-amber-700/85 to-amber-950/75 border-t border-x border-amber-500/45",
    pedestalText: "text-xl sm:text-2xl font-black text-amber-100/75",
  },
} as const;

function isUserPremium(user: LeaderboardUser) {
  return Boolean(user.premium || user.isPremiumUser || user.isPremium);
}

function PodiumColumn({
  user,
  rank,
  sortMode,
}: {
  user?: LeaderboardUser;
  rank: 1 | 2 | 3;
  sortMode: SortMode;
}) {
  if (!user) return null;

  const style = PODIUM_STYLES[rank];
  const activeAvatarConfig = user.activeAvatar
    ? REWARD_MAP[user.activeAvatar]
    : null;
  const AvatarFrame = activeAvatarConfig?.icon as
    | React.ElementType
    | undefined;

  const metricValue =
    sortMode === "solved" ? user.totalProblemsolved || 0 : user.points || 0;

  return (
    <div className="flex flex-col items-center">
      {/* Crown + Avatar */}
      <div className="flex flex-col items-center mb-2.5">
        <Crown className={`${style.crownClass} mb-2`} />
        <Link
          to={`/profile/${user.username}`}
          className="relative group transition-transform duration-200 hover:scale-105"
        >
          {AvatarFrame ? (
            <AvatarFrame className={rank === 1 ? "scale-115" : "scale-100"}>
              <Avatar className={`${style.avatarSize} !ring-0`}>
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback className="font-bold bg-muted text-foreground">
                  {user.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </AvatarFrame>
          ) : (
            <Avatar className={`${style.avatarSize} ${style.avatarRing}`}>
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback className="font-bold bg-muted text-foreground text-base">
                {user.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          )}

          {isUserPremium(user) && (
            <span className="absolute -bottom-1 -right-1 z-20 text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-md bg-linear-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/30 leading-none">
              PRO
            </span>
          )}
        </Link>
      </div>

      {/* Name + Score Pill */}
      <Link
        to={`/profile/${user.username}`}
        className="max-w-[96px] sm:max-w-[136px] truncate text-xs sm:text-sm font-semibold text-foreground hover:underline text-center mb-1.5"
      >
        {user.name}
      </Link>

      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-background/85 dark:bg-zinc-900/90 border border-border dark:border-white/10 shadow-xs mb-3 tabular-nums">
        {sortMode === "solved" ? (
          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
        ) : (
          <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
        )}
        <span>{metricValue}</span>
      </div>

      {/* Pedestal Block */}
      <div
        className={`rounded-t-xl flex items-center justify-center select-none ${style.pedestalClass}`}
      >
        <span className={style.pedestalText}>{style.label}</span>
      </div>
    </div>
  );
}

export default function LeaderboardPage() {
  const { data: rawUsers, isLoading } = useGetLeaderboard();
  const { data: profileData } = useGetHeaderProfile();

  const [sortMode, setSortMode] = useState<SortMode>("points");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const token = localStorage.getItem("token");
  const currentUser = token ? (profileData?.data ?? profileData) : null;

  const users: LeaderboardUser[] = useMemo(() => {
    const list = rawUsers?.data || rawUsers;
    return Array.isArray(list) ? list : [];
  }, [rawUsers]);

  const rankedUsers = useMemo(() => {
    const sorted = [...users].sort((a, b) => {
      if (sortMode === "solved") {
        const diff = (b.totalProblemsolved || 0) - (a.totalProblemsolved || 0);
        return diff !== 0 ? diff : (b.points || 0) - (a.points || 0);
      }
      return (b.points || 0) - (a.points || 0);
    });

    return sorted.map((user, idx) => ({
      ...user,
      rank: idx + 1,
    }));
  }, [users, sortMode]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rankedUsers.filter((user) => {
      if (filterMode === "pro" && !isUserPremium(user)) return false;
      if (!q) return true;
      return (
        user.name?.toLowerCase().includes(q) ||
        user.username?.toLowerCase().includes(q)
      );
    });
  }, [rankedUsers, filterMode, searchQuery]);

  const topThree = rankedUsers.slice(0, 3);

  const totalPoints = useMemo(
    () => users.reduce((sum, u) => sum + (u.points || 0), 0),
    [users],
  );
  const totalSolved = useMemo(
    () => users.reduce((sum, u) => sum + (u.totalProblemsolved || 0), 0),
    [users],
  );

  const currentUserEntry = useMemo(() => {
    if (!currentUser?.username) return null;
    return rankedUsers.find((u) => u.username === currentUser.username) ?? null;
  }, [rankedUsers, currentUser]);

  const scrollToCurrentUser = () => {
    document
      .getElementById("current-user-row")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  if (isLoading) {
    return <LeaderboardSkeleton />;
  }

  return (
    <div
      className="relative h-full flex flex-col overflow-hidden transition-colors duration-200
                 bg-(--bg-secondary) border-t border-(--border-primary)
                 dark:border-(--dk-border)"
    >
      {/* Ambient Radial Podium Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px]
                   bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.14),transparent_65%)]
                   dark:bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.20),transparent_62%)]"
      />

      <div className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-5xl mx-auto flex flex-col">
          {/* Top Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
            <div className="flex items-center gap-3">
              <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Leaderboard
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-background/70 dark:bg-white/[0.04] border border-border dark:border-white/10 text-muted-foreground">
                <Users className="w-3.5 h-3.5" />
                <span>{users.length} coders</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-background/70 dark:bg-white/[0.04] border border-border dark:border-white/10 text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{totalSolved.toLocaleString()} solved</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 border border-orange-500/30 text-orange-600 dark:text-orange-400">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>{totalPoints.toLocaleString()} XP</span>
              </div>

              {currentUserEntry && (
                <button
                  type="button"
                  onClick={scrollToCurrentUser}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-300 hover:bg-amber-500/25 transition-colors cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>You: #{currentUserEntry.rank}</span>
                  {(currentUser?.currentStreak || 0) > 0 && (
                    <span className="inline-flex items-center gap-0.5 text-orange-500 ml-0.5">
                      • <Flame className="w-3 h-3 fill-current" />
                      {currentUser.currentStreak}d
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Center Podium Stage */}
          {topThree.length > 0 && (
            <div className="pt-2 pb-8">
              <div className="flex items-end justify-center gap-3 sm:gap-6 max-w-xl mx-auto">
                <PodiumColumn user={topThree[1]} rank={2} sortMode={sortMode} />
                <PodiumColumn user={topThree[0]} rank={1} sortMode={sortMode} />
                <PodiumColumn user={topThree[2]} rank={3} sortMode={sortMode} />
              </div>

              {/* Stage Base Shelf */}
              <div className="max-w-lg mx-auto h-2 rounded-full bg-linear-to-r from-zinc-300/30 via-zinc-400/75 to-zinc-300/30 dark:from-zinc-800/30 dark:via-zinc-700/90 dark:to-zinc-800/30 border-t border-white/30 dark:border-white/10 shadow-md" />
            </div>
          )}

          {/* Main Rankings Table Card */}
          <div className="max-w-4xl w-full mx-auto rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#141416]/90 backdrop-blur-md shadow-xl overflow-hidden">
            <div className="overflow-x-auto w-full">
              <Table>
                <TableHeader className="bg-transparent border-b border-border dark:border-white/10">
                  <TableRow className="hover:bg-transparent border-0 [&_th]:h-11">
                    <TableHead className="w-[80px] text-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Place
                    </TableHead>
                    <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      User
                    </TableHead>
                    <TableHead className="w-[150px] text-right text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                      Solved
                    </TableHead>
                    <TableHead className="w-[140px] text-right pr-5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Points
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="h-32 text-center text-muted-foreground"
                      >
                        {users.length === 0
                          ? "No rankings available."
                          : "No coders match the current filter."}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => {
                      const isCurrentUser =
                        currentUser?.username === user.username;

                      const RowAvatarConfig = user.activeAvatar
                        ? REWARD_MAP[user.activeAvatar]
                        : null;
                      const RowAvatarFrame = RowAvatarConfig?.icon as
                        | React.ElementType
                        | undefined;

                      const RowTitleConfig = user.activeTitle
                        ? REWARD_MAP[user.activeTitle]
                        : null;
                      const RowTitleComponent = RowTitleConfig?.icon as
                        | React.ElementType
                        | undefined;

                      return (
                        <TableRow
                          key={user.username}
                          id={isCurrentUser ? "current-user-row" : undefined}
                          className={`group transition-colors border-b border-border/50 dark:border-white/[0.05] last:border-b-0 ${
                            isCurrentUser
                              ? "bg-amber-500/12 dark:bg-amber-500/10 hover:bg-amber-500/16 ring-1 ring-inset ring-amber-500/25"
                              : "hover:bg-muted/40 dark:hover:bg-white/[0.03]"
                          }`}
                        >
                          <TableCell className="text-center py-3.5">
                            <span
                              className={`text-base sm:text-lg font-bold tabular-nums ${
                                user.rank === 1
                                  ? "text-amber-500 dark:text-amber-400"
                                  : user.rank === 2
                                    ? "text-slate-500 dark:text-slate-300"
                                    : user.rank === 3
                                      ? "text-amber-700 dark:text-amber-500"
                                      : "text-foreground/85"
                              }`}
                            >
                              {user.rank}
                            </span>
                          </TableCell>

                          <TableCell className="py-3.5">
                            <div className="flex items-center gap-3 min-w-0">
                              <Link
                                to={`/profile/${user.username}`}
                                className="shrink-0 transition-transform hover:scale-105"
                              >
                                {RowAvatarFrame ? (
                                  <div className="-m-2 pointer-events-none">
                                    <RowAvatarFrame className="scale-[0.55] pointer-events-auto">
                                      <Avatar className="h-16 w-16 !ring-0">
                                        <AvatarImage
                                          src={user.avatarUrl}
                                          alt={user.name}
                                        />
                                        <AvatarFallback className="bg-muted text-foreground font-medium">
                                          {user.name?.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                      </Avatar>
                                    </RowAvatarFrame>
                                  </div>
                                ) : (
                                  <Avatar className="h-9 w-9 rounded-full ring-1 ring-border dark:ring-white/15">
                                    <AvatarImage
                                      src={user.avatarUrl}
                                      alt={user.name}
                                    />
                                    <AvatarFallback className="rounded-full bg-muted text-foreground text-xs font-semibold">
                                      {user.name?.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                  </Avatar>
                                )}
                              </Link>

                              <div className="flex flex-col min-w-0">
                                <div className="flex items-center gap-2 min-w-0">
                                  <Link
                                    to={`/profile/${user.username}`}
                                    className="font-semibold text-sm sm:text-[15px] text-foreground hover:text-orange-500 hover:underline truncate"
                                  >
                                    {user.name}
                                  </Link>
                                  {isUserPremium(user) && (
                                    <span className="text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-md bg-linear-to-r from-amber-500 to-orange-500 text-white shrink-0 shadow-xs leading-none">
                                      PRO
                                    </span>
                                  )}
                                  {isCurrentUser && (
                                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-600 dark:text-amber-300 font-bold uppercase tracking-wider shrink-0 leading-none">
                                      You
                                    </span>
                                  )}
                                </div>

                                <div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5 truncate">
                                  <Link
                                    to={`/profile/${user.username}`}
                                    className="hover:text-foreground hover:underline truncate"
                                  >
                                    @{user.username}
                                  </Link>
                                  <span className="text-[10px] text-muted-foreground/40 shrink-0">
                                    •
                                  </span>
                                  <div className="flex items-center gap-1">
                                    {RowTitleComponent ? (
                                      <RowTitleComponent className="scale-[0.60] origin-left -my-2.5" />
                                    ) : (
                                      <RankBadge
                                        points={user.points}
                                        level={user.level}
                                        levelXp={user.levelXp}
                                        variant="inline"
                                      />
                                    )}
                                    <span className="text-[10px] text-muted-foreground/40 leading-none pb-px">
                                      •
                                    </span>
                                    <span className="font-medium text-[10px] uppercase tracking-wider text-muted-foreground">
                                      Lvl {user.level || 1}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TableCell>

                          <TableCell className="py-3.5 text-right hidden sm:table-cell">
                            <span className="inline-flex items-center justify-end gap-1.5 text-xs font-medium text-muted-foreground tabular-nums">
                              <CheckCircle2 className="w-3.5 h-3.5 opacity-65" />
                              {user.totalProblemsolved || 0} solved
                            </span>
                          </TableCell>

                          <TableCell className="py-3.5 text-right pr-5">
                            <span className="inline-flex items-center justify-center gap-1.5 min-w-[78px] px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-300 font-bold text-sm tabular-nums">
                              <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400" />
                              {user.points}
                            </span>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Floating Bottom Control Dock */}
          <div className="sticky bottom-4 z-30 flex justify-center mt-6 pb-2 pointer-events-none">
            <div className="pointer-events-auto inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl border border-border dark:border-white/10 bg-background/90 dark:bg-[#18181b]/95 backdrop-blur-xl shadow-2xl">
              {/* Sort Segmented Pill */}
              <div className="inline-flex items-center p-0.5 rounded-xl bg-muted/70 dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setSortMode("points")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    sortMode === "points"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  By XP
                </button>
                <button
                  type="button"
                  onClick={() => setSortMode("solved")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    sortMode === "solved"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  By Solved
                </button>
              </div>

              {/* Filter Segmented Pill */}
              <div className="inline-flex items-center p-0.5 rounded-xl bg-muted/70 dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setFilterMode("all")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    filterMode === "all"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("pro")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    filterMode === "pro"
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Crown className="w-3.5 h-3.5" />
                  PRO
                </button>
              </div>

              {/* Search Input */}
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search coder..."
                  aria-label="Search coder"
                  className="h-8 w-36 sm:w-44 pl-8 pr-7 rounded-xl text-xs bg-muted/70 dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.06] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-orange-500/60"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
