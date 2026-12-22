import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Binary,
  Bug,
  Check,
  Flame,
  Gamepad2,
  Gauge,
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
    topic: "Loops & Patterns",
    progress: "0/15",
    status: "locked" as const,
  },
];

const arcadeGames = [
  { name: "Output Guesser", tag: "20s", icon: Terminal, color: "text-orange-500" },
  { name: "Bug Hunter", tag: "Review", icon: Bug, color: "text-rose-500" },
  { name: "Big-O Blitz", tag: "45s", icon: Gauge, color: "text-cyan-500" },
  { name: "Binary Flip", tag: "60s", icon: Binary, color: "text-emerald-500" },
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

      {/* Ambient orange glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full bg-orange-500/8 blur-[110px] pointer-events-none" />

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
            Practice like a{" "}
            <span className="bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-amber-500">
              game
            </span>
            , master every concept
          </h2>
          <p className="text-sm sm:text-base text-(--text-tertiary) leading-relaxed">
            Progress through a structured quest map, test solutions in a real
            multi-language judge, play quick arcade drills, and protect your
            daily coding streak.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Sequential Language Mastery (Wide) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm relative overflow-hidden group"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-500 mb-2">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Language Mastery Path
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-(--text-primary)">
                  Sequential Quest Progression
                </h3>
                <p className="text-xs sm:text-sm text-(--text-tertiary) mt-1.5 max-w-md leading-relaxed">
                  Unlock each coding challenge step by step—from Input &amp;
                  Output and Conditionals to Loops, Arrays, and Math.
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

            {/* Interactive Mini Quest Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {questNodes.map((node, idx) => (
                <motion.div
                  key={node.level}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * idx, duration: 0.4 }}
                  whileHover={{ y: -2 }}
                  className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors ${
                    node.status === "cleared"
                      ? "border-emerald-500/30 bg-emerald-500/[0.06]"
                      : node.status === "active"
                        ? "border-orange-500/45 bg-orange-500/[0.08] shadow-sm shadow-orange-500/10"
                        : "border-(--border-primary) bg-(--bg-secondary)/60 opacity-70"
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

            <div className="flex items-center justify-between pt-2 border-t border-(--border-primary)">
              <span className="text-xs text-(--text-tertiary)">
                Real-time test cases &amp; instant XP on every solve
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
            {/* Card 2: Arcade Hub Mini Games */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-6 flex flex-col gap-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-500 mb-1.5">
                    <Gamepad2 className="w-3.5 h-3.5" />
                    Arcade Hub
                  </div>
                  <h3 className="text-lg font-bold text-(--text-primary)">
                    4 Coding Mini-Games
                  </h3>
                  <p className="text-xs text-(--text-tertiary) mt-1">
                    Sharpen debugging, output prediction, Big-O, and binary math
                    in fast arcade rounds.
                  </p>
                </div>
                <Link
                  to="/games"
                  className="shrink-0 px-2.5 py-1.5 rounded-lg border border-(--border-primary) bg-(--bg-secondary) text-[11px] font-bold text-(--text-primary) hover:border-orange-500/40 transition-colors"
                >
                  Play
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {arcadeGames.map((game) => {
                  const Icon = game.icon;
                  return (
                    <div
                      key={game.name}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl border border-(--border-primary) bg-(--bg-secondary)/70"
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${game.color}`} />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-(--text-primary) truncate">
                          {game.name}
                        </div>
                        <div className="text-[10px] text-(--text-tertiary)">
                          {game.tag}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Card 3: Daily Streaks & Real-Time XP */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-6 flex items-center justify-between gap-4 shadow-sm"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-500">
                  <Zap className="w-3.5 h-3.5 fill-current" />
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
                whileHover={{ scale: 1.08, rotate: 4 }}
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
