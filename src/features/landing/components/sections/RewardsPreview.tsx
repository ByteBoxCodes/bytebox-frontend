import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Check,
  Coins,
  Crown,
  Lock,
  Sparkles,
  Ticket,
  Zap,
} from "lucide-react";
import {
  CodeArchitectIcon,
  EmeraldMatrixAvatarFrame,
  GrandmasterIcon,
  SolarFlareAvatarFrame,
  SpeedDemonIcon,
} from "@/features/rewards/components/ExtraCollectibles";
import {
  FirstTryAceIcon,
  KnightCrestIcon,
  Streak30BadgeIcon,
} from "@/features/rewards/components/LeetCodeStyleBadges";

const passPreviewRows = [
  {
    level: 10,
    free: "First-Try Ace Crest",
    pro: "Code Architect (Animated)",
    status: "unlocked" as const,
  },
  {
    level: 20,
    free: "Bug Slayer Title",
    pro: "Solar Flare Frame",
    status: "unlocked" as const,
  },
  {
    level: 30,
    free: "Emerald Matrix Frame",
    pro: "Speed Demon (Animated)",
    status: "active" as const,
  },
  {
    level: 50,
    free: "Algorithm Knight Crest",
    pro: "Grandmaster (Animated)",
    status: "locked" as const,
  },
];

export default function RewardsPreview() {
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
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[420px] h-[420px] rounded-full blur-[120px] opacity-15 pointer-events-none bg-orange-500" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Dual-Track Byte Pass Preview */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-5 sm:p-6 shadow-sm space-y-4"
          >
            {/* Mini Header */}
            <div className="flex items-center justify-between pb-3 border-b border-(--border-primary)">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-500/12 border border-orange-500/25 flex items-center justify-center text-orange-500">
                  <Ticket className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-(--text-primary)">
                    Byte Pass • Season 1
                  </div>
                  <div className="text-[11px] text-(--text-tertiary)">
                    Levels 1–50 Dual Track
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/12 border border-emerald-500/30 text-emerald-500 text-[11px] font-bold">
                <Sparkles className="w-3 h-3" />
                Collect All
              </span>
            </div>

            {/* Track Column Labels */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-[10px] font-bold uppercase tracking-wider px-1">
              <span className="text-(--text-tertiary) text-right pr-2">
                Free Track
              </span>
              <span className="text-(--text-tertiary)">LVL</span>
              <span className="text-amber-500 flex items-center gap-1 pl-2">
                <Crown className="w-3 h-3" /> PRO Track
              </span>
            </div>

            {/* Dual-Track Rows */}
            <div className="space-y-2.5">
              {passPreviewRows.map((row, idx) => (
                <motion.div
                  key={row.level}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * idx, duration: 0.4 }}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5"
                >
                  {/* Free Cell */}
                  <div
                    className={`px-3 py-2.5 rounded-xl border text-right ${
                      row.status === "unlocked"
                        ? "border-emerald-500/30 bg-emerald-500/[0.06]"
                        : "border-(--border-primary) bg-(--bg-secondary)/70"
                    }`}
                  >
                    <div className="text-[11px] sm:text-xs font-bold text-(--text-primary) truncate">
                      {row.free}
                    </div>
                    <div className="text-[10px] text-emerald-500 font-semibold">
                      {row.status === "unlocked"
                        ? "Claimed"
                        : row.status === "active"
                          ? "Ready"
                          : "Milestone"}
                    </div>
                  </div>

                  {/* Center Level Node */}
                  <div
                    className={`w-9 h-9 rounded-full border flex items-center justify-center text-xs font-black tabular-nums shrink-0 ${
                      row.status === "unlocked"
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : row.status === "active"
                          ? "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/25"
                          : "border-(--border-primary) bg-(--bg-secondary) text-(--text-tertiary)"
                    }`}
                  >
                    {row.level}
                  </div>

                  {/* PRO Cell */}
                  <div
                    className={`px-3 py-2.5 rounded-xl border ${
                      row.status === "locked"
                        ? "border-(--border-primary) bg-(--bg-secondary)/50 opacity-75"
                        : "border-amber-500/35 bg-amber-500/[0.07]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[11px] sm:text-xs font-bold text-(--text-primary) truncate">
                        {row.pro}
                      </span>
                      {row.status === "locked" ? (
                        <Lock className="w-3 h-3 text-(--text-tertiary) shrink-0" />
                      ) : (
                        <Check className="w-3 h-3 text-amber-500 shrink-0" />
                      )}
                    </div>
                    <div className="text-[10px] text-amber-500 font-semibold">
                      PRO Milestone
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Copy + Live Collectible Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/25 bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Byte Pass &amp; Collectibles
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-(--text-primary)">
              Level 1 to 50 rewards,{" "}
              <span className="bg-clip-text text-transparent bg-linear-to-r from-amber-500 to-orange-500">
                collect &amp; equip
              </span>
            </h2>

            <p className="text-sm sm:text-base text-(--text-tertiary) leading-relaxed">
              Every solved problem earns XP and Byte Coins. Climb all 50 Byte
              Pass levels to claim XP drops, Byte Coins, Streak Restores, and
              rare animated badges, profile titles, and avatar frames.
            </p>

            {/* Quick Feature Pills */}
            <div className="flex flex-wrap gap-2.5 text-xs font-semibold text-(--text-secondary)">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-(--border-primary) bg-(--bg-primary)">
                <Zap className="w-3.5 h-3.5 text-orange-500" />
                50 Pass Levels
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-(--border-primary) bg-(--bg-primary)">
                <Coins className="w-3.5 h-3.5 text-amber-500" />
                Byte Coins &amp; XP Drops
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-(--border-primary) bg-(--bg-primary)">
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                Animated Titles &amp; Frames
              </span>
            </div>

            {/* Live Rendered Collectible Showcase Strip */}
            <div className="rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-(--text-tertiary)">
                <span>Unlockable Badges, Titles &amp; Frames</span>
                <span>Equip Anytime</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <CodeArchitectIcon />
                  <SpeedDemonIcon />
                  <GrandmasterIcon />
                </div>
                <div className="flex items-center gap-3">
                  <div className="scale-75 origin-center -my-3">
                    <FirstTryAceIcon />
                  </div>
                  <div className="scale-75 origin-center -my-3">
                    <KnightCrestIcon />
                  </div>
                  <div className="scale-75 origin-center -my-3">
                    <Streak30BadgeIcon />
                  </div>
                  <div className="scale-75 origin-center -my-2">
                    <SolarFlareAvatarFrame />
                  </div>
                  <div className="scale-75 origin-center -my-2">
                    <EmeraldMatrixAvatarFrame />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/byte-pass"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-r from-orange-500 to-amber-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 hover:opacity-95 transition-opacity"
              >
                Explore Byte Pass
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/rewards"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-(--border-primary) bg-(--bg-primary) text-(--text-primary) text-xs sm:text-sm font-bold hover:border-orange-500/40 transition-colors"
              >
                View All Rewards
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
