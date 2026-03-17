import Skeleton from "@/components/ui/Skeleton";

export default function SettingsLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div>
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-4 w-56 mt-2" />
      </div>

      {/* Stacked card skeletons */}
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="bg-white rounded-card shadow-card p-6 space-y-4">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-10 w-24" />
        </div>
      ))}
    </div>
  );
}
