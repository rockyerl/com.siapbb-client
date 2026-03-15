"use client";

import {zodResolver} from "@hookform/resolvers/zod";
import {ImagePlus, X} from "lucide-react";
import {useEffect, useRef, useState} from "react";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {Button} from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Checkbox} from "@/components/ui/checkbox";

// ── Data wilayah (provinsi → kab/kota → kecamatan) ────────────────────────────
const wilayahData: Record<string, Record<string, string[]>> = {
  "Jawa Barat": {
    "Kota Bandung": ["Coblong","Buah Batu","Antapani","Regol","Sukasari","Cicendo","Bandung Kulon","Bojongloa Kaler","Sumur Bandung","Lengkong","Astanaanyar"],
    "Kabupaten Bandung": ["Dayeuhkolot","Baleendah","Margahayu","Bojongsoang","Cileunyi"],
    "Kota Bogor": ["Bogor Tengah","Bogor Selatan","Bogor Timur","Bogor Barat","Tanah Sareal"],
    "Kota Depok": ["Beji","Cimanggis","Sukmajaya","Pancoran Mas","Sawangan"],
    "Kabupaten Bekasi": ["Tambun Selatan","Cibitung","Cikarang Barat","Cikarang Pusat"],
    "Kota Bekasi": ["Bekasi Timur","Bekasi Barat","Bekasi Selatan","Bekasi Utara"],
  },
  "DKI Jakarta": {
    "Jakarta Selatan": ["Kebayoran Baru","Pesanggrahan","Cilandak","Pasar Minggu","Mampang Prapatan"],
    "Jakarta Timur": ["Jatinegara","Duren Sawit","Kramatjati","Matraman","Pulo Gadung"],
    "Jakarta Pusat": ["Menteng","Senen","Gambir","Sawah Besar","Cempaka Putih"],
    "Jakarta Utara": ["Penjaringan","Koja","Tanjung Priok","Pademangan","Cilincing"],
    "Jakarta Barat": ["Kebon Jeruk","Grogol Petamburan","Tambora","Taman Sari","Cengkareng"],
  },
  "Jawa Timur": {
    "Kota Surabaya": ["Gubeng","Wonokromo","Mulyorejo","Genteng","Tegalsari","Rungkut"],
    "Kota Malang": ["Lowokwaru","Blimbing","Klojen","Sukun","Kedungkandang"],
    "Kabupaten Malang": ["Kepanjen","Singosari","Lawang","Pakisaji"],
  },
  "Jawa Tengah": {
    "Kota Semarang": ["Banyumanik","Tembalang","Gajahmungkur","Candisari","Pedurungan"],
    "Kabupaten Semarang": ["Ungaran Timur","Ungaran Barat","Bergas","Bawen"],
    "Kota Solo": ["Banjarsari","Laweyan","Serengan","Pasar Kliwon","Jebres"],
  },
  "DI Yogyakarta": {
    "Kota Yogyakarta": ["Gondokusuman","Depok","Umbulharjo","Danurejan","Mergangsan"],
    "Kabupaten Sleman": ["Mlati","Depok","Gamping","Ngaglik","Sleman"],
    "Kabupaten Bantul": ["Banguntapan","Kasihan","Sewon","Bantul"],
  },
  "Sumatera Utara": {
    "Kota Medan": ["Medan Baru","Medan Sunggal","Medan Helvetia","Medan Johor","Medan Denai"],
    "Kabupaten Deli Serdang": ["Percut Sei Tuan","Lubuk Pakam","Sunggal","Batang Kuis"],
  },
  "Sulawesi Selatan": {
    "Kota Makassar": ["Panakkukang","Rappocini","Tamalate","Manggala","Biringkanaya"],
    "Kabupaten Gowa": ["Somba Opu","Pallangga","Bajeng","Bontomarannu"],
  },
  "Sumatera Selatan": {
    "Kota Palembang": ["Ilir Timur I","Ilir Barat I","Plaju","Seberang Ulu I","Kalidoni"],
  },
  "Bali": {
    "Kota Denpasar": ["Denpasar Selatan","Denpasar Barat","Denpasar Utara","Denpasar Timur"],
    "Kabupaten Badung": ["Kuta","Kuta Selatan","Kuta Utara","Mengwi"],
  },
  "Kalimantan Timur": {
    "Kota Samarinda": ["Samarinda Ulu","Samarinda Ilir","Samarinda Kota","Sungai Kunjang"],
    "Kota Balikpapan": ["Balikpapan Selatan","Balikpapan Utara","Balikpapan Tengah"],
  },
  "Riau": {
    "Kota Pekanbaru": ["Tampan","Marpoyan Damai","Bukit Raya","Tenayan Raya","Payung Sekaki"],
  },
  "Sumatera Barat": {
    "Kota Padang": ["Kuranji","Padang Utara","Padang Barat","Lubuk Begalung","Nanggalo"],
  },
};

