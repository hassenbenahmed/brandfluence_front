"use client";
import { useQuery } from "@tanstack/react-query";
import {
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryState as useSearchParamsState,
} from "nuqs";
import { Category } from "@/app/types";
import { graphqlClient } from "@/lib/graphql-client";
import DataTableCategory from "./_components/DataTableCategory";
import BreadCrumbList from "@/components/shared/BreadCrumbList";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES_KEY, ITEMS_PER_PAGE } from "@/constant";

export default function Page() {
  const [page, setPage] = useSearchParamsState(
    "page",
    parseAsInteger.withDefault(1)
  );

  const [search, setSearch] = useSearchParamsState(
    "search",
    parseAsString.withDefault("")
  );

  const [isActiveFilter, setIsActiveFilter] = useSearchParamsState(
    "isActive",
    parseAsStringEnum(["true", "false", "all"]).withDefault("all")
  );

  const [orderBy, setOrderBy] = useSearchParamsState(
    "orderBy",
    parseAsStringEnum(["name", "-name", "created", "-created"]).withDefault(
      "name"
    )
  );

  const { isFetching, data } = useQuery<DataType>({
    queryKey: [CATEGORIES_KEY, page, search, isActiveFilter, orderBy],
    queryFn: () => {
      const variables: any = {
        first: ITEMS_PER_PAGE,
        offset: (page - 1) * ITEMS_PER_PAGE,
      };

      // Only add optional parameters if they have values
      if (search) {
        variables.name_Istartswith = search;
      }

      if (isActiveFilter !== "all") {
        variables.is_active = isActiveFilter === "true";
      }

      if (orderBy) {
        variables.order_by = orderBy;
      }

      return graphqlClient.request(QUERY, variables);
    },
  });

  const options = [
    { id: "true", label: "Active" },
    { id: "false", label: "Inactive" },
  ];

  const totalItems = data?.allCategories?.totalCount ?? 0;
  const hasNextPage = data?.allCategories?.pageInfo?.hasNextPage ?? false;
  const hasPreviousPage =
    data?.allCategories?.pageInfo?.hasPreviousPage ?? false;

  const hasActiveFilters =
    search !== "" || isActiveFilter !== "all" || orderBy !== "name";

  const clearFilters = () => {
    setSearch("");
    setIsActiveFilter("all");
    setOrderBy("name");
    setPage(1);
  };

  return (
    <section className="min-h-screen pageBackgroundColor flex flex-col items-start justify-start  p-14 ">
      <h1 className="text-3xl font-semibold mb-3 text-white">
        Categories&nbsp;
        <span className="text-sm font-medium text-slate-400">
          ({totalItems})
        </span>
      </h1>
      <BreadCrumbList
        breadCrumbs={[
          { label: "Dashboard", href: "/admin" },
          { label: "Category", href: "/admin/category" },
        ]}
      />

      {/* Filters */}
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

      <div className="flex items-center justify-between gap-2 w-full">
        <DataTableCategory
          isLoading={isFetching}
          orderBy={orderBy}
          onOrderChange={(newOrderBy) => {
            setOrderBy(newOrderBy as "name" | "-name" | "created" | "-created");
            setPage(1);
          }}
          paginationProps={{
            advanced: {
              totalItems,
              onPageChange: setPage,
              pageIndex: page,
              itemsPerPage: ITEMS_PER_PAGE,
            },
            isNextDisabled: !hasNextPage,
            isPreviousDisabled: !hasPreviousPage,
            onNextClick: () => setPage(page + 1),
            onPreviousClick: () => setPage(page - 1),
          }}
          items={data?.allCategories?.edges.map((edge) => edge.node) || []}
          viewMode={"list"}
        />
      </div>
    </section>
  );
}

export type DataType = {
  allCategories: {
    edges: Array<{
      node: Category;
    }>;
    pageInfo: {
      hasPreviousPage: boolean;
      hasNextPage: boolean;
    };
    totalCount: number;
  };
};

const QUERY = `
query allCategories($isActive: Boolean, $offset: Int, $first: Int, $orderBy: String, $nameIstartswith: String) {
  allCategories(
    isActive: $isActive
    offset: $offset
    first: $first
    name_Icontains: $nameIstartswith
    ordering: $orderBy
  ) {
    edges {
      node {
        id
        name
        description
        isActive
        created
        modified
      }
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
    }
    totalCount
  }
}
`;
