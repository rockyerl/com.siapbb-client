import { createApiError, isApiError } from "@/lib/exception";
import { mockDPC } from "@/lib/mock-data/dpc.mock";
import { errServiceHandler } from "@/lib/utils";
import { DpcTypes } from "@/types/features/dpc.type";
import type { HttpClientTypes } from "@/types/lib/http-client.type";
import { type Query, QueryDirection } from "@/types/lib/query.type";
import DpcPagination = DpcTypes.Service.DpcPagination;
import CreateDpcRequest = DpcTypes.Service.CreateDpcRequest;
import UpdateDpcRequest = DpcTypes.Service.UpdateDpcRequest;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let dpcData = [...mockDPC];

class MockDpcService {
  async getDpcs({
                  page,
                  itemPerPage,
                  sortBy = "createdAt",
                  direction = QueryDirection.DESC,
                  search = "",
                }: Query.Params): Promise<DpcPagination> {
    try {
      await delay(500);

      const filtered = dpcData.filter(
        (dpc) =>
          dpc.nama.toLowerCase().includes(search.toLowerCase()) ||
          dpc.kode.toLowerCase().includes(search.toLowerCase()) ||
          dpc.provinsi.toLowerCase().includes(search.toLowerCase()) ||
          dpc.kabKota.toLowerCase().includes(search.toLowerCase()) ||
          (dpc.ketuaNama ?? "").toLowerCase().includes(search.toLowerCase()),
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
        message: "DPC berhasil diambil",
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

  async createDpc(payload: CreateDpcRequest): Promise<HttpClientTypes.Response<unknown>> {
    try {
      await delay(300);

      const exists = dpcData.find((d) => d.kode === payload.kode);
      if (exists) {
        throw createApiError(400, "Bad Request", "Kode DPC sudah terdaftar");
      }

      const newDpc: DpcTypes.Service.DpcData = {
        id: `dpc_${Math.random().toString(36).substr(2, 9)}`,
        ...payload,
        tanggalBerdiri: payload.tanggalBerdiri ? new Date(payload.tanggalBerdiri) : undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      dpcData.unshift(newDpc);

      return {
        code: 201,
        status: "Created",
        message: "DPC berhasil dibuat",
        data: newDpc,
      };
    } catch (err) {
      if (isApiError(err)) throw err;
      throw errServiceHandler(err as Error);
    }
  }

  async updateDpc(id: string, payload: UpdateDpcRequest): Promise<HttpClientTypes.Response<unknown>> {
    try {
      await delay(300);

      const index = dpcData.findIndex((d) => d.id === id);
      if (index === -1) {
        throw createApiError(404, "Not Found", "DPC tidak ditemukan");
      }

      dpcData[index] = {
        ...dpcData[index],
        ...payload,
        tanggalBerdiri: payload.tanggalBerdiri ? new Date(payload.tanggalBerdiri) : dpcData[index].tanggalBerdiri,
        updatedAt: new Date(),
      };

      return {
        code: 200,
        status: "OK",
        message: "DPC berhasil diperbarui",
        data: dpcData[index],
      };
    } catch (err) {
      if (isApiError(err)) throw err;
      throw errServiceHandler(err as Error);
    }
  }

  async deleteDpc(id: string): Promise<HttpClientTypes.Response<unknown>> {
    try {
      await delay(300);

      const index = dpcData.findIndex((d) => d.id === id);
      if (index === -1) {
        throw createApiError(404, "Not Found", "DPC tidak ditemukan");
      }

      dpcData.splice(index, 1);

      return {
        code: 200,
        status: "OK",
        message: "DPC berhasil dihapus",
      };
    } catch (err) {
      if (isApiError(err)) throw err;
      throw errServiceHandler(err as Error);
    }
  }

  resetData() {
    dpcData = [...mockDPC];
  }
}

export default new MockDpcService();