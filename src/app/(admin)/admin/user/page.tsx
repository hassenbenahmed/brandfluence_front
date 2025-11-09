"use client";
import { useQuery } from "@tanstack/react-query";
import { parseAsInteger, useQueryState as useSearchParamsState } from "nuqs";
import { DataType, QUERY } from "./_components/constant";
import { graphqlClient } from "@/lib/graphql-client";
import { ITEMS_PER_PAGE, USERS_KEY } from "@/constant";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import BreadCrumbList from "@/components/shared/BreadCrumbList";
import DataTableUser from "./_components/DataTableUser";
const page = () => {
  const [page, setPage] = useSearchParamsState(
    "page",
    parseAsInteger.withDefault(1)
  );

  const { isFetching, data } = useQuery<DataType>({
    queryKey: [USERS_KEY, page],
    queryFn: () => {
      return graphqlClient.request(QUERY, {
        first: ITEMS_PER_PAGE,
        offset: (page - 1) * ITEMS_PER_PAGE,
      });
    },
  });

  const totalItems = data?.allUsers?.totalCount ?? 0;
  const hasNextPage = data?.allUsers?.pageInfo?.hasNextPage ?? false;
  const hasPreviousPage = data?.allUsers?.pageInfo?.hasPreviousPage ?? false;

  return (
    <section className="min-h-screen  flex flex-col items-start justify-start">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-10 bg-linear-to-b from-emerald-400 to-emerald-600 rounded-full" />
          <h1 className="text-3xl font-semibold text-white">
            Users&nbsp;
            <span className="text-sm font-medium text-emerald-400">
              ({totalItems})
            </span>
          </h1>
        </div>
        <Button
          // onClick={() => router.push("/admin/category/create-category")}
          className="bg-emerald-500 hover:bg-emerald-600 text-white border-0"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>
      <BreadCrumbList
        breadCrumbs={[
          { label: "Dashboard", href: "/admin" },
          { label: "User", href: "/admin/user" },
        ]}
      />

      {/* <Filter
        search={search}
        setSearch={setSearch}
        setPage={setPage}
        isActiveFilter={isActiveFilter}
        setIsActiveFilter={setIsActiveFilter}
        hasActiveFilters={hasActiveFilters}
        clearFilters={clearFilters}
      /> */}

      <div className="flex items-center justify-between gap-2 w-full">
        <DataTableUser
          isLoading={isFetching}
          orderBy={"orderBy"}
          onOrderChange={(newOrderBy) => {
            // setOrderBy(newOrderBy as "name" | "-name" | "created" | "-created");
            // setPage(1);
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
          items={data?.allUsers?.edges.map((edge) => edge.node) || []}
        />
      </div>
    </section>
  );
};

export default page;
