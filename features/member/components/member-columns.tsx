import type {ColumnDef} from "@tanstack/table-core";
import {format} from "date-fns";
import {DataTableColumnHeader} from "@/components/ui/data-table-column-header";
import {MemberTableRowActions} from "@/features/member/components/member-table-row-actions";
import type {MemberTypes} from "@/types/features/member.type";

const statusVerifikasiStyle: Record<string, { bg: string; text: string; label: string }> = {
  terverifikasi: { bg: "rgba(1,184,131,0.10)",  text: "#01B883", label: "Terverifikasi" },
  pending:       { bg: "rgba(183,149,0,0.10)",   text: "#B79500", label: "Pending" },
  ditolak:       { bg: "rgba(148,29,73,0.10)",   text: "#941D49", label: "Ditolak" },
};

export const memberColumns: ColumnDef<MemberTypes.Service.MemberData>[] = [
  {
    accessorKey: "id",
    header: ({column}) => <DataTableColumnHeader column={column} title="Id Anggota" />,
    cell: ({row}) => <span>{row.getValue("id")}</span>,
  },
  {
    accessorKey: "fotoKtp",
    header: ({column}) => <DataTableColumnHeader column={column} title="Foto KTP" />,
    cell: ({row}) => {
      const foto = row.getValue("fotoKtp") as string | undefined;
      if (!foto) {
        return (
          <div className="h-10 w-16 rounded bg-muted flex items-center justify-center text-[10px] text-muted-foreground">
            Tidak ada
          </div>
        );
      }
      return (
        <a href={foto} target="_blank" rel="noopener noreferrer">
          <img src={foto} alt="Foto KTP" className="h-10 w-16 rounded object-cover border border-border hover:opacity-80 transition-opacity" />
        </a>
      );
    },
    enableSorting: false,
  },
  {
    accessorKey: "nik",
    header: ({column}) => <DataTableColumnHeader column={column} title="NIK" />,
    cell: ({row}) => <span>{row.getValue("nik")}</span>,
  },
  {
    accessorKey: "namaLengkap",
    header: ({column}) => <DataTableColumnHeader column={column} title="Nama Lengkap" />,
    cell: ({row}) => <span>{row.getValue("namaLengkap")}</span>,
  },
  {
    accessorKey: "tempatLahir",
    header: ({column}) => <DataTableColumnHeader column={column} title="Tempat Lahir" />,
    cell: ({row}) => <span>{row.getValue("tempatLahir")}</span>,
  },
  {
    accessorKey: "tanggalLahir",
    header: ({column}) => <DataTableColumnHeader column={column} title="Tanggal Lahir" />,
    cell: ({row}) => <span>{format(row.getValue("tanggalLahir"), "dd/MM/yyyy")}</span>,
  },
  {
    accessorKey: "jenisKelamin",
    header: ({column}) => <DataTableColumnHeader column={column} title="Jenis Kelamin" />,
    cell: ({row}) => <span>{row.getValue("jenisKelamin") === "L" ? "Laki-laki" : "Perempuan"}</span>,
  },
  {
    accessorKey: "provinsi",
    header: ({column}) => <DataTableColumnHeader column={column} title="Provinsi" />,
    cell: ({row}) => <span>{row.getValue("provinsi")}</span>,
  },
  {
    accessorKey: "kabKota",
    header: ({column}) => <DataTableColumnHeader column={column} title="Kab/Kota" />,
    cell: ({row}) => <span>{row.getValue("kabKota")}</span>,
  },
  {
    accessorKey: "kecamatan",
    header: ({column}) => <DataTableColumnHeader column={column} title="Kecamatan" />,
    cell: ({row}) => <span>{row.getValue("kecamatan")}</span>,
  },
  {
    accessorKey: "alamat",
    header: ({column}) => <DataTableColumnHeader column={column} title="Alamat" />,
    cell: ({row}) => <span className="max-w-[200px] truncate block">{row.getValue("alamat")}</span>,
  },
  {
    accessorKey: "nomorHp",
    header: ({column}) => <DataTableColumnHeader column={column} title="Nomor HP" />,
    cell: ({row}) => <span>{row.getValue("nomorHp")}</span>,
  },
  {
    accessorKey: "statusVerifikasi",
    header: ({column}) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({row}) => {
      const status = row.getValue("statusVerifikasi") as string;
      const s = statusVerifikasiStyle[status] ?? statusVerifikasiStyle["pending"];
      return (
        <span style={{
          background: s.bg, color: s.text,
          border: `1px solid ${s.text}44`,
          borderRadius: 20, padding: "2px 10px",
          fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
          display: "inline-block",
        }}>
          {s.label}
        </span>
      );
    },
  },
  {
    accessorKey: "dokumenKta",
    header: ({column}) => <DataTableColumnHeader column={column} title="KTA" />,
    cell: ({row}) => {
      const val = row.getValue("dokumenKta") as boolean;
      return <span style={{ color: val ? "#01B883" : "#941D49", fontWeight: 700 }}>{val ? "✓" : "✗"}</span>;
    },
  },
  {
    accessorKey: "dokumenKtp",
    header: ({column}) => <DataTableColumnHeader column={column} title="KTP-el" />,
    cell: ({row}) => {
      const val = row.getValue("dokumenKtp") as boolean;
      return <span style={{ color: val ? "#01B883" : "#941D49", fontWeight: 700 }}>{val ? "✓" : "✗"}</span>;
    },
  },
  {
    id: "actions",
    header: ({column}) => <DataTableColumnHeader column={column} title="Aksi" />,
    cell: ({row}) => <MemberTableRowActions row={row} />,
  },
];