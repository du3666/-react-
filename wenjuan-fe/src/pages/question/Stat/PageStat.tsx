import { getStatService } from "@/services/stat";
import { useState } from "react";
import { useRequest } from "ahooks";
import { useParams } from "react-router-dom";
import { Typography, Spin, Table, Pagination } from "antd";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { STAT_PAGE_SIZE } from "@/constant/index";

const { Title } = Typography;

type PropsType = {
  selectedComponentId: string;
  setSelectedComponentId: (id: string) => void;
  setSelectedComponentType: (type: string) => void;
};

export const PageStat = (props: PropsType) => {
  const {
    selectedComponentId,
    setSelectedComponentId,
    setSelectedComponentType,
  } = props;
  const { id = "" } = useParams();
  const [total, setTotal] = useState(0);
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(STAT_PAGE_SIZE);
  const { loading } = useRequest(
    async () => {
      if (!id) throw new Error("问卷ID不存在");
      return await getStatService(id, { page, pageSize });
    },
    {
      refreshDeps: [page, pageSize, id],
      onSuccess: (res) => {
        const { total, list = [] } = res;
        setTotal(total);
        setList(list);
      },
    },
  );

  const { componentList } = useGetComponentInfo();
  const columns = componentList.map((item) => {
    const { fe_id, title, props = {} } = item;
    const colTitle = props?.title || title;
    return {
      dataIndex: fe_id,
      title: (
        <div
          style={{ cursor: "pointer" }}
          onClick={() => {
            setSelectedComponentId(fe_id);
            setSelectedComponentType(item.type);
          }}
        >
          <span
            style={{
              color: fe_id === selectedComponentId ? "#1890FF" : "inherit",
            }}
          >
            {colTitle}
          </span>
        </div>
      ),
    };
  });
  const dataSource = list.map((item: any) => {
    const { _id } = item;
    return {
      ...item,
      key: _id,
    };
  });
  const TableElem = (
    <>
      <Table columns={columns} dataSource={dataSource} pagination={false} />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: 20,
          width: "100%",
        }}
      >
        <Pagination
          total={total}
          current={page}
          pageSize={pageSize}
          onChange={(page) => {
            setPage(page);
          }}
          // showSizeChanger
          onShowSizeChange={(page, size) => {
            setPage(page);
            setPageSize(size);
          }}
        />
      </div>
    </>
  );

  return (
    <div>
      <div>
        <Title level={3}>答卷数量:{!loading && total}</Title>
        {loading && (
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <Spin />
          </div>
        )}
        {!loading && TableElem}
      </div>
    </div>
  );
};
