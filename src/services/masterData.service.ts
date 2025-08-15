import axiosInstance from "@/lib/axios";
import { IBody } from "./auth.service";

// APIS FROM ETS NO CACHE
export function masterDataSettings(params: IBody) {
  return axiosInstance.get(`/masterdata/settings`, { params });
}

export function masterDataConfig(params: IBody) {
  return axiosInstance.get(`/masterdata/config`, { params });
}

export function masterDataConfigUpdate(body: IBody) {
  return axiosInstance.post(`/masterdata/config`, body);
}

export function masterDataExport(params: IBody) {
  return axiosInstance.get(`/masterdata/export`, { params });
}

export function masterDataTemplate(params: IBody) {
  return axiosInstance.get(`/masterdata/mass-upload/template`, { params });
}

export function masterDataMass(body: IBody) {
  return axiosInstance.post(`/masterdata/mass-upload`, body);
}

export function masterDataMassId(id: number, params: IBody) {
  return axiosInstance.get(`/masterdata/mass-upload/result/${id}`, { params });
}
// END: APIS FROM ETS NO CACHE
