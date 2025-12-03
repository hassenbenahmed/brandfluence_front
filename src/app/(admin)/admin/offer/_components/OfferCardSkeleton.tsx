import { Skeleton } from "@/components/ui/skeleton";

const OfferCardSkeleton = () => {
  return (
    <div className="bg-slate-800/50 border-slate-700/50 p-6 rounded-2xl">
      <div className="flex items-start justify-between mb-4">
        <Skeleton className="h-6 w-24 bg-slate-700/70 rounded-full" />
        <div className="text-right">
          <Skeleton className="h-3 w-16 bg-slate-700/70 mb-1 ml-auto" />
          <Skeleton className="h-4 w-12 bg-slate-700/70 ml-auto" />
        </div>
      </div>
      <Skeleton className="h-6 w-3/4 bg-slate-700/70 mb-3" />
      <Skeleton className="h-3 w-16 bg-slate-700/70 mb-2" />
      <Skeleton className="h-4 w-full bg-slate-700/70 mb-4" />
      <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-slate-700/50">
        <div>
          <Skeleton className="h-3 w-24 bg-slate-700/70 mb-1" />
          <Skeleton className="h-6 w-12 bg-slate-700/70" />
        </div>
        <div>
          <Skeleton className="h-3 w-20 bg-slate-700/70 mb-1" />
          <Skeleton className="h-5 w-28 bg-slate-700/70" />
        </div>
      </div>
      <Skeleton className="h-3 w-20 bg-slate-700/70 mb-1" />
      <Skeleton className="h-4 w-full bg-slate-700/70 mb-2" />
      <Skeleton className="h-4 w-4/5 bg-slate-700/70 mb-4" />
      <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
        <Skeleton className="h-4 w-32 bg-slate-700/70" />
        <Skeleton className="h-9 w-20 bg-slate-700/70 rounded-lg" />
      </div>
    </div>
  );
};

export default OfferCardSkeleton;
