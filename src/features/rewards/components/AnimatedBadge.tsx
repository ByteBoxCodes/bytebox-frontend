import React from "react";
import { Crown, Zap } from "lucide-react";

// ─── Basic Leaderboard Frame Preview ────────────────────────────
const BasicFrame: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`relative w-full max-w-[210px] rounded-xl overflow-hidden border border-indigo-500/35 bg-[#101116] ${className ?? ""}`}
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

// ─── Pro Animated Leaderboard Frame (Animated Border Only) ──────
const ProFrame: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`relative w-full max-w-[210px] ${className ?? ""}`}>
    <div
      className="relative rounded-xl p-[1.5px]"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), rgba(99,102,241,0.22) 0%, #818cf8 18%, rgba(168,85,247,0.5) 32%, rgba(99,102,241,0.22) 50%, #c084fc 68%, rgba(99,102,241,0.5) 82%, rgba(99,102,241,0.22) 100%)",
        animation: "badge-spin 3.8s linear infinite",
      }}
    >
      <div className="relative z-10 rounded-[10.5px] overflow-hidden bg-[#0e0f14]">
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
  </div>
);

export const LeaderboardFrameIcon: React.FC<{ className?: string }> = ({
  className,
}) => <BasicFrame className={className} />;

export const LeaderboardFrameProIcon: React.FC<{ className?: string }> = ({
  className,
}) => <ProFrame className={className} />;

export default BasicFrame;
