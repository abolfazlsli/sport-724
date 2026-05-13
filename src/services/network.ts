import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { FetchType } from "./type"; 


export const BaseUrl = process.env.NEXT_PUBLIC_API_URL

export const network = async <T = any>(
  APIurl: string,
  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
  data: any = {},
  onProgress?: (percent: number) => void
): Promise<FetchType<T>> => {
  try {

    const config: AxiosRequestConfig = {
      url: BaseUrl + APIurl,
      method,
      headers: {
        "Content-Type": data instanceof FormData ? "multipart/form-data" : "application/json",
      },
      data,
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total && onProgress) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      },
    };

    const res = await axios.request<T>(config);
    return { success: true, data: res.data };
  } catch (err: any) {
    if (err.status === 401) {
        // logOut() logout user and send them to login
    }
    else if (err.code === "ERR_NETWORK") {
      // console.log(err)
      // errors handlers
    }
    // console.log(err)
    return { success: false, error: err.status };
  }
};
