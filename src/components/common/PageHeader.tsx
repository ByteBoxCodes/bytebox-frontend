import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  tooltip?: string;
  tooltipLabel?: string;
  titleBadge?: ReactNode;
  rightContent?: ReactNode;
  withBorder?: boolean;
  className?: string;
}

export default function PageHeader({
  icon: Icon,
  title,
  subtitle,
  tooltip,
  tooltipLabel,
  titleBadge,
  rightContent,
  withBorder = true,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        withBorder &&
          "pb-3.5 border-b border-(--border-primary) dark:border-white/10",
        className
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {Icon && (
          <div className="w-9 h-9 rounded-lg bg-orange-500/12 border border-orange-500/25 flex items-center justify-center text-orange-500 shrink-0">
            <Icon className="w-4.5 h-4.5" />
          </div>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-foreground leading-none">
              {title}
            </h1>
            {tooltip && (
              <TooltipProvider delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label={tooltipLabel ?? `About ${title}`}
                      className="text-muted-foreground hover:text-foreground transition-colors cursor-help"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="max-w-xs text-xs">
                    {tooltip}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
            {titleBadge}
          </div>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1 leading-snug">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {rightContent && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {rightContent}
        </div>
      )}
    </div>
  );
}
