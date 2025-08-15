import {
  userRoleCreate,
  userRoleDelete,
  userRoleDetail,
  userRoleList,
  userRoleUpdate,
} from "@/services/userRole.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserRole } from "../../store/useUserRoleStore";

interface UserRoleFilters {
  type?: "income" | "expense";
  category?: string;
  startDate?: string;
  endDate?: string;
}

// Query keys
export const userRoleKeys = {
  all: ["userRoles"] as const,
  lists: () => [...userRoleKeys.all, "list"] as const,
  list: (filters: UserRoleFilters) =>
    [...userRoleKeys.lists(), filters] as const,
  details: () => [...userRoleKeys.all, "detail"] as const,
  detail: (id: number) => [...userRoleKeys.details(), id] as const,
};

// Fetch userRoles
export function useUserRoles(filters: UserRoleFilters = {}) {
  return useQuery({
    queryKey: userRoleKeys.list(filters),
    queryFn: async () => {
      const res = await userRoleList(filters);
      return res.data;
    },
  });
}

// Fetch single userRole
export function useUserRole(id: number) {
  return useQuery({
    queryKey: userRoleKeys.detail(id),
    queryFn: async () => {
      const res = await userRoleDetail({ id: id.toString() });
      return res.data;
    },
    enabled: !!id,
  });
}

// Add userRole
export function useAddUserRole(userRole: UserRole) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userRole: Omit<UserRole, "id" | "userId">) => {
      const res = await userRoleCreate(userRole);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userRoleKeys.lists() });
    },
  });
}

// Update userRole
export function useUpdateUserRole(userRole: UserRole) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      userRole,
    }: {
      id: number;
      userRole: Partial<UserRole>;
    }) => {
      const res = await userRoleUpdate(id, userRole);
      return res.data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: userRoleKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: userRoleKeys.detail(variables.id),
      });
    },
  });
}

// Delete userRole
export function useDeleteUserRole(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await userRoleDelete({ id: id.toString() });
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: userRoleKeys.lists() });
      queryClient.invalidateQueries({ queryKey: userRoleKeys.detail(id) });
    },
  });
}
