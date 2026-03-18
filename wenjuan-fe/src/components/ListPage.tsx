import { Pagination } from "antd";
import { useState, useEffect } from "react";
import {
  LIST_DEFAULT_PAGE_SIZE,
  LIST_PAGE_PARAM_KEY,
  LIST_PAGE_SIZE_PARAM_KEY,
} from "../constant/index";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";

interface ListPageProps {
  total: number;
  // defaultCurrent?: number;
}

export const ListPage = ({ total }: ListPageProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(LIST_DEFAULT_PAGE_SIZE);
  const [searchParams] = useSearchParams();

  // 从url参数中获取当前页码和每页数量
  useEffect(() => {
    const pageParam =
      parseInt(searchParams.get(LIST_PAGE_PARAM_KEY) || "") || 1;
    setCurrent(pageParam);
    const pageSizeParam =
      parseInt(searchParams.get(LIST_PAGE_SIZE_PARAM_KEY) || "") ||
      LIST_DEFAULT_PAGE_SIZE;
    setPageSize(pageSizeParam);
  }, [searchParams]);

  function handlePageChange(page: number, pageSize: number) {
    searchParams.set(LIST_PAGE_PARAM_KEY, page.toString());
    searchParams.set(LIST_PAGE_SIZE_PARAM_KEY, pageSize.toString());
    navigate({
      pathname,
      search: `?${searchParams.toString()}`,
    });
  }

  return (
    <Pagination
      total={total}
      current={current}
      pageSize={pageSize}
      onChange={handlePageChange}
    />
  );
};
