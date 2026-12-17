import React from 'react';

export function Skeleton({ className = 'h-4 w-full rounded-chip' }) {
  return (
    <div
      className={`animate-pulse bg-subtle/70 ${className}`}
      aria-hidden="true"
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-surface rounded-card p-4 border border-subtle shadow-card space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton className="h-14 w-14 rounded-chip shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-2/3 rounded-lg" />
          <Skeleton className="h-3 w-1/2 rounded-lg" />
        </div>
      </div>
      <Skeleton className="h-3 w-full rounded-lg" />
    </div>
  );
}
