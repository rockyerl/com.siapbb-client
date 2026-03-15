import { HttpClientTypes } from '@/types/lib/http-client.type';
import { Query } from '@/types/lib/query.type';

export declare namespace MemberTypes {
  namespace Service {
    type JenisKelamin = 'L' | 'P';
    type StatusVerifikasi = 'terverifikasi' | 'pending' | 'ditolak';

    interface MemberData {
      createdAt: Date;
      updatedAt: Date;
      id: string;
      nik: string;
      namaLengkap: string;
      tempatLahir: string;
      tanggalLahir: Date;
      jenisKelamin: JenisKelamin;
      alamat: string;
      provinsi?: string;
      kabKota?: string;
      kecamatan?: string;
      nomorHp: string;
      fotoKtp?: string;
      statusVerifikasi?: StatusVerifikasi;
      dokumenKta?: boolean;
      dokumenKtp?: boolean;
    }

    interface CreateMemberRequest {
      nik: string;
      namaLengkap: string;
      tempatLahir: string;
      tanggalLahir: string;
      jenisKelamin: JenisKelamin;
      alamat: string;
      provinsi?: string;
      kabKota?: string;
      kecamatan?: string;
      nomorHp: string;
      fotoKtp?: string;
      statusVerifikasi?: StatusVerifikasi;
      dokumenKta?: boolean;
      dokumenKtp?: boolean;
    }

    interface UpdateMemberRequest {
      namaLengkap: string;
      tempatLahir: string;
      tanggalLahir: string;
      jenisKelamin: JenisKelamin;
      alamat: string;
      provinsi?: string;
      kabKota?: string;
      kecamatan?: string;
      nomorHp: string;
      fotoKtp?: string;
      statusVerifikasi?: StatusVerifikasi;
      dokumenKta?: boolean;
      dokumenKtp?: boolean;
    }

    type MemberPagination =
      | HttpClientTypes.Response<Query.Pagination<MemberData>>
      | HttpClientTypes.Response<unknown>;
  }
}