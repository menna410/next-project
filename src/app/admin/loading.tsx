import { SkeletonCard } from "@/components/ui/skeleton-card";

export default function AdminLoading() {
  return (
    <div className="reveal-in">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="skeleton-card h-8 w-56 rounded-2xl" />
          <div className="mt-3 skeleton-card h-4 w-80 rounded-xl" />
        </div>
        <div className="loading-dots pb-2" aria-label="Loading">
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* Stat cards */}
      <div className="mt-8 overflow-visible sm:grid sm:grid-cols-2 sm:gap-4 lg:flex lg:gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonCard
            key={i}
            className="h-[124px] min-w-0 shrink flex-1"
            style={{ animationDelay: `${i * 50}ms` }}
          />
        ))}
      </div>

      {/* Section cards */}
      <div className="mt-10 grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <SkeletonCard
            key={i}
            className="h-[104px]"
            style={{ animationDelay: `${i * 50}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