// ── Zod Schemas ────────────────────────────────────────────────────────────────
const wilayahSchema = z.object({
  provinsi: z.string().min(1, "Provinsi harus dipilih"),
  kabKota: z.string().min(1, "Kab/Kota harus dipilih"),
  kecamatan: z.string().min(1, "Kecamatan harus dipilih"),
  statusVerifikasi: z.enum(["terverifikasi", "pending", "ditolak"] as const),
  dokumenKta: z.boolean(),
  dokumenKtp: z.boolean(),
});

const createSchema = z.object({
  nik: z.string().min(16, "NIK wajib 16 digit").max(16, "NIK wajib 16 digit").regex(/^\d+$/, "NIK hanya boleh berisi angka"),
  namaLengkap: z.string().min(1, "Nama lengkap harus diisi").max(255, "Nama terlalu panjang"),
  tempatLahir: z.string().min(1, "Tempat lahir harus diisi"),
  tanggalLahir: z.string().min(1, "Tanggal lahir harus diisi"),
  jenisKelamin: z.enum(["L", "P"] as const, {error: "Jenis kelamin harus dipilih"}),
  alamat: z.string().min(1, "Alamat harus diisi"),
  nomorHp: z.string().min(10, "Nomor HP minimal 10 digit").max(15, "Nomor HP maksimal 15 digit").regex(/^\d+$/, "Nomor HP hanya boleh berisi angka"),
  fotoKtp: z.string().optional(),
}).merge(wilayahSchema);

const updateSchema = createSchema.omit({nik: true});

type CreateFormValues = z.infer<typeof createSchema>;
type UpdateFormValues = z.infer<typeof updateSchema>;
type FormValues = CreateFormValues | UpdateFormValues;

interface MemberFormDialogProps {
  defaultValues?: Partial<FormValues>;
  onSubmit: (values: FormValues) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerLabel?: React.ReactNode;
}

