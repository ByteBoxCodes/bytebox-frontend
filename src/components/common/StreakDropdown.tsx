import { Link } from "react-router-dom";
import { Flame, RotateCcw, Zap } from "lucide-react";
import { useRestoreStreak } from "@/hooks/useRewardHooks";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface StreakUserLike {
  currentStreak?: number;
  maxStreak?: number;
  streakRestores?: number;
  recoverableStreak?: number;
}

export default function StreakDropdown({ user }: { user: StreakUserLike }) {
  const { mutate: restoreStreak, isPending } = useRestoreStreak();

  const currentStreak = user?.currentStreak ?? 0;
  const maxStreak = user?.maxStreak ?? 0;
  const streakRestores = user?.streakRestores ?? 0;
  const recoverableStreak = user?.recoverableStreak ?? 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Coding streak and streak restores"
          className="flex items-center gap-2 h-8 px-2.5 text-(--text-secondary) hover:text-(--text-primary) dark:text-white/80 dark:hover:text-white hover:bg-(--bg-tertiary) dark:hover:bg-white/[0.06] rounded-lg transition-colors outline-none cursor-pointer"
        >
          <span className="flex items-center gap-1">
            <Flame
              className="size-4 text-orange-500 fill-orange-500 origin-bottom"
              style={{
                animation: "fire-grow 1.5s ease-in-out infinite",
              }}
            />
            <span className="text-xs sm:text-sm font-bold tabular-nums text-(--text-primary) dark:text-white">
              {currentStreak}
            </span>
          </span>

          <span className="h-3.5 w-px bg-(--border-primary) dark:bg-white/15" />

          <span
            className="flex items-center gap-1 text-cyan-600 dark:text-cyan-400"
            title={`${streakRestores} Streak Restore${streakRestores === 1 ? "" : "s"} available`}
          >
            <RotateCcw className="size-3.5" />
            <span className="text-xs font-bold tabular-nums">
              {streakRestores}
            </span>
          </span>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-56 rounded-xl border border-border bg-popover shadow-xl p-2"
      >
        <div className="flex flex-col gap-2.5 p-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-orange-500/10 rounded-lg">
                <Flame
                  className="w-4 h-4 text-orange-500 fill-orange-500 origin-bottom"
                  style={{
                    animation: "fire-grow 1.5s ease-in-out infinite",
                  }}
                />
              </div>
              <span className="text-xs font-medium text-foreground">
                Current Streak
              </span>
            </div>
            <span className="text-xs font-bold tabular-nums text-foreground">
              {currentStreak}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-yellow-500/10 rounded-lg">
                <Zap className="size-4 text-yellow-500 fill-yellow-500" />
              </div>
              <span className="text-xs font-medium text-foreground">
                Longest Streak
              </span>
            </div>
            <span className="text-xs font-bold tabular-nums text-foreground">
              {maxStreak}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-cyan-500/10 rounded-lg">
                <RotateCcw className="size-4 text-cyan-500" />
              </div>
              <span className="text-xs font-medium text-foreground">
                Streak Restores
              </span>
            </div>
            <span className="text-xs font-bold tabular-nums text-cyan-600 dark:text-cyan-400">
              {streakRestores}
            </span>
          </div>

          {recoverableStreak > 0 && (
            <div className="pt-2 mt-0.5 border-t border-border/70 space-y-2">
              <p className="text-[11px] text-muted-foreground leading-snug">
                Lost your{" "}
                <span className="font-bold text-foreground">
                  {recoverableStreak}-day
                </span>{" "}
                streak? Use 1 restore to recover it.
              </p>
              {streakRestores > 0 ? (
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => restoreStreak()}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {isPending
                    ? "Restoring..."
                    : `Restore ${recoverableStreak}-Day Streak`}
                </button>
              ) : (
                <Link
                  to="/byte-pass"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold transition-colors"
                >
                  Collect in Byte Pass
                </Link>
              )}
            </div>
          )}
        </div>
      </DropdownMenuContent>

      <style>{`
        @keyframes fire-grow {
          0%, 100% { transform: scaleY(0.85); opacity: 0.8; }
          50% { transform: scaleY(1.15); opacity: 1; }
        }
      `}</style>
    </DropdownMenu>
  );
}
