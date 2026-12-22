import React from "react";
import { Flame } from "lucide-react";

/**
 * Minimalist, high-craft vector icon for the Streak Restore perk in the Shop.
 */
export const StreakRestoreIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <div
    className={`relative inline-flex items-center justify-center select-none ${className ?? ""}`}
  >
    {/* Subtle 1px machined cyan-to-slate border */}
    <div
      className="w-20 h-20 rounded-2xl p-[1.5px]"
      style={{
        background:
          "linear-gradient(135deg, rgba(34,211,238,0.65) 0%, rgba(255,255,255,0.08) 50%, rgba(245,158,11,0.45) 100%)",
      }}
    >
      {/* Clean obsidian surface */}
      <div
        className="w-full h-full rounded-[14.5px] flex items-center justify-center relative"
        style={{
          background: "linear-gradient(180deg, #161820 0%, #0d0e13 100%)",
        }}
      >
        {/* Minimal circular restore arrow SVG */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12"
          aria-hidden="true"
        >
          <path
            d="M11.5 22.5A12.5 12.5 0 1 1 15 32.8"
            stroke="#22d3ee"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M8.5 18.5L11.5 23.5L16.5 20.5"
            stroke="#22d3ee"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Clean centered amber flame */}
        <Flame className="w-5 h-5 text-amber-400 fill-amber-400/90 absolute" />
      </div>
    </div>
  </div>
);

export default StreakRestoreIcon;
