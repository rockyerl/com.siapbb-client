// ── Master data wilayah untuk monitoring syarat Pemilu ────────────────────────
// Struktur berjenjang: DPP (Pusat) → DPW (Provinsi) → DPC (Kab/Kota) → Ranting (Kecamatan)

export namespace WilayahTypes {
  export interface DPW {
    provinsi: string;
    aktif: boolean;
    kantorTetap: boolean;
    jumlahKabKota: number;       // total kab/kota di provinsi ini
    kabKotaTercakup: number;     // yang sudah ada DPC-nya
    jumlahAnggota: number;
    jumlahPerempuan: number;
  }

  export interface DPC {
    provinsi: string;
    kabKota: string;
    aktif: boolean;
    kantorTetap: boolean;
    jumlahKecamatan: number;     // total kecamatan di kab/kota ini
    kecamatanTercakup: number;   // yang sudah ada rantingnya
    jumlahPenduduk: number;      // untuk hitung rasio 1/1000
    jumlahAnggota: number;
    jumlahPerempuan: number;
  }

  export interface Ranting {
    provinsi: string;
    kabKota: string;
    kecamatan: string;
    aktif: boolean;
    jumlahAnggota: number;
    jumlahPerempuan: number;
  }
}

// ── DPW — Dewan Pimpinan Wilayah (Provinsi) ───────────────────────────────────
export const mockDPW: WilayahTypes.DPW[] = [
  { provinsi: "Jawa Barat",        aktif: true,  kantorTetap: true,  jumlahKabKota: 27, kabKotaTercakup: 22, jumlahAnggota: 48200, jumlahPerempuan: 16200 },
  { provinsi: "DKI Jakarta",       aktif: true,  kantorTetap: true,  jumlahKabKota: 6,  kabKotaTercakup: 6,  jumlahAnggota: 31400, jumlahPerempuan: 10800 },
  { provinsi: "Jawa Timur",        aktif: true,  kantorTetap: true,  jumlahKabKota: 38, kabKotaTercakup: 27, jumlahAnggota: 38700, jumlahPerempuan: 12400 },
  { provinsi: "Jawa Tengah",       aktif: true,  kantorTetap: true,  jumlahKabKota: 35, kabKotaTercakup: 24, jumlahAnggota: 29800, jumlahPerempuan: 9600  },
  { provinsi: "DI Yogyakarta",     aktif: true,  kantorTetap: true,  jumlahKabKota: 5,  kabKotaTercakup: 4,  jumlahAnggota: 12300, jumlahPerempuan: 4200  },
  { provinsi: "Sumatera Utara",    aktif: true,  kantorTetap: true,  jumlahKabKota: 33, kabKotaTercakup: 21, jumlahAnggota: 18900, jumlahPerempuan: 5900  },
  { provinsi: "Sulawesi Selatan",  aktif: true,  kantorTetap: true,  jumlahKabKota: 24, kabKotaTercakup: 16, jumlahAnggota: 14200, jumlahPerempuan: 4100  },
  { provinsi: "Sumatera Selatan",  aktif: true,  kantorTetap: false, jumlahKabKota: 17, kabKotaTercakup: 10, jumlahAnggota: 9800,  jumlahPerempuan: 2800  },
  { provinsi: "Bali",              aktif: true,  kantorTetap: true,  jumlahKabKota: 9,  kabKotaTercakup: 6,  jumlahAnggota: 7600,  jumlahPerempuan: 2400  },
  { provinsi: "Kalimantan Timur",  aktif: true,  kantorTetap: true,  jumlahKabKota: 10, kabKotaTercakup: 6,  jumlahAnggota: 6200,  jumlahPerempuan: 1800  },
  { provinsi: "Riau",              aktif: true,  kantorTetap: false, jumlahKabKota: 12, kabKotaTercakup: 7,  jumlahAnggota: 5400,  jumlahPerempuan: 1500  },
  { provinsi: "Sumatera Barat",    aktif: true,  kantorTetap: true,  jumlahKabKota: 19, kabKotaTercakup: 11, jumlahAnggota: 4900,  jumlahPerempuan: 1600  },
  { provinsi: "Banten",            aktif: true,  kantorTetap: true,  jumlahKabKota: 8,  kabKotaTercakup: 5,  jumlahAnggota: 8700,  jumlahPerempuan: 2600  },
  { provinsi: "Kalimantan Selatan",aktif: true,  kantorTetap: false, jumlahKabKota: 13, kabKotaTercakup: 6,  jumlahAnggota: 4100,  jumlahPerempuan: 1100  },
  { provinsi: "Lampung",           aktif: true,  kantorTetap: true,  jumlahKabKota: 15, kabKotaTercakup: 8,  jumlahAnggota: 5800,  jumlahPerempuan: 1700  },
  { provinsi: "Aceh",              aktif: false, kantorTetap: false, jumlahKabKota: 23, kabKotaTercakup: 4,  jumlahAnggota: 1200,  jumlahPerempuan: 300   },
  { provinsi: "Papua",             aktif: false, kantorTetap: false, jumlahKabKota: 29, kabKotaTercakup: 3,  jumlahAnggota: 800,   jumlahPerempuan: 180   },
  { provinsi: "Maluku",            aktif: false, kantorTetap: false, jumlahKabKota: 11, kabKotaTercakup: 2,  jumlahAnggota: 600,   jumlahPerempuan: 150   },
];

