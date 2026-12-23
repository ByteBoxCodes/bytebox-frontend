import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  Gauge,
  Keyboard,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import {
  useCodeSpeedLevels,
  useCompleteCodeSpeedLevel,
} from "@/hooks/useCodeSpeed";
import type {
  ICodeSpeedCompleteResult,
  ICodeSpeedLevel,
} from "@/apis/codeSpeedApi";
import { isAuthenticated } from "@/utils/isAuthenticated";

type RunStatus = "ready" | "running" | "completed" | "timeout";

function getDifficultyClasses(difficulty: string) {
  switch (difficulty.toLowerCase()) {
    case "beginner":
      return "text-emerald-600 dark:text-emerald-400 bg-emerald-500/12 border-emerald-500/25";
    case "easy":
      return "text-cyan-600 dark:text-cyan-400 bg-cyan-500/12 border-cyan-500/25";
    case "medium":
      return "text-amber-600 dark:text-amber-400 bg-amber-500/12 border-amber-500/25";
    case "hard":
      return "text-orange-600 dark:text-orange-400 bg-orange-500/12 border-orange-500/25";
    default:
      return "text-rose-600 dark:text-rose-400 bg-rose-500/12 border-rose-500/25";
  }
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function CodeSpeedPage() {
  const isAuth = isAuthenticated();
  const { data: state, isLoading } = useCodeSpeedLevels();
  const { mutate: submitCompletion, isPending: isSaving } =
    useCompleteCodeSpeedLevel();

  const levels = useMemo(() => state?.levels ?? [], [state?.levels]);

  const [selectedLevelNum, setSelectedLevelNum] = useState<number | null>(null);
  const [typed, setTyped] = useState("");
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [status, setStatus] = useState<RunStatus>("ready");
  const [startedAtMs, setStartedAtMs] = useState<number | null>(null);
  const [timeLeftMs, setTimeLeftMs] = useState<number>(0);
  const [lastResult, setLastResult] =
    useState<ICodeSpeedCompleteResult | null>(null);

  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Pick initial level cleanly: highest unlocked incomplete level, or Level 1
  const activeLevel: ICodeSpeedLevel | undefined = useMemo(() => {
    if (levels.length === 0) return undefined;
    if (selectedLevelNum !== null) {
      const found = levels.find((l) => l.levelNumber === selectedLevelNum);
      if (found) return found;
    }
    const nextToPlay =
      levels.find((l) => l.unlocked && !l.completed) ??
      levels[levels.length - 1];
    return nextToPlay ?? levels[0];
  }, [levels, selectedLevelNum]);

  const resetArena = (levelOverride?: ICodeSpeedLevel) => {
    const target = levelOverride ?? activeLevel;
    if (levelOverride) {
      setSelectedLevelNum(levelOverride.levelNumber);
    }
    setTyped("");
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setStatus("ready");
    setStartedAtMs(null);
    setTimeLeftMs((target?.timeLimitSeconds ?? 35) * 1000);
    setLastResult(null);
    window.setTimeout(() => inputRef.current?.focus(), 20);
  };

  const handleSelectLevel = (lvl: ICodeSpeedLevel) => {
    if (!lvl.unlocked) return;
    setSelectedLevelNum(lvl.levelNumber);
    resetArena(lvl);
  };

  // Sync timer countdown while running
  useEffect(() => {
    if (status !== "running" || !startedAtMs || !activeLevel) return;

    const totalLimitMs = activeLevel.timeLimitSeconds * 1000;
    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startedAtMs;
      const remaining = Math.max(0, totalLimitMs - elapsed);
      setTimeLeftMs(remaining);

      if (remaining <= 0) {
        setStatus("timeout");
        window.clearInterval(interval);
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [status, startedAtMs, activeLevel]);

  // Live metrics
  const effectiveTimeLeftSeconds =
    status === "ready"
      ? activeLevel?.timeLimitSeconds ?? 0
      : Math.ceil(timeLeftMs / 1000);

  const elapsedSeconds = useMemo(() => {
    if (!activeLevel || status === "ready") return 0;
    const totalMs = activeLevel.timeLimitSeconds * 1000;
    return Math.min(
      activeLevel.timeLimitSeconds,
      Math.max(1, Math.round((totalMs - timeLeftMs) / 1000))
    );
  }, [activeLevel, status, timeLeftMs]);

  const liveWpm = useMemo(() => {
    if (!startedAtMs || status === "ready") return 0;
    const elapsedMinutes = Math.max(
      1 / 60,
      ((activeLevel?.timeLimitSeconds ?? 35) * 1000 - timeLeftMs) / 60000
    );
    return Math.round(typed.length / 5 / elapsedMinutes);
  }, [startedAtMs, status, activeLevel, timeLeftMs, typed.length]);

  const liveAccuracy = useMemo(() => {
    if (totalKeystrokes === 0) return 100;
    return Math.min(
      100,
      Math.max(0, Math.round((correctKeystrokes / totalKeystrokes) * 100))
    );
  }, [correctKeystrokes, totalKeystrokes]);

  const applyTypedValue = (nextValue: string) => {
    if (!activeLevel || status === "completed" || status === "timeout") return;
    const target = activeLevel.snippet;

    // Prevent typing past snippet length
    const clamped = nextValue.slice(0, target.length);

    let nowStartedAt = startedAtMs;
    if (status === "ready" && clamped.length > 0) {
      if (selectedLevelNum === null) {
        setSelectedLevelNum(activeLevel.levelNumber);
      }
      nowStartedAt = Date.now();
      setStartedAtMs(nowStartedAt);
      setTimeLeftMs(activeLevel.timeLimitSeconds * 1000);
      setStatus("running");
    }

    // Track keystroke accuracy on additions
    let nextTotalKeys = totalKeystrokes;
    let nextCorrectKeys = correctKeystrokes;
    if (clamped.length > typed.length) {
      const added = clamped.slice(typed.length);
      for (let i = 0; i < added.length; i++) {
        const idx = typed.length + i;
        nextTotalKeys += 1;
        if (target[idx] === added[i]) {
          nextCorrectKeys += 1;
        }
      }
      setTotalKeystrokes(nextTotalKeys);
      setCorrectKeystrokes(nextCorrectKeys);
    }

    setTyped(clamped);

    // Check exact match completion
    if (clamped === target) {
      const start = nowStartedAt ?? Date.now();
      const totalLimitMs = activeLevel.timeLimitSeconds * 1000;
      const actualElapsedMs = Math.max(500, Date.now() - start);
      const remainingMs = Math.max(0, totalLimitMs - actualElapsedMs);
      setTimeLeftMs(remainingMs);
      setStatus("completed");

      const finalElapsedSecs = Math.min(
        activeLevel.timeLimitSeconds,
        Math.max(1, Math.round(actualElapsedMs / 1000))
      );
      const finalWpm = Math.max(
        1,
        Math.round(target.length / 5 / (actualElapsedMs / 60000))
      );
      const finalAccuracy =
        nextTotalKeys === 0
          ? 100
          : Math.min(
              100,
              Math.max(1, Math.round((nextCorrectKeys / nextTotalKeys) * 100))
            );

      if (isAuth) {
        submitCompletion(
          {
            levelNumber: activeLevel.levelNumber,
            elapsedSeconds: finalElapsedSecs,
            wpm: finalWpm,
            accuracy: finalAccuracy,
            typedCode: clamped,
          },
          {
            onSuccess: (res) => {
              setLastResult(res);
            },
          }
        );
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!activeLevel || status === "completed" || status === "timeout") return;
    const target = activeLevel.snippet;

    // Smart Enter: automatically insert the exact leading indentation of the next line
    if (e.key === "Enter") {
      e.preventDefault();
      if (target[typed.length] !== "\n") {
        applyTypedValue(typed + "\n");
        return;
      }
      let nextPos = typed.length + 1;
      let indent = "";
      while (nextPos < target.length && target[nextPos] === " ") {
        indent += " ";
        nextPos++;
      }
      applyTypedValue(typed + "\n" + indent);
      return;
    }

    // Smart Tab: insert remaining spaces up to next non-space token or 2 spaces
    if (e.key === "Tab") {
      e.preventDefault();
      let nextPos = typed.length;
      let spaces = "";
      while (nextPos < target.length && target[nextPos] === " ") {
        spaces += " ";
        nextPos++;
      }
      applyTypedValue(typed + (spaces.length > 0 ? spaces : "  "));
    }
  };

  const progressPct = activeLevel
    ? Math.round((typed.length / Math.max(1, activeLevel.snippet.length)) * 100)
    : 0;

  const isLowTime =
    status === "running" && effectiveTimeLeftSeconds <= 10;
  const isCriticalTime =
    status === "running" && effectiveTimeLeftSeconds <= 5;

  const nextUnlockedLevel = activeLevel
    ? levels.find((l) => l.levelNumber === activeLevel.levelNumber + 1)
    : undefined;

  return (
    <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
        <PageHeader
          icon={Gauge}
          title="Code Speed"
          subtitle="Type real code snippets before the timer runs out to unlock levels and earn XP"
          tooltip="Start typing inside the code box to begin the countdown. Match every character before time expires to unlock the next level and add XP directly to your profile and leaderboard score."
          tooltipLabel="About Code Speed"
          rightContent={
            <>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/80 dark:bg-white/[0.04] border border-border dark:border-white/10">
                <Trophy className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-xs font-bold tabular-nums text-foreground">
                  {state?.completedCount ?? 0}/{state?.totalLevels ?? 8}
                </span>
                <span className="text-[11px] font-medium text-muted-foreground">
                  Cleared
                </span>
              </div>

              {isAuth && state && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-600 dark:text-amber-300 tabular-nums">
                  <Zap className="w-3.5 h-3.5 text-orange-500 fill-current" />
                  <span>Lvl {state.userLevel}</span>
                  <span className="opacity-50">•</span>
                  <span>{state.userPoints.toLocaleString()} XP</span>
                </div>
              )}
            </>
          }
        />

        {isLoading || !activeLevel ? (
          <div className="flex items-center justify-center py-20 text-muted-foreground gap-2 text-sm">
            <Loader2 className="w-4 h-4 animate-spin text-orange-500" />
            Loading Code Speed levels...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Sidebar: Levels Track */}
            <div className="lg:col-span-4 space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Levels ({levels.length})
                </span>
                <span className="text-[11px] font-semibold text-orange-500 tabular-nums">
                  +{state?.totalXpEarned ?? 0} XP Earned
                </span>
              </div>

              <div className="space-y-2">
                {levels.map((lvl) => {
                  const isSelected = lvl.levelNumber === activeLevel.levelNumber;
                  return (
                    <button
                      key={lvl.levelNumber}
                      type="button"
                      disabled={!lvl.unlocked}
                      onClick={() => handleSelectLevel(lvl)}
                      className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                        !lvl.unlocked
                          ? "border-border/60 dark:border-white/5 bg-card/40 dark:bg-white/[0.02] opacity-55 cursor-not-allowed"
                          : isSelected
                            ? "border-orange-500/60 bg-orange-500/[0.08] shadow-sm cursor-pointer"
                            : "border-border dark:border-white/10 bg-card/80 dark:bg-white/[0.03] hover:border-orange-500/35 cursor-pointer"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                            lvl.completed
                              ? "bg-emerald-500 text-white"
                              : lvl.unlocked
                                ? isSelected
                                  ? "bg-orange-500 text-white"
                                  : "bg-orange-500/15 text-orange-500 border border-orange-500/30"
                                : "bg-muted dark:bg-white/[0.06] text-muted-foreground"
                          }`}
                        >
                          {lvl.completed ? (
                            <Check className="w-4 h-4" />
                          ) : lvl.unlocked ? (
                            lvl.levelNumber
                          ) : (
                            <Lock className="w-3.5 h-3.5" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-foreground truncate">
                              L{lvl.levelNumber}: {lvl.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5 text-[10px] text-muted-foreground">
                            <span className="font-mono">{lvl.language}</span>
                            <span>•</span>
                            <span>{lvl.timeLimitSeconds}s</span>
                            {lvl.bestWpm !== null && (
                              <>
                                <span>•</span>
                                <span className="text-emerald-500 font-semibold">
                                  {lvl.bestWpm} WPM
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-500 tabular-nums">
                          <Sparkles className="w-3 h-3" />+{lvl.xpReward} XP
                        </span>
                        <span
                          className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${getDifficultyClasses(
                            lvl.difficulty
                          )}`}
                        >
                          {lvl.difficulty}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Main Arena */}
            <div className="lg:col-span-8 space-y-4">
              {/* Arena Top Bar */}
              <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#141418] p-4 sm:p-5 space-y-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-border dark:border-white/10">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="px-2.5 py-1 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-500 text-xs font-extrabold">
                      Level {activeLevel.levelNumber}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-foreground">
                      {activeLevel.title}
                    </h2>
                    <span className="px-2 py-0.5 rounded-md border border-border dark:border-white/10 bg-muted/60 dark:bg-white/[0.04] text-[11px] font-mono text-muted-foreground">
                      {activeLevel.language}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase tracking-wider ${getDifficultyClasses(
                        activeLevel.difficulty
                      )}`}
                    >
                      {activeLevel.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-500 text-xs font-bold tabular-nums">
                      <Zap className="w-3.5 h-3.5 fill-current" />+
                      {activeLevel.xpReward} XP
                    </span>
                    <button
                      type="button"
                      onClick={() => resetArena()}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-border dark:border-white/10 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                {/* Live Stats Row */}
                <div className="grid grid-cols-3 gap-3">
                  <div
                    className={`p-3 rounded-xl border transition-colors ${
                      isCriticalTime
                        ? "border-rose-500/50 bg-rose-500/10 animate-pulse"
                        : isLowTime
                          ? "border-amber-500/45 bg-amber-500/10"
                          : "border-border dark:border-white/10 bg-muted/30 dark:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      Time Left
                    </div>
                    <div
                      className={`text-xl sm:text-2xl font-black tabular-nums mt-0.5 ${
                        isCriticalTime
                          ? "text-rose-500"
                          : isLowTime
                            ? "text-amber-500"
                            : "text-foreground"
                      }`}
                    >
                      {formatTime(effectiveTimeLeftSeconds)}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-border dark:border-white/10 bg-muted/30 dark:bg-white/[0.02]">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      <Gauge className="w-3 h-3 text-orange-500" />
                      Speed
                    </div>
                    <div className="text-xl sm:text-2xl font-black tabular-nums text-foreground mt-0.5">
                      {liveWpm}{" "}
                      <span className="text-xs font-semibold text-muted-foreground">
                        WPM
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-border dark:border-white/10 bg-muted/30 dark:bg-white/[0.02]">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      <Sparkles className="w-3 h-3 text-emerald-500" />
                      Accuracy
                    </div>
                    <div className="text-xl sm:text-2xl font-black tabular-nums text-foreground mt-0.5">
                      {liveAccuracy}%
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground tabular-nums">
                    <span>
                      Progress: {typed.length}/{activeLevel.snippet.length}{" "}
                      chars
                    </span>
                    <span className="font-bold text-foreground">
                      {progressPct}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted dark:bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-orange-500 to-amber-500 transition-all duration-150"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Interactive Code Typing Area */}
                <div
                  onClick={() => inputRef.current?.focus()}
                  className="relative rounded-xl border border-border dark:border-white/10 bg-zinc-950 text-zinc-100 p-4 sm:p-5 font-mono text-sm sm:text-[15px] leading-relaxed cursor-text overflow-x-auto select-none"
                >
                  {status === "ready" && (
                    <div className="mb-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-500/15 border border-orange-500/30 text-orange-300 text-[11px] font-sans font-semibold">
                      <Keyboard className="w-3.5 h-3.5" />
                      Click here and start typing — timer starts on your first
                      keystroke (Enter auto-indents)
                    </div>
                  )}

                  <pre className="whitespace-pre font-mono m-0">
                    {activeLevel.snippet.split("").map((char, idx) => {
                      const typedChar = typed[idx];
                      const isCurrent =
                        idx === typed.length &&
                        (status === "ready" || status === "running");

                      let charClass = "text-zinc-500";
                      if (idx < typed.length) {
                        charClass =
                          typedChar === char
                            ? "text-emerald-400"
                            : "bg-rose-500/30 text-rose-300 underline decoration-rose-400";
                      }

                      if (char === "\n") {
                        return (
                          <span
                            key={idx}
                            className={`${charClass} ${
                              isCurrent
                                ? "bg-orange-500/40 text-orange-200 rounded-xs"
                                : ""
                            }`}
                          >
                            {isCurrent ? "↵\n" : "\n"}
                          </span>
                        );
                      }

                      return (
                        <span
                          key={idx}
                          className={`${charClass} ${
                            isCurrent
                              ? "border-l-2 border-orange-400 bg-orange-500/20 text-white"
                              : ""
                          }`}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </pre>

                  <textarea
                    ref={inputRef}
                    value={typed}
                    onChange={(e) => applyTypedValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onPaste={(e) => e.preventDefault()}
                    disabled={status === "completed" || status === "timeout"}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoComplete="off"
                    autoCorrect="off"
                    aria-label="Code Speed typing input"
                    className="absolute inset-0 w-full h-full opacity-0 resize-none cursor-text"
                  />
                </div>

                {/* Result Banner: Completed */}
                {status === "completed" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4.5 h-4.5 text-emerald-500" />
                        <span className="text-sm sm:text-base font-bold text-foreground">
                          Level {activeLevel.levelNumber} Cleared!
                        </span>
                        {isSaving ? (
                          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Syncing XP...
                          </span>
                        ) : lastResult?.firstTimeClear ? (
                          <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-500 text-xs font-extrabold">
                            +{lastResult.xpEarned} XP Added
                          </span>
                        ) : null}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Finished in {elapsedSeconds}s at {liveWpm} WPM with{" "}
                        {liveAccuracy}% accuracy.
                        {!isAuth &&
                          " Login to save unlocked levels and earn XP!"}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      {!isAuth && (
                        <Link
                          to="/login"
                          className="px-3.5 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold hover:bg-orange-600 transition-colors"
                        >
                          Login to Save XP
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => resetArena()}
                        className="px-3.5 py-2 rounded-xl border border-border dark:border-white/15 bg-card text-xs font-bold text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        Replay
                      </button>
                      {nextUnlockedLevel && nextUnlockedLevel.unlocked && (
                        <button
                          type="button"
                          onClick={() => handleSelectLevel(nextUnlockedLevel)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-linear-to-r from-orange-500 to-amber-500 text-white text-xs font-bold hover:opacity-95 transition-opacity cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Level {nextUnlockedLevel.levelNumber}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Result Banner: Time Up */}
                {status === "timeout" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-sm sm:text-base font-bold text-rose-500">
                        Time&apos;s Up!
                      </div>
                      <p className="text-xs text-muted-foreground">
                        You reached {progressPct}% of Level{" "}
                        {activeLevel.levelNumber} at {liveWpm} WPM. Try again to
                        unlock the next level!
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => resetArena()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition-colors cursor-pointer shrink-0 w-max"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Retry Level
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
