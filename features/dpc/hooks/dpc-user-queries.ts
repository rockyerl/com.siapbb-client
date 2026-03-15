import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import DpcService from "@/features/dpc/services/dpc.service.mock";
import { onQueryError } from "@/lib/utils";
import { DpcTypes } from "@/types/features/dpc.type";
import type { HttpClientTypes } from "@/types/lib/http-client.type";
import type { Query } from "@/types/lib/query.type";
import CreateDpcRequest = DpcTypes.Service.CreateDpcRequest;
import UpdateDpcRequest = DpcTypes.Service.UpdateDpcRequest;

export const dpcKeys = {
  list: (params: Query.Params) => ["dpcs", "list", params] as const,
};

export function useDpcs(params: Query.Params) {
  return useQuery({
    queryKey: dpcKeys.list(params),
    queryFn: () => DpcService.getDpcs(params),
  });
}

export function useCreateDpc() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateDpcRequest) => DpcService.createDpc(payload),
    onSuccess: async (res: HttpClientTypes.Response<unknown>) => {
      await queryClient.invalidateQueries({ queryKey: dpcKeys.list({ page: 1, itemPerPage: 10 }) });
      toast.success(res.message);
    },
    onError: (err) => onQueryError(err),
  });
}

export function useUpdateDpc() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateDpcRequest }) =>
      DpcService.updateDpc(id, payload),
    onSuccess: async (res: HttpClientTypes.Response<unknown>) => {
      await queryClient.invalidateQueries({ queryKey: dpcKeys.list({ page: 1, itemPerPage: 10 }) });
      toast.success(res.message);
    },
    onError: (err) => onQueryError(err),
  });
}

export function useDeleteDpc() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => DpcService.deleteDpc(id),
    onSuccess: async (res) => {
      await queryClient.invalidateQueries({ queryKey: dpcKeys.list({ page: 1, itemPerPage: 10 }) });
      toast.success(res.message);
    },
    onError: (err) => onQueryError(err),
  });
}