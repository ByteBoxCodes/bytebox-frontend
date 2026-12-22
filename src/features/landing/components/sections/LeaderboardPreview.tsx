import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Crown,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  BugSlayerIcon,
  CodeArchitectIcon,
  SolarFlareAvatarFrame,
} from "@/features/rewards/components/ExtraCollectibles";

const podiumBuilders = [
  {
    rank: 2,
    name: "Aarav Verma",
    xp: 4820,
    avatar: "https://i.pravatar.cc/150?img=12",
    pro: true,
    height: "h-16",
    crownColor: "text-slate-300 fill-slate-300",
    pedestal:
      "bg-linear-to-b from-zinc-300 via-zinc-400/80 to-zinc-700/60 dark:from-zinc-400 dark:to-zinc-800/75 text-zinc-900",
    ring: "ring-2 ring-slate-300",
  },
  {
    rank: 1,
    name: "Mohit Kumar",
    xp: 5340,
    avatar: "https://i.pravatar.cc/150?img=33",
    pro: true,
    height: "h-24",
    crownColor: "text-yellow-400 fill-yellow-400",
    pedestal:
      "bg-linear-to-b from-orange-500 via-orange-600/90 to-orange-950/75 text-orange-50 border-t border-x border-orange-400/50",
    ring: "",
  },
  {
    rank: 3,
    name: "Elena Rossi",
    xp: 4310,
    avatar: "https://i.pravatar.cc/150?img=9",
    pro: false,
    height: "h-12",
    crownColor: "text-amber-600 fill-amber-600",
    pedestal:
      "bg-linear-to-b from-amber-600 via-amber-700/85 to-amber-950/75 text-amber-100",
    ring: "ring-2 ring-amber-600",
  },
];

const rankedRows = [
  {
    rank: 4,
    name: "David Kim",
    handle: "@davidk",
    level: 34,
    solved: 78,
    xp: 3890,
    pro: true,
    title: "architect" as const,
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    rank: 5,
    name: "Sarah Chen",
    handle: "@sarahc",
    level: 31,
    solved: 69,
    xp: 3540,
    pro: false,
    title: "slayer" as const,
    avatar: "https://i.pravatar.cc/150?img=5",
  },
];

export default function LeaderboardPreview() {
  return (
    <section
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

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[420px] h-[420px] rounded-full blur-[120px] opacity-12 pointer-events-none bg-orange-500" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 space-y-5"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/25 bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            Global Leaderboard
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-(--text-primary)">
            Top the{" "}
            <span className="bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-amber-500">
              global board
            </span>
          </h2>

          <p className="text-sm sm:text-base text-(--text-tertiary) leading-relaxed">
            Solve coding challenges cleanly, stack XP faster with streaks and
            PRO bonuses, and claim your spot on the Top 3 Podium—with your
            equipped avatar frame, title, and verified badge on full display.
          </p>

          <ul className="space-y-2.5 text-xs sm:text-sm text-(--text-secondary)">
            <li className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-orange-500 shrink-0" />
              <span>Rankings by Total XP and Problems Solved</span>
            </li>
            <li className="flex items-center gap-2.5">
              <BadgeCheck className="w-4 h-4 text-orange-50 fill-orange-500 shrink-0" />
              <span>Verified PRO badge &amp; animated titles next to your name</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Crown className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Custom avatar frames showcased on the podium</span>
            </li>
          </ul>

          <div className="pt-1">
            <Link
              to="/leaderboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-(--bg-primary) border border-(--border-primary) text-(--text-primary) text-xs sm:text-sm font-bold hover:border-orange-500/45 transition-colors"
            >
              View Leaderboard
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Right: Podium + Compact Ranked Rows Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-5 sm:p-6 shadow-sm space-y-5"
        >
          {/* Mini Podium */}
          <div className="flex items-end justify-center gap-3 sm:gap-5 pt-2 pb-1 border-b border-(--border-primary)">
            {podiumBuilders.map((b, i) => (
              <motion.div
                key={b.rank}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.45 }}
                className="flex flex-col items-center"
              >
                <Crown className={`w-5 h-5 mb-1.5 ${b.crownColor}`} />

                {b.rank === 1 ? (
                  <div className="mb-2 scale-90">
                    <SolarFlareAvatarFrame>
                      <img
                        src={b.avatar}
                        alt={b.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </SolarFlareAvatarFrame>
                  </div>
                ) : (
                  <img
                    src={b.avatar}
                    alt={b.name}
                    className={`w-12 h-12 rounded-full object-cover mb-2 ${b.ring}`}
                  />
                )}

                <div className="flex items-center gap-1 max-w-[110px] mb-1">
                  <span className="text-xs font-bold text-(--text-primary) truncate">
                    {b.name}
                  </span>
                  {b.pro && (
                    <BadgeCheck className="w-3.5 h-3.5 shrink-0 text-orange-50 fill-orange-500" />
                  )}
                </div>

                <div className="inline-flex items-center gap-1 text-[11px] font-bold text-(--text-secondary) tabular-nums mb-2">
                  <Sparkles className="w-3 h-3 text-orange-500" />
                  {b.xp.toLocaleString()} XP
                </div>

                <div
                  className={`w-20 sm:w-26 ${b.height} rounded-t-xl flex items-center justify-center font-black text-lg ${b.pedestal}`}
                >
                  #{b.rank}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Ranked Rows */}
          <div className="space-y-2.5">
            {rankedRows.map((row, idx) => (
              <motion.div
                key={row.rank}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx, duration: 0.4 }}
                whileHover={{ x: 3 }}
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-(--border-primary) bg-(--bg-secondary)/60"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 text-xs font-bold text-(--text-tertiary) text-center tabular-nums">
                    #{row.rank}
                  </span>
                  <img
                    src={row.avatar}
                    alt={row.name}
                    className="w-9 h-9 rounded-full object-cover border border-(--border-primary) shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs sm:text-sm font-bold text-(--text-primary) truncate">
                        {row.name}
                      </span>
                      {row.pro && (
                        <BadgeCheck className="w-3.5 h-3.5 shrink-0 text-orange-50 fill-orange-500" />
                      )}
                      <div className="hidden sm:inline-flex scale-[0.78] origin-left -my-1">
                        {row.title === "architect" ? (
                          <CodeArchitectIcon />
                        ) : (
                          <BugSlayerIcon />
                        )}
                      </div>
                    </div>
                    <div className="text-[11px] text-(--text-tertiary) flex items-center gap-2">
                      <span>{row.handle}</span>
                      <span>•</span>
                      <span className="font-semibold">LVL {row.level}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 text-xs tabular-nums">
                  <span className="hidden sm:inline-flex items-center gap-1 text-emerald-500 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {row.solved}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-(--text-primary)">
                    <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                    {row.xp.toLocaleString()} XP
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
