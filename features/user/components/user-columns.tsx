import type {ColumnDef} from "@tanstack/table-core";
import {format} from "date-fns";
import {DataTableColumnHeader} from "@/components/ui/data-table-column-header";
import {UserTableRowActions} from "@/features/user/components/user-table-row-actions";
import type {UserTypes} from "@/types/features/user.type";
import {mockDPC} from "@/lib/mock-data/dpc.mock";

const getDpcNama = (dpcId: string | null) => {
  if (!dpcId) return "-";
  return mockDPC.find((d) => d.id === dpcId)?.nama ?? dpcId;
};

export const userColumns: ColumnDef<UserTypes.Service.UserData>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Nama" />
    ),
    cell: ({ row }) => <span>{row.getValue("name")}</span>,
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
    cell: ({ row }) => <span>{row.getValue("email")}</span>,
  },
  {
    accessorKey: "dpcId",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="DPC" />
    ),
    cell: ({ row }) => (
      <span>{getDpcNama(row.getValue("dpcId"))}</span>
    ),
  },
  {
    accessorKey: "memberId",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Terdaftar Anggota" />
    ),
    cell: ({ row }) => (
      <span>{row.getValue("memberId") ? "✓ Ya" : "—"}</span>
    ),
  },
  {
    accessorKey: "lastLoginAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Terakhir Login" />
    ),
    cell: ({ row }) =>
      row.getValue("lastLoginAt") != null ? (
        <span>{format(row.getValue("lastLoginAt"), "yyyy-MM-dd")}</span>
      ) : (
        <span>-</span>
      ),
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Dibuat Pada" />
    ),
    cell: ({ row }) => (
      <span>{format(row.getValue("createdAt"), "yyyy-MM-dd")}</span>
    ),
  },
  {
    id: "actions",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Aksi" />
    ),
    cell: ({ row }) => <UserTableRowActions row={row} />,
  },
];