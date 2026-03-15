"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// ── Wilayah data ──────────────────────────────────────────────────────────────
const wilayahData: Record<string, string[]> = {
  "Jawa Barat":       ["Kota Bandung","Kabupaten Bandung","Kota Bogor","Kota Depok","Kabupaten Bekasi","Kota Bekasi","Kabupaten Cirebon","Kabupaten Garut","Kabupaten Sukabumi","Kota Sukabumi"],
  "DKI Jakarta":      ["Jakarta Selatan","Jakarta Timur","Jakarta Pusat","Jakarta Utara","Jakarta Barat","Kepulauan Seribu"],
  "Jawa Timur":       ["Kota Surabaya","Kota Malang","Kabupaten Malang","Kabupaten Sidoarjo","Kota Mojokerto","Kabupaten Gresik","Kota Kediri","Kabupaten Jember"],
  "Jawa Tengah":      ["Kota Semarang","Kota Solo","Kabupaten Semarang","Kabupaten Klaten","Kota Magelang","Kabupaten Banyumas","Kota Salatiga"],
  "DI Yogyakarta":    ["Kota Yogyakarta","Kabupaten Sleman","Kabupaten Bantul","Kabupaten Gunungkidul","Kabupaten Kulonprogo"],
  "Sumatera Utara":   ["Kota Medan","Kabupaten Deli Serdang","Kota Binjai","Kota Pematangsiantar","Kabupaten Serdang Bedagai"],
  "Sulawesi Selatan": ["Kota Makassar","Kabupaten Gowa","Kabupaten Maros","Kota Parepare","Kabupaten Bone"],
  "Sumatera Selatan": ["Kota Palembang","Kabupaten Banyuasin","Kota Prabumulih","Kabupaten Ogan Komering Ilir"],
  "Bali":             ["Kota Denpasar","Kabupaten Badung","Kabupaten Gianyar","Kabupaten Tabanan","Kabupaten Buleleng"],
  "Kalimantan Timur": ["Kota Samarinda","Kota Balikpapan","Kabupaten Kutai Kartanegara","Kota Bontang"],
  "Riau":             ["Kota Pekanbaru","Kabupaten Kampar","Kota Dumai","Kabupaten Rokan Hulu"],
  "Sumatera Barat":   ["Kota Padang","Kota Bukittinggi","Kabupaten Agam","Kabupaten Solok"],
  "Banten":           ["Kota Tangerang","Kota Tangerang Selatan","Kota Serang","Kabupaten Tangerang","Kabupaten Lebak"],
  "Lampung":          ["Kota Bandar Lampung","Kabupaten Lampung Selatan","Kota Metro","Kabupaten Pringsewu"],
};

// ── Schema ────────────────────────────────────────────────────────────────────
// Satu schema tunggal — kode optional, divalidasi manual saat create
const formSchema = z.object({
  kode:               z.string().optional(),
  nama:               z.string().min(1, "Nama DPC harus diisi"),
  provinsi:           z.string().min(1, "Provinsi harus dipilih"),
  kabKota:            z.string().min(1, "Kab/Kota harus dipilih"),
  alamatKantor:       z.string().optional(),
  kantorTetap:        z.boolean(),
  jumlahKecamatan:    z.coerce.number().min(1, "Harus diisi"),
  kecamatanTercakup:  z.coerce.number().min(0),
  jumlahPenduduk:     z.coerce.number().min(0),
  jumlahAnggota:      z.coerce.number().min(0),
  jumlahPerempuan:    z.coerce.number().min(0),
  status:             z.enum(["aktif", "nonaktif", "dalam_proses"] as const),
  ketuaNama:          z.string().optional(),
  ketuaNik:           z.string().optional(),
  ketuaHp:            z.string().optional(),
  tanggalBerdiri:     z.string().optional(),
  dokumenAkteDPC:     z.boolean(),
  dokumenSKKemenkumham: z.boolean(),
}).superRefine((data, ctx) => {
  // Validasi kode hanya saat create (kode tidak kosong tapi format salah)
  if (data.kode !== undefined && data.kode !== "" && !/^DPC-\d{4}-\d{3}$/.test(data.kode)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Format: DPC-XXXX-XXX", path: ["kode"] });
  }
});

type FormValues = z.infer<typeof formSchema>;

interface DpcFormDialogProps {
  defaultValues?: Partial<FormValues> & { kode?: string };
  onSubmit: (values: FormValues) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerLabel?: React.ReactNode;
}

// ── Checkbox sederhana tanpa dependency ──────────────────────────────────────
function SimpleCheckbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13 }}>
      <div
        onClick={() => onChange(!checked)}
        style={{
          width: 16, height: 16, borderRadius: 4, flexShrink: 0,
          border: `2px solid ${checked ? "#0E5A38" : "#CACACA"}`,
          background: checked ? "#0E5A38" : "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", transition: "all 0.12s",
        }}
      >
        {checked && <span style={{ color: "#fff", fontSize: 10, lineHeight: 1, fontWeight: 700 }}>✓</span>}
      </div>
      {label}
    </label>
  );
}

export const DpcFormDialog = ({
                                defaultValues, onSubmit, open, setOpen, triggerLabel,
                              }: DpcFormDialogProps) => {
  const isEdit = !!defaultValues;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema) as import("react-hook-form").Resolver<FormValues>,
    defaultValues: defaultValues ? {
      kode:                 defaultValues.kode                 ?? "",
      nama:                 defaultValues.nama                 ?? "",
      provinsi:             defaultValues.provinsi             ?? "",
      kabKota:              defaultValues.kabKota              ?? "",
      alamatKantor:         defaultValues.alamatKantor         ?? "",
      kantorTetap:          defaultValues.kantorTetap          ?? false,
      jumlahKecamatan:      defaultValues.jumlahKecamatan      ?? 0,
      kecamatanTercakup:    defaultValues.kecamatanTercakup    ?? 0,
      jumlahPenduduk:       defaultValues.jumlahPenduduk       ?? 0,
      jumlahAnggota:        defaultValues.jumlahAnggota        ?? 0,
      jumlahPerempuan:      defaultValues.jumlahPerempuan      ?? 0,
      status:               defaultValues.status               ?? "dalam_proses",
      ketuaNama:            defaultValues.ketuaNama            ?? "",
      ketuaNik:             defaultValues.ketuaNik             ?? "",
      ketuaHp:              defaultValues.ketuaHp              ?? "",
      tanggalBerdiri:       defaultValues.tanggalBerdiri       ?? "",
      dokumenAkteDPC:       defaultValues.dokumenAkteDPC       ?? false,
      dokumenSKKemenkumham: defaultValues.dokumenSKKemenkumham ?? false,
    } : {
      kode: "", nama: "", provinsi: "", kabKota: "", alamatKantor: "",
      kantorTetap: false, jumlahKecamatan: 0, kecamatanTercakup: 0,
      jumlahPenduduk: 0, jumlahAnggota: 0, jumlahPerempuan: 0,
      status: "dalam_proses" as const, ketuaNama: "", ketuaNik: "", ketuaHp: "",
      tanggalBerdiri: "", dokumenAkteDPC: false, dokumenSKKemenkumham: false,
    },
  });

  const watchedProvinsi = form.watch("provinsi");
  const kabKotaOptions = watchedProvinsi ? (wilayahData[watchedProvinsi] ?? []) : [];

  const handleProvinsiChange = (val: string) => {
    form.setValue("provinsi", val);
    form.setValue("kabKota", "");
  };

  useEffect(() => {
    if (defaultValues) form.reset(defaultValues);
  }, [defaultValues]);

  useEffect(() => {
    if (!open && !isEdit) form.reset();
  }, [open]);

  const handleSubmit = (values: FormValues) => {
    onSubmit(values);
    setOpen(false);
  };

  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <div style={{ fontSize: 10, fontWeight: 700, color: "#8C8E8C", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 8, marginBottom: 4, paddingBottom: 4, borderBottom: "1px solid #E1E1E1" }}>
      {children}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {triggerLabel && (
        <DialogTrigger asChild>
          <Button variant="default" size="sm">{triggerLabel}</Button>
        </DialogTrigger>
      )}
      <DialogContent className="!max-w-[90vw] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Sunting DPC" : "Tambah DPC"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Sunting data DPC yang sudah ada." : "Daftarkan DPC baru ke sistem."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form className="space-y-3" onSubmit={form.handleSubmit(handleSubmit)}>

            {/* ── Identitas DPC ── */}
            <SectionLabel>Identitas DPC</SectionLabel>
            <div className="grid grid-cols-2 gap-3">
              {!isEdit && (
                <FormField control={form.control} name="kode" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kode DPC</FormLabel>
                    <FormControl><Input placeholder="DPC-XXXX-XXX" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              )}
              <FormField control={form.control} name="nama" render={({ field }) => (
                <FormItem className={isEdit ? "col-span-2" : ""}>
                  <FormLabel>Nama DPC</FormLabel>
                  <FormControl><Input placeholder="DPC Kota Bandung" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* ── Wilayah ── */}
            <SectionLabel>Wilayah</SectionLabel>
            <div className="grid grid-cols-2 gap-3">
              <FormField control={form.control} name="provinsi" render={({ field }) => (
                <FormItem>
                  <FormLabel>Provinsi</FormLabel>
                  <Select onValueChange={handleProvinsiChange} value={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Pilih Provinsi" /></SelectTrigger></FormControl>
                    <SelectContent>
                      {Object.keys(wilayahData).map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="kabKota" render={({ field }) => (
                <FormItem>
                  <FormLabel>Kab/Kota</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value} disabled={!watchedProvinsi}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Pilih Kab/Kota" /></SelectTrigger></FormControl>
                    <SelectContent>
                      {kabKotaOptions.map(k => <SelectItem key={k} value={k}>{k}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* ── Kantor ── */}
            <SectionLabel>Kantor</SectionLabel>
            <FormField control={form.control} name="alamatKantor" render={({ field }) => (
              <FormItem>
                <FormLabel>Alamat Kantor</FormLabel>
                <FormControl><Input placeholder="Jl. Merdeka No. 1, ..." {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="kantorTetap" render={({ field }) => (
              <FormItem>
                <FormControl>
                  <SimpleCheckbox checked={field.value ?? false} onChange={field.onChange} label="Memiliki kantor tetap" />
                </FormControl>
              </FormItem>
            )} />

            {/* ── Data Keanggotaan ── */}
            <SectionLabel>Data Keanggotaan</SectionLabel>
            <div className="grid grid-cols-2 gap-3">
              <FormField control={form.control} name="jumlahKecamatan" render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Kecamatan</FormLabel>
                  <FormControl><Input type="number" min={0} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="kecamatanTercakup" render={({ field }) => (
                <FormItem>
                  <FormLabel>Kecamatan Tercakup</FormLabel>
                  <FormControl><Input type="number" min={0} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="jumlahPenduduk" render={({ field }) => (
                <FormItem>
                  <FormLabel>Jumlah Penduduk</FormLabel>
                  <FormControl><Input type="number" min={0} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="jumlahAnggota" render={({ field }) => (
                <FormItem>
                  <FormLabel>Jumlah Anggota</FormLabel>
                  <FormControl><Input type="number" min={0} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="jumlahPerempuan" render={({ field }) => (
                <FormItem>
                  <FormLabel>Anggota Perempuan</FormLabel>
                  <FormControl><Input type="number" min={0} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="tanggalBerdiri" render={({ field }) => (
                <FormItem>
                  <FormLabel>Tanggal Berdiri</FormLabel>
                  <FormControl><Input type="date" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* ── Ketua ── */}
            <SectionLabel>Data Ketua</SectionLabel>
            <div className="grid grid-cols-3 gap-3">
              <FormField control={form.control} name="ketuaNama" render={({ field }) => (
                <FormItem className="col-span-3">
                  <FormLabel>Nama Ketua</FormLabel>
                  <FormControl><Input placeholder="H. Ahmad Fauzi, S.H." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="ketuaNik" render={({ field }) => (
                <FormItem className="col-span-2">
                  <FormLabel>NIK Ketua</FormLabel>
                  <FormControl><Input placeholder="16 digit NIK" maxLength={16} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="ketuaHp" render={({ field }) => (
                <FormItem>
                  <FormLabel>No. HP Ketua</FormLabel>
                  <FormControl><Input placeholder="08xxxxxxxxxx" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* ── Status & Dokumen ── */}
            <SectionLabel>Status & Dokumen</SectionLabel>
            <div className="grid grid-cols-2 gap-3">
              <FormField control={form.control} name="status" render={({ field }) => (
                <FormItem>
                  <FormLabel>Status DPC</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Pilih status" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="aktif">Aktif</SelectItem>
                      <SelectItem value="dalam_proses">Dalam Proses</SelectItem>
                      <SelectItem value="nonaktif">Nonaktif</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="space-y-2 pt-1">
                <FormLabel>Kelengkapan Dokumen</FormLabel>
                <div className="flex flex-col gap-2">
                  <FormField control={form.control} name="dokumenAkteDPC" render={({ field }) => (
                    <FormItem className="space-y-0">
                      <FormControl>
                        <SimpleCheckbox checked={field.value ?? false} onChange={field.onChange} label="Akte DPC" />
                      </FormControl>
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="dokumenSKKemenkumham" render={({ field }) => (
                    <FormItem className="space-y-0">
                      <FormControl>
                        <SimpleCheckbox checked={field.value ?? false} onChange={field.onChange} label="SK Kemenkumham" />
                      </FormControl>
                    </FormItem>
                  )} />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit">{isEdit ? "Update" : "Simpan"}</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};