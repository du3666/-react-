import { useSelector } from "react-redux";
import type { PageInfoType } from "../store/pageInfoReducer";

export const useGetPageInfo = () => {
  const pageInfo = useSelector(
    (state: { pageInfo: PageInfoType }) => state.pageInfo,
  );
  return pageInfo;
};
