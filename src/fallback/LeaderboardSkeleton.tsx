import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function LeaderboardSkeleton() {
  return (
    <div
      className="relative h-full flex flex-col overflow-hidden transition-colors duration-200
                 bg-(--bg-secondary) border-t border-(--border-primary)
                 dark:border-(--dk-border)"
    >
      <div className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-5xl mx-auto flex flex-col">
          {/* Header Skeleton */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-36" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-7 w-24 rounded-full" />
            </div>
          </div>

          {/* Podium Skeleton */}
          <div className="pt-2 pb-8">
            <div className="flex items-end justify-center gap-3 sm:gap-6 max-w-xl mx-auto">
              {/* 2nd */}
              <div className="flex flex-col items-center">
                <Skeleton className="w-16 h-16 sm:w-18 sm:h-18 rounded-full mb-2.5" />
                <Skeleton className="h-4 w-20 mb-1.5" />
                <Skeleton className="h-5 w-14 rounded-full mb-3" />
                <Skeleton className="h-20 sm:h-24 w-22 sm:w-28 rounded-t-xl rounded-b-none" />
              </div>
              {/* 1st */}
              <div className="flex flex-col items-center">
                <Skeleton className="w-18 h-18 sm:w-22 sm:h-22 rounded-full mb-2.5" />
                <Skeleton className="h-4 w-24 mb-1.5" />
                <Skeleton className="h-5 w-16 rounded-full mb-3" />
                <Skeleton className="h-28 sm:h-34 w-24 sm:w-32 rounded-t-xl rounded-b-none" />
              </div>
              {/* 3rd */}
              <div className="flex flex-col items-center">
                <Skeleton className="w-16 h-16 sm:w-18 sm:h-18 rounded-full mb-2.5" />
                <Skeleton className="h-4 w-20 mb-1.5" />
                <Skeleton className="h-5 w-14 rounded-full mb-3" />
                <Skeleton className="h-14 sm:h-18 w-22 sm:w-28 rounded-t-xl rounded-b-none" />
              </div>
            </div>
            <Skeleton className="max-w-lg mx-auto h-2 rounded-full" />
          </div>

          {/* Table Card Skeleton */}
          <div className="max-w-4xl w-full mx-auto rounded-2xl border border-border overflow-hidden">
            <Table>
              <TableHeader className="bg-transparent border-b border-border">
                <TableRow className="hover:bg-transparent border-0 [&_th]:h-11">
                  <TableHead className="w-[80px] text-center">
                    <Skeleton className="h-3.5 w-10 mx-auto" />
                  </TableHead>
                  <TableHead>
                    <Skeleton className="h-3.5 w-12" />
                  </TableHead>
                  <TableHead className="w-[150px] text-right hidden sm:table-cell">
                    <Skeleton className="h-3.5 w-14 ml-auto" />
                  </TableHead>
                  <TableHead className="w-[140px] text-right pr-5">
                    <Skeleton className="h-3.5 w-12 ml-auto" />
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: 7 }).map((_, i) => (
                  <TableRow
                    key={i}
                    className="border-b border-border/50 last:border-b-0"
                  >
                    <TableCell className="text-center py-3.5">
                      <Skeleton className="h-5 w-5 mx-auto" />
                    </TableCell>
                    <TableCell className="py-3.5">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-9 w-9 rounded-full" />
                        <div className="flex flex-col gap-1.5">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-40" />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-3.5 text-right hidden sm:table-cell">
                      <Skeleton className="h-4 w-16 ml-auto" />
                    </TableCell>
                    <TableCell className="py-3.5 text-right pr-5">
                      <Skeleton className="h-8 w-18 rounded-lg ml-auto" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
