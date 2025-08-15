import {
  masterDataConfig,
  masterDataConfigUpdate,
  masterDataSettings,
} from "@/services/masterData.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ConfigItem } from "../../store/useMasterDataStore";

// Query keys
export const masterDataKeys = {
  all: ["masterdata"] as const,
  list: () => [...masterDataKeys.all, "list"] as const,
  configs: () => [...masterDataKeys.all, "configs"] as const,
};

// Fetch master data
export function useMasterDataSettings() {
  return useQuery({
    queryKey: masterDataKeys.list(),
    queryFn: async () => {
      const res = await masterDataSettings({});
      return res.data;
    },
  });
}

// Fetch master data config
export function useMasterDataConfig() {
  return useQuery({
    queryKey: masterDataKeys.configs(),
    queryFn: async () => {
      const res = await masterDataConfig({});
      return res.data;
    },
  });
}

// Update master data config
export function useUpdateMasterDataConfig() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (configs: ConfigItem[]) => {
      const res = await masterDataConfigUpdate(configs);
      return res.data;
    },
    onSuccess: () => {
      // queryClient.invalidateQueries({ queryKey: masterDataKeys.configs() });
    },
  });
}
