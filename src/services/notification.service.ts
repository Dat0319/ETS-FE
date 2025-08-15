import axiosInstance from "@/lib/axios";
import { IBody } from "./auth.service";

// APIS FROM ETS NO CACHE
export function notificationList(params: IBody) {
  return axiosInstance.get(`/notification`, { params });
}
// END: APIS FROM ETS NO CACHE
