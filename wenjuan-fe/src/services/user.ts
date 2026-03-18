import axios from "./ajax";
import type { ResDataType } from "./ajax";

//获取用户信息
export async function getUserInfoService(): Promise<ResDataType> {
  const url = `/api/user/info`;
  const data = (await axios.get(url)) as ResDataType;
  return data;
}

//注册用户
export async function registerService(params: {
  username: string;
  password: string;
  nickname?: string;
}): Promise<ResDataType> {
  const url = `/api/user/register`;
  const data = (await axios.post(url, {
    ...params,
    nickname: params.nickname || params.username,
  })) as ResDataType;
  return data;
}

//登录用户
export async function loginService(params: {
  username: string;
  password: string;
}): Promise<ResDataType> {
  const url = `/api/user/login`;
  const data = (await axios.post(url, params)) as ResDataType;
  return data;
}
