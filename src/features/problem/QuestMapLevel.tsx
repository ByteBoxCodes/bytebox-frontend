import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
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
}

interface FlowNode {
  problem: IProblemList;
  stageLabel: string;
  isUnlocked: boolean;
  isLevelNext: boolean;
  previousTitle?: string;
}

type SlotContent =
  | { kind: "nodes"; nodes: FlowNode[] }
  | { kind: "chest" };

interface SerpentineRow {
  direction: "ltr" | "rtl";
  /** Indexed by visual column 0 (left), 1 (center), 2 (right) */
  columns: [SlotContent | null, SlotContent | null, SlotContent | null];
  /** Column index where this row ends (0, 1, or 2) */
  endCol: 0 | 1 | 2;
}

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
 * Enforces sequential per-level unlocking and packs problems into a Z-shape
 * serpentine flowchart (3 slots per row, LTR then RTL) with occasional branches.
 */
function buildSerpentineRows(
  problems: IProblemList[],
  levelNumber: number,
): { rows: SerpentineRow[]; nodes: FlowNode[] } {
  if (problems.length === 0) return { rows: [], nodes: [] };

  let allPrevSolved = true;
  let assignedNext = false;

  const flowNodes: FlowNode[] = problems.map((problem, idx) => {
    const isUnlocked = idx === 0 || allPrevSolved || problem.solved;
    const isLevelNext = !problem.solved && isUnlocked && !assignedNext;
    if (isLevelNext) {
      assignedNext = true;
    }
    if (!problem.solved) {
      allPrevSolved = false;
    }

    return {
      problem,
      stageLabel: `${levelNumber}.${idx + 1}`,
      isUnlocked,
      isLevelNext,
      previousTitle: idx > 0 ? problems[idx - 1].title : undefined,
    };
  });

  const slots: SlotContent[] = [];
  let i = 0;
  const branchOffset = (levelNumber % 2) + 1;

  while (i < flowNodes.length) {
    const slotPosInRow = slots.length % 3;
    const isMiddleSlot = slotPosInRow === 1;
    const hasEnoughAfter = i + 2 < flowNodes.length;
    const shouldBranch =
      isMiddleSlot &&
      hasEnoughAfter &&
      (slots.length + branchOffset) % 3 === 1;

    if (shouldBranch) {
      slots.push({
        kind: "nodes",
        nodes: [flowNodes[i], flowNodes[i + 1]],
      });
      i += 2;
    } else {
      slots.push({
        kind: "nodes",
        nodes: [flowNodes[i]],
      });
      i += 1;
    }
  }

  slots.push({ kind: "chest" });

  const rows: SerpentineRow[] = [];
  for (let r = 0; r < slots.length; r += 3) {
    const rowIdx = rows.length;
    const direction: "ltr" | "rtl" = rowIdx % 2 === 0 ? "ltr" : "rtl";
    const chunk = slots.slice(r, r + 3);
    const columns: [SlotContent | null, SlotContent | null, SlotContent | null] =
      [null, null, null];

    let endCol: 0 | 1 | 2 = direction === "ltr" ? 0 : 2;
    chunk.forEach((slot, idx) => {
      const col = (direction === "ltr" ? idx : 2 - idx) as 0 | 1 | 2;
      columns[col] = slot;
      endCol = col;
    });

    rows.push({ direction, columns, endCol });
  }

  return { rows, nodes: flowNodes };
}

function isSlotSolved(slot: SlotContent | null, isLevelCleared: boolean) {
  if (!slot) return false;
  if (slot.kind === "chest") return isLevelCleared;
  return slot.nodes.every((n) => n.problem.solved);
}

function slotHasActive(slot: SlotContent | null, activeProblemId?: string) {
  if (!slot || slot.kind !== "nodes") return false;
  return slot.nodes.some(
    (n) => n.isLevelNext || (activeProblemId && n.problem.id === activeProblemId),
  );
}

