import { HttpClientTypes } from '@/types/lib/http-client.type';
import { Query } from '@/types/lib/query.type';

export declare namespace DpcTypes {
  namespace Service {
    type StatusDPC = 'aktif' | 'nonaktif' | 'dalam_proses';

    interface DpcData {
      createdAt: Date;
      updatedAt: Date;
      id: string;
      kode: string;           // e.g. "DPC-3273-001"
      nama: string;           // e.g. "DPC Kota Bandung"
      provinsi: string;
      kabKota: string;
      alamatKantor?: string;
      kantorTetap: boolean;
      jumlahKecamatan: number;        // total kecamatan di kab/kota ini
      kecamatanTercakup: number;      // yang sudah ada rantingnya
      jumlahPenduduk: number;
      jumlahAnggota: number;
      jumlahPerempuan: number;
      status: StatusDPC;
      ketuaNama?: string;
      ketuaNik?: string;
      ketuaHp?: string;
      tanggalBerdiri?: Date;
      dokumenAkteDPC?: boolean;
      dokumenSKKemenkumham?: boolean;
    }

    interface CreateDpcRequest {
      kode: string;
      nama: string;
      provinsi: string;
      kabKota: string;
      alamatKantor?: string;
      kantorTetap: boolean;
      jumlahKecamatan: number;
      kecamatanTercakup: number;
      jumlahPenduduk: number;
      jumlahAnggota: number;
      jumlahPerempuan: number;
      status: StatusDPC;
      ketuaNama?: string;
      ketuaNik?: string;
      ketuaHp?: string;
      tanggalBerdiri?: string;
      dokumenAkteDPC?: boolean;
      dokumenSKKemenkumham?: boolean;
    }

    interface UpdateDpcRequest {
      nama: string;
      provinsi: string;
      kabKota: string;
      alamatKantor?: string;
      kantorTetap: boolean;
      jumlahKecamatan: number;
      kecamatanTercakup: number;
      jumlahPenduduk: number;
      jumlahAnggota: number;
      jumlahPerempuan: number;
      status: StatusDPC;
      ketuaNama?: string;
      ketuaNik?: string;
      ketuaHp?: string;
      tanggalBerdiri?: string;
      dokumenAkteDPC?: boolean;
      dokumenSKKemenkumham?: boolean;
    }

    type DpcPagination =
      | HttpClientTypes.Response<Query.Pagination<DpcData>>
      | HttpClientTypes.Response<unknown>;
  }
}