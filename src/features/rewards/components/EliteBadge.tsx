import React from "react";
import { Layers } from "lucide-react";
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

export default EliteBadgeIcon;
