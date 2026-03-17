export default function ApplicationsLoading() {
  return (
    <div className="animate-pulse space-y-6">
      {/* Summary cards skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-card p-3 space-y-2">
            <div className="bg-gray-200 rounded h-3 w-16" />
            <div className="bg-gray-200 rounded h-6 w-8" />
          </div>
        ))}
      </div>
      {/* Application list skeleton */}
      <div className="space-y-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-card p-4 flex items-center gap-4">
            <div className="bg-gray-200 rounded-full h-10 w-10 flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="bg-gray-200 rounded h-5 w-2/3" />
              <div className="bg-gray-200 rounded h-4 w-1/3" />
            </div>
            <div className="bg-gray-200 rounded-full h-6 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
