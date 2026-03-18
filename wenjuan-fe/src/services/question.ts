// import instance from "./ajax";
// import { data } from "react-router-dom";
import axios from "./ajax";
import type { ResDataType } from "./ajax";

interface SearchParams {
  keyword: string;
  isStar?: boolean;
  isDeleted?: boolean;
  page: number;
  pageSize: number;
}
// 获取单条问卷详情
export async function getQuestionList(id: string): Promise<ResDataType> {
  const url = `/api/question/${id}`;
  const data = (await axios.get(url)) as ResDataType;
  return data;
}
//创建问卷
export async function createQuestion(data: ResDataType): Promise<ResDataType> {
  const url = `/api/question`;
  const res = (await axios.post(url, data)) as ResDataType;
  return res;
}
//获取查询问卷列表
export async function getQuestionListService(
  params: SearchParams,
): Promise<ResDataType> {
  const url = `/api/question`;
  const data = (await axios.get(url, { params })) as ResDataType;
  return data;
}

//更新单个问卷
export async function updateQuestionService(
  id: string,
  opt: { [key: string]: any },
): Promise<ResDataType> {
  const url = `/api/question/${id}`;
  const res = (await axios.patch(url, opt)) as ResDataType;
  return res;
}

//复制问卷
export async function duplicateQuestionService(
  id: string,
): Promise<ResDataType> {
  const url = `/api/question/duplicate/${id}`;
  const data = (await axios.post(url)) as ResDataType;
  return data;
}

//批量删除问卷
export async function deleteQuestionService(
  ids: string[],
): Promise<ResDataType> {
  const url = `/api/question`;
  const data = (await axios.delete(url, { data: { ids } })) as ResDataType;
  return data;
}
