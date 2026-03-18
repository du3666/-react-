import axios from "axios";
import { message } from "antd";
import { getToken } from "../utils/user-token";

const instance = axios.create({
  timeout: 10000,
  // baseURL: "/api",
});

// 请求拦截器
instance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

//response拦截器
instance.interceptors.response.use((response) => {
  const res = (response.data || {}) as ResType;
  const { errno, msg, data } = res;
  if (errno !== 0) {
    //   return Promise.reject(res);
    if (msg) {
      //   throw new Error(msg);
      message.error(msg);
    }
    throw new Error(msg || "请求失败");
  }
  return data as any;
});

export default instance;

export type ResDataType = {
  [key: string]: any;
};

export type ResType = {
  errno: number;
  msg?: string;
  data?: any;
};
