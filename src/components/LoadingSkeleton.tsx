export function ScanResultSkeleton() {
    return (
      <div className="glass p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="skeleton w-12 h-12 rounded-full" />
          <div className="space-y-2 flex-1">
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton h-3 w-1/2" />
          </div>
        </div>
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-4/5" />
        <div className="skeleton h-24 w-full rounded-xl" />
        <div className="skeleton h-3 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
      </div>
    );
  }
  
  export function DashboardCardSkeleton() {
    return (
      <div className="glass p-5 space-y-3">
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-8 w-1/3" />
        <div className="skeleton h-3 w-2/3" />
      </div>
    );
  }
  
  export function HistoryCardSkeleton() {
    return (
      <div className="glass p-4 space-y-2">
        <div className="flex justify-between">
          <div className="skeleton h-4 w-1/3" />
          <div className="skeleton h-4 w-16 rounded-full" />
        </div>
        <div className="skeleton h-3 w-1/2" />
        <div className="skeleton h-2 w-full rounded-full" />
      </div>
    );
  }