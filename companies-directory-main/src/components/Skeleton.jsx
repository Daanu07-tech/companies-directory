function Skeleton({ className = "" }) {
  return <div className={`skeleton ${className}`} />;
}

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-card-header">
        <Skeleton className="skeleton-avatar" />
        <div className="skeleton-card-heading">
          <Skeleton className="skeleton-title" />
          <Skeleton className="skeleton-subtitle" />
        </div>
      </div>

      <Skeleton className="skeleton-description" />
      <Skeleton className="skeleton-description short" />

      <div className="skeleton-card-footer">
        <Skeleton className="skeleton-tag" />
        <Skeleton className="skeleton-action" />
      </div>
    </div>
  );
}

export default Skeleton;
