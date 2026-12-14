import React from "react";
import { CalendarCheck2, Cpu, Shield, Terminal, Trophy } from "lucide-react";

const SHIELD_CLIP =
  "polygon(50% 0%, 94% 16%, 94% 64%, 50% 100%, 6% 64%, 6% 16%)";
const HEX_CLIP =
  "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";
const DIAMOND_CLIP =
  "polygon(50% 0%, 96% 36%, 76% 100%, 24% 100%, 4% 36%)";

interface MedallionProps {
  titleNum?: string;
  subtitle?: string;
  clip?: string;
  borderGradient: string;
  animatedBorder?: string;
  animated?: boolean;
  accentColor: string;
  numColor: string;
  icon?: React.ReactNode;
}

const SculptedMedallion: React.FC<MedallionProps> = ({
  titleNum,
  subtitle,
  clip = HEX_CLIP,
  borderGradient,
  animatedBorder,
  animated = false,
  accentColor,
  numColor,
  icon,
}) => (
  <div className="relative inline-flex items-center justify-center select-none transition-transform duration-200 hover:scale-[1.04]">
    {/* Chamfered Sculpted Rim */}
    <div
      className="w-[74px] h-[80px] p-[2px] flex items-center justify-center"
      style={{
        clipPath: clip,
        background: animated && animatedBorder ? animatedBorder : borderGradient,
        animation: animated ? "badge-spin 4s linear infinite" : undefined,
      }}
    >
      {/* Clean Obsidian Faceted Core */}
      <div
        className="relative w-full h-full flex flex-col items-center justify-center"
        style={{
          clipPath: clip,
          background: "linear-gradient(180deg, #171820 0%, #0b0c10 100%)",
        }}
      >
        {/* Subtle inner bevel hairline matching the exact polygon shape */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[4px] p-[1px]"
          style={{
            clipPath: clip,
            background: accentColor,
          }}
        >
          <div
            className="w-full h-full"
            style={{
              clipPath: clip,
              background: "linear-gradient(180deg, #15161e 0%, #0b0c10 100%)",
            }}
          />
        </div>

        {icon && <div className="relative z-10 mb-0.5">{icon}</div>}
        {titleNum && (
          <span
            className={`relative z-10 text-[18px] font-black leading-none tracking-tight tabular-nums ${numColor}`}
          >
            {titleNum}
          </span>
        )}
        {subtitle && (
          <span className="relative z-10 mt-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-zinc-400">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  </div>
);

// 1. LeetCode-style "50 Days Streak" Emerald Hex Medallion
export const Streak50BadgeIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={className}>
    <SculptedMedallion
      clip={HEX_CLIP}
      titleNum="50"
      subtitle="DAYS"
      accentColor="rgba(52, 211, 153, 0.55)"
      numColor="text-emerald-300"
      borderGradient="linear-gradient(135deg, #6ee7b7 0%, rgba(16,185,129,0.28) 50%, #14b8a6 100%)"
      icon={
        <span className="block w-1.5 h-1.5 rounded-full bg-emerald-400 mb-0.5" />
      }
    />
  </div>
);

// 2. LeetCode-style "100 Days Badge" Cyan Shield (Animated Border)
export const Streak100BadgeIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={className}>
    <SculptedMedallion
      clip={SHIELD_CLIP}
      titleNum="100"
      subtitle="DAYS"
      animated={true}
      accentColor="rgba(34, 211, 238, 0.6)"
      numColor="text-cyan-200"
      borderGradient="linear-gradient(135deg, #67e8f9 0%, #0284c7 100%)"
      animatedBorder="conic-gradient(from var(--badge-angle, 0deg), rgba(6,182,212,0.22) 0%, #a5f3fc 16%, rgba(56,189,248,0.5) 30%, rgba(6,182,212,0.22) 50%, #67e8f9 66%, rgba(56,189,248,0.5) 80%, rgba(6,182,212,0.22) 100%)"
      icon={
        <span className="block w-5 h-[2px] rounded-full bg-cyan-400/80 mb-1" />
      }
    />
  </div>
);

// 3. LeetCode-style "365 Days Legend" Annual Gold Crest (Animated Border)
export const Streak365BadgeIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={className}>
    <SculptedMedallion
      clip={SHIELD_CLIP}
      titleNum="365"
      subtitle="ANNUAL"
      animated={true}
      accentColor="rgba(250, 204, 21, 0.6)"
      numColor="text-yellow-200"
      borderGradient="linear-gradient(135deg, #fef08a 0%, #d97706 100%)"
      animatedBorder="conic-gradient(from var(--badge-angle, 0deg), rgba(234,179,8,0.22) 0%, #fef08a 16%, rgba(245,158,11,0.52) 30%, rgba(234,179,8,0.22) 50%, #fde047 66%, rgba(245,158,11,0.52) 80%, rgba(234,179,8,0.22) 100%)"
      icon={
        <Trophy className="w-3.5 h-3.5 text-amber-300" />
      }
    />
  </div>
);

