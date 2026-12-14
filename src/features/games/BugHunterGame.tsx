import { useState } from "react";
import { Bug, CheckCircle2, Flame, RotateCcw, Trophy, XCircle } from "lucide-react";
import { saveBestScore, shuffleArray } from "./gameScores";

interface BugChallenge {
  title: string;
  lang: string;
  lines: string[];
  bugLineIndex: number;
  fixHint: string;
}

const BUG_CHALLENGES: BugChallenge[] = [
  {
    title: "Sum Array Elements",
    lang: "JavaScript",
    lines: [
      "function sumArray(nums) {",
      "  let total = 0;",
      "  for (let i = 0; i <= nums.length; i++) {",
      "    total += nums[i];",
      "  }",
      "  return total;",
      "}",
    ],
    bugLineIndex: 2,
    fixHint: "Use `i < nums.length` — `<=` reads `nums[nums.length]` (undefined), turning total into NaN.",
  },
  {
    title: "Factorial Recursion",
    lang: "Python",
    lines: [
      "def factorial(n):",
      "  if n == 0:",
      "    return 0",
      "  return n * factorial(n - 1)",
    ],
    bugLineIndex: 2,
    fixHint: "Base case `0!` must return `1`, otherwise every factorial multiplies by `0`.",
  },
  {
    title: "Equality Check",
    lang: "C++",
    lines: [
      "bool isEven(int n) {",
      "  if (n % 2 = 0) {",
      "    return true;",
      "  }",
      "  return false;",
      "}",
    ],
    bugLineIndex: 1,
    fixHint: "Single `=` is assignment instead of equality comparison `==`.",
  },
  {
    title: "Binary Search Midpoint",
    lang: "Java",
    lines: [
      "int binarySearch(int[] arr, int target) {",
      "  int lo = 0, hi = arr.length - 1;",
      "  while (lo < hi) {",
      "    int mid = lo + (hi - lo) / 2;",
      "    if (arr[mid] == target) return mid;",
      "    if (arr[mid] < target) lo = mid + 1;",
      "    else hi = mid - 1;",
      "  }",
      "  return -1;",
      "}",
    ],
    bugLineIndex: 2,
    fixHint: "Condition should be `lo <= hi`; `lo < hi` skips checking when `lo == hi`.",
  },
  {
    title: "Mutable Default Argument",
    lang: "Python",
    lines: [
      "def add_item(item, bucket=[]):",
      "  bucket.append(item)",
      "  return bucket",
    ],
    bugLineIndex: 0,
    fixHint: "Default list `bucket=[]` is shared across calls; use `bucket=None` and initialize inside.",
  },
  {
    title: "Reverse String In-Place",
    lang: "JavaScript",
    lines: [
      "function reverseChars(chars) {",
      "  let left = 0, right = chars.length - 1;",
      "  while (left < right) {",
      "    chars[left] = chars[right];",
      "    chars[right] = chars[left];",
      "    left++; right--;",
      "  }",
      "}",
    ],
    bugLineIndex: 3,
    fixHint: "Overwriting `chars[left]` before saving it in a temp variable loses the original value.",
  },
];

export default function BugHunterGame({
  onScoreSaved,
}: {
  onScoreSaved: () => void;
}) {
  const [deck, setDeck] = useState<BugChallenge[]>(() =>
    shuffleArray(BUG_CHALLENGES),
  );
  const [index, setIndex] = useState(0);
  const [pickedLine, setPickedLine] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = deck[index];

  const handlePickLine = (lineIdx: number) => {
    if (pickedLine !== null) return;
    setPickedLine(lineIdx);

    if (lineIdx === current.bugLineIndex) {
      const nextStreak = streak + 1;
      const newScore = score + 120 + (nextStreak - 1) * 25;
      setScore(newScore);
      setStreak(nextStreak);
      saveBestScore("bug-hunter", newScore);
      onScoreSaved();
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (index + 1 >= deck.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setPickedLine(null);
  };

  const handleRestart = () => {
    setDeck(shuffleArray(BUG_CHALLENGES));
    setIndex(0);
    setPickedLine(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#151519] p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-500 flex items-center justify-center mx-auto">
          <Trophy className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-foreground">
            Bugs Squashed!
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Final Bug Hunter score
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
          Hunt Again
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#151519] p-5 sm:p-6 space-y-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/60 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center">
            <Bug className="w-4.5 h-4.5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">
              Bug Hunter — {current.title}
            </h2>
            <p className="text-xs text-muted-foreground">
              Case {index + 1} of {deck.length} • {current.lang} • Click the
              buggy line
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-500 text-xs font-bold tabular-nums">
            <Flame className="w-3.5 h-3.5" />
            {streak}×
          </span>
          <span className="px-3 py-1 rounded-lg bg-emerald-500/12 text-emerald-500 text-xs font-black tabular-nums">
            {score} pts
          </span>
        </div>
      </div>

      {/* Clickable Code Lines */}
      <div className="rounded-xl bg-zinc-950 border border-white/10 overflow-hidden font-mono text-xs sm:text-sm">
        {current.lines.map((line, lineIdx) => {
          const revealed = pickedLine !== null;
          const isBug = lineIdx === current.bugLineIndex;
          const isPicked = lineIdx === pickedLine;

          let rowStyle = "hover:bg-white/[0.06] text-zinc-200";
          if (revealed) {
            if (isBug) {
              rowStyle = "bg-emerald-500/20 text-emerald-300";
            } else if (isPicked) {
              rowStyle = "bg-rose-500/20 text-rose-300";
            } else {
              rowStyle = "text-zinc-500";
            }
          }

          return (
            <button
              key={lineIdx}
              type="button"
              disabled={revealed}
              onClick={() => handlePickLine(lineIdx)}
              className={`w-full flex items-center gap-3 px-4 py-2 text-left transition-colors cursor-pointer disabled:cursor-default ${rowStyle}`}
            >
              <span className="w-5 text-right text-zinc-500 select-none shrink-0">
                {lineIdx + 1}
              </span>
              <span className="flex-1 whitespace-pre overflow-x-auto">
                {line}
              </span>
              {revealed && isBug && (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              {revealed && isPicked && !isBug && (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {pickedLine !== null && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-border/60 dark:border-white/10">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="font-bold text-foreground">Fix: </span>
            {current.fixHint}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="shrink-0 px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold hover:bg-orange-600 transition-colors cursor-pointer"
          >
            {index + 1 >= deck.length ? "Finish Run" : "Next Snippet →"}
          </button>
        </div>
      )}
    </div>
  );
}
