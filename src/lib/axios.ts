import env from "@/constants/env";
import { useAuthStore } from "@/store";
import axios, {
  AxiosError,
  AxiosResponse,
  CreateAxiosDefaults,
  InternalAxiosRequestConfig,
} from "axios";

const unauthorizedCode = [401, 403];
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const baseConfig: CreateAxiosDefaults = {
  baseURL: env.BaseUrl,
  timeout: env.ApiTimeout,
  headers: {
    "Content-Type": "application/json",
  },
  // withCredentials: true,
};
const baseConfigMule: CreateAxiosDefaults = {
  baseURL: env.muleHost,
  timeout: env.ApiTimeout,
  headers: {
    "Content-Type": "application/json",
    client_id: env.muleClientId,
    client_secret: env.muleClientSecret,
  },
  // withCredentials: true,
};
const baseConfigHrdx: CreateAxiosDefaults = {
  baseURL: env.hrdxUrl,
  timeout: env.ApiTimeout,
  headers: {
    "Content-Type": "application/json",
  },
  // withCredentials: true,
};

// Tạo instance axios với cấu hình mặc định
export const axiosInstance = axios.create(baseConfig);
export const axiosInstanceMule = axios.create(baseConfigMule);
export const axiosInstanceHrdx = axios.create(baseConfigHrdx);
export const instanceWithoutInterceptors = axios.create(baseConfig);

const interceptorRequestSuccess = (config: CustomAxiosRequestConfig) => {
  // Lấy token từ localStorage
  const accessToken = useAuthStore.getState().token;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
};
const interceptorRequestError = (error: AxiosError) => {
  return Promise.reject(error);
};

const interceptorResponseSuccess = (res: AxiosResponse) => {
  return res?.data ?? res;
};
const interceptorResponseError = async (error: AxiosError) => {
  // const originalRequest: CustomAxiosRequestConfig | undefined = error.config;

  // if (
  //   error.response?.status === 401 &&
  //   originalRequest &&
  //   !originalRequest._retry
  // ) {
  //   originalRequest._retry = true;
  //   try {
  //     const res = await getRefreshToken();

  //     const { payload } = res;

  //     useUserStore.setState({ user: { accessToken: payload.accessToken } });

  //     originalRequest.headers.Authorization = `Bearer ${payload.accessToken}`;

  //     return axiosInstance(originalRequest);
  //   } catch (error) {
  //     if (error instanceof AxiosError && error.response?.status === 403) {
  //       useUserStore.getState().removeCredentials();
  //       return;
  //     }
  //   }
  // }

  return Promise.reject(error);
};

axiosInstance.interceptors.request.use(
  interceptorRequestSuccess,
  interceptorRequestError,
);
axiosInstance.interceptors.response.use(
  interceptorResponseSuccess,
  interceptorResponseError,
);

axiosInstanceMule.interceptors.request.use(
  interceptorRequestSuccess,
  interceptorRequestError,
);
// axiosInstanceMule.interceptors.response.use(
//   interceptorResponseSuccess,
//   interceptorResponseError,
// );

axiosInstanceHrdx.interceptors.request.use(
  interceptorRequestSuccess,
  interceptorRequestError,
);
axiosInstanceHrdx.interceptors.response.use(
  interceptorResponseSuccess,
  interceptorResponseError,
);

export default axiosInstance;
