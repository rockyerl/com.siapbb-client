import type { Row } from "@tanstack/table-core";
import { Delete, MoreHorizontal, Pencil } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { DpcFormDialog } from "@/features/dpc/components/dpc-form-dialog";
import { useDeleteDpc, useUpdateDpc } from "@/features/dpc/hooks/dpc-user-queries";
import { DpcTypes } from "@/types/features/dpc.type";
import DpcData = DpcTypes.Service.DpcData;
import UpdateDpcRequest = DpcTypes.Service.UpdateDpcRequest;

interface DpcTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function DpcTableRowActions<TData>({ row }: DpcTableRowActionsProps<TData>) {
  const [editOpen,   setEditOpen]   = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const updateDpc = useUpdateDpc();
  const deleteDpc = useDeleteDpc();

  const original = row.original as DpcData;

  const onUpdate = (values: unknown) => {
    updateDpc.mutate({ id: original.id, payload: values as UpdateDpcRequest });
    setEditOpen(false);
  };

  const onDelete = () => {
    deleteDpc.mutate(original.id);
    setDeleteOpen(false);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="data-[state=open]:bg-muted flex h-8 w-8 p-0">
            <MoreHorizontal />
            <span className="sr-only">Open Menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          <DropdownMenuItem onClick={() => setEditOpen(true)}>
            <Pencil size={20} /> <span>Sunting</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setDeleteOpen(true)}>
            <Delete size={20} color="red" /> <span>Hapus</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DpcFormDialog
        defaultValues={{
          nama:             original.nama,
          provinsi:         original.provinsi,
          kabKota:          original.kabKota,
          alamatKantor:     original.alamatKantor ?? "",
          kantorTetap:      original.kantorTetap,
          jumlahKecamatan:  original.jumlahKecamatan,
          kecamatanTercakup: original.kecamatanTercakup,
          jumlahPenduduk:   original.jumlahPenduduk,
          jumlahAnggota:    original.jumlahAnggota,
          jumlahPerempuan:  original.jumlahPerempuan,
          status:           original.status,
          ketuaNama:        original.ketuaNama ?? "",
          ketuaNik:         original.ketuaNik  ?? "",
          ketuaHp:          original.ketuaHp   ?? "",
          tanggalBerdiri:   original.tanggalBerdiri ? format(original.tanggalBerdiri, "yyyy-MM-dd") : "",
          dokumenAkteDPC:      original.dokumenAkteDPC      ?? false,
          dokumenSKKemenkumham: original.dokumenSKKemenkumham ?? false,
        }}
        onSubmit={onUpdate}
        open={editOpen}
        setOpen={setEditOpen}
      />

      <ConfirmDialog
        title="Hapus DPC"
        description={`Apakah Anda yakin ingin menghapus "${original.nama}"?`}
        open={deleteOpen}
        setOpen={setDeleteOpen}
        onConfirm={onDelete}
        loading={deleteDpc.isPending}
      />
    </>
  );
}