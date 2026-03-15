import type { Table } from "@tanstack/table-core";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DataTableViewOptions } from "@/components/ui/data-table-view-options";
import { Input } from "@/components/ui/input";
import { DpcFormDialog } from "@/features/dpc/components/dpc-form-dialog";
import { DpcTypes } from "@/types/features/dpc.type";
import { useCreateDpc } from "@/features/dpc/hooks/dpc-user-queries";
import CreateDpcRequest = DpcTypes.Service.CreateDpcRequest;

interface DpcTableToolbarProps<TData> {
  table: Table<TData>;
  search: string;
  setSearch: (value: string) => void;
}

export function DpcTableToolbar<TData>({ table, search, setSearch }: DpcTableToolbarProps<TData>) {
  const [open, setOpen] = useState(false);
  const mutation = useCreateDpc();
  const isFiltered = table.getState().columnFilters.length > 0;

  const onCreate = (values: unknown) => {
    mutation.mutate(values as CreateDpcRequest);
    setOpen(false);
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Cari kode, nama, kab/kota, ketua..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-8 w-[200px] lg:w-[300px]"
        />
        {(search || isFiltered) && (
          <Button
            variant="ghost"
            onClick={() => { setSearch(""); table.resetColumnFilters(); }}
            className="h-8 px-2 lg:px-3"
          >
            Reset <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex gap-3">
        <DataTableViewOptions table={table} />
        <DpcFormDialog
          onSubmit={onCreate}
          open={open}
          setOpen={setOpen}
          triggerLabel={(<><Plus className="ml-2 h-4 w-4" /> Tambah DPC</>) as unknown as React.ReactNode}
        />
      </div>
    </div>
  );
}