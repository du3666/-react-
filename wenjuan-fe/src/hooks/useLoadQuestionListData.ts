import { useRequest } from "ahooks";
import { getQuestionListService } from "../services/question";
import { useSearchParams } from "react-router-dom";
import {
  LIST_SEARCH_PARAM_KEY,
  LIST_PAGE_PARAM_KEY,
  LIST_PAGE_SIZE_PARAM_KEY,
  LIST_DEFAULT_PAGE_SIZE,
} from "../constant/index";

interface OptionType {
  //   keyword?: string;
  isStar?: boolean;
  isDeleted?: boolean;
  // page: number;
  // pageSize?: number;
}

function useLoadQuestionListData(options: OptionType = {}) {
  const {
    isStar = false,
    isDeleted = false,
    // pageSize = 10,
    // page = 1,
  } = options;
  const [searchParams] = useSearchParams();
  const { loading, data, error, refresh } = useRequest(
    async () => {
      const keyword = searchParams.get(LIST_SEARCH_PARAM_KEY) || "";
      const page = Number(searchParams.get(LIST_PAGE_PARAM_KEY)) || 1;
      const pageSize =
        Number(searchParams.get(LIST_PAGE_SIZE_PARAM_KEY)) ||
        LIST_DEFAULT_PAGE_SIZE;
      const data = await getQuestionListService({
        keyword,
        isStar,
        isDeleted,
        page,
        pageSize,
      });
      return data || {};
    },
    {
      refreshDeps: [searchParams],
    },
  );
  return {
    loading,
    data,
    error,
    refresh,
  };
}
export default useLoadQuestionListData;