// ── DPC — Dewan Pimpinan Cabang (Kab/Kota) ────────────────────────────────────
export const mockDPC: WilayahTypes.DPC[] = [
  // Jawa Barat
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung",       aktif: true,  kantorTetap: true,  jumlahKecamatan: 30, kecamatanTercakup: 26, jumlahPenduduk: 2_507_000, jumlahAnggota: 12450, jumlahPerempuan: 4100 },
  { provinsi: "Jawa Barat", kabKota: "Kabupaten Bandung",  aktif: true,  kantorTetap: true,  jumlahKecamatan: 31, kecamatanTercakup: 20, jumlahPenduduk: 3_700_000, jumlahAnggota: 9870,  jumlahPerempuan: 3200 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bogor",         aktif: true,  kantorTetap: true,  jumlahKecamatan: 6,  kecamatanTercakup: 5,  jumlahPenduduk: 1_100_000, jumlahAnggota: 5400,  jumlahPerempuan: 1800 },
  { provinsi: "Jawa Barat", kabKota: "Kota Depok",         aktif: true,  kantorTetap: false, jumlahKecamatan: 11, kecamatanTercakup: 7,  jumlahPenduduk: 2_100_000, jumlahAnggota: 4800,  jumlahPerempuan: 1500 },
  { provinsi: "Jawa Barat", kabKota: "Kabupaten Bekasi",   aktif: true,  kantorTetap: true,  jumlahKecamatan: 23, kecamatanTercakup: 14, jumlahPenduduk: 3_800_000, jumlahAnggota: 6200,  jumlahPerempuan: 1900 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bekasi",        aktif: true,  kantorTetap: true,  jumlahKecamatan: 12, kecamatanTercakup: 8,  jumlahPenduduk: 2_900_000, jumlahAnggota: 5100,  jumlahPerempuan: 1600 },
  { provinsi: "Jawa Barat", kabKota: "Kabupaten Cirebon",  aktif: true,  kantorTetap: false, jumlahKecamatan: 40, kecamatanTercakup: 18, jumlahPenduduk: 2_200_000, jumlahAnggota: 2800,  jumlahPerempuan: 800  },
  { provinsi: "Jawa Barat", kabKota: "Kabupaten Garut",    aktif: false, kantorTetap: false, jumlahKecamatan: 42, kecamatanTercakup: 6,  jumlahPenduduk: 2_600_000, jumlahAnggota: 900,   jumlahPerempuan: 220  },
  // DKI Jakarta
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Selatan",  aktif: true,  kantorTetap: true,  jumlahKecamatan: 10, kecamatanTercakup: 9,  jumlahPenduduk: 2_200_000, jumlahAnggota: 8200,  jumlahPerempuan: 2900 },
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Timur",    aktif: true,  kantorTetap: true,  jumlahKecamatan: 10, kecamatanTercakup: 8,  jumlahPenduduk: 3_000_000, jumlahAnggota: 7400,  jumlahPerempuan: 2400 },
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Pusat",    aktif: true,  kantorTetap: true,  jumlahKecamatan: 8,  kecamatanTercakup: 7,  jumlahPenduduk: 1_100_000, jumlahAnggota: 5600,  jumlahPerempuan: 1900 },
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Utara",    aktif: true,  kantorTetap: true,  jumlahKecamatan: 6,  kecamatanTercakup: 6,  jumlahPenduduk: 1_800_000, jumlahAnggota: 4800,  jumlahPerempuan: 1600 },
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Barat",    aktif: true,  kantorTetap: true,  jumlahKecamatan: 8,  kecamatanTercakup: 6,  jumlahPenduduk: 2_400_000, jumlahAnggota: 5400,  jumlahPerempuan: 1700 },
  { provinsi: "DKI Jakarta", kabKota: "Kepulauan Seribu", aktif: false, kantorTetap: false, jumlahKecamatan: 2,  kecamatanTercakup: 0,  jumlahPenduduk: 24_000,    jumlahAnggota: 0,     jumlahPerempuan: 0    },
  // Jawa Timur
  { provinsi: "Jawa Timur", kabKota: "Kota Surabaya",     aktif: true,  kantorTetap: true,  jumlahKecamatan: 31, kecamatanTercakup: 24, jumlahPenduduk: 2_900_000, jumlahAnggota: 10200, jumlahPerempuan: 3400 },
  { provinsi: "Jawa Timur", kabKota: "Kota Malang",       aktif: true,  kantorTetap: true,  jumlahKecamatan: 5,  kecamatanTercakup: 5,  jumlahPenduduk: 870_000,   jumlahAnggota: 6800,  jumlahPerempuan: 2200 },
  { provinsi: "Jawa Timur", kabKota: "Kabupaten Malang",  aktif: true,  kantorTetap: false, jumlahKecamatan: 33, kecamatanTercakup: 16, jumlahPenduduk: 2_700_000, jumlahAnggota: 4200,  jumlahPerempuan: 1300 },
  { provinsi: "Jawa Timur", kabKota: "Kabupaten Sidoarjo",aktif: true,  kantorTetap: true,  jumlahKecamatan: 18, kecamatanTercakup: 10, jumlahPenduduk: 2_200_000, jumlahAnggota: 5100,  jumlahPerempuan: 1600 },
  // Jawa Tengah
  { provinsi: "Jawa Tengah", kabKota: "Kota Semarang",    aktif: true,  kantorTetap: true,  jumlahKecamatan: 16, kecamatanTercakup: 13, jumlahPenduduk: 1_700_000, jumlahAnggota: 7200,  jumlahPerempuan: 2400 },
  { provinsi: "Jawa Tengah", kabKota: "Kota Solo",        aktif: true,  kantorTetap: true,  jumlahKecamatan: 5,  kecamatanTercakup: 5,  jumlahPenduduk: 560_000,   jumlahAnggota: 4800,  jumlahPerempuan: 1600 },
  { provinsi: "Jawa Tengah", kabKota: "Kabupaten Semarang",aktif: true, kantorTetap: false, jumlahKecamatan: 19, kecamatanTercakup: 9,  jumlahPenduduk: 1_100_000, jumlahAnggota: 3200,  jumlahPerempuan: 900  },
  // DI Yogyakarta
  { provinsi: "DI Yogyakarta", kabKota: "Kota Yogyakarta", aktif: true, kantorTetap: true,  jumlahKecamatan: 14, kecamatanTercakup: 12, jumlahPenduduk: 440_000,   jumlahAnggota: 5400,  jumlahPerempuan: 1900 },
  { provinsi: "DI Yogyakarta", kabKota: "Kabupaten Sleman",aktif: true, kantorTetap: true,  jumlahKecamatan: 17, kecamatanTercakup: 10, jumlahPenduduk: 1_200_000, jumlahAnggota: 4200,  jumlahPerempuan: 1400 },
  { provinsi: "DI Yogyakarta", kabKota: "Kabupaten Bantul",aktif: true, kantorTetap: false, jumlahKecamatan: 17, kecamatanTercakup: 8,  jumlahPenduduk: 1_000_000, jumlahAnggota: 2700,  jumlahPerempuan: 900  },
];

// ── Ranting (Kecamatan) ────────────────────────────────────────────────────────
export const mockRanting: WilayahTypes.Ranting[] = [
  // Kota Bandung
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Coblong",          aktif: true,  jumlahAnggota: 1840, jumlahPerempuan: 620 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Buah Batu",        aktif: true,  jumlahAnggota: 1420, jumlahPerempuan: 480 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Antapani",         aktif: true,  jumlahAnggota: 1280, jumlahPerempuan: 410 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Regol",            aktif: true,  jumlahAnggota: 980,  jumlahPerempuan: 310 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Sukasari",         aktif: true,  jumlahAnggota: 870,  jumlahPerempuan: 280 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Cicendo",          aktif: true,  jumlahAnggota: 760,  jumlahPerempuan: 240 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Bandung Kulon",    aktif: true,  jumlahAnggota: 1100, jumlahPerempuan: 350 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Bojongloa Kaler",  aktif: true,  jumlahAnggota: 920,  jumlahPerempuan: 300 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Sumur Bandung",    aktif: true,  jumlahAnggota: 640,  jumlahPerempuan: 200 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Lengkong",         aktif: true,  jumlahAnggota: 580,  jumlahPerempuan: 180 },
  { provinsi: "Jawa Barat", kabKota: "Kota Bandung", kecamatan: "Astanaanyar",      aktif: false, jumlahAnggota: 210,  jumlahPerempuan: 60  },
  // Kota Surabaya
  { provinsi: "Jawa Timur", kabKota: "Kota Surabaya", kecamatan: "Gubeng",          aktif: true,  jumlahAnggota: 1240, jumlahPerempuan: 420 },
  { provinsi: "Jawa Timur", kabKota: "Kota Surabaya", kecamatan: "Wonokromo",       aktif: true,  jumlahAnggota: 980,  jumlahPerempuan: 320 },
  { provinsi: "Jawa Timur", kabKota: "Kota Surabaya", kecamatan: "Mulyorejo",       aktif: true,  jumlahAnggota: 840,  jumlahPerempuan: 270 },
  { provinsi: "Jawa Timur", kabKota: "Kota Surabaya", kecamatan: "Rungkut",         aktif: true,  jumlahAnggota: 720,  jumlahPerempuan: 230 },
  { provinsi: "Jawa Timur", kabKota: "Kota Surabaya", kecamatan: "Tegalsari",       aktif: false, jumlahAnggota: 280,  jumlahPerempuan: 80  },
  // Kota Yogyakarta
  { provinsi: "DI Yogyakarta", kabKota: "Kota Yogyakarta", kecamatan: "Gondokusuman", aktif: true,  jumlahAnggota: 680, jumlahPerempuan: 240 },
  { provinsi: "DI Yogyakarta", kabKota: "Kota Yogyakarta", kecamatan: "Depok",        aktif: true,  jumlahAnggota: 590, jumlahPerempuan: 210 },
  { provinsi: "DI Yogyakarta", kabKota: "Kota Yogyakarta", kecamatan: "Umbulharjo",   aktif: true,  jumlahAnggota: 520, jumlahPerempuan: 180 },
  { provinsi: "DI Yogyakarta", kabKota: "Kota Yogyakarta", kecamatan: "Mergangsan",   aktif: false, jumlahAnggota: 180, jumlahPerempuan: 60  },
  // Jakarta Selatan
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Selatan", kecamatan: "Kebayoran Baru",  aktif: true,  jumlahAnggota: 1120, jumlahPerempuan: 400 },
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Selatan", kecamatan: "Pesanggrahan",    aktif: true,  jumlahAnggota: 890,  jumlahPerempuan: 310 },
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Selatan", kecamatan: "Cilandak",        aktif: true,  jumlahAnggota: 740,  jumlahPerempuan: 250 },
  { provinsi: "DKI Jakarta", kabKota: "Jakarta Selatan", kecamatan: "Pasar Minggu",    aktif: false, jumlahAnggota: 290,  jumlahPerempuan: 90  },
];