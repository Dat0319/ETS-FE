import axiosInstance from "@/lib/axios";
import { IBody } from "./auth.service";

// APIS FROM ETS NO CACHE
export function revenueCreate(body: IBody) {
  return axiosInstance.post(`/revenue`, body);
}

export function revenueDelete(body: IBody) {
  return axiosInstance.post(`/revenue/cancel`, body);
}

export function revenueDetail(params: IBody) {
  return axiosInstance.get(`/revenue/detail`, { params });
}

export function revenueStatistic(params: IBody) {
  return axiosInstance.get(`/revenue/statistic`, { params });
}

export function revenueList(body: IBody) {
  return axiosInstance.post(`/revenue/list`, body);
}

export function revenueExport(params: IBody) {
  return axiosInstance.get(`/revenue/export`, { params });
}

export function revenueExportId(id: number, params: IBody) {
  return axiosInstance.get(`/revenue/export/${id}`, { params });
}
// END: APIS FROM ETS NO CACHE
