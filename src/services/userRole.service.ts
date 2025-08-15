import axiosInstance from "@/lib/axios";
import { IBody } from "./auth.service";

// APIS FROM ETS NO CACHE
export function userRoleList(body: IBody) {
  return axiosInstance.post(`/userrole/list`, body);
}

export function userRoleDetail(params: IBody) {
  return axiosInstance.get(`/userrole`, { params });
}

export function userRoleCreate(body: IBody) {
  return axiosInstance.post(`/userrole`, body);
}

export function userRoleUpdate(id: number, body: IBody) {
  return axiosInstance.post(`/userrole/update/${id}`, body);
}

export function userRoleDelete(body: IBody) {
  return axiosInstance.post(`/userrole/delete`, body);
}

export function userRoleExport(params: IBody) {
  return axiosInstance.get(`/userrole/export`, { params });
}

export function userRoleExportId(id: number, params: IBody) {
  return axiosInstance.get(`/userrole/export/${id}`, { params });
}
// END: APIS FROM ETS NO CACHE
