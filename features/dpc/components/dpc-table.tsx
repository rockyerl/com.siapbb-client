"use client";
import { useReactTable } from "@tanstack/react-table";
import {
  getCoreRowModel, getPaginationRowModel, getSortedRowModel,
  type PaginationState, type SortingState,
} from "@tanstack/table-core";
import { useMemo, useState } from "react";
import { DataGrid } from "@/components/data-grid";
import { dpcColumns } from "@/features/dpc/components/dpc-columns";
import { DpcTableToolbar } from "@/features/dpc/components/dpc-table-toolbar";
import { useDpcs } from "@/features/dpc/hooks/dpc-user-queries";
import type { DpcTypes } from "@/types/features/dpc.type";
import { type Query, QueryDirection } from "@/types/lib/query.type";

export function DpcTable() {
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [sorting,    setSorting]    = useState<SortingState>([]);
  const [search,     setSearch]     = useState("");

  const queryParams = useMemo(() => {
    const sortBy    = sorting[0]?.id ?? "createdAt";
    const direction = sorting[0]?.desc ? QueryDirection.DESC : QueryDirection.ASC;
    return { page: pagination.pageIndex + 1, itemPerPage: pagination.pageSize, sortBy, direction, search };
  }, [pagination, sorting, search]);

  const { data, isLoading, isError } = useDpcs(queryParams);
  const dpcData   = (data?.data as Query.Pagination<DpcTypes.Service.DpcData>)?.items ?? [];
  const totalCount = (data?.data as Query.Pagination<DpcTypes.Service.DpcData>)?.count ?? 0;

  const table = useReactTable({
    data: dpcData,
    columns: dpcColumns,
    pageCount: Math.ceil(totalCount / pagination.pageSize),
    state: { pagination, sorting },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: true,
    manualSorting: true,
  });

  return (
    <div className="space-y-4">
      <DpcTableToolbar table={table} search={search} setSearch={setSearch} />
      <div className="overflow-x-auto rounded-lg border border-border">
        <div className="min-w-max">
          <DataGrid
            table={table}
            columnsLength={dpcColumns.length}
            isLoading={isLoading}
            isError={isError}
          />
        </div>
      </div>
    </div>
  );
}