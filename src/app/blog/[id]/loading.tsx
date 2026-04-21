export default function BlogPostLoading() {
  return (
    <div>
      {/* Back link skeleton */}
      <div className="h-4 w-40 bg-gray-200 rounded animate-pulse mb-6" />

      {/* Tags skeleton */}
      <div className="flex gap-3 mb-4">
        <div className="h-5 w-20 bg-gray-200 rounded animate-pulse" />
        <div className="h-5 w-24 bg-gray-200 rounded animate-pulse" />
        <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />
      </div>

      {/* Title skeleton */}
      <div className="h-9 w-3/4 bg-gray-200 rounded animate-pulse mb-3" />
      <div className="h-9 w-1/2 bg-gray-200 rounded animate-pulse mb-6" />

      {/* Excerpt skeleton */}
      <div className="h-16 bg-gray-100 rounded animate-pulse mb-6" />

      {/* Content skeleton */}
      <div className="space-y-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className={`h-4 bg-gray-200 rounded animate-pulse ${
              i % 3 === 0 ? "w-2/3" : "w-full"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
