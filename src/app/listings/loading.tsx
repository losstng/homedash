export default function ListingsLoading() {
  return (
    <div className="animate-pulse space-y-6">
      {/* Search + filters skeleton */}
      <div className="bg-white rounded-card p-4 space-y-3">
        <div className="bg-gray-200 rounded-lg h-10 w-full" />
        <div className="flex gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-200 rounded h-8 w-24" />
          ))}
        </div>
      </div>
      {/* Listing cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-card p-4 space-y-3">
            <div className="bg-gray-200 rounded-card h-40" />
            <div className="bg-gray-200 rounded h-5 w-3/4" />
            <div className="bg-gray-200 rounded h-4 w-1/2" />
            <div className="flex gap-3">
              <div className="bg-gray-200 rounded h-4 w-16" />
              <div className="bg-gray-200 rounded h-4 w-16" />
              <div className="bg-gray-200 rounded h-4 w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
