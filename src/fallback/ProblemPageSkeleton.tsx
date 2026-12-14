import { Skeleton } from "@/components/ui/skeleton";

export default function ProblemPageSkeleton() {
  return (
    <div className="relative h-full min-h-0 flex flex-col overflow-hidden bg-(--bg-secondary)">
      {/* Header Skeleton */}
      <div className="shrink-0 border-b border-(--border-primary) dark:border-white/10 px-4 sm:px-6 py-4 sm:py-5">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <div className="space-y-1.5">
                <Skeleton className="h-6 w-44" />
                <Skeleton className="h-3.5 w-72 max-w-[70vw]" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-28 rounded-xl" />
              <Skeleton className="h-8 w-44 rounded-xl" />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Skeleton className="h-3 w-10" />
            <div className="flex items-center flex-1 gap-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex items-center flex-1 last:flex-none">
                  <Skeleton className="w-6 h-6 rounded-full shrink-0" />
                  {i < 7 && <Skeleton className="h-0.5 flex-1 mx-1" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Collapsed Level Cards Skeleton */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-(--border-primary) dark:border-white/10 px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <Skeleton className="w-9 h-9 rounded-xl" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-44" />
                  <Skeleton className="h-3 w-72 max-w-[55vw]" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="hidden sm:block h-1.5 w-24 rounded-full" />
                <Skeleton className="h-4 w-10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
