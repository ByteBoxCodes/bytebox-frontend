import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Binary,
  Bug,
  Gamepad2,
  Gauge,
  Play,
  Terminal,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import OutputGuesserGame from "@/features/games/OutputGuesserGame";
import BugHunterGame from "@/features/games/BugHunterGame";
import BigOBlitzGame from "@/features/games/BigOBlitzGame";
import BinaryFlipGame from "@/features/games/BinaryFlipGame";
import {
  getBestScores,
  type GameBestScores,
  type MiniGameId,
} from "@/features/games/gameScores";

interface MiniGameMeta {
  id: MiniGameId;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  badge: string;
}

const MINI_GAMES: MiniGameMeta[] = [
  {
    id: "output-guesser",
    title: "Output Guesser",
    tagline: "Predict Code Output",
    description:
      "Read short Python, C++, Java, and JS snippets and pick the exact output before the 20s timer runs out.",
    icon: Terminal,
    accent: "text-orange-500 bg-orange-500/12 border-orange-500/30",
    badge: "20s Rounds",
  },
  {
    id: "bug-hunter",
    title: "Bug Hunter",
    tagline: "Spot the Broken Line",
    description:
      "Inspect real code snippets line by line and click the exact line containing the bug to keep your streak alive.",
    icon: Bug,
    accent: "text-rose-500 bg-rose-500/12 border-rose-500/30",
    badge: "Code Review",
  },
  {
    id: "big-o-blitz",
    title: "Big-O Blitz",
    tagline: "Complexity Speed Run",
    description:
      "Identify O(1), O(log n), O(n), O(n log n), and O(n²) algorithms in a 45-second blitz.",
    icon: Gauge,
    accent: "text-cyan-500 bg-cyan-500/12 border-cyan-500/30",
    badge: "45s Blitz",
  },
  {
    id: "binary-flip",
    title: "Binary Flip",
    tagline: "8-Bit Register Puzzle",
    description:
      "Flip 8 binary bit switches (128 down to 1) to match target decimal & hex numbers within 60 seconds.",
    icon: Binary,
    accent: "text-emerald-500 bg-emerald-500/12 border-emerald-500/30",
    badge: "60s Sprint",
  },
];

export default function MiniGamesPage() {
  const { gameId } = useParams<{ gameId?: string }>();
  const [bestScores, setBestScores] = useState<GameBestScores>(() =>
    getBestScores(),
  );

  const activeGame = MINI_GAMES.find((g) => g.id === gameId);

  const refreshScores = () => {
    setBestScores(getBestScores());
  };

  return (
    <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-(--border-primary) dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-500 shrink-0">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                {activeGame ? activeGame.title : "Coding Mini Games"}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {activeGame
                  ? activeGame.description
                  : "Sharpen your coding instincts with quick bite-sized arcade challenges."}
              </p>
            </div>
          </div>

          {activeGame && (
            <Link
              to="/games"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border dark:border-white/10 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors w-max"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Mini Games
            </Link>
          )}
        </div>

        {/* Quick Game Switcher Bar when inside a game */}
        {activeGame && (
          <div className="flex flex-wrap items-center gap-2">
            {MINI_GAMES.map((g) => {
              const Icon = g.icon;
              const isSelected = g.id === activeGame.id;
              return (
                <Link
                  key={g.id}
                  to={`/games/${g.id}`}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    isSelected
                      ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                      : "bg-card/80 dark:bg-white/[0.03] border-border dark:border-white/10 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{g.title}</span>
                </Link>
              );
            })}
          </div>
        )}

        {/* Active Game Stage OR Games Hub Grid */}
        {activeGame ? (
          <div>
            {activeGame.id === "output-guesser" && (
              <OutputGuesserGame onScoreSaved={refreshScores} />
            )}
            {activeGame.id === "bug-hunter" && (
              <BugHunterGame onScoreSaved={refreshScores} />
            )}
            {activeGame.id === "big-o-blitz" && (
              <BigOBlitzGame onScoreSaved={refreshScores} />
            )}
            {activeGame.id === "binary-flip" && (
              <BinaryFlipGame onScoreSaved={refreshScores} />
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MINI_GAMES.map((game) => {
              const Icon = game.icon;
              const best = bestScores[game.id];

              return (
                <Link
                  key={game.id}
                  to={`/games/${game.id}`}
                  className="group rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#151519] p-5 flex flex-col justify-between gap-4 hover:border-orange-500/45 hover:shadow-lg transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${game.accent}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-muted dark:bg-white/[0.06] text-muted-foreground border border-border dark:border-white/10">
                        {game.badge}
                      </span>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {game.tagline}
                      </p>
                      <h2 className="text-lg font-bold text-foreground group-hover:text-orange-500 transition-colors mt-0.5">
                        {game.title}
                      </h2>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {game.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border/60 dark:border-white/[0.06] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground tabular-nums">
                      <Trophy className="w-3.5 h-3.5 text-amber-500" />
                      Best: {best ? `${best.toLocaleString()} pts` : "—"}
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/12 text-orange-600 dark:text-orange-400 text-xs font-bold group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <Play className="w-3 h-3 fill-current" />
                      Play
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
