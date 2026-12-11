import { Skeleton } from "@/components/ui/skeleton";

export default function ProblemPageSkeleton() {
  return (
    <div className="relative h-full min-h-0 flex flex-col overflow-hidden bg-(--bg-secondary)">
      {/* Quest HUD Header Skeleton */}
      <div className="shrink-0 border-b border-(--border-primary) dark:border-white/10 px-4 sm:px-6 py-3.5">
        <div className="max-w-5xl mx-auto space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Skeleton className="w-9 h-9 rounded-xl" />
              <div className="space-y-1.5">
                <Skeleton className="h-5 w-36" />
                <Skeleton className="h-3 w-56" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-10" />
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="flex items-center">
                  <Skeleton className="w-5 h-5 rounded-full" />
                  {i < 6 && <Skeleton className="w-3 h-0.5" />}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Skeleton className="h-7 w-24 rounded-lg" />
              <Skeleton className="h-7 w-14 rounded-lg" />
              <Skeleton className="h-7 w-16 rounded-lg" />
              <Skeleton className="h-7 w-14 rounded-lg" />
            </div>
            <Skeleton className="h-7 w-40 rounded-xl" />
          </div>
        </div>
      </div>

      {/* Collapsed Level Rows Skeleton */}
      <div className="flex-1 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="border-b border-(--border-primary) dark:border-white/10 px-4 sm:px-6 py-3"
          >
            <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Skeleton className="w-9 h-9 rounded-xl" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-44" />
                  <Skeleton className="h-3 w-72 max-w-[60vw]" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="hidden sm:block h-1.5 w-24 rounded-full" />
                <Skeleton className="h-4 w-10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
