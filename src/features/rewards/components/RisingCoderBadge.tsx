import React from "react";
import { Sparkles } from "lucide-react";
import HexBadge from "./HexBadge";

export const RisingCoderIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <HexBadge
    label="Rising Coder"
    icon={Sparkles}
    theme="blue"
    animated={false}
    className={className}
  />
);

export default RisingCoderIcon;
