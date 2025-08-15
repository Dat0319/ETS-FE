import axiosInstance from "@/lib/axios";
import { IBody } from "./auth.service";

// APIS FROM ETS NO CACHE
export function expenseCreate(body: IBody) {
  return axiosInstance.post(`/expense`, body);
}

export function expenseDelete(body: IBody) {
  return axiosInstance.post(`/expense/cancel`, body);
}

export function expenseDetail(params: IBody) {
  return axiosInstance.get(`/expense/detail`, { params });
}

export function expenseStageDetail(params: IBody) {
  return axiosInstance.get(`/expense/detail/stages`, { params });
}

export function expenseStageDetailUpdate(body: IBody) {
  return axiosInstance.post(`/expense/detail/stages`, body);
}

export function expenseStatistic(params: IBody) {
  return axiosInstance.get(`/expense/statistic`, { params });
}

export function expenseList(body: IBody) {
  return axiosInstance.post(`/expense/list`, body);
}

export function expenseExport(params: IBody) {
  return axiosInstance.get(`/expense/export`, { params });
}

export function expenseExportId(id: number, params: IBody) {
  return axiosInstance.get(`/expense/export/${id}`, { params });
}
// END: APIS FROM ETS NO CACHE
