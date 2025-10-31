import { useUpdateSearchParams } from "@/app/hooks/use-set-search-param";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";
import { useState, useEffect } from "react";

export default function Search() {
  const [searchValue, setSearchValue] = useState("");
  const { setMultipleSearchParams, deleteSearchParam } =
    useUpdateSearchParams();
  const [debouncedValue, setDebouncedValue] = useState("");

  // Debounce the search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(searchValue);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchValue]);

  // Update search params when the debounced value changes
  useEffect(() => {
    if (debouncedValue) {
      setMultipleSearchParams([
        {
          name: "search",
          value: debouncedValue,
        },
        {
          name: "page",
          value: "1",
        },
      ]);
    } else {
      deleteSearchParam("search");
    }
  }, [debouncedValue, setMultipleSearchParams, deleteSearchParam]);

  return (
    <form className="relative" onSubmit={(e) => e.preventDefault()}>
      <SearchIcon className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 absolute top-1/2 left-4 -translate-y-1/2 size-5 scale-95 " />
      <Input
        onChange={(e) => setSearchValue(e.target.value)}
        value={searchValue}
        type="text"
        placeholder="Search ..."
        className="pl-12 text-sm h-10 pr-12 placeholder:!font-medium border-opacity-50 rounded-lg border"
      />
    </form>
  );
}