// 4. LeetCode-style "Daily Ace" Monthly Challenge Gem
export const DailyAceBadgeIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={className}>
    <SculptedMedallion
      clip={HEX_CLIP}
      subtitle="DAILY ACE"
      accentColor="rgba(167, 139, 250, 0.55)"
      numColor="text-violet-200"
      borderGradient="linear-gradient(135deg, #c4b5fd 0%, rgba(139,92,246,0.28) 50%, #818cf8 100%)"
      icon={<CalendarCheck2 className="w-6 h-6 text-violet-300" />}
    />
  </div>
);

// 5. LeetCode-style "Algorithm Knight" Crest
export const KnightCrestIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={className}>
    <SculptedMedallion
      clip={SHIELD_CLIP}
      subtitle="KNIGHT"
      accentColor="rgba(96, 165, 250, 0.55)"
      numColor="text-blue-200"
      borderGradient="linear-gradient(135deg, #93c5fd 0%, rgba(59,130,246,0.28) 50%, #6366f1 100%)"
      icon={<Shield className="w-6 h-6 text-blue-300" />}
    />
  </div>
);

// 6. LeetCode-style "Byte Guardian" Winged Shield (Animated Border)
export const GuardianCrestIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={className}>
    <SculptedMedallion
      clip={SHIELD_CLIP}
      subtitle="GUARDIAN"
      animated={true}
      accentColor="rgba(251, 113, 133, 0.6)"
      numColor="text-rose-200"
      borderGradient="linear-gradient(135deg, #fda4af 0%, #e11d48 100%)"
      animatedBorder="conic-gradient(from var(--badge-angle, 0deg), rgba(244,63,94,0.22) 0%, #fecdd3 16%, rgba(251,146,60,0.52) 30%, rgba(244,63,94,0.22) 50%, #fda4af 66%, rgba(251,146,60,0.52) 80%, rgba(244,63,94,0.22) 100%)"
      icon={<Shield className="w-6 h-6 text-rose-300" />}
    />
  </div>
);

// 7. Creative ByteBox "First-Try Ace" Cut-Diamond Terminal Badge
export const FirstTryAceIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={className}>
    <SculptedMedallion
      clip={DIAMOND_CLIP}
      subtitle="1ST TRY"
      accentColor="rgba(45, 212, 191, 0.55)"
      numColor="text-teal-200"
      borderGradient="linear-gradient(135deg, #5eead4 0%, rgba(20,184,166,0.28) 50%, #38bdf8 100%)"
      icon={<Terminal className="w-5 h-5 text-teal-300" />}
    />
  </div>
);

// 8. Creative ByteBox "Binary Titan" Molten Circuit Crest (Animated Border)
export const BinaryTitanIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div className={className}>
    <SculptedMedallion
      clip={HEX_CLIP}
      subtitle="TITAN"
      animated={true}
      accentColor="rgba(251, 146, 60, 0.6)"
      numColor="text-orange-200"
      borderGradient="linear-gradient(135deg, #fdba74 0%, #ea580c 100%)"
      animatedBorder="conic-gradient(from var(--badge-angle, 0deg), rgba(249,115,22,0.22) 0%, #fed7aa 16%, rgba(245,158,11,0.52) 30%, rgba(249,115,22,0.22) 50%, #fbbf24 66%, rgba(249,115,22,0.52) 80%, rgba(249,115,22,0.22) 100%)"
      icon={<Cpu className="w-6 h-6 text-orange-300" />}
    />
  </div>
);
