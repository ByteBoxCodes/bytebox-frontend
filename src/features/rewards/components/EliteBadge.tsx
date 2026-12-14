import React from "react";
import { Layers, RefreshCw } from "lucide-react";
import HexBadge from "./HexBadge";

export const EliteBadgeIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="ByteBox Elite"
    icon={Layers}
    theme="gold"
    animated={true}
    className={className}
  />
);

export const PremiumRenewalIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="1 Month PRO"
    icon={RefreshCw}
    theme="amber"
    animated={false}
    className={className}
  />
);

export default EliteBadgeIcon;
