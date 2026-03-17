export default function MatchesLoading() {
  return (
    <div className="animate-pulse space-y-6">
      {/* Filter tabs skeleton */}
      <div className="flex gap-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-gray-200 rounded-full h-8 w-20" />
        ))}
      </div>
      {/* Match cards skeleton */}
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-card p-4 flex items-start gap-4">
            <div className="bg-gray-200 rounded-full h-14 w-14 flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="bg-gray-200 rounded h-5 w-3/4" />
              <div className="bg-gray-200 rounded h-4 w-1/2" />
              <div className="flex gap-2 mt-2">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="bg-gray-200 rounded-full h-5 w-20" />
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <div className="bg-gray-200 rounded h-8 w-16" />
              <div className="bg-gray-200 rounded h-8 w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
