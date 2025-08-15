import { notificationList } from "@/services/notification.service";
import { useQuery } from "@tanstack/react-query";

interface NotificationFilters {
  type?: "income" | "expense";
  category?: string;
  startDate?: string;
  endDate?: string;
}

// Query keys
export const notificationKeys = {
  all: ["notifications"] as const,
  lists: () => [...notificationKeys.all, "list"] as const,
  list: (filters: NotificationFilters) =>
    [...notificationKeys.lists(), filters] as const,
  details: () => [...notificationKeys.all, "detail"] as const,
  detail: (id: number) => [...notificationKeys.details(), id] as const,
};

// Fetch notifications
export function useNotifications(filters: NotificationFilters = {}) {
  return useQuery({
    queryKey: notificationKeys.list(filters),
    queryFn: async () => {
      const res = await notificationList(filters);
      return res.data;
    },
  });
}
