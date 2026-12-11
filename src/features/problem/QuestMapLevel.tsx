import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Ampersand,
  Asterisk,
  Brackets,
  ChartNoAxesGantt,
  Check,
  ChevronDown,
  ChevronsLeftRightEllipsis,
  Code2,
  Gift,
  Hash,
  Lock,
  ParenthesesIcon,
  Play,
  Repeat,
  Sparkles,
  TextInitial,
  Trophy,
  Zap,
} from "lucide-react";
import type { ITopic } from "@/types/topics";
import type { Difficulty, IProblemList } from "@/types/problems";

interface QuestMapLevelProps {
  topic: ITopic;
  levelNumber: number;
  problems: IProblemList[];
  isLoading: boolean;
  isActiveLevel: boolean;
  activeProblemId?: string;
  difficultyFilter: "ALL" | Difficulty;
  statusFilter: "ALL" | "SOLVED" | "UNSOLVED";
}

interface FlowNode {
  problem: IProblemList;
  stageLabel: string;
}

type FlowRow = FlowNode[];

function getTopicIcon(name: string) {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("input"))
    return <ChevronsLeftRightEllipsis className="w-4 h-4" />;
  if (lowerName.includes("operator")) return <Ampersand className="w-4 h-4" />;
  if (lowerName.includes("condition"))
    return <ChartNoAxesGantt className="w-4 h-4" />;
  if (lowerName.includes("loops")) return <Repeat className="w-4 h-4" />;
  if (lowerName.includes("pattern")) return <Asterisk className="w-4 h-4" />;
  if (lowerName.includes("function"))
    return <ParenthesesIcon className="w-4 h-4" />;
  if (lowerName.includes("math") || lowerName.includes("number"))
    return <Hash className="w-4 h-4" />;
  if (lowerName.includes("array")) return <Brackets className="w-4 h-4" />;
  if (lowerName.includes("string")) return <TextInitial className="w-4 h-4" />;
  return <Code2 className="w-4 h-4" />;
}

function getXP(diff: Difficulty) {
  switch (diff) {
    case "EASY":
      return 25;
    case "MEDIUM":
      return 50;
    case "HARD":
      return 75;
    default:
      return 25;
  }
}

function getDifficultyBadgeStyle(diff: Difficulty) {
  switch (diff) {
    case "EASY":
      return "text-emerald-600 dark:text-emerald-400 bg-emerald-500/12 border-emerald-500/25";
    case "MEDIUM":
      return "text-amber-600 dark:text-amber-400 bg-amber-500/12 border-amber-500/25";
    case "HARD":
      return "text-rose-600 dark:text-rose-400 bg-rose-500/12 border-rose-500/25";
  }
}

/**
 * Arranges problems into an alternating diamond flowchart:
 * 1 (A) -> 2 (B, C) -> 1 (D) -> 2 (E, F) -> ...
 */
function buildFlowRows(problems: IProblemList[], levelNumber: number): FlowRow[] {
  const rows: FlowRow[] = [];
  let i = 0;
  let takePair = false;

  while (i < problems.length) {
    if (takePair && i + 1 < problems.length) {
      rows.push([
        { problem: problems[i], stageLabel: `${levelNumber}.${i + 1}` },
        { problem: problems[i + 1], stageLabel: `${levelNumber}.${i + 2}` },
      ]);
      i += 2;
    } else {
      rows.push([
        { problem: problems[i], stageLabel: `${levelNumber}.${i + 1}` },
      ]);
      i += 1;
    }
    takePair = !takePair;
  }

  return rows;
}

