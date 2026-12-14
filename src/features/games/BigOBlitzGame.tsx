import { useEffect, useState } from "react";
import { Flame, Gauge, RotateCcw, Timer, Trophy } from "lucide-react";
import { saveBestScore, shuffleArray } from "./gameScores";

interface ComplexityQuestion {
  prompt: string;
  code: string;
  answer: string;
}

const COMPLEXITY_OPTIONS = ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)"];

const COMPLEXITY_DECK: ComplexityQuestion[] = [
  {
    prompt: "Hash map lookup by key",
    code: `map.get(targetKey);`,
    answer: "O(1)",
  },
  {
    prompt: "Binary search on sorted array",
    code: `while (lo <= hi) {
  int mid = lo + (hi - lo) / 2;
  if (arr[mid] == x) return mid;
  else if (arr[mid] < x) lo = mid + 1;
  else hi = mid - 1;
}`,
    answer: "O(log n)",
  },
  {
    prompt: "Single pass maximum element",
    code: `let max = arr[0];
for (const x of arr) {
  if (x > max) max = x;
}`,
    answer: "O(n)",
  },
  {
    prompt: "Sorting then scanning once",
    code: `arr.sort((a, b) => a - b);
for (let i = 1; i < arr.length; i++) {
  if (arr[i] === arr[i - 1]) return true;
}`,
    answer: "O(n log n)",
  },
  {
    prompt: "All pairs nested loop",
    code: `for (int i = 0; i < n; i++) {
  for (int j = i + 1; j < n; j++) {
    checkPair(arr[i], arr[j]);
  }
}`,
    answer: "O(n²)",
  },
  {
    prompt: "Halving loop variable",
    code: `while (n > 1) {
  n = Math.floor(n / 2);
}`,
    answer: "O(log n)",
  },
  {
    prompt: "Two-pointer scan on sorted array",
    code: `while (left < right) {
  int sum = a[left] + a[right];
  if (sum == target) break;
  sum < target ? left++ : right--;
}`,
    answer: "O(n)",
  },
  {
    prompt: "Bubble sort worst case",
    code: `for (int i = 0; i < n; i++)
  for (int j = 0; j < n - i - 1; j++)
    if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);`,
    answer: "O(n²)",
  },
];

const BLITZ_SECONDS = 45;

export default function BigOBlitzGame({
  onScoreSaved,
}: {
  onScoreSaved: () => void;
}) {
  const [deck, setDeck] = useState<ComplexityQuestion[]>(() =>
    shuffleArray(COMPLEXITY_DECK),
  );
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(BLITZ_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const isFinished = timeLeft <= 0;
  const current = deck[index % deck.length];

  useEffect(() => {
    if (timeLeft <= 0) return;
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft]);

  const handleAnswer = (choice: string) => {
    if (isFinished) return;
    if (choice === current.answer) {
      const nextStreak = streak + 1;
      const newScore = score + 100 + nextStreak * 15;
      setScore(newScore);
      setStreak(nextStreak);
      setFeedback("correct");
      saveBestScore("big-o-blitz", newScore);
      onScoreSaved();
    } else {
      setStreak(0);
      setFeedback("wrong");
    }

    setTimeout(() => {
      setFeedback(null);
      setIndex((i) => i + 1);
    }, 220);
  };

  const handleRestart = () => {
    setDeck(shuffleArray(COMPLEXITY_DECK));
    setIndex(0);
    setTimeLeft(BLITZ_SECONDS);
    setScore(0);
    setStreak(0);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#151519] p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-500 flex items-center justify-center mx-auto">
          <Trophy className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-foreground">Time&apos;s Up!</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Final Big-O Blitz score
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
          Blitz Again
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border bg-card/90 dark:bg-[#151519] p-5 sm:p-6 space-y-5 shadow-lg transition-colors ${
        feedback === "correct"
          ? "border-emerald-500"
          : feedback === "wrong"
            ? "border-rose-500"
            : "border-border dark:border-white/10"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/60 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-500 flex items-center justify-center">
            <Gauge className="w-4.5 h-4.5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">
              Big-O Blitz
            </h2>
            <p className="text-xs text-muted-foreground">
              Pick the time complexity as fast as you can
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-500 text-xs font-bold tabular-nums">
            <Flame className="w-3.5 h-3.5" />
            {streak}×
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

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          {current.prompt}
        </p>
        <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-100 border border-white/10 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{current.code}</code>
        </pre>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {COMPLEXITY_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => handleAnswer(opt)}
            className="flex-1 min-w-[100px] px-4 py-3 rounded-xl border border-border dark:border-white/10 bg-muted/40 dark:bg-white/[0.03] hover:border-orange-500/60 hover:bg-orange-500/10 font-mono text-sm font-bold text-foreground transition-all cursor-pointer"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
