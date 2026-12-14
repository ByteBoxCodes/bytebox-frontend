import React from "react";
import {
  Bug,
  Cpu,
  Crown,
  Flame,
  Moon,
  User,
  Zap,
} from "lucide-react";
import HexBadge from "./HexBadge";

// ─── Additional Cool Hex Badges & Animated Titles ───────────────
export const BugSlayerIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="Bug Slayer"
    icon={Bug}
    theme="emerald"
    animated={false}
    className={className}
  />
);

export const NightOwlIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="Night Owl"
    icon={Moon}
    theme="violet"
    animated={false}
    className={className}
  />
);

export const CodeArchitectIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="Code Architect"
    icon={Cpu}
    theme="cyan"
    animated={true}
    className={className}
  />
);

export const SpeedDemonIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="Speed Demon"
    icon={Zap}
    theme="amber"
    animated={true}
    className={className}
  />
);

export const StreakLegendIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="Streak Legend"
    icon={Flame}
    theme="rose"
    animated={true}
    className={className}
  />
);

export const GrandmasterIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="Grandmaster"
    icon={Crown}
    theme="gold"
    animated={true}
    className={className}
  />
);

// ─── Additional Sleek Avatar Frames ─────────────────────────────
export const SolarFlareAvatarFrame: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => (
  <div
    className={`relative inline-flex items-center justify-center ${className ?? ""}`}
  >
    <div
      className="absolute inset-[-1.5px] rounded-full"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), rgba(245,158,11,0.2) 0%, #fbbf24 18%, rgba(249,115,22,0.5) 32%, rgba(245,158,11,0.2) 50%, #fbbf24 68%, rgba(249,115,22,0.5) 82%, rgba(245,158,11,0.2) 100%)",
        animation: "badge-spin 4.5s linear infinite",
      }}
    />
    <div className="relative z-10 w-16 h-16 rounded-full bg-[#0b0c10] flex items-center justify-center p-[3px]">
      {children ? (
        children
      ) : (
        <div className="w-full h-full rounded-full bg-[#111218] border border-amber-500/20 flex items-center justify-center">
          <User className="w-6 h-6 text-amber-300/90" />
        </div>
      )}
    </div>
  </div>
);

export const EmeraldMatrixAvatarFrame: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => (
  <div
    className={`relative inline-flex items-center justify-center ${className ?? ""}`}
  >
    <div
      className="absolute inset-0 rounded-full p-[2px]"
      style={{
        background:
          "linear-gradient(135deg, #34d399 0%, rgba(16,185,129,0.2) 50%, #14b8a6 100%)",
      }}
    >
      <div className="w-full h-full rounded-full bg-[#0b0c10]" />
    </div>
    <div className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center p-[3px]">
      {children ? (
        children
      ) : (
        <div className="w-full h-full rounded-full bg-[#111218] border border-emerald-500/20 flex items-center justify-center">
          <User className="w-6 h-6 text-emerald-300/85" />
        </div>
      )}
    </div>
  </div>
);

export const RoyalGoldAvatarFrame: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => (
  <div
    className={`relative inline-flex items-center justify-center ${className ?? ""}`}
  >
    <div
      className="absolute inset-[-1.5px] rounded-full"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), rgba(234,179,8,0.22) 0%, #fef08a 18%, rgba(245,158,11,0.5) 32%, rgba(234,179,8,0.22) 50%, #fef08a 68%, rgba(245,158,11,0.5) 82%, rgba(234,179,8,0.22) 100%)",
        animation: "badge-spin 4s linear infinite",
      }}
    />
    <div className="relative z-10 w-16 h-16 rounded-full bg-[#0b0c10] flex items-center justify-center p-[3px]">
      {children ? (
        children
      ) : (
        <div className="w-full h-full rounded-full bg-[#111218] border border-yellow-400/25 flex items-center justify-center">
          <User className="w-6 h-6 text-yellow-300/90" />
        </div>
      )}
    </div>
    <div className="absolute -top-2.5 z-20 px-1.5 py-0.5 rounded-full bg-[#0b0c10] border border-yellow-400/50 shadow-sm">
      <Crown className="w-3 h-3 text-yellow-400 fill-yellow-400" />
    </div>
  </div>
);
