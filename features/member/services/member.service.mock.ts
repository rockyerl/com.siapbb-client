import {createApiError, isApiError} from "@/lib/exception";
import {mockMembers} from "@/lib/mock-data/members.mock";
import {errServiceHandler} from "@/lib/utils";
import {MemberTypes} from "@/types/features/member.type";
import type {HttpClientTypes} from "@/types/lib/http-client.type";
import {type Query, QueryDirection} from "@/types/lib/query.type";
import MemberPagination = MemberTypes.Service.MemberPagination;
import CreateMemberRequest = MemberTypes.Service.CreateMemberRequest;
import UpdateMemberRequest = MemberTypes.Service.UpdateMemberRequest;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let membersData = [...mockMembers];

class MockMemberService {
  async getMembers({
                     page,
                     itemPerPage,
                     sortBy = "createdAt",
                     direction = QueryDirection.DESC,
                     search = "",
                   }: Query.Params): Promise<MemberPagination> {
    try {
      await delay(500);

      const filtered = membersData.filter(
        (member) =>
          member.namaLengkap.toLowerCase().includes(search.toLowerCase()) ||
          member.nik.includes(search) ||
          member.nomorHp.includes(search) ||
          (member.provinsi ?? "").toLowerCase().includes(search.toLowerCase()) ||
          (member.kabKota ?? "").toLowerCase().includes(search.toLowerCase()),
      );

      filtered.sort((a, b) => {
        const aVal = a[sortBy as keyof typeof a] ?? null;
        const bVal = b[sortBy as keyof typeof b] ?? null;
        if (aVal === null) return 1;
        if (bVal === null) return -1;
        if (direction === QueryDirection.DESC) return aVal > bVal ? -1 : 1;
        return aVal > bVal ? 1 : -1;
      });

      const start = (page - 1) * itemPerPage;
      const end = start + itemPerPage;
      const items = filtered.slice(start, end);

      return {
        code: 200,
        status: "OK",
        message: "Anggota berhasil diambil",
        data: {
          items,
          count: filtered.length,
          page,
          itemPerPage,
          totalPages: Math.ceil(filtered.length / itemPerPage),
        },
      };
    } catch (err) {
      if (isApiError(err)) throw err;
      throw errServiceHandler(err as Error);
    }
  }

  async createMember(
    payload: CreateMemberRequest,
  ): Promise<HttpClientTypes.Response<unknown>> {
    try {
      await delay(300);

      const exists = membersData.find((m) => m.nik === payload.nik);
      if (exists) {
        throw createApiError(400, "Bad Request", "NIK sudah terdaftar");
      }

      const newMember: MemberTypes.Service.MemberData = {
        id: `mbr_${Math.random().toString(36).substr(2, 9)}`,
        nik: payload.nik,
        namaLengkap: payload.namaLengkap,
        tempatLahir: payload.tempatLahir,
        tanggalLahir: new Date(payload.tanggalLahir),
        jenisKelamin: payload.jenisKelamin,
        alamat: payload.alamat,
        nomorHp: payload.nomorHp,
        fotoKtp: payload.fotoKtp ?? undefined,
        // Field wilayah
        provinsi: payload.provinsi ?? "",
        kabKota: payload.kabKota ?? "",
        kecamatan: payload.kecamatan ?? "",
        // Field verifikasi dokumen
        statusVerifikasi: payload.statusVerifikasi ?? "pending",
        dokumenKta: payload.dokumenKta ?? false,
        dokumenKtp: payload.dokumenKtp ?? false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      membersData.unshift(newMember);

      return {
        code: 201,
        status: "Created",
        message: "Anggota berhasil dibuat",
        data: newMember,
      };
    } catch (err) {
      if (isApiError(err)) throw err;
      throw errServiceHandler(err as Error);
    }
  }

  async updateMember(
    id: string,
    payload: UpdateMemberRequest,
  ): Promise<HttpClientTypes.Response<unknown>> {
    try {
      await delay(300);

      const index = membersData.findIndex((m) => m.id === id);
      if (index === -1) {
        throw createApiError(404, "Not Found", "Anggota tidak ditemukan");
      }

      membersData[index] = {
        ...membersData[index],
        ...payload,
        tanggalLahir: new Date(payload.tanggalLahir),
        fotoKtp: payload.fotoKtp ?? membersData[index].fotoKtp,
        provinsi: payload.provinsi ?? membersData[index].provinsi,
        kabKota: payload.kabKota ?? membersData[index].kabKota,
        kecamatan: payload.kecamatan ?? membersData[index].kecamatan,
        statusVerifikasi: payload.statusVerifikasi ?? membersData[index].statusVerifikasi,
        dokumenKta: payload.dokumenKta ?? membersData[index].dokumenKta,
        dokumenKtp: payload.dokumenKtp ?? membersData[index].dokumenKtp,
        updatedAt: new Date(),
      };

      return {
        code: 200,
        status: "OK",
        message: "Anggota berhasil diperbarui",
        data: membersData[index],
      };
    } catch (err) {
      if (isApiError(err)) throw err;
      throw errServiceHandler(err as Error);
    }
  }

  async deleteMember(id: string): Promise<HttpClientTypes.Response<unknown>> {
    try {
      await delay(300);

      const index = membersData.findIndex((m) => m.id === id);
      if (index === -1) {
        throw createApiError(404, "Not Found", "Anggota tidak ditemukan");
      }

      membersData.splice(index, 1);

      return {
        code: 200,
        status: "OK",
        message: "Anggota berhasil dihapus",
      };
    } catch (err) {
      if (isApiError(err)) throw err;
      throw errServiceHandler(err as Error);
    }
  }

  resetData() {
    membersData = [...mockMembers];
  }
}

export default new MockMemberService();