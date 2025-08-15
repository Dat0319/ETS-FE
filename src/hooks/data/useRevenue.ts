import {
  revenueCreate,
  revenueDelete,
  revenueDetail,
  revenueList,
} from "@/services/revenue.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Revenue } from "../../store/useRevenueStore";

interface RevenueFilters {
  type?: "income" | "expense";
  category?: string;
  startDate?: string;
  endDate?: string;
}

// Query keys
export const revenueKeys = {
  all: ["revenues"] as const,
  lists: () => [...revenueKeys.all, "list"] as const,
  list: (filters: RevenueFilters) => [...revenueKeys.lists(), filters] as const,
  details: () => [...revenueKeys.all, "detail"] as const,
  detail: (id: number) => [...revenueKeys.details(), id] as const,
};

// Add revenue
export function useAddRevenue(revenue: Revenue) {
  const queryClient = useQueryClient();

  return useMutation({
    // mutationFn: async (revenue: Omit<Revenue, "id" | "userId">) => {
    mutationFn: async (revenue: Revenue) => {
      const res = await revenueCreate(revenue);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: revenueKeys.lists() });
    },
  });
}

// Update revenue
export function useUpdateRevenue(revenue: Revenue) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      revenue,
    }: {
      id: number;
      revenue: Partial<Revenue>;
    }) => {
      const res = await revenueCreate(revenue);
      return res.data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: revenueKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: revenueKeys.detail(variables.id),
      });
    },
  });
}

// Delete revenue
export function useDeleteRevenue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await revenueDelete({ id: id.toString() });
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: revenueKeys.lists() });
      queryClient.invalidateQueries({ queryKey: revenueKeys.detail(id) });
    },
  });
}

// Fetch revenues
export function useRevenues(filters: RevenueFilters = {}) {
  return useQuery({
    queryKey: revenueKeys.list(filters),
    queryFn: async () => {
      const res = await revenueList(filters);
      return res.data;
    },
  });
}

// Fetch single revenue
export function useRevenue(id: number) {
  return useQuery({
    queryKey: revenueKeys.detail(id),
    queryFn: async () => {
      const res = await revenueDetail({ id: id.toString() });
      return res.data;
    },
    enabled: !!id,
  });
}
