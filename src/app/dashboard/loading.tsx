export default function DashboardLoading() {
  return (
    <div className="animate-pulse space-y-6">
      {/* Quick stats skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-card p-4 space-y-2">
            <div className="bg-gray-200 rounded h-4 w-24" />
            <div className="bg-gray-200 rounded h-8 w-16" />
            <div className="bg-gray-200 rounded h-3 w-32" />
          </div>
        ))}
      </div>
      {/* Widgets skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white rounded-card p-6 space-y-3">
              <div className="bg-gray-200 rounded h-5 w-40" />
              <div className="bg-gray-200 rounded h-4 w-full" />
              <div className="bg-gray-200 rounded h-4 w-3/4" />
            </div>
          ))}
        </div>
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-card p-6 space-y-3">
              <div className="bg-gray-200 rounded h-5 w-32" />
              <div className="bg-gray-200 rounded h-4 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