export default function QuestMapLevel({
  topic,
  levelNumber,
  problems,
  isLoading,
  isActiveLevel,
  activeProblemId,
}: QuestMapLevelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const sortedProblems = [...problems].sort(
    (a, b) => (a.orderIndex || 0) - (b.orderIndex || 0),
  );

  const { rows: serpentineRows, nodes: mobileNodes } = buildSerpentineRows(
    sortedProblems,
    levelNumber,
  );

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
    <section
      id={`quest-level-${topic.id}`}
      className="relative scroll-mt-4 rounded-2xl border border-(--border-primary) dark:border-white/10 bg-card/85 dark:bg-[#151518]/90 backdrop-blur-sm overflow-hidden shadow-sm transition-colors"
    >
      {/* Level Chapter Header */}
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer group hover:bg-muted/35 dark:hover:bg-white/[0.025] transition-colors"
      >
        <div className="flex items-center gap-3.5 min-w-0">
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
              <p className="text-xs text-muted-foreground truncate max-w-xl mt-0.5 leading-relaxed">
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
            <span className="text-xs font-bold tabular-nums text-muted-foreground min-w-[38px] text-right">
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

      {/* Z-Shape Serpentine Flowchart */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-(--border-primary) dark:border-white/10 bg-(--bg-secondary)/60 dark:bg-black/20"
          >
            <div className="px-4 sm:px-6 py-7">
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-14 rounded-2xl bg-muted/60 dark:bg-white/[0.05] animate-pulse border border-border/50"
                    />
                  ))}
                </div>
              ) : sortedProblems.length === 0 ? (
                <div className="py-6 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-border dark:border-white/15 text-xs text-muted-foreground">
                    <Sparkles className="w-3.5 h-3.5" />
                    No stages available in this level yet.
                  </div>
                </div>
              ) : (
                <>
                  {/* Desktop / Tablet: 3-Column Z-Shape Serpentine Flowchart */}
                  <div className="hidden md:flex flex-col">
                    {serpentineRows.map((row, rowIdx) => {
                      const nextRow = serpentineRows[rowIdx + 1];
                      const [col0, col1, col2] = row.columns;

                      return (
                        <div key={rowIdx} className="flex flex-col">
                          <div className="grid grid-cols-[1fr_44px_1fr_44px_1fr] items-center">
                            <SlotCell
                              slot={col0}
                              activeProblemId={activeProblemId}
                              isLevelCleared={isLevelCleared}
                              levelNumber={levelNumber}
                              totalCount={totalCount}
                              solvedCount={solvedCount}
                              totalTopicXp={totalTopicXp}
                            />

                            <HorizontalConnector
                              leftSlot={col0}
                              rightSlot={col1}
                              direction={row.direction}
                              activeProblemId={activeProblemId}
                              isLevelCleared={isLevelCleared}
                            />

                            <SlotCell
                              slot={col1}
                              activeProblemId={activeProblemId}
                              isLevelCleared={isLevelCleared}
                              levelNumber={levelNumber}
                              totalCount={totalCount}
                              solvedCount={solvedCount}
                              totalTopicXp={totalTopicXp}
                            />

                            <HorizontalConnector
                              leftSlot={col1}
                              rightSlot={col2}
                              direction={row.direction}
                              activeProblemId={activeProblemId}
                              isLevelCleared={isLevelCleared}
                            />

                            <SlotCell
                              slot={col2}
                              activeProblemId={activeProblemId}
                              isLevelCleared={isLevelCleared}
                              levelNumber={levelNumber}
                              totalCount={totalCount}
                              solvedCount={solvedCount}
                              totalTopicXp={totalTopicXp}
                            />
                          </div>

                          {nextRow && (
                            <div className="grid grid-cols-[1fr_44px_1fr_44px_1fr] h-11">
                              <div className="flex justify-center">
                                {row.endCol === 0 && (
                                  <VerticalTurnConnector
                                    fromSlot={col0}
                                    toSlot={nextRow.columns[0]}
                                    activeProblemId={activeProblemId}
                                    isLevelCleared={isLevelCleared}
                                  />
                                )}
                              </div>
                              <div />
                              <div />
                              <div />
                              <div className="flex justify-center">
                                {row.endCol === 2 && (
                                  <VerticalTurnConnector
                                    fromSlot={col2}
                                    toSlot={nextRow.columns[2]}
                                    activeProblemId={activeProblemId}
                                    isLevelCleared={isLevelCleared}
                                  />
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Mobile: Compact Vertical Flow */}
                  <div className="md:hidden flex flex-col items-center">
                    {mobileNodes.map((node, idx) => (
                      <div
                        key={node.problem.id}
                        className="w-full flex flex-col items-center"
                      >
                        <SubLevelNode
                          node={node}
                          isGlobalActive={node.problem.id === activeProblemId}
                          delay={Math.min(idx * 0.03, 0.2)}
                        />
                        <div className="h-5 border-l-2 border-dashed border-border dark:border-white/15" />
                      </div>
                    ))}
                    <ChestNode
                      isLevelCleared={isLevelCleared}
                      levelNumber={levelNumber}
                      totalCount={totalCount}
                      solvedCount={solvedCount}
                      totalTopicXp={totalTopicXp}
                    />
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function SlotCell({
  slot,
  activeProblemId,
  isLevelCleared,
  levelNumber,
  totalCount,
  solvedCount,
  totalTopicXp,
}: {
  slot: SlotContent | null;
  activeProblemId?: string;
  isLevelCleared: boolean;
  levelNumber: number;
  totalCount: number;
  solvedCount: number;
  totalTopicXp: number;
}) {
  if (!slot) return <div />;

  if (slot.kind === "chest") {
    return (
      <div className="flex justify-center">
        <ChestNode
          isLevelCleared={isLevelCleared}
          levelNumber={levelNumber}
          totalCount={totalCount}
          solvedCount={solvedCount}
          totalTopicXp={totalTopicXp}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5 items-center">
      {slot.nodes.map((node, i) => (
        <SubLevelNode
          key={node.problem.id}
          node={node}
          isGlobalActive={node.problem.id === activeProblemId}
          delay={i * 0.04}
        />
      ))}
    </div>
  );
}

function SubLevelNode({
  node,
  isGlobalActive,
  delay,
}: {
  node: FlowNode;
  isGlobalActive: boolean;
  delay: number;
}) {
  const { problem, stageLabel, isUnlocked, isLevelNext, previousTitle } = node;
  const isSolved = problem.solved;
  const xp = getXP(problem.difficulty);

  const cardClasses = `group relative flex items-center gap-2.5 px-3 py-2 rounded-2xl border transition-all duration-200 w-full shadow-sm ${
    !isUnlocked
      ? "bg-muted/35 dark:bg-white/[0.02] border-border/60 dark:border-white/10 opacity-60 cursor-not-allowed"
      : isLevelNext
        ? "bg-linear-to-r from-orange-500/18 via-orange-500/10 to-card dark:to-[#1d1918] border-orange-500/60 shadow-orange-500/15 hover:-translate-y-0.5 hover:shadow-lg"
        : isSolved
          ? "bg-card/95 dark:bg-[#17211c] border-emerald-500/40 hover:border-emerald-500/65 shadow-emerald-500/10 hover:-translate-y-0.5 hover:shadow-lg"
          : "bg-card/90 dark:bg-[#1c1c20] border-border dark:border-white/12 hover:border-orange-500/40 hover:-translate-y-0.5 hover:shadow-lg"
  }`;

  const innerContent = (
    <>
      <div
        className={`relative w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-[11px] transition-transform ${
          !isUnlocked
            ? "bg-muted dark:bg-white/10 text-muted-foreground"
            : isLevelNext
              ? "bg-orange-500 text-white shadow-[0_0_14px_rgba(249,115,22,0.55)] group-hover:scale-110"
              : isSolved
                ? "bg-emerald-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.45)] group-hover:scale-110"
                : "bg-muted dark:bg-white/10 text-muted-foreground group-hover:text-foreground group-hover:scale-110"
        }`}
      >
        {!isUnlocked ? (
          <Lock className="w-3.5 h-3.5" />
        ) : isSolved ? (
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        ) : isLevelNext ? (
          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
        ) : (
          <span className="tabular-nums">{stageLabel}</span>
        )}
      </div>

      <div className="flex-1 min-w-0 text-left">
        <span
          className={`block text-xs sm:text-[13px] font-semibold truncate ${
            !isUnlocked
              ? "text-muted-foreground"
              : isLevelNext
                ? "text-orange-600 dark:text-orange-300"
                : isSolved
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-foreground"
          }`}
        >
          {problem.title}
        </span>

        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className={`text-[9px] font-bold px-1.5 py-0.2 rounded border uppercase tracking-wider ${getDifficultyBadgeStyle(
              problem.difficulty,
            )}`}
          >
            {problem.difficulty}
          </span>
          <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-muted-foreground tabular-nums">
            <Zap className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
            {xp} XP
          </span>
          {!isUnlocked ? (
            <span className="ml-auto text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
              Locked
            </span>
          ) : isLevelNext ? (
            <span className="ml-auto text-[9px] font-black uppercase tracking-widest text-orange-500 animate-pulse">
              Play
            </span>
          ) : null}
        </div>
      </div>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 22,
        delay,
      }}
      className="relative w-full"
    >
      {isGlobalActive && isUnlocked && (
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.03, 1],
            opacity: [0.55, 0.9, 0.55],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -inset-1 rounded-[18px] border-2 border-orange-500/50 bg-orange-500/5 pointer-events-none"
        />
      )}

      {isUnlocked ? (
        <Link to={`/problem/${problem.id}`} className={cardClasses}>
          {innerContent}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() =>
            toast.info(
              previousTitle
                ? `Solve "${previousTitle}" first to unlock "${problem.title}".`
                : `Solve the previous stage first to unlock "${problem.title}".`,
            )
          }
          className={cardClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}

function ChestNode({
  isLevelCleared,
  levelNumber,
  totalCount,
  solvedCount,
  totalTopicXp,
}: {
  isLevelCleared: boolean;
  levelNumber: number;
  totalCount: number;
  solvedCount: number;
  totalTopicXp: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl border transition-all ${
        isLevelCleared
          ? "bg-linear-to-r from-amber-500/20 via-orange-500/15 to-amber-500/10 border-amber-400/50 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
          : "bg-card/60 dark:bg-white/[0.03] border-dashed border-border dark:border-white/15 opacity-85"
      }`}
    >
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
          isLevelCleared
            ? "bg-amber-500 text-white shadow-md shadow-amber-500/30"
            : "bg-muted dark:bg-white/10 text-muted-foreground"
        }`}
      >
        {isLevelCleared ? (
          <Gift className="w-4 h-4" />
        ) : (
          <Lock className="w-3.5 h-3.5" />
        )}
      </div>
      <div className="min-w-0 text-left">
        <p
          className={`text-xs font-bold truncate ${
            isLevelCleared
              ? "text-amber-600 dark:text-amber-300"
              : "text-muted-foreground"
          }`}
        >
          {isLevelCleared
            ? `Level ${levelNumber} Cleared!`
            : `Level ${levelNumber} Chest`}
        </p>
        <p className="text-[10px] text-muted-foreground truncate">
          {isLevelCleared
            ? `${totalTopicXp} XP earned`
            : `${totalCount - solvedCount} stage${
                totalCount - solvedCount === 1 ? "" : "s"
              } left`}
        </p>
      </div>
    </motion.div>
  );
}

function HorizontalConnector({
  leftSlot,
  rightSlot,
  direction,
  activeProblemId,
  isLevelCleared,
}: {
  leftSlot: SlotContent | null;
  rightSlot: SlotContent | null;
  direction: "ltr" | "rtl";
  activeProblemId?: string;
  isLevelCleared: boolean;
}) {
  if (!leftSlot || !rightSlot) return <div />;

  const srcSlot = direction === "ltr" ? leftSlot : rightSlot;
  const dstSlot = direction === "ltr" ? rightSlot : leftSlot;

  const isSplit =
    srcSlot.kind === "nodes" &&
    srcSlot.nodes.length === 1 &&
    dstSlot.kind === "nodes" &&
    dstSlot.nodes.length === 2;
  const isMerge =
    srcSlot.kind === "nodes" &&
    srcSlot.nodes.length === 2 &&
    (dstSlot.kind === "chest" ||
      (dstSlot.kind === "nodes" && dstSlot.nodes.length === 1));

  const srcSolved = isSlotSolved(srcSlot, isLevelCleared);
  const dstActive = slotHasActive(dstSlot, activeProblemId);
  const dstSolved = isSlotSolved(dstSlot, isLevelCleared);
  const isLit = srcSolved && dstSolved;

  const paths: string[] = [];
  if (isSplit) {
    if (direction === "ltr") {
      paths.push("M 0 44 C 22 44, 22 18, 44 18");
      paths.push("M 0 44 C 22 44, 22 70, 44 70");
    } else {
      paths.push("M 44 44 C 22 44, 22 18, 0 18");
      paths.push("M 44 44 C 22 44, 22 70, 0 70");
    }
  } else if (isMerge) {
    if (direction === "ltr") {
      paths.push("M 0 18 C 22 18, 22 44, 44 44");
      paths.push("M 0 70 C 22 70, 22 44, 44 44");
    } else {
      paths.push("M 44 18 C 22 18, 22 44, 0 44");
      paths.push("M 44 70 C 22 70, 22 44, 0 44");
    }
  } else {
    paths.push(direction === "ltr" ? "M 0 44 L 44 44" : "M 44 44 L 0 44");
  }

  return (
    <div className="w-full h-[88px] flex items-center pointer-events-none select-none">
      <svg
        viewBox="0 0 44 88"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
        fill="none"
      >
        {paths.map((d, idx) => (
          <motion.path
            key={idx}
            d={d}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="5 5"
            className={
              dstActive
                ? "stroke-orange-500"
                : isLit
                  ? "stroke-emerald-500/80"
                  : "stroke-border dark:stroke-white/20"
            }
            animate={
              dstActive || isLit ? { strokeDashoffset: [0, -20] } : undefined
            }
            transition={
              dstActive || isLit
                ? { duration: 1.3, repeat: Infinity, ease: "linear" }
                : undefined
            }
          />
        ))}
      </svg>
    </div>
  );
}

function VerticalTurnConnector({
  fromSlot,
  toSlot,
  activeProblemId,
  isLevelCleared,
}: {
  fromSlot: SlotContent | null;
  toSlot: SlotContent | null;
  activeProblemId?: string;
  isLevelCleared: boolean;
}) {
  const isLit =
    isSlotSolved(fromSlot, isLevelCleared) &&
    isSlotSolved(toSlot, isLevelCleared);
  const isCurrent = slotHasActive(toSlot, activeProblemId);

  return (
    <svg
      viewBox="0 0 12 44"
      className="w-3 h-11 overflow-visible pointer-events-none select-none"
      fill="none"
    >
      <motion.path
        d="M 6 0 L 6 44"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="5 5"
        className={
          isCurrent
            ? "stroke-orange-500"
            : isLit
              ? "stroke-emerald-500/80"
              : "stroke-border dark:stroke-white/20"
        }
        animate={isCurrent || isLit ? { strokeDashoffset: [0, -20] } : undefined}
        transition={
          isCurrent || isLit
            ? { duration: 1.3, repeat: Infinity, ease: "linear" }
            : undefined
        }
      />
    </svg>
  );
}
