import {
  expenseCreate,
  expenseDelete,
  expenseDetail,
  expenseList,
  expenseStageDetail,
  expenseStageDetailUpdate,
  expenseStatistic,
} from "@/services/expense.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Expense } from "../../store/useExpenseStore";

interface ExpenseFilters {
  type?: "income" | "expense";
  category?: string;
  startDate?: string;
  endDate?: string;
}

// Query keys
export const expenseKeys = {
  all: ["expenses"] as const,
  lists: () => [...expenseKeys.all, "list"] as const,
  list: (filters: ExpenseFilters) => [...expenseKeys.lists(), filters] as const,
  details: () => [...expenseKeys.all, "detail"] as const,
  detail: (id: number) => [...expenseKeys.details(), id] as const,
};

// Add expense
export function useAddExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (expense: Omit<Expense, "id" | "userId">) => {
      const res = await expenseCreate(expense);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
    },
  });
}

// Update expense
export function useUpdateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      expense,
    }: {
      id: number;
      expense: Partial<Expense>;
    }) => {
      const res = await expenseCreate(expense);
      return res.data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: expenseKeys.detail(variables.id),
      });
    },
  });
}

// Delete expense
export function useDeleteExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await expenseDelete({ id: id.toString() });
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
      queryClient.invalidateQueries({ queryKey: expenseKeys.detail(id) });
    },
  });
}

// Fetch single expense
export function useDetailExpense(id: number) {
  return useQuery({
    queryKey: expenseKeys.detail(id),
    queryFn: async () => {
      const res = await expenseDetail({});
      return res.data;
    },
    enabled: !!id,
  });
}

// Fetch single expense stages
export function useDetailExpenseStages(id: number) {
  return useQuery({
    queryKey: expenseKeys.detail(id),
    queryFn: async () => {
      const res = await expenseStageDetail({});
      return res.data;
    },
    enabled: !!id,
  });
}
// Update single expense stages
export function useUpdateExpenseStages(id: number) {
  return useQuery({
    queryKey: expenseKeys.detail(id),
    queryFn: async () => {
      const res = await expenseStageDetailUpdate({ id: id });
      return res.data;
    },
    enabled: !!id,
  });
}

// Fetch expenses statistic
export function useExpenseStatistic(filters: ExpenseFilters = {}) {
  return useQuery({
    queryKey: expenseKeys.list(filters),
    queryFn: async () => {
      const res = await expenseStatistic(filters);
      return res.data;
    },
  });
}

// Fetch expenses
export function useExpenses(filters: ExpenseFilters = {}) {
  return useQuery({
    queryKey: expenseKeys.list(filters),
    queryFn: async () => {
      const res = await expenseList(filters);
      return res.data?.data;
    },
  });
}
