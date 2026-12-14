import React from "react";
import type { LucideIcon } from "lucide-react";

export type HexBadgeTheme =
  | "amber"
  | "gold"
  | "blue"
  | "cyan"
  | "emerald"
  | "violet"
  | "rose";

const HEX_CLIP =
  "polygon(10px 0%, calc(100% - 10px) 0%, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0% 50%)";

const THEME_STYLES: Record<
  HexBadgeTheme,
  {
    borderGradient: string;
    animatedBorderGradient: string;
    innerGradient: string;
    textColor: string;
    iconColor: string;
  }
> = {
  amber: {
    borderGradient:
      "linear-gradient(135deg, rgba(251,191,36,0.9) 0%, rgba(245,158,11,0.25) 50%, rgba(251,191,36,0.8) 100%)",
    animatedBorderGradient:
      "conic-gradient(from var(--badge-angle, 0deg), rgba(245,158,11,0.2) 0%, #fbbf24 14%, rgba(245,158,11,0.45) 28%, rgba(245,158,11,0.2) 50%, #fbbf24 64%, rgba(245,158,11,0.45) 78%, rgba(245,158,11,0.2) 100%)",
    innerGradient:
      "linear-gradient(100deg, rgba(245,158,11,0.14) 0%, #101116 48%, #0b0c10 100%)",
    textColor: "text-amber-300",
    iconColor: "text-amber-400",
  },
  gold: {
    borderGradient:
      "linear-gradient(135deg, rgba(254,240,138,0.95) 0%, rgba(234,179,8,0.28) 50%, rgba(250,204,21,0.85) 100%)",
    animatedBorderGradient:
      "conic-gradient(from var(--badge-angle, 0deg), rgba(234,179,8,0.22) 0%, #fef08a 14%, rgba(250,204,21,0.5) 28%, rgba(234,179,8,0.22) 50%, #fef08a 64%, rgba(250,204,21,0.5) 78%, rgba(234,179,8,0.22) 100%)",
    innerGradient:
      "linear-gradient(100deg, rgba(234,179,8,0.14) 0%, #101116 48%, #0b0c10 100%)",
    textColor: "text-yellow-200",
    iconColor: "text-yellow-300",
  },
  blue: {
    borderGradient:
      "linear-gradient(135deg, rgba(147,197,253,0.9) 0%, rgba(59,130,246,0.25) 50%, rgba(129,140,248,0.8) 100%)",
    animatedBorderGradient:
      "conic-gradient(from var(--badge-angle, 0deg), rgba(59,130,246,0.2) 0%, #93c5fd 14%, rgba(99,102,241,0.45) 28%, rgba(59,130,246,0.2) 50%, #93c5fd 64%, rgba(99,102,241,0.45) 78%, rgba(59,130,246,0.2) 100%)",
    innerGradient:
      "linear-gradient(100deg, rgba(59,130,246,0.13) 0%, #101218 48%, #0b0c10 100%)",
    textColor: "text-blue-200",
    iconColor: "text-blue-300",
  },
  cyan: {
    borderGradient:
      "linear-gradient(135deg, rgba(103,232,249,0.9) 0%, rgba(6,182,212,0.25) 50%, rgba(56,189,248,0.8) 100%)",
    animatedBorderGradient:
      "conic-gradient(from var(--badge-angle, 0deg), rgba(6,182,212,0.2) 0%, #a5f3fc 14%, rgba(34,211,238,0.48) 28%, rgba(6,182,212,0.2) 50%, #a5f3fc 64%, rgba(34,211,238,0.48) 78%, rgba(6,182,212,0.2) 100%)",
    innerGradient:
      "linear-gradient(100deg, rgba(6,182,212,0.13) 0%, #0f1317 48%, #0b0c10 100%)",
    textColor: "text-cyan-200",
    iconColor: "text-cyan-300",
  },
  emerald: {
    borderGradient:
      "linear-gradient(135deg, rgba(110,231,183,0.9) 0%, rgba(16,185,129,0.25) 50%, rgba(45,212,191,0.8) 100%)",
    animatedBorderGradient:
      "conic-gradient(from var(--badge-angle, 0deg), rgba(16,185,129,0.2) 0%, #6ee7b7 14%, rgba(20,184,166,0.48) 28%, rgba(16,185,129,0.2) 50%, #6ee7b7 64%, rgba(20,184,166,0.48) 78%, rgba(16,185,129,0.2) 100%)",
    innerGradient:
      "linear-gradient(100deg, rgba(16,185,129,0.13) 0%, #0f1412 48%, #0b0c10 100%)",
    textColor: "text-emerald-200",
    iconColor: "text-emerald-300",
  },
  violet: {
    borderGradient:
      "linear-gradient(135deg, rgba(216,180,254,0.9) 0%, rgba(139,92,246,0.25) 50%, rgba(192,132,252,0.8) 100%)",
    animatedBorderGradient:
      "conic-gradient(from var(--badge-angle, 0deg), rgba(139,92,246,0.2) 0%, #e9d5ff 14%, rgba(168,85,247,0.48) 28%, rgba(139,92,246,0.2) 50%, #e9d5ff 64%, rgba(168,85,247,0.48) 78%, rgba(139,92,246,0.2) 100%)",
    innerGradient:
      "linear-gradient(100deg, rgba(139,92,246,0.13) 0%, #121018 48%, #0b0c10 100%)",
    textColor: "text-violet-200",
    iconColor: "text-violet-300",
  },
  rose: {
    borderGradient:
      "linear-gradient(135deg, rgba(253,164,175,0.9) 0%, rgba(244,63,94,0.25) 50%, rgba(251,146,60,0.8) 100%)",
    animatedBorderGradient:
      "conic-gradient(from var(--badge-angle, 0deg), rgba(244,63,94,0.2) 0%, #fecdd3 14%, rgba(251,146,60,0.48) 28%, rgba(244,63,94,0.2) 50%, #fecdd3 64%, rgba(251,146,60,0.48) 78%, rgba(244,63,94,0.2) 100%)",
    innerGradient:
      "linear-gradient(100deg, rgba(244,63,94,0.13) 0%, #151013 48%, #0b0c10 100%)",
    textColor: "text-rose-200",
    iconColor: "text-rose-300",
  },
};

interface HexBadgeProps {
  label: string;
  icon: LucideIcon;
  theme?: HexBadgeTheme;
  animated?: boolean;
  className?: string;
}

export const HexBadge: React.FC<HexBadgeProps> = ({
  label,
  icon: Icon,
  theme = "amber",
  animated = false,
  className = "",
}) => {
  const s = THEME_STYLES[theme];

  return (
    <div
      className={`relative inline-flex select-none transition-transform duration-200 hover:scale-[1.02] ${className}`}
    >
      {/* Chamfered Hexagonal Bevel Border (animated highlight sweep when animated=true) */}
      <div
        className="p-[1.5px] relative overflow-hidden"
        style={{
          clipPath: HEX_CLIP,
          background: animated ? s.animatedBorderGradient : s.borderGradient,
          animation: animated ? "badge-spin 4s linear infinite" : undefined,
        }}
      >
        {/* Clean High-Contrast Dark Surface */}
        <div
          className="relative flex items-center gap-2 px-4.5 py-2"
          style={{
            clipPath: HEX_CLIP,
            background: s.innerGradient,
          }}
        >
          <Icon className={`w-4 h-4 shrink-0 ${s.iconColor}`} />
          <span
            className={`text-[13px] font-bold tracking-wide antialiased whitespace-nowrap ${s.textColor}`}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HexBadge;
