import env from "@/constants/env";
import axiosInstance from "@/lib/axios";
import { parseJsonToFormData } from "@/utils/common";

export interface IBody {
  [key: string]: any;
}

// APIS FROM ETS NO CACHE
export function go2app() {
  return axiosInstance.get(`/guest/go2app`);
}

export function apiLoginFromCode(body: IBody) {
  return axiosInstance.post(`/gettoken`, parseJsonToFormData(body), {
    baseURL: env.microsoftAuth.redirectUrl,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export function oauthToken(body: IBody) {
  return axiosInstance.post(`/auth2/token`, body);
}

export function userCheckPermission(jwt: string, body: IBody) {
  return axiosInstance.post(`/user/check-permission`, body, {
    headers: {
      Authorization: `Bearer ${jwt}`,
    },
  });
}

export function userUpdateToken(jwt: string, body: IBody) {
  return axiosInstance.post(`/user/update-token`, body, {
    headers: {
      Authorization: `Bearer ${jwt}`,
    },
  });
}

export function userLogout(body: IBody) {
  return axiosInstance.post(`/user/logout`, body);
}

export function userMyDevice(params: IBody) {
  return axiosInstance.get(`/user/my-device`, { params });
}
// END: APIS FROM ETS NO CACHE
