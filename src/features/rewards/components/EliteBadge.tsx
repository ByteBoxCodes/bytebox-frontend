import React from "react";
import { Crown, RefreshCw } from "lucide-react";

// ─── ByteBox Elite Title ────────────────────────────────────────
const EliteTitle: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`relative inline-flex ${className ?? ""}`}>
    <div
      className="absolute inset-[-2px] rounded-full blur-[4px] opacity-65"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), #f59e0b 0%, #f97316 25%, transparent 50%, #f59e0b 75%, #f97316 100%)",
        animation: "badge-spin 3.5s linear infinite",
      }}
    />
    <div
      className="absolute inset-[-1px] rounded-full"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), #f59e0b 0%, #f97316 25%, transparent 50%, #f59e0b 75%, #f97316 100%)",
        animation: "badge-spin 3.5s linear infinite",
      }}
    />
    <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141418] border border-white/5">
      <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
      <span className="text-xs font-semibold tracking-tight bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent whitespace-nowrap">
        ByteBox Elite
      </span>
    </div>
  </div>
);

// ─── Pro Renewal Title ──────────────────────────────────────────
const RenewalTitle: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/12 border border-amber-500/30 ${className ?? ""}`}
  >
    <RefreshCw className="w-3.5 h-3.5 text-amber-400 shrink-0" />
    <span className="text-xs font-semibold tracking-tight text-amber-300 whitespace-nowrap">
      Free 1 Month PRO
    </span>
  </div>
);

export const EliteBadgeIcon: React.FC<{ className?: string }> = ({
  className,
}) => <EliteTitle className={className} />;

export const PremiumRenewalIcon: React.FC<{ className?: string }> = ({
  className,
}) => <RenewalTitle className={className} />;

export default EliteTitle;