export default function QuestMapLevel({
  topic,
  levelNumber,
  problems,
  isLoading,
  isActiveLevel,
  activeProblemId,
  difficultyFilter,
  statusFilter,
}: QuestMapLevelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const sortedProblems = [...problems].sort(
    (a, b) => (a.orderIndex || 0) - (b.orderIndex || 0),
  );

  const filteredProblems = sortedProblems.filter((p) => {
    if (difficultyFilter !== "ALL" && p.difficulty !== difficultyFilter) {
      return false;
    }
    if (statusFilter === "SOLVED" && !p.solved) return false;
    if (statusFilter === "UNSOLVED" && p.solved) return false;
    return true;
  });

  const flowRows = buildFlowRows(filteredProblems, levelNumber);

  const totalCount = topic.totalProblems || sortedProblems.length;
  const solvedCount =
    sortedProblems.length > 0
      ? sortedProblems.filter((p) => p.solved).length
      : topic.solvedProblems || 0;
  const isLevelCleared = totalCount > 0 && solvedCount >= totalCount;
  const progressPercent =
    totalCount > 0
      ? Math.min(100, Math.round((solvedCount / totalCount) * 100))
      : 0;

  const totalTopicXp = sortedProblems.reduce(
    (sum, p) => sum + (p.solved ? getXP(p.difficulty) : 0),
    0,
  );

  return (
    <section id={`quest-level-${topic.id}`} className="relative scroll-mt-24">
      {/* Level Chapter Divider Banner */}
      <div className="sticky top-0 z-20 border-y border-(--border-primary) dark:border-white/10 bg-(--bg-secondary)/90 dark:bg-[#161618]/90 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                isLevelCleared
                  ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-500"
                  : isActiveLevel
                    ? "bg-orange-500/15 border-orange-500/40 text-orange-500"
                    : "bg-(--bg-tertiary) dark:bg-white/[0.05] border-(--border-primary) dark:border-white/10 text-(--text-secondary)"
              }`}
            >
              {isLevelCleared ? (
                <Trophy className="w-4 h-4" />
              ) : (
                getTopicIcon(topic.name)
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border ${
                    isLevelCleared
                      ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
                      : isActiveLevel
                        ? "bg-orange-500/10 border-orange-500/30 text-orange-600 dark:text-orange-400"
                        : "bg-muted/70 border-border text-muted-foreground"
                  }`}
                >
                  Level {String(levelNumber).padStart(2, "0")}
                </span>

                <h2 className="text-sm sm:text-base font-bold text-foreground truncate capitalize">
                  {topic.name}
                </h2>

                {isLevelCleared && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="w-3 h-3" />
                    Cleared
                  </span>
                )}
              </div>

              {topic.description && (
                <p className="text-xs text-muted-foreground truncate max-w-xl mt-0.5">
                  {topic.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="w-24 h-1.5 rounded-full bg-muted dark:bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    isLevelCleared
                      ? "bg-emerald-500"
                      : "bg-linear-to-r from-orange-500 to-amber-400"
                  }`}
                />
              </div>
              <span className="text-xs font-bold tabular-nums text-muted-foreground">
                {solvedCount}/{totalCount}
              </span>
            </div>

            <span className="sm:hidden text-xs font-bold tabular-nums text-muted-foreground">
              {solvedCount}/{totalCount}
            </span>

            <ChevronDown
              className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Sub-Levels Diamond Branching Flowchart */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col items-center">
              {isLoading ? (
                <div className="flex flex-col items-center gap-6 py-4">
                  <div className="w-64 h-14 rounded-2xl bg-muted/60 dark:bg-white/[0.05] animate-pulse border border-border/50" />
                  <div className="flex gap-6">
                    <div className="w-56 h-14 rounded-2xl bg-muted/60 dark:bg-white/[0.05] animate-pulse border border-border/50" />
                    <div className="w-56 h-14 rounded-2xl bg-muted/60 dark:bg-white/[0.05] animate-pulse border border-border/50" />
                  </div>
                  <div className="w-64 h-14 rounded-2xl bg-muted/60 dark:bg-white/[0.05] animate-pulse border border-border/50" />
                </div>
              ) : flowRows.length === 0 ? (
                <div className="py-8 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-border dark:border-white/15 text-xs text-muted-foreground">
                    <Sparkles className="w-3.5 h-3.5" />
                    No stages match the active filter in this level.
                  </div>
                </div>
              ) : (
                <div className="w-full max-w-[660px] flex flex-col items-center">
                  {flowRows.map((row, rowIdx) => {
                    const nextRow = flowRows[rowIdx + 1];
                    const isPairRow = row.length === 2;

                    return (
                      <div
                        key={row.map((n) => n.problem.id).join("-")}
                        className="w-full flex flex-col items-center"
                      >
                        {/* Flowchart Row: 1 centered node OR 2 side-by-side nodes */}
                        <div
                          className={
                            isPairRow
                              ? "w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 justify-items-center"
                              : "w-full flex justify-center"
                          }
                        >
                          {row.map((node, colIdx) => (
                            <SubLevelNode
                              key={node.problem.id}
                              problem={node.problem}
                              stageLabel={node.stageLabel}
                              isCurrent={node.problem.id === activeProblemId}
                              delay={Math.min((rowIdx * 2 + colIdx) * 0.03, 0.25)}
                            />
                          ))}
                        </div>

                        {/* Branch / Merge / Chest Connector */}
                        {nextRow ? (
                          <FlowConnector
                            fromRow={row}
                            toRow={nextRow}
                            activeProblemId={activeProblemId}
                          />
                        ) : (
                          <FlowConnector
                            fromRow={row}
                            toRow={null}
                            activeProblemId={activeProblemId}
                            isChestLit={isLevelCleared}
                          />
                        )}
                      </div>
                    );
                  })}

                  {/* End-of-Level Milestone Treasure Chest */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ type: "spring", stiffness: 220, damping: 20 }}
                    className={`relative flex items-center gap-3 px-4 py-2.5 rounded-2xl border transition-all ${
                      isLevelCleared
                        ? "bg-linear-to-r from-amber-500/20 via-orange-500/15 to-amber-500/10 border-amber-400/50 shadow-[0_0_25px_rgba(245,158,11,0.2)]"
                        : "bg-card/60 dark:bg-white/[0.03] border-dashed border-border dark:border-white/15 opacity-85"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isLevelCleared
                          ? "bg-amber-500 text-white shadow-md shadow-amber-500/30"
                          : "bg-muted dark:bg-white/10 text-muted-foreground"
                      }`}
                    >
                      {isLevelCleared ? (
                        <Gift className="w-4 h-4" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </div>
                    <div className="text-left">
                      <p
                        className={`text-xs font-bold ${
                          isLevelCleared
                            ? "text-amber-600 dark:text-amber-300"
                            : "text-muted-foreground"
                        }`}
                      >
                        {isLevelCleared
                          ? `Level ${levelNumber} Mastery Unlocked!`
                          : `Level ${levelNumber} Chest`}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {isLevelCleared
                          ? `${totalTopicXp} XP earned across ${totalCount} stages`
                          : `Complete ${totalCount - solvedCount} more stage${
                              totalCount - solvedCount === 1 ? "" : "s"
                            } to unlock`}
                      </p>
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function SubLevelNode({
  problem,
  stageLabel,
  isCurrent,
  delay,
}: {
  problem: IProblemList;
  stageLabel: string;
  isCurrent: boolean;
  delay: number;
}) {
  const isSolved = problem.solved;
  const xp = getXP(problem.difficulty);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 22,
        delay,
      }}
      className="relative w-full max-w-[290px]"
    >
      {/* Pulsing Double Halo for Current Active Stage */}
      {isCurrent && (
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.04, 1],
            opacity: [0.55, 0.9, 0.55],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -inset-1.5 rounded-[20px] border-2 border-orange-500/45 bg-orange-500/5 pointer-events-none"
        />
      )}

      <Link
        to={`/problem/${problem.id}`}
        className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-2xl border transition-all duration-200 w-full shadow-md hover:-translate-y-0.5 hover:shadow-xl ${
          isCurrent
            ? "bg-linear-to-r from-orange-500/18 via-orange-500/10 to-card dark:to-[#1d1918] border-orange-500/60 shadow-orange-500/15"
            : isSolved
              ? "bg-card/95 dark:bg-[#17211c] border-emerald-500/40 hover:border-emerald-500/65 shadow-emerald-500/10"
              : "bg-card/90 dark:bg-[#1c1c20] border-border dark:border-white/12 hover:border-orange-500/40"
        }`}
      >
        <div
          className={`relative w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-bold text-xs transition-transform group-hover:scale-110 ${
            isCurrent
              ? "bg-orange-500 text-white shadow-[0_0_16px_rgba(249,115,22,0.55)]"
              : isSolved
                ? "bg-emerald-500 text-white shadow-[0_0_14px_rgba(16,185,129,0.45)]"
                : "bg-muted dark:bg-white/10 text-muted-foreground group-hover:text-foreground"
          }`}
        >
          {isSolved ? (
            <Check className="w-4 h-4 stroke-[3]" />
          ) : isCurrent ? (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          ) : (
            <span className="tabular-nums">{stageLabel}</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <span
            className={`block text-sm font-semibold truncate ${
              isCurrent
                ? "text-orange-600 dark:text-orange-300"
                : isSolved
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-foreground"
            }`}
          >
            {problem.title}
          </span>

          <div className="flex items-center gap-2 mt-0.5">
            <span
              className={`text-[10px] font-bold px-1.5 py-0.2 rounded border uppercase tracking-wider ${getDifficultyBadgeStyle(
                problem.difficulty,
              )}`}
            >
              {problem.difficulty}
            </span>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-muted-foreground tabular-nums">
              <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
              {xp} XP
            </span>
            {isCurrent && (
              <span className="ml-auto text-[10px] font-black uppercase tracking-widest text-orange-500 animate-pulse">
                Play
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

interface BranchCurve {
  d: string;
  isSolvedPath: boolean;
  isCurrentPath: boolean;
}

function FlowConnector({
  fromRow,
  toRow,
  activeProblemId,
  isChestLit = false,
}: {
  fromRow: FlowRow;
  toRow: FlowRow | null;
  activeProblemId?: string;
  isChestLit?: boolean;
}) {
  // Desktop viewBox: 600 wide x 52 tall
  // Single node center = 300; Left pair center = 144; Right pair center = 456
  const LEFT_X = 144;
  const CENTER_X = 300;
  const RIGHT_X = 456;
  const H = 52;
  const MID_Y = H / 2;

  const curves: BranchCurve[] = [];

  if (fromRow.length === 1 && toRow && toRow.length === 2) {
    // Split: A -> (B, C)
    const srcSolved = fromRow[0].problem.solved;
    curves.push({
      d: `M ${CENTER_X} 0 C ${CENTER_X} ${MID_Y}, ${LEFT_X} ${MID_Y}, ${LEFT_X} ${H}`,
      isSolvedPath: srcSolved && toRow[0].problem.solved,
      isCurrentPath: toRow[0].problem.id === activeProblemId,
    });
    curves.push({
      d: `M ${CENTER_X} 0 C ${CENTER_X} ${MID_Y}, ${RIGHT_X} ${MID_Y}, ${RIGHT_X} ${H}`,
      isSolvedPath: srcSolved && toRow[1].problem.solved,
      isCurrentPath: toRow[1].problem.id === activeProblemId,
    });
  } else if (fromRow.length === 2 && (!toRow || toRow.length === 1)) {
    // Merge: (B, C) -> D (or Chest)
    const targetIsActive = toRow ? toRow[0].problem.id === activeProblemId : false;
    const targetSolved = toRow ? toRow[0].problem.solved : isChestLit;

    curves.push({
      d: `M ${LEFT_X} 0 C ${LEFT_X} ${MID_Y}, ${CENTER_X} ${MID_Y}, ${CENTER_X} ${H}`,
      isSolvedPath: fromRow[0].problem.solved && targetSolved,
      isCurrentPath: fromRow[0].problem.solved && targetIsActive,
    });
    curves.push({
      d: `M ${RIGHT_X} 0 C ${RIGHT_X} ${MID_Y}, ${CENTER_X} ${MID_Y}, ${CENTER_X} ${H}`,
      isSolvedPath: fromRow[1].problem.solved && targetSolved,
      isCurrentPath: fromRow[1].problem.solved && targetIsActive,
    });
  } else {
    // Direct 1 -> 1 (or 1 -> Chest)
    const targetIsActive = toRow ? toRow[0].problem.id === activeProblemId : false;
    const targetSolved = toRow ? toRow[0].problem.solved : isChestLit;
    curves.push({
      d: `M ${CENTER_X} 0 L ${CENTER_X} ${H}`,
      isSolvedPath: fromRow[0].problem.solved && targetSolved,
      isCurrentPath: targetIsActive,
    });
  }

  const anyLit = curves.some((c) => c.isSolvedPath);
  const anyCurrent = curves.some((c) => c.isCurrentPath);

  return (
    <>
      {/* Mobile vertical dashed connector */}
      <div className="sm:hidden flex justify-center w-full h-6 pointer-events-none select-none">
        <div
          className={`w-0.5 h-full border-l-2 border-dashed ${
            anyCurrent
              ? "border-orange-500"
              : anyLit
                ? "border-emerald-500/75"
                : "border-border dark:border-white/15"
          }`}
        />
      </div>

      {/* Desktop branching/merging SVG flowchart connector */}
      <div className="hidden sm:block w-full h-[52px] pointer-events-none select-none">
        <svg
          viewBox={`0 0 600 ${H}`}
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
          fill="none"
        >
          {curves.map((curve, idx) => {
            const active = curve.isCurrentPath || curve.isSolvedPath;
            return (
              <motion.path
                key={idx}
                d={curve.d}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="6 6"
                className={
                  curve.isCurrentPath
                    ? "stroke-orange-500"
                    : curve.isSolvedPath
                      ? "stroke-emerald-500/80"
                      : "stroke-border dark:stroke-white/15"
                }
                animate={
                  active ? { strokeDashoffset: [0, -24] } : undefined
                }
                transition={
                  active
                    ? { duration: 1.4, repeat: Infinity, ease: "linear" }
                    : undefined
                }
              />
            );
          })}
        </svg>
      </div>
    </>
  );
}