export const MemberFormDialog = ({
                                   defaultValues,
                                   onSubmit,
                                   open,
                                   setOpen,
                                   triggerLabel,
                                 }: MemberFormDialogProps) => {
  const isEdit = !!defaultValues;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(
    (defaultValues as Partial<CreateFormValues>)?.fotoKtp
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(isEdit ? updateSchema : createSchema),
    defaultValues: defaultValues ?? {
      nik: "",
      namaLengkap: "",
      tempatLahir: "",
      tanggalLahir: "",
      jenisKelamin: undefined,
      alamat: "",
      nomorHp: "",
      fotoKtp: "",
      provinsi: "",
      kabKota: "",
      kecamatan: "",
      statusVerifikasi: "pending",
      dokumenKta: false,
      dokumenKtp: false,
    },
  });

  // Watch provinsi & kabKota untuk cascade select
  const watchedProvinsi = form.watch("provinsi");
  const watchedKabKota = form.watch("kabKota");

  const kabKotaOptions = watchedProvinsi ? Object.keys(wilayahData[watchedProvinsi] ?? {}) : [];
  const kecamatanOptions = (watchedProvinsi && watchedKabKota)
    ? (wilayahData[watchedProvinsi]?.[watchedKabKota] ?? [])
    : [];

  // Reset kabKota & kecamatan ketika provinsi berubah
  const handleProvinsiChange = (val: string) => {
    form.setValue("provinsi", val);
    form.setValue("kabKota", "");
    form.setValue("kecamatan", "");
  };

  // Reset kecamatan ketika kabKota berubah
  const handleKabKotaChange = (val: string) => {
    form.setValue("kabKota", val);
    form.setValue("kecamatan", "");
  };

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues);
      setPreviewUrl((defaultValues as Partial<CreateFormValues>)?.fotoKtp ?? undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValues]);

  useEffect(() => {
    if (!open) {
      if (!isEdit) {
        form.reset();
        setPreviewUrl(undefined);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setPreviewUrl(base64);
      form.setValue("fotoKtp", base64);
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPreviewUrl(undefined);
    form.setValue("fotoKtp", "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (values: FormValues) => {
    onSubmit(values);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {triggerLabel && (
        <DialogTrigger asChild>
          <Button variant="default" size="sm">{triggerLabel}</Button>
        </DialogTrigger>
      )}
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Sunting Anggota" : "Tambah Anggota"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Sunting data anggota yang sudah ada." : "Tambah anggota baru ke daftar."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(handleSubmit)}>

            {/* ── NIK (create only) ── */}
            {!isEdit && (
              <FormField control={form.control} name="nik" render={({field}) => (
                <FormItem>
                  <FormLabel>NIK</FormLabel>
                  <FormControl><Input placeholder="Masukkan NIK" maxLength={16} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            )}

            {/* ── Nama ── */}
            <FormField control={form.control} name="namaLengkap" render={({field}) => (
              <FormItem>
                <FormLabel>Nama Lengkap</FormLabel>
                <FormControl><Input placeholder="Masukkan nama lengkap" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            {/* ── Tempat & Tanggal Lahir ── */}
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="tempatLahir" render={({field}) => (
                <FormItem>
                  <FormLabel>Tempat Lahir</FormLabel>
                  <FormControl><Input placeholder="Masukkan Kota" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="tanggalLahir" render={({field}) => (
                <FormItem>
                  <FormLabel>Tanggal Lahir</FormLabel>
                  <FormControl><Input type="date" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* ── Jenis Kelamin ── */}
            <FormField control={form.control} name="jenisKelamin" render={({field}) => (
              <FormItem>
                <FormLabel>Jenis Kelamin</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Pilih jenis kelamin" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="L">Laki-laki</SelectItem>
                    <SelectItem value="P">Perempuan</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />

            {/* ── Wilayah ── */}
            <div className="space-y-1">
              <p className="text-sm font-medium">Wilayah</p>
              <div className="grid grid-cols-3 gap-3">
                {/* Provinsi */}
                <FormField control={form.control} name="provinsi" render={({field}) => (
                  <FormItem>
                    <FormLabel className="text-xs text-muted-foreground">Provinsi</FormLabel>
                    <Select onValueChange={handleProvinsiChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="text-xs"><SelectValue placeholder="Pilih" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.keys(wilayahData).map((p) => (
                          <SelectItem key={p} value={p} className="text-xs">{p}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                {/* Kab/Kota */}
                <FormField control={form.control} name="kabKota" render={({field}) => (
                  <FormItem>
                    <FormLabel className="text-xs text-muted-foreground">Kab/Kota</FormLabel>
                    <Select onValueChange={handleKabKotaChange} value={field.value} disabled={!watchedProvinsi}>
                      <FormControl>
                        <SelectTrigger className="text-xs"><SelectValue placeholder="Pilih" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {kabKotaOptions.map((k) => (
                          <SelectItem key={k} value={k} className="text-xs">{k}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                {/* Kecamatan */}
                <FormField control={form.control} name="kecamatan" render={({field}) => (
                  <FormItem>
                    <FormLabel className="text-xs text-muted-foreground">Kecamatan</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} disabled={!watchedKabKota}>
                      <FormControl>
                        <SelectTrigger className="text-xs"><SelectValue placeholder="Pilih" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {kecamatanOptions.map((k) => (
                          <SelectItem key={k} value={k} className="text-xs">{k}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </div>

            {/* ── Alamat ── */}
            <FormField control={form.control} name="alamat" render={({field}) => (
              <FormItem>
                <FormLabel>Alamat</FormLabel>
                <FormControl><Input placeholder="Masukkan Alamat sesuai KTP" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            {/* ── Nomor HP ── */}
            <FormField control={form.control} name="nomorHp" render={({field}) => (
              <FormItem>
                <FormLabel>Nomor HP</FormLabel>
                <FormControl><Input placeholder="08xxxxxxxxxx" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            {/* ── Status Verifikasi + Dokumen ── */}
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="statusVerifikasi" render={({field}) => (
                <FormItem>
                  <FormLabel>Status Verifikasi</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Pilih status" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="terverifikasi">Terverifikasi</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="ditolak">Ditolak</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="space-y-3 pt-1">
                <FormLabel>Kelengkapan Dokumen</FormLabel>
                <div className="flex flex-col gap-2">
                  <FormField control={form.control} name="dokumenKta" render={({field}) => (
                    <FormItem className="flex items-center gap-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">KTA</FormLabel>
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="dokumenKtp" render={({field}) => (
                    <FormItem className="flex items-center gap-2 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">KTP-el / KK</FormLabel>
                    </FormItem>
                  )} />
                </div>
              </div>
            </div>

            {/* ── Foto KTP ── */}
            <FormField control={form.control} name="fotoKtp" render={() => (
              <FormItem>
                <FormLabel>Foto KTP</FormLabel>
                <FormControl>
                  <div className="space-y-2">
                    {previewUrl ? (
                      <>
                        <div className="relative w-full rounded-md overflow-hidden border border-border">
                          <img src={previewUrl} alt="Preview KTP" className="w-full h-40 object-cover" />
                          <button
                            type="button"
                            onClick={handleRemovePhoto}
                            className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white rounded-full p-1 transition-colors"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <Button type="button" variant="outline" size="sm" className="w-full" onClick={() => fileInputRef.current?.click()}>
                          <ImagePlus size={14} className="mr-2" /> Ganti Foto
                        </Button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full h-32 rounded-md border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/50 transition-colors flex flex-col items-center justify-center gap-2 text-muted-foreground"
                      >
                        <ImagePlus size={24} />
                        <span className="text-sm">Klik untuk unggah foto KTP</span>
                        <span className="text-xs">JPG, PNG, WEBP maks. 5MB</span>
                      </button>
                    )}
                    <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileChange} />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <div className="flex justify-end">
              <Button type="submit">{isEdit ? "Update" : "Kirim"}</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};