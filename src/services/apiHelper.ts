import axiosInstance from "@/lib/axios";
import { DataResponseType } from "@/types/response";
import type { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";

const ApiService = {
  fetchData<Response = unknown, Request = Record<string, unknown>>(
    param: AxiosRequestConfig<Request>,
  ) {
    return new Promise<AxiosResponse<Response>>((resolve, reject) => {
      axiosInstance(param)
        .then((res: AxiosResponse<Response>) => {
          resolve(res);
        })
        .catch((errors: AxiosError<DataResponseType<null>>) => {
          reject(errors?.response?.data.result?.message);
        });
    });
  },
};

export default ApiService;
