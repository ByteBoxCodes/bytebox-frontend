import { useEffect, useState } from "react";
import { Binary, Check, Flame, RotateCcw, Timer, Trophy } from "lucide-react";
import { saveBestScore } from "./gameScores";

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1] as const;
const SPRINT_SECONDS = 60;

function generateTarget(exclude?: number): number {
  let num = Math.floor(Math.random() * 254) + 1;
  while (num === exclude) {
    num = Math.floor(Math.random() * 254) + 1;
  }
  return num;
}

export default function BinaryFlipGame({
  onScoreSaved,
}: {
  onScoreSaved: () => void;
}) {
  const [bits, setBits] = useState<number[]>(() => Array(8).fill(0));
  const [target, setTarget] = useState<number>(() => generateTarget());
  const [timeLeft, setTimeLeft] = useState(SPRINT_SECONDS);
  const [score, setScore] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);

  const isFinished = timeLeft <= 0;
  const currentSum = bits.reduce(
    (sum, b, idx) => sum + (b === 1 ? BIT_WEIGHTS[idx] : 0),
    0,
  );

  useEffect(() => {
    if (timeLeft <= 0) return;
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft]);

  const toggleBit = (idx: number) => {
    if (isFinished) return;
    const nextBits = bits.map((b, i) => (i === idx ? (b === 1 ? 0 : 1) : b));
    const nextSum = nextBits.reduce(
      (sum, b, i) => sum + (b === 1 ? BIT_WEIGHTS[i] : 0),
      0,
    );

    if (nextSum === target) {
      const nextSolved = solvedCount + 1;
      const newScore = score + 100 + nextSolved * 20;
      setScore(newScore);
      setSolvedCount(nextSolved);
      saveBestScore("binary-flip", newScore);
      onScoreSaved();
      setBits(Array(8).fill(0));
      setTarget(generateTarget(target));
    } else {
      setBits(nextBits);
    }
  };

  const handleRestart = () => {
    setBits(Array(8).fill(0));
    setTarget(generateTarget());
    setTimeLeft(SPRINT_SECONDS);
    setScore(0);
    setSolvedCount(0);
  };

  if (isFinished) {
    return (
      <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#151519] p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
          <Trophy className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-foreground">
            Sprint Complete!
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Decoded {solvedCount} binary numbers in {SPRINT_SECONDS}s
          </p>
        </div>
        <p className="text-4xl font-black text-amber-500 tabular-nums">
          {score.toLocaleString()} pts
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-r from-orange-500 to-amber-500 text-white text-sm font-bold shadow-md cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#151519] p-5 sm:p-6 space-y-6 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/60 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
            <Binary className="w-4.5 h-4.5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">Binary Flip</h2>
            <p className="text-xs text-muted-foreground">
              Toggle the 8 bits to match the target decimal number
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-500 text-xs font-bold tabular-nums">
            <Flame className="w-3.5 h-3.5" />
            {solvedCount} solved
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold tabular-nums ${
              timeLeft <= 10
                ? "bg-rose-500/15 text-rose-500"
                : "bg-muted text-foreground"
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            {timeLeft}s
          </span>
          <span className="px-3 py-1 rounded-lg bg-emerald-500/12 text-emerald-500 text-xs font-black tabular-nums">
            {score} pts
          </span>
        </div>
      </div>

      {/* Target vs Current Register */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/30 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-orange-500">
            Target Decimal
          </p>
          <p className="text-3xl sm:text-4xl font-black text-foreground tabular-nums mt-1">
            {target}
          </p>
          <p className="text-xs font-mono text-muted-foreground mt-0.5">
            0x{target.toString(16).toUpperCase().padStart(2, "0")}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-muted/50 dark:bg-white/[0.04] border border-border dark:border-white/10 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Current Value
          </p>
          <p className="text-3xl sm:text-4xl font-black text-foreground tabular-nums mt-1 flex items-center justify-center gap-2">
            {currentSum}
            {currentSum === target && (
              <Check className="w-6 h-6 text-emerald-500" />
            )}
          </p>
          <p className="text-xs font-mono text-muted-foreground mt-0.5">
            {bits.join("")}
          </p>
        </div>
      </div>

      {/* 8-Bit Interactive Switches */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
        {BIT_WEIGHTS.map((weight, idx) => {
          const isOn = bits[idx] === 1;
          return (
            <button
              key={weight}
              type="button"
              onClick={() => toggleBit(idx)}
              className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl border font-mono transition-all cursor-pointer ${
                isOn
                  ? "bg-orange-500 border-orange-400 text-white shadow-md shadow-orange-500/25 -translate-y-0.5"
                  : "bg-muted/50 dark:bg-white/[0.04] border-border dark:border-white/10 text-muted-foreground hover:text-foreground hover:border-orange-500/40"
              }`}
            >
              <span className="text-[10px] opacity-75">{weight}</span>
              <span className="text-xl font-black mt-1">{bits[idx]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
