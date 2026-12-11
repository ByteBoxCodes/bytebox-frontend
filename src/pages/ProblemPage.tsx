import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Check,
  Gamepad2,
  Play,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";

import { useGetAllTopics } from "@/hooks/useGetAllTopics";
import { useUpdatePreferredLanguage } from "@/hooks/useUpdatePreferredLanguage";
import { useProfile } from "@/hooks/useProfile";
import { getProblemByTopicId } from "@/apis/problemsApi";
import { isAuthenticated } from "@/utils/isAuthenticated";
import { getLevelInfo } from "@/utils/levelUtils";
import LanguagePickerModal from "@/features/profile/LanguagePickerModal";
import ProblemPageSkeleton from "@/fallback/ProblemPageSkeleton";
import QuestMapLevel from "@/features/problem/QuestMapLevel";
import type { ITopic } from "@/types/topics";
import type { Difficulty, IProblemList } from "@/types/problems";

function findActiveQuest(
  topicList: ITopic[],
  problemsByTopic: Map<string, { problems: IProblemList[]; isLoading: boolean }>,
): { activeLevelId: string; activeProblem?: IProblemList } {
  for (const topic of topicList) {
    const entry = problemsByTopic.get(String(topic.id));
    const sorted = [...(entry?.problems ?? [])].sort(
      (a, b) => (a.orderIndex || 0) - (b.orderIndex || 0),
    );
    const firstUnsolved = sorted.find((p) => !p.solved);
    if (firstUnsolved) {
      return {
        activeLevelId: String(topic.id),
        activeProblem: firstUnsolved,
      };
    }
    if (
      sorted.length === 0 &&
      (topic.solvedProblems || 0) < (topic.totalProblems || 0)
    ) {
      return {
        activeLevelId: String(topic.id),
        activeProblem: undefined,
      };
    }
  }
  return {
    activeLevelId: topicList[0]?.id ? String(topicList[0].id) : "",
    activeProblem: undefined,
  };
}

