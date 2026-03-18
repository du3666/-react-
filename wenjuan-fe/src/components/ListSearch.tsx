// import styles from "./ListSearch.module.scss";
import { Input } from "antd";
import { useState, useEffect } from "react";
import type { ChangeEvent } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
// import { MANAGE_LIST_URL } from "../router";
import { LIST_SEARCH_PARAM_KEY } from "../constant";

const { Search } = Input;
export const ListSearch = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  useEffect(() => {
    const curValue = searchParams.get(LIST_SEARCH_PARAM_KEY) || "";
    if (curValue) {
      setValue(curValue);
    }
  }, [searchParams]);

  const [value, setValue] = useState("");
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
  }
  function handleSearch(value: string) {
    console.log(value);
    navigate({
      pathname,
      search: `?${LIST_SEARCH_PARAM_KEY}=${value}`,
    });
  }
  return (
    <div>
      <Search
        placeholder="请输入问卷名称"
        onChange={handleChange}
        onSearch={handleSearch}
        value={value}
        style={{ width: "260px" }}
        size="large"
        allowClear
      />
    </div>
  );
};
