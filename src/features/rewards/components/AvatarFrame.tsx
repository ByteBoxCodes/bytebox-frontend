import React from "react";
import { User } from "lucide-react";

// ─── Basic Avatar Frame (Machined Rose/Violet Rim) ──────────────
const BasicAvatarFrame: React.FC<{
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
          "linear-gradient(135deg, #f472b6 0%, rgba(139,92,246,0.25) 50%, #a855f7 100%)",
      }}
    >
      <div className="w-full h-full rounded-full bg-[#0b0c10]" />
    </div>

    <div className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center p-[3px]">
      {children ? (
        children
      ) : (
        <div className="w-full h-full rounded-full bg-[#111218] border border-white/10 flex items-center justify-center">
          <User className="w-6 h-6 text-pink-300/85" />
        </div>
      )}
    </div>
  </div>
);

// ─── Pro Animated Avatar Frame (Animated Border Only) ───────────
const ProAvatarFrame: React.FC<{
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
          "conic-gradient(from var(--badge-angle, 0deg), rgba(139,92,246,0.22) 0%, #f472b6 18%, rgba(168,85,247,0.5) 32%, rgba(139,92,246,0.22) 50%, #f472b6 68%, rgba(168,85,247,0.5) 82%, rgba(139,92,246,0.22) 100%)",
        animation: "badge-spin 4s linear infinite",
      }}
    />

    <div className="relative z-10 w-16 h-16 rounded-full bg-[#0b0c10] flex items-center justify-center p-[3px]">
      {children ? (
        children
      ) : (
        <div className="w-full h-full rounded-full bg-[#111218] border border-white/10 flex items-center justify-center">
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
