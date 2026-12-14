import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Flame,
  RotateCcw,
  Terminal,
  Timer,
  Trophy,
  XCircle,
} from "lucide-react";
import { saveBestScore, shuffleArray } from "./gameScores";

interface Question {
  lang: string;
  code: string;
  options: string[];
  answer: string;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    lang: "JavaScript",
    code: `const arr = [1, 2, 3];
arr[10] = 99;
console.log(arr.length);`,
    options: ["4", "10", "11", "undefined"],
    answer: "11",
    explanation:
      "Assigning index 10 creates empty slots from index 3..9, making length = 11.",
  },
  {
    lang: "Python",
    code: `nums = [1, 2, 3, 4]
print(nums[-1] + nums[-3])`,
    options: ["4", "5", "6", "IndexError"],
    answer: "6",
    explanation: "nums[-1] is 4 and nums[-3] is 2, so 4 + 2 = 6.",
  },
  {
    lang: "C++",
    code: `int a = 5, b = 2;
cout << a / b << "." << a % b;`,
    options: ["2.5", "2.1", "2.0", "3.1"],
    answer: "2.1",
    explanation:
      "Integer division 5 / 2 yields 2, and remainder 5 % 2 yields 1.",
  },
  {
    lang: "Java",
    code: `String s = "byte";
s.concat("box");
System.out.println(s);`,
    options: ["bytebox", "byte", "box", "null"],
    answer: "byte",
    explanation:
      "Strings in Java are immutable; s.concat() returns a new String that is ignored.",
  },
  {
    lang: "Python",
    code: `x = [1, 2]
y = x
y.append(3)
print(len(x))`,
    options: ["2", "3", "Error", "None"],
    answer: "3",
    explanation:
      "y references the same list object as x, so mutating y updates x as well.",
  },
  {
    lang: "JavaScript",
    code: `console.log(typeof null);`,
    options: ['"null"', '"undefined"', '"object"', '"boolean"'],
    answer: '"object"',
    explanation:
      'In JavaScript, typeof null famously evaluates to "object" due to legacy type tags.',
  },
  {
    lang: "C++",
    code: `vector<int> v = {10, 20, 30};
v.pop_back();
cout << v.size() << ":" << v.back();`,
    options: ["3:30", "2:20", "2:30", "3:20"],
    answer: "2:20",
    explanation:
      "pop_back() removes 30, leaving {10, 20}, so size() is 2 and back() is 20.",
  },
  {
    lang: "Python",
    code: `res = [i * i for i in range(4) if i % 2 == 1]
print(res)`,
    options: ["[1, 9]", "[0, 1, 4, 9]", "[1, 3]", "[0, 4]"],
    answer: "[1, 9]",
    explanation:
      "range(4) is [0,1,2,3]; odd elements are 1 and 3, whose squares are 1 and 9.",
  },
];

const ROUND_TIME = 20;
const TOTAL_QUESTIONS = 6;

export default function OutputGuesserGame({
  onScoreSaved,
}: {
  onScoreSaved: () => void;
}) {
  const [deck, setDeck] = useState<Question[]>(() =>
    shuffleArray(QUESTIONS).slice(0, TOTAL_QUESTIONS),
  );
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
  const [isFinished, setIsFinished] = useState(false);

  const current = deck[index];
  const effectiveSelected = selected ?? (timeLeft <= 0 ? "__TIMEOUT__" : null);
  const displayStreak = timeLeft <= 0 && selected === null ? 0 : streak;

  useEffect(() => {
    if (isFinished || effectiveSelected !== null) return;
    const id = setTimeout(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, isFinished, effectiveSelected]);

  const handleSelect = (option: string) => {
    if (effectiveSelected !== null) return;
    setSelected(option);

    if (option === current.answer) {
      const nextStreak = streak + 1;
      const earned = 100 + timeLeft * 5 + (nextStreak > 1 ? nextStreak * 20 : 0);
      const newScore = score + earned;
      setScore(newScore);
      setStreak(nextStreak);
      saveBestScore("output-guesser", newScore);
      onScoreSaved();
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (timeLeft <= 0 && selected === null) {
      setStreak(0);
    }
    if (index + 1 >= deck.length) {
      setIsFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setTimeLeft(ROUND_TIME);
  };

  const handleRestart = () => {
    setDeck(shuffleArray(QUESTIONS).slice(0, TOTAL_QUESTIONS));
    setIndex(0);
    setScore(0);
    setStreak(0);
    setSelected(null);
    setTimeLeft(ROUND_TIME);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#151519] p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-500 flex items-center justify-center mx-auto">
          <Trophy className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-foreground">
            Run Complete!
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Final Output Guesser score
          </p>
        </div>
        <p className="text-4xl font-black text-amber-500 tabular-nums">
          {score.toLocaleString()} pts
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-r from-orange-500 to-amber-500 text-white text-sm font-bold shadow-md cursor-pointer hover:opacity-95"
        >
          <RotateCcw className="w-4 h-4" />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#151519] p-5 sm:p-6 space-y-5 shadow-lg">
      {/* Game HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/60 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/15 text-orange-500 flex items-center justify-center">
            <Terminal className="w-4.5 h-4.5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">
              Output Guesser
            </h2>
            <p className="text-xs text-muted-foreground">
              Question {index + 1} of {deck.length} • {current.lang}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-500 text-xs font-bold tabular-nums">
            <Flame className="w-3.5 h-3.5" />
            {displayStreak}×
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-muted text-foreground text-xs font-bold tabular-nums">
            <Timer className="w-3.5 h-3.5 text-amber-500" />
            {timeLeft}s
          </span>
          <span className="px-3 py-1 rounded-lg bg-emerald-500/12 text-emerald-500 text-xs font-black tabular-nums">
            {score} pts
          </span>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="h-1.5 w-full rounded-full bg-muted dark:bg-white/10 overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 linear ${
            timeLeft <= 5 ? "bg-rose-500" : "bg-orange-500"
          }`}
          style={{ width: `${(timeLeft / ROUND_TIME) * 100}%` }}
        />
      </div>

      {/* Code Snippet */}
      <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-100 border border-white/10 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
        <code>{current.code}</code>
      </pre>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {current.options.map((option) => {
          const isChosen = effectiveSelected === option;
          const isCorrect = option === current.answer;
          const revealed = effectiveSelected !== null;

          let btnStyle =
            "border-border dark:border-white/10 bg-muted/40 dark:bg-white/[0.03] hover:border-orange-500/50 text-foreground";
          if (revealed) {
            if (isCorrect) {
              btnStyle =
                "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300";
            } else if (isChosen) {
              btnStyle =
                "border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-300";
            } else {
              btnStyle = "border-border/50 opacity-50";
            }
          }

          return (
            <button
              key={option}
              type="button"
              disabled={revealed}
              onClick={() => handleSelect(option)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl border text-left font-mono text-sm font-semibold transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
            >
              <span>{option}</span>
              {revealed && isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              )}
              {revealed && isChosen && !isCorrect && (
                <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation + Next */}
      {effectiveSelected !== null && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-border/60 dark:border-white/10">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="font-bold text-foreground">Explanation: </span>
            {current.explanation}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="shrink-0 px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold hover:bg-orange-600 transition-colors cursor-pointer"
          >
            {index + 1 >= deck.length ? "Finish Run" : "Next Question →"}
          </button>
        </div>
      )}
    </div>
  );
}
