import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Coins,
  Flame,
  Lock,
  Play,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { FaC, FaJava } from "react-icons/fa6";
import { SiCplusplus, SiPython } from "react-icons/si";
import StreakRestoreIcon from "@/features/rewards/components/StreakRestoreIcon";

const questNodes = [
  {
    level: "01",
    topic: "Input & Output",
    progress: "12/12",
    status: "cleared" as const,
  },
  {
    level: "02",
    topic: "Operators",
    progress: "10/10",
    status: "cleared" as const,
  },
  {
    level: "03",
    topic: "Conditionals",
    progress: "6/12",
    status: "active" as const,
  },
  {
    level: "04",
    topic: "Loops",
    progress: "0/15",
    status: "locked" as const,
  },
  {
    level: "05",
    topic: "Patterns",
    progress: "0/12",
    status: "locked" as const,
  },
  {
    level: "06",
    topic: "Arrays & Strings",
    progress: "0/22",
    status: "locked" as const,
  },
];

const testResults = [
  { label: "Sample Case #1", time: "11 ms" },
  { label: "Hidden Case #2", time: "14 ms" },
  { label: "Edge Case #3", time: "12 ms" },
];

const languages = [
  { name: "C", Icon: FaC },
  { name: "C++", Icon: SiCplusplus },
  { name: "Java", Icon: FaJava },
  { name: "Python", Icon: SiPython },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 sm:py-24 relative overflow-hidden w-full border-t border-(--border-primary)"
      style={{ background: "var(--bg-secondary)" }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--text-secondary) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.05,
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/25 bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Built for Mastery
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-(--text-primary) mb-4">
            Practice with structure,{" "}
            <span className="bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-amber-500">
              level up
            </span>{" "}
            faster
          </h2>
          <p className="text-sm sm:text-base text-(--text-tertiary) leading-relaxed">
            Follow a sequential Language Mastery path, test solutions in an
            isolated real-time judge, and stay consistent with daily streak
            milestones.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Main Card: Sequential Language Mastery */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-500 mb-2">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Language Mastery
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-(--text-primary)">
                  Sequential Topic Progression
                </h3>
                <p className="text-xs sm:text-sm text-(--text-tertiary) mt-1.5 max-w-md leading-relaxed">
                  Clear one challenge to unlock the next. Build real fluency
                  topic by topic without jumping blindly into random problems.
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {languages.map(({ name, Icon }) => (
                  <span
                    key={name}
                    title={name}
                    className="w-8 h-8 rounded-lg border border-(--border-primary) bg-(--bg-secondary) flex items-center justify-center text-(--text-secondary)"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                ))}
              </div>
            </div>

            {/* Quest Map Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {questNodes.map((node, idx) => (
                <motion.div
                  key={node.level}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.06 * idx, duration: 0.35 }}
                  whileHover={{ y: -2 }}
                  className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors ${
                    node.status === "cleared"
                      ? "border-emerald-500/30 bg-emerald-500/[0.06]"
                      : node.status === "active"
                        ? "border-orange-500/45 bg-orange-500/[0.08] shadow-sm shadow-orange-500/10"
                        : "border-(--border-primary) bg-(--bg-secondary)/60 opacity-75"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-black ${
                        node.status === "cleared"
                          ? "bg-emerald-500 text-white"
                          : node.status === "active"
                            ? "bg-orange-500 text-white"
                            : "bg-(--bg-primary) border border-(--border-primary) text-(--text-tertiary)"
                      }`}
                    >
                      {node.status === "cleared" ? (
                        <Check className="w-4 h-4" />
                      ) : node.status === "active" ? (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-(--text-tertiary)">
                        Level {node.level}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-(--text-primary) truncate">
                        {node.topic}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-(--text-secondary) shrink-0">
                    {node.progress}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-(--border-primary)">
              <span className="text-xs text-(--text-tertiary)">
                9 structured levels • Guided problem flow
              </span>
              <Link
                to="/problems"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-500 hover:text-orange-400 transition-colors"
              >
                Start Practicing <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column Stack */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Card 2: Sandboxed Real-Time Judge */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-6 flex flex-col justify-between gap-4 shadow-sm flex-1"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-500 mb-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Isolated Judge
                </div>
                <h3 className="text-lg font-bold text-(--text-primary)">
                  Instant Code Execution &amp; Verdicts
                </h3>
                <p className="text-xs text-(--text-tertiary) mt-1 leading-relaxed">
                  Run and submit in C, C++, Java, or Python with per-test-case
                  timings and instant XP + Byte Coin payouts.
                </p>
              </div>

              {/* Clean Execution Verdict Preview */}
              <div className="rounded-xl border border-(--border-primary) bg-(--bg-secondary)/70 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] pb-2 border-b border-(--border-primary)">
                  <span className="inline-flex items-center gap-1.5 font-bold text-emerald-500">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Accepted (3/3 Passed)
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono font-bold text-(--text-secondary)">
                    <span className="inline-flex items-center gap-1 text-orange-500">
                      <Zap className="w-3 h-3 fill-current" /> +25 XP
                    </span>
                    <span className="inline-flex items-center gap-1 text-amber-500">
                      <Coins className="w-3 h-3" /> +25 BC
                    </span>
                  </span>
                </div>
                <div className="space-y-1.5">
                  {testResults.map((tc) => (
                    <div
                      key={tc.label}
                      className="flex items-center justify-between text-[11px]"
                    >
                      <span className="text-(--text-secondary) font-medium">
                        {tc.label}
                      </span>
                      <span className="font-mono text-emerald-500 font-semibold">
                        Passed • {tc.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card 3: Daily Streaks & Recovery */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-6 flex items-center justify-between gap-4 shadow-sm"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-500">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  Streaks &amp; Recovery
                </div>
                <h3 className="text-lg font-bold text-(--text-primary)">
                  Keep Your Momentum Alive
                </h3>
                <p className="text-xs text-(--text-tertiary) leading-relaxed">
                  Earn XP and Byte Coins daily. Missed a day? Use a{" "}
                  <span className="font-semibold text-(--text-primary)">
                    Streak Restore
                  </span>{" "}
                  from the Byte Pass or Shop to recover instantly.
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-500">
                    <Flame className="w-3.5 h-3.5 fill-current" />
                    7 / 15 / 30 / 50-Day Badges
                  </span>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.06 }}
                className="w-16 h-16 rounded-2xl border border-orange-500/25 bg-orange-500/10 flex items-center justify-center shrink-0"
              >
                <StreakRestoreIcon className="w-11 h-11" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
