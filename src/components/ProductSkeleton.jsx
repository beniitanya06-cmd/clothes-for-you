import React from 'react';

export default function ProductSkeleton() {
  return (
    <div
      className="flex flex-col bg-surface border border-border rounded-md overflow-hidden animate-pulse"
      aria-hidden="true"
    >
      <div className="aspect-[3/4] w-full bg-surface-subtle relative">
        <div className="absolute top-2.5 left-2.5 h-4 w-16 bg-surface-muted rounded-xs" />
      </div>
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between space-y-3">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="h-4 bg-surface-subtle rounded-xs w-3/4" />
            <div className="h-4 bg-surface-subtle rounded-xs w-12 shrink-0" />
          </div>
          <div className="h-3 bg-surface-muted rounded-xs w-5/6" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-surface-subtle" />
            <span className="w-3.5 h-3.5 rounded-full bg-surface-subtle" />
            <span className="w-3.5 h-3.5 rounded-full bg-surface-subtle" />
          </div>
          <div className="h-7 w-20 bg-surface-subtle rounded-sm" />
        </div>
      </div>
    </div>
  );
}
