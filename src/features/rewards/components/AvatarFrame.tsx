import React from "react";
import { User } from "lucide-react";

// ─── Basic Avatar Frame ─────────────────────────────────────────
const BasicAvatarFrame: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => (
  <div
    className={`relative inline-flex items-center justify-center ${className ?? ""}`}
  >
    <div className="absolute inset-0 rounded-full bg-linear-to-br from-rose-500 via-pink-500 to-violet-500 p-[2.5px] shadow-md shadow-pink-500/15">
      <div className="w-full h-full rounded-full bg-[#141418]" />
    </div>

    <div className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center p-[3px]">
      {children ? (
        children
      ) : (
        <div className="w-full h-full rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center">
          <User className="w-6 h-6 text-pink-300/80" />
        </div>
      )}
    </div>
  </div>
);

// ─── Pro Animated Avatar Frame ──────────────────────────────────
const ProAvatarFrame: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => (
  <div
    className={`relative inline-flex items-center justify-center ${className ?? ""}`}
  >
    <div
      className="absolute inset-[-3px] rounded-full blur-[5px] opacity-65"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), #ec4899 0%, #8b5cf6 25%, transparent 50%, #ec4899 75%, #8b5cf6 100%)",
        animation: "badge-spin 3.5s linear infinite",
      }}
    />
    <div
      className="absolute inset-[-1.5px] rounded-full"
      style={{
        background:
          "conic-gradient(from var(--badge-angle, 0deg), #ec4899 0%, #8b5cf6 25%, transparent 50%, #ec4899 75%, #8b5cf6 100%)",
        animation: "badge-spin 3.5s linear infinite",
      }}
    />

    <div className="relative z-10 w-16 h-16 rounded-full bg-[#141418] flex items-center justify-center p-[3px]">
      {children ? (
        children
      ) : (
        <div className="w-full h-full rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center">
          <User className="w-6 h-6 text-violet-300/90" />
        </div>
      )}
    </div>
  </div>
);

export const AvatarFrameIcon: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => (
  <BasicAvatarFrame className={className}>{children}</BasicAvatarFrame>
);

export const AvatarFrameProIcon: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => (
  <ProAvatarFrame className={className}>{children}</ProAvatarFrame>
);

export default BasicAvatarFrame;
