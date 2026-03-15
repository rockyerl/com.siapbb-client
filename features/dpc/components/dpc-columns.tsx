import type { ColumnDef } from "@tanstack/table-core";
import { format } from "date-fns";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { DpcTableRowActions } from "@/features/dpc/components/dpc-table-row-actions";
import type { DpcTypes } from "@/types/features/dpc.type";

const pct = (a: number, b: number) => b === 0 ? 0 : Math.round((a / b) * 100);

const statusStyle: Record<string, { bg: string; text: string; label: string }> = {
  aktif:        { bg: "rgba(1,184,131,0.10)",  text: "#01B883", label: "Aktif" },
  nonaktif:     { bg: "rgba(148,29,73,0.10)",  text: "#941D49", label: "Nonaktif" },
  dalam_proses: { bg: "rgba(183,149,0,0.10)",  text: "#B79500", label: "Dalam Proses" },
};

export const dpcColumns: ColumnDef<DpcTypes.Service.DpcData>[] = [
  {
    accessorKey: "kode",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Kode DPC" />,
    cell: ({ row }) => (
      <span style={{ fontFamily: "monospace", fontSize: 11, color: "#2C9C49", letterSpacing: "0.03em" }}>
        {row.getValue("kode")}
      </span>
    ),
  },
  {
    accessorKey: "nama",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Nama DPC" />,
    cell: ({ row }) => <span className="font-semibold">{row.getValue("nama")}</span>,
  },
  {
    accessorKey: "provinsi",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Provinsi" />,
    cell: ({ row }) => <span>{row.getValue("provinsi")}</span>,
  },
  {
    accessorKey: "kabKota",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Kab/Kota" />,
    cell: ({ row }) => <span>{row.getValue("kabKota")}</span>,
  },
  {
    accessorKey: "jumlahAnggota",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Anggota" />,
    cell: ({ row }) => (
      <span>{(row.getValue("jumlahAnggota") as number).toLocaleString("id-ID")}</span>
    ),
  },
  {
    id: "cakupanKecamatan",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Kecamatan" />,
    cell: ({ row }) => {
      const data = row.original;
      const p = pct(data.kecamatanTercakup, data.jumlahKecamatan);
      const color = p >= 50 ? "#01B883" : p >= 35 ? "#B79500" : "#941D49";
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color }}>
            {data.kecamatanTercakup}/{data.jumlahKecamatan} ({p}%)
          </span>
          <div style={{ background: "#E1E1E1", borderRadius: 4, height: 4, width: 80, overflow: "hidden" }}>
            <div style={{ width: `${Math.min(p, 100)}%`, height: "100%", background: color, borderRadius: 4 }} />
          </div>
        </div>
      );
    },
  },
  {
    id: "perempuan",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Perempuan" />,
    cell: ({ row }) => {
      const data = row.original;
      const p = pct(data.jumlahPerempuan, data.jumlahAnggota);
      const color = p >= 30 ? "#01B883" : "#941D49";
      return <span style={{ color, fontWeight: 700, fontSize: 12 }}>{p}%</span>;
    },
  },
  {
    accessorKey: "kantorTetap",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Kantor" />,
    cell: ({ row }) => {
      const val = row.getValue("kantorTetap") as boolean;
      return <span style={{ color: val ? "#01B883" : "#941D49", fontWeight: 700 }}>{val ? "✓" : "✗"}</span>;
    },
  },
  {
    id: "dokumen",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Dokumen" />,
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div style={{ display: "flex", gap: 4 }}>
          <span style={{
            fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10,
            background: data.dokumenAkteDPC ? "rgba(1,184,131,0.10)" : "rgba(148,29,73,0.10)",
            color: data.dokumenAkteDPC ? "#01B883" : "#941D49",
            border: `1px solid ${data.dokumenAkteDPC ? "rgba(1,184,131,0.3)" : "rgba(148,29,73,0.3)"}`,
          }}>
            Akte
          </span>
          <span style={{
            fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10,
            background: data.dokumenSKKemenkumham ? "rgba(1,184,131,0.10)" : "rgba(148,29,73,0.10)",
            color: data.dokumenSKKemenkumham ? "#01B883" : "#941D49",
            border: `1px solid ${data.dokumenSKKemenkumham ? "rgba(1,184,131,0.3)" : "rgba(148,29,73,0.3)"}`,
          }}>
            SK
          </span>
        </div>
      );
    },
    enableSorting: false,
  },
  {
    accessorKey: "ketuaNama",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Ketua" />,
    cell: ({ row }) => (
      <span className="max-w-[160px] truncate block text-sm">
        {(row.getValue("ketuaNama") as string) || <span style={{ color: "#CACACA" }}>—</span>}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const s = statusStyle[status] ?? statusStyle["dalam_proses"];
      return (
        <span style={{
          background: s.bg, color: s.text,
          border: `1px solid ${s.text}44`,
          borderRadius: 20, padding: "2px 10px",
          fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
          display: "inline-block", whiteSpace: "nowrap",
        }}>
          {s.label}
        </span>
      );
    },
  },
  {
    accessorKey: "tanggalBerdiri",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Berdiri" />,
    cell: ({ row }) => {
      const val = row.getValue("tanggalBerdiri") as Date | undefined;
      return <span className="text-muted-foreground text-xs">{val ? format(val, "dd/MM/yyyy") : "—"}</span>;
    },
  },
  {
    id: "actions",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Aksi" />,
    cell: ({ row }) => <DpcTableRowActions row={row} />,
  },
];