import Skeleton from "@/components/ui/Skeleton";

export default function SavedLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-56 mt-2" />
        </div>
        <div className="text-right space-y-1">
          <Skeleton className="h-7 w-8 ml-auto" />
          <Skeleton className="h-3 w-12 ml-auto" />
        </div>
      </div>

      {/* Sort control skeleton */}
      <Skeleton className="h-9 w-48" />

      {/* Listing card grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-card shadow-card overflow-hidden">
            <Skeleton className="h-40 w-full rounded-none" />
            <div className="p-4 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
