import { useCallback, useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { Category } from "@/app/types";
import { columns } from "./TableColumns";

type Props = {
  viewMode: string;
  items: Category[] | undefined;
  isLoading: boolean;
  paginationProps?: {
    advanced?: {
      itemsPerPage: number;
      totalItems: number;
      onPageChange: (page: number) => void;
      pageIndex: number;
    };
    isNextDisabled: boolean;
    isPreviousDisabled: boolean;
    onNextClick: () => void;
    onPreviousClick: () => void;
  };
};

export default function DataTableCategory({
  items,
  paginationProps,
  isLoading,
  viewMode,
}: Props) {
  const [isMonthFilterOpen, setIsMonthFilterOpen] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const onSelectedRowsChange = useCallback((rows: Category[]) => {
    setSelectedIds(rows.map((item) => item.id.toString()));
  }, []);
  const onSelectedCardsChange = useCallback((ids: string[]) => {
    setSelectedIds(ids);
  }, []);

  return (
    <div className="mt-3 w-full">
      <DataTable
        onSelectedRowsChange={onSelectedRowsChange}
        paginationProps={paginationProps}
        columns={columns ?? []}
        data={items ?? []}
        isLoading={isLoading}
        moduleColor="hover:bg-emerald-500/10"
        ModulePaginationColor="bg-emerald-500"
      />
    </div>
  );
}
