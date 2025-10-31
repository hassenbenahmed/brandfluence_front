"use client";
import { useQuery } from "@tanstack/react-query";
import { parseAsInteger, useQueryState as useSearchParamsState } from "nuqs";
import { useRouter, useSearchParams } from "next/navigation";
import { Category } from "@/app/types";
import { graphqlClient } from "@/lib/graphql-client";
import DataTableCategory from "./_components/DataTableCategory";
import BreadCrumbList from "@/components/shared/BreadCrumbList";

const ITEMS_PER_PAGE = 10;

const QUERY = `
query allCategories($isActive: Boolean, $offset: Int, $first: Int) {
  allCategories(isActive: $isActive, offset: $offset, first: $first) {
    edges {
      node {
        id
        name
        description
        isActive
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

export default function Page() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [page, setPage] = useSearchParamsState(
    "page",
    parseAsInteger.withDefault(1)
  );

  const search = searchParams.get("search") || "";
  const isActive = searchParams.get("isActive") || "";

  const { isFetching, data } = useQuery<DataType>({
    queryKey: ["equipments", page, search, isActive],
    queryFn: () =>
      graphqlClient.request(QUERY, {
        first: ITEMS_PER_PAGE,
        offset: (page - 1) * ITEMS_PER_PAGE,
      }),
  });

  const options = [
    { id: "true", label: "Active" },
    { id: "false", label: "Inactive" },
  ];

  const totalItems = data?.allCategories?.totalCount ?? 0;
  const hasNextPage = data?.allCategories?.pageInfo?.hasNextPage ?? false;
  const hasPreviousPage =
    data?.allCategories?.pageInfo?.hasPreviousPage ?? false;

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
      {/* <div className="flex items-center flex-col md:flex-row gap-2 w-full"> */}
      {/* <Search />
        <FilterButton filterName="isActive" options={options} />
        <div className="flex flex-1 justify-end">
          <Button
            variant="primary"
            className="py-5"
            onClick={() => router.push("/equipment/create")}
          >
            <Plus className="text-white" />
            Create
          </Button>
        </div>
      </div> */}
      <div className="flex items-center justify-between gap-2 w-full">
        <DataTableCategory
          isLoading={isFetching}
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
