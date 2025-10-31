import { useCallback, useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { Category } from "@/app/types";
import { createColumns } from "./TableColumns";
import { toast } from "sonner";

type Props = {
  viewMode: string;
  items: Category[] | undefined;
  isLoading: boolean;
  orderBy: string;
  onOrderChange: (orderBy: string) => void;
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
  orderBy,
  onOrderChange,
}: Props) {
  const [isMonthFilterOpen, setIsMonthFilterOpen] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const onSelectedRowsChange = useCallback((rows: Category[]) => {
    setSelectedIds(rows.map((item) => item.id.toString()));
  }, []);

  const onSelectedCardsChange = useCallback((ids: string[]) => {
    setSelectedIds(ids);
  }, []);

  const handleDeleteSelected = useCallback((rows: Category[]) => {
    const ids = rows.map((row) => row.id);
    console.log("Deleting categories with IDs:", ids);
    // TODO: Implement actual delete mutation
    toast.success(`${ids.length} item(s) will be deleted`);
  }, []);

  const columns = createColumns(orderBy, onOrderChange);

  return (
    <div className="mt-3 w-full">
      <DataTable
        onSelectedRowsChange={onSelectedRowsChange}
        onDeleteSelected={handleDeleteSelected}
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
