import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Search,
  UserCheck,
  UserX,
  Filter as FilterIcon,
  X,
} from "lucide-react";

interface Props {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filterRole: string | null;
  setFilterRole: (value: string | null) => void;
  filterVerification: string | null;
  setFilterVerification: (value: string | null) => void;
  hasActiveFilters?: boolean;
  clearFilters?: () => void;
}

const Filter = (props: Props) => {
  const {
    searchQuery,
    setSearchQuery,
    filterRole,
    setFilterRole,
    filterVerification,
    setFilterVerification,
    hasActiveFilters,
    clearFilters,
  } = props;

  return (
    <div className="flex flex-col gap-4 w-full mt-6 mb-6">
      <div className="flex items-center gap-3 w-full">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-slate-500" />
          <Input
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-700 border-emerald-500/30 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:ring-emerald-500/20"
          />
        </div>

        {hasActiveFilters && clearFilters && (
          <Button
            onClick={clearFilters}
            variant="outline"
            className="bg-slate-700 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300 hover:border-emerald-500"
          >
            <X className="mr-2 h-4 w-4" />
            Clear Filters
          </Button>
        )}
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <FilterIcon className="size-4 text-emerald-400" />
          <span className="text-sm text-slate-300 font-medium">Role:</span>
          <Button
            onClick={() => setFilterRole(null)}
            variant="outline"
            size="sm"
            className={cn(
              "h-8 text-xs transition-all",
              filterRole === null || filterRole === ""
                ? "bg-emerald-600 hover:bg-emerald-700 border-emerald-500 text-white"
                : "border-emerald-500/30 bg-slate-700 text-slate-300 hover:bg-emerald-500/10 hover:text-emerald-300 hover:border-emerald-500"
            )}
          >
            All
          </Button>
          <Button
            onClick={() => setFilterRole("INFLUENCER")}
            variant="outline"
            size="sm"
            className={cn(
              "h-8 text-xs transition-all",
              filterRole === "INFLUENCER"
                ? "bg-purple-600 hover:bg-purple-700 border-purple-500 text-white"
                : "border-emerald-500/30 bg-slate-700 text-slate-300 hover:bg-purple-500/10 hover:text-purple-300 hover:border-purple-500"
            )}
          >
            Influencers
          </Button>
          <Button
            onClick={() => setFilterRole("COMPANY")}
            variant="outline"
            size="sm"
            className={cn(
              "h-8 text-xs transition-all",
              filterRole === "COMPANY"
                ? "bg-blue-600 hover:bg-blue-700 border-blue-500 text-white"
                : "border-emerald-500/30 bg-slate-700 text-slate-300 hover:bg-blue-500/10 hover:text-blue-300 hover:border-blue-500"
            )}
          >
            Companies
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-300 font-medium">
            Verification:
          </span>
          <Button
            onClick={() => setFilterVerification(null)}
            variant="outline"
            size="sm"
            className={cn(
              "h-8 text-xs transition-all",
              filterVerification === null || filterVerification === ""
                ? "bg-emerald-600 hover:bg-emerald-700 border-emerald-500 text-white"
                : "border-emerald-500/30 bg-slate-700 text-slate-300 hover:bg-emerald-500/10 hover:text-emerald-300 hover:border-emerald-500"
            )}
          >
            All
          </Button>
          <Button
            onClick={() => setFilterVerification("verified")}
            variant="outline"
            size="sm"
            className={cn(
              "h-8 text-xs transition-all",
              filterVerification === "verified"
                ? "bg-emerald-600 hover:bg-emerald-700 border-emerald-500 text-white"
                : "border-emerald-500/30 bg-slate-700 text-slate-300 hover:bg-emerald-500/10 hover:text-emerald-300 hover:border-emerald-500"
            )}
          >
            <UserCheck className="size-3 mr-1" />
            Verified
          </Button>
          <Button
            onClick={() => setFilterVerification("not_verified")}
            variant="outline"
            size="sm"
            className={cn(
              "h-8 text-xs transition-all",
              filterVerification === "not_verified"
                ? "bg-yellow-600 hover:bg-yellow-700 border-yellow-500 text-white"
                : "border-emerald-500/30 bg-slate-700 text-slate-300 hover:bg-yellow-500/10 hover:text-yellow-300 hover:border-yellow-500"
            )}
          >
            <UserX className="size-3 mr-1" />
            Pending
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Filter;
