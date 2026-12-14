import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Play,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";

import { useGetAllTopics } from "@/hooks/useGetAllTopics";
import { useUpdatePreferredLanguage } from "@/hooks/useUpdatePreferredLanguage";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import { getProblemByTopicId } from "@/apis/problemsApi";
import { isAuthenticated } from "@/utils/isAuthenticated";
import LanguagePickerModal from "@/features/profile/LanguagePickerModal";
import ProblemPageSkeleton from "@/fallback/ProblemPageSkeleton";
import QuestMapLevel from "@/features/problem/QuestMapLevel";
import type { ITopic } from "@/types/topics";
import type { IProblemList } from "@/types/problems";

function getTopicOrderPriority(name: string): number {
  const lower = name.toLowerCase();
  if (lower.includes("input")) return 1;
  if (lower.includes("operator")) return 2;
  if (lower.includes("condition")) return 3;
  if (lower.includes("loop")) return 4;
  if (lower.includes("pattern")) return 5;
  if (lower.includes("function")) return 6;
  if (lower.includes("array")) return 7;
  if (lower.includes("string")) return 8;
  if (lower.includes("math")) return 9;
  return 100;
}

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
  const { data: profileData } = useGetHeaderProfile();
  const { mutate: updateLang } = useUpdatePreferredLanguage();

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

  const topicList: ITopic[] = useMemo(() => {
    if (!Array.isArray(topics)) return [];
    return [...topics].sort(
      (a, b) =>
        getTopicOrderPriority(a.name) - getTopicOrderPriority(b.name),
    );
  }, [topics]);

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

  // Overall Progress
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

  const overallPercent =
    totalProblems > 0
      ? Math.min(100, Math.round((totalSolved / totalProblems) * 100))
      : 0;

  const { activeLevelId, activeProblem } = findActiveQuest(
    topicList,
    problemsByTopic,
  );

  const token = localStorage.getItem("token");
  const user = token ? (profileData?.data ?? profileData) : null;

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

      {/* Clean Two-Zone Language Mastery Header */}
      <div className="shrink-0 border-b border-(--border-primary) dark:border-white/10 bg-(--bg-secondary)/95 backdrop-blur-md z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-5 space-y-4">
          {/* Top Row: Title & Subtitle on Left, Progress & Primary CTA on Right */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-orange-500/12 border border-orange-500/25 flex items-center justify-center text-orange-500 shrink-0">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight leading-tight">
                    Language Mastery
                  </h1>
                  {user && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/12 border border-amber-500/25 text-amber-600 dark:text-amber-300 tabular-nums">
                      <Zap className="w-3 h-3 fill-current" />
                      {(user.points ?? 0).toLocaleString()} XP
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                  Progress sequentially through each topic — solve a stage to
                  unlock the next challenge.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {/* Overall Completion Pill */}
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-card/80 dark:bg-white/[0.04] border border-border dark:border-white/10">
                <span className="text-xs font-bold tabular-nums text-foreground">
                  {totalSolved}/{totalProblems}
                </span>
                <span className="text-[11px] font-medium text-muted-foreground">
                  Solved ({overallPercent}%)
                </span>
              </div>

              {activeProblem ? (
                <Link
                  to={`/problem/${activeProblem.id}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-linear-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20 hover:opacity-95 transition-opacity max-w-[240px]"
                >
                  <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span className="truncate">
                    Continue: {activeProblem.title}
                  </span>
                </Link>
              ) : totalProblems > 0 && totalSolved >= totalProblems ? (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                  <Trophy className="w-3.5 h-3.5" />
                  All Levels Cleared!
                </span>
              ) : null}
            </div>
          </div>

          {/* Slim Level Stepper Track */}
          {topicList.length > 0 && (
            <div className="flex items-center gap-3 pt-1 overflow-x-auto scrollbar-hide">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground shrink-0">
                Levels
              </span>
              <div className="flex items-center flex-1 min-w-max">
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
                    <div
                      key={topic.id}
                      className="flex items-center flex-1 last:flex-none"
                    >
                      <button
                        type="button"
                        onClick={() => scrollToLevel(String(topic.id))}
                        title={`Level ${idx + 1}: ${topic.name} (${solved}/${total})`}
                        className={`relative w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black transition-all hover:scale-115 cursor-pointer shrink-0 ${
                          isCleared
                            ? "bg-emerald-500 text-white shadow-xs shadow-emerald-500/40"
                            : isActive
                              ? "bg-orange-500 text-white ring-3 ring-orange-500/25 shadow-xs shadow-orange-500/40"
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
                          className={`h-[2px] flex-1 min-w-4 mx-1 rounded-full ${
                            isCleared
                              ? "bg-emerald-500/60"
                              : "bg-border dark:bg-white/12"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Levels & Flowchart Canvas */}
      <div
        className="flex-1 min-h-0 overflow-y-auto relative"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(128, 128, 128, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        {topicList.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center">
            <Sparkles className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-sm font-medium text-muted-foreground">
              No levels available yet.
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-3 pb-16"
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
                />
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
