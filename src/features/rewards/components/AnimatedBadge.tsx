import React from "react";
import { Crown, Zap } from "lucide-react";

// ─── Basic Leaderboard Frame Preview ────────────────────────────
const BasicFrame: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`relative w-full max-w-[210px] rounded-xl overflow-hidden border border-indigo-500/30 bg-[#18181f] ${className ?? ""}`}
  >
    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-linear-to-b from-indigo-400 to-violet-500" />
    <div className="flex items-center gap-2.5 px-3.5 py-2.5">
      <span className="text-[10px] font-bold text-indigo-400 tabular-nums w-4 text-center shrink-0">
        #4
      </span>
      <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
        <span className="text-[9px] font-bold text-indigo-300">U</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-semibold text-zinc-100 truncate">
          YourName
        </div>
        <div className="text-[8px] text-zinc-400 font-medium">@username</div>
      </div>
      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/15 text-[9px] font-bold text-amber-300 shrink-0">
        <Zap className="w-2.5 h-2.5 fill-current" />
        1.2k
      </span>
    </div>
  </div>
);

// ─── Pro Animated Leaderboard Frame ─────────────────────────────
const ProFrame: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`relative w-full max-w-[210px] ${className ?? ""}`}>
    <div
      className="absolute inset-[-2.5px] rounded-xl blur-[4px] opacity-65"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), #6366f1 0%, #a855f7 25%, transparent 50%, #6366f1 75%, #a855f7 100%)",
        animation: "badge-spin 3.5s linear infinite",
      }}
    />
    <div
      className="absolute inset-[-1px] rounded-xl"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), #6366f1 0%, #a855f7 25%, transparent 50%, #6366f1 75%, #a855f7 100%)",
        animation: "badge-spin 3.5s linear infinite",
      }}
    />

    <div className="relative z-10 rounded-xl overflow-hidden bg-[#14141c] border border-white/5">
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-linear-to-b from-indigo-400 to-purple-500" />
      <div className="flex items-center gap-2.5 px-3.5 py-2.5">
        <div className="flex flex-col items-center shrink-0 w-4">
          <Crown className="w-2.5 h-2.5 text-amber-400" />
          <span className="text-[9px] font-bold text-amber-300 tabular-nums">
            #4
          </span>
        </div>
        <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center shrink-0">
          <span className="text-[9px] font-bold text-indigo-200">U</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[10px] font-semibold text-white truncate">
            YourName
          </div>
          <div className="text-[8px] text-zinc-400 font-medium">@username</div>
        </div>
        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/15 text-[9px] font-bold text-amber-300 shrink-0">
          <Zap className="w-2.5 h-2.5 fill-current" />
          1.2k
        </span>
      </div>
    </div>
  </div>
);

export const LeaderboardFrameIcon: React.FC<{ className?: string }> = ({
  className,
}) => <BasicFrame className={className} />;

export const LeaderboardFrameProIcon: React.FC<{ className?: string }> = ({
  className,
}) => <ProFrame className={className} />;

export default BasicFrame;
