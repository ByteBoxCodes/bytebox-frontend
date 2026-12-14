import React from "react";
import { Sparkles } from "lucide-react";

// ─── Basic Rising Coder Title ───────────────────────────────────
const RisingCoderTitle: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 shadow-xs ${className ?? ""}`}
  >
    <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
    <span className="text-xs font-semibold tracking-tight text-indigo-300 whitespace-nowrap">
      Rising Coder
    </span>
  </div>
);

// ─── Pro Animated Rising Coder Title ────────────────────────────
const RisingCoderProTitle: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={`relative inline-flex ${className ?? ""}`}>
    <div
      className="absolute inset-[-2px] rounded-full blur-[4px] opacity-65"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), #6366f1 0%, #38bdf8 22%, transparent 45%, #6366f1 75%, #38bdf8 100%)",
        animation: "badge-spin 3.5s linear infinite",
      }}
    />
    <div
      className="absolute inset-[-1px] rounded-full"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), #6366f1 0%, #38bdf8 22%, transparent 45%, #6366f1 75%, #38bdf8 100%)",
        animation: "badge-spin 3.5s linear infinite",
      }}
    />
    <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141418] border border-white/5">
      <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
      <span className="text-xs font-semibold tracking-tight bg-linear-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent whitespace-nowrap">
        Rising Coder
      </span>
    </div>
  </div>
);

export const RisingCoderIcon: React.FC<{ className?: string }> = ({
  className,
}) => <RisingCoderTitle className={className} />;

export const RisingCoderProIcon: React.FC<{ className?: string }> = ({
  className,
}) => <RisingCoderProTitle className={className} />;

export default RisingCoderTitle;