export default function ProblemPage() {
  const { data: topics, isLoading: isTopicsLoading } = useGetAllTopics();
  const { data: userProfile } = useProfile();
  const { mutate: updateLang } = useUpdatePreferredLanguage();

  const [difficultyFilter, setDifficultyFilter] = useState<"ALL" | Difficulty>(
    "ALL",
  );
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "SOLVED" | "UNSOLVED"
  >("ALL");

  const [showLangModal, setShowLangModal] = useState(() => {
    const isAuth = isAuthenticated();
    const lang = localStorage.getItem("preferredLanguage");
    const alreadyPrompted = localStorage.getItem("bytebox_lang_prompt_shown");
    if (isAuth && !lang && !alreadyPrompted) {
      localStorage.setItem("bytebox_lang_prompt_shown", "true");
      return true;
    }
    return false;
  });

  const handleLangModalClose = () => {
    setShowLangModal(false);
    if (!localStorage.getItem("preferredLanguage")) {
      localStorage.setItem("preferredLanguage", "cpp");
      updateLang("cpp");
    }
  };

  const topicList: ITopic[] = useMemo(
    () => (Array.isArray(topics) ? topics : []),
    [topics],
  );

  // Fetch problems for each topic level in parallel (shares React Query cache)
  const problemQueries = useQueries({
    queries: topicList.map((topic) => ({
      queryKey: ["problems", String(topic.id)],
      queryFn: () => getProblemByTopicId(String(topic.id)),
      enabled: Boolean(topic.id),
      staleTime: 60_000,
    })),
  });

  const problemsByTopic = useMemo(() => {
    const map = new Map<
      string,
      { problems: IProblemList[]; isLoading: boolean }
    >();
    topicList.forEach((topic, index) => {
      const query = problemQueries[index];
      map.set(String(topic.id), {
        problems: Array.isArray(query?.data) ? query.data : [],
        isLoading: Boolean(query?.isLoading),
      });
    });
    return map;
  }, [topicList, problemQueries]);

  // Overall Quest Progress
  const { totalSolved, totalProblems } = useMemo(() => {
    return topicList.reduce(
      (acc, topic) => {
        const entry = problemsByTopic.get(String(topic.id));
        const loaded = entry?.problems ?? [];
        const solved =
          loaded.length > 0
            ? loaded.filter((p) => p.solved).length
            : topic.solvedProblems || 0;
        const total = topic.totalProblems || loaded.length;
        return {
          totalSolved: acc.totalSolved + solved,
          totalProblems: acc.totalProblems + total,
        };
      },
      { totalSolved: 0, totalProblems: 0 },
    );
  }, [topicList, problemsByTopic]);

  // Determine the active level and the next unsolved sub-level ("Play" target)
  const { activeLevelId, activeProblem } = findActiveQuest(
    topicList,
    problemsByTopic,
  );

  const user = userProfile?.data;
  const levelInfo = user
    ? getLevelInfo(user.points ?? 0, user.level, user.levelXp)
    : null;

  const scrollToLevel = (topicId: string) => {
    document
      .getElementById(`quest-level-${topicId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (isTopicsLoading) {
    return <ProblemPageSkeleton />;
  }

  return (
    <div className="relative h-full min-h-0 flex flex-col overflow-hidden bg-(--bg-secondary) transition-colors duration-200">
      <LanguagePickerModal
        isOpen={showLangModal}
        onClose={handleLangModalClose}
      />

      {/* Top Quest HUD Bar */}
      <div className="shrink-0 border-b border-(--border-primary) dark:border-white/10 bg-(--bg-secondary)/95 backdrop-blur-md z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 space-y-3">
          {/* Row 1: Quest Title + Horizontal Level Nodes Track */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-500 shrink-0">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
                    Coding Quest
                  </h1>
                  {levelInfo && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/12 border border-amber-500/25 text-amber-600 dark:text-amber-300">
                      <Zap className="w-3 h-3 fill-current" />
                      Lvl {levelInfo.level}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Clear topic levels and conquer sub-level challenges
                </p>
              </div>
            </div>

            {/* Quest Progress Track (matching screenshot top-right node track) */}
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide py-1">
              <span className="text-xs font-bold tabular-nums text-foreground shrink-0">
                {totalSolved}/{totalProblems}
              </span>

              <div className="flex items-center">
                {topicList.map((topic, idx) => {
                  const entry = problemsByTopic.get(String(topic.id));
                  const loaded = entry?.problems ?? [];
                  const solved =
                    loaded.length > 0
                      ? loaded.filter((p) => p.solved).length
                      : topic.solvedProblems || 0;
                  const total = topic.totalProblems || loaded.length;
                  const isCleared = total > 0 && solved >= total;
                  const isActive = String(topic.id) === activeLevelId;

                  return (
                    <div key={topic.id} className="flex items-center">
                      <button
                        type="button"
                        onClick={() => scrollToLevel(String(topic.id))}
                        title={`Level ${idx + 1}: ${topic.name} (${solved}/${total})`}
                        className={`relative w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black transition-transform hover:scale-125 cursor-pointer ${
                          isCleared
                            ? "bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                            : isActive
                              ? "bg-orange-500 text-white ring-2 ring-orange-500/35 shadow-[0_0_10px_rgba(249,115,22,0.5)]"
                              : "bg-muted dark:bg-white/10 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isCleared ? (
                          <Check className="w-3 h-3 stroke-[3]" />
                        ) : (
                          idx + 1
                        )}
                      </button>
                      {idx < topicList.length - 1 && (
                        <div
                          className={`w-3 sm:w-4 h-0.5 ${
                            isCleared
                              ? "bg-emerald-500/70"
                              : "bg-border dark:bg-white/15"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Row 2: Filters + Continue Quest CTA */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["ALL", "EASY", "MEDIUM", "HARD"] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    difficultyFilter === diff
                      ? "bg-orange-500 text-white shadow-xs"
                      : "bg-muted/70 dark:bg-white/[0.05] text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {diff === "ALL"
                    ? "All Difficulties"
                    : diff.charAt(0) + diff.slice(1).toLowerCase()}
                </button>
              ))}

              <span className="w-px h-4 bg-border dark:bg-white/10 mx-1 hidden sm:inline-block" />

              {(["ALL", "SOLVED", "UNSOLVED"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    statusFilter === st
                      ? "bg-foreground text-background"
                      : "bg-muted/70 dark:bg-white/[0.05] text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {st === "ALL"
                    ? "All Status"
                    : st.charAt(0) + st.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            {activeProblem ? (
              <Link
                to={`/problem/${activeProblem.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-linear-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20 hover:opacity-95 transition-opacity"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Continue: {activeProblem.title}</span>
              </Link>
            ) : totalProblems > 0 && totalSolved >= totalProblems ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                <Trophy className="w-3.5 h-3.5" />
                All Quests Completed!
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Scrollable Checkered Game-Board Quest Map */}
      <div
        className="flex-1 min-h-0 overflow-y-auto relative"
        style={{
          backgroundImage:
            "conic-gradient(rgba(128, 128, 128, 0.045) 90deg, transparent 90deg 180deg, rgba(128, 128, 128, 0.045) 180deg 270deg, transparent 270deg)",
          backgroundSize: "48px 48px",
        }}
      >
        {topicList.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center">
            <Sparkles className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-sm font-medium text-muted-foreground">
              No quest levels available yet.
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="pb-16"
          >
            {topicList.map((topic, index) => {
              const entry = problemsByTopic.get(String(topic.id));
              return (
                <QuestMapLevel
                  key={topic.id}
                  topic={topic}
                  levelNumber={index + 1}
                  problems={entry?.problems ?? []}
                  isLoading={Boolean(entry?.isLoading)}
                  isActiveLevel={String(topic.id) === activeLevelId}
                  activeProblemId={activeProblem?.id}
                  difficultyFilter={difficultyFilter}
                  statusFilter={statusFilter}
                />
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
