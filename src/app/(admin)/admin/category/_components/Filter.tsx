import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";

interface Props {
  search: string;
  setSearch: (value: string) => void;
  isActiveFilter: "true" | "false" | "all";
  setIsActiveFilter: (value: "true" | "false" | "all") => void;
  setPage: (value: number) => void;
  hasActiveFilters: boolean;
  clearFilters: () => void;
}

const Filter = ({
  search,
  setSearch,
  setPage,
  isActiveFilter,
  setIsActiveFilter,
  hasActiveFilters,
  clearFilters,
}: Props) => {
  return (
    <div className="flex items-center gap-3 w-full mt-6 mb-4">
      <Input
        placeholder="Search by name..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        className="max-w-sm bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
      />

      <Select
        value={isActiveFilter}
        onValueChange={(value) => {
          setIsActiveFilter(value as "true" | "false" | "all");
          setPage(1);
        }}
      >
        <SelectTrigger className="w-[180px] bg-slate-700 border-slate-600 text-white">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent className="bg-slate-700 border-slate-600">
          <SelectItem value="all" className="text-white">
            All
          </SelectItem>
          <SelectItem value="true" className="text-white">
            Active
          </SelectItem>
          <SelectItem value="false" className="text-white">
            Inactive
          </SelectItem>
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button
          onClick={clearFilters}
          variant="outline"
          className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:text-white"
        >
          <X className="mr-2 h-4 w-4" />
          Clear Filters
        </Button>
      )}
    </div>
  );
};

export default Filter;
