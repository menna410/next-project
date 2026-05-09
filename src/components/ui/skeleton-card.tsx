"use client";

export function SkeletonCard({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`skeleton-card ${className}`}
      style={style}
      aria-hidden
    />
  );
}

