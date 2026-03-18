import styles from "./Common.module.scss";
// import { QuestionCard } from "../../components/QuestionCard";
// import { useSearchParams } from "react-router-dom";
import { ListSearch } from "../../components/ListSearch";
import useLoadQuestionListData from "../../hooks/useLoadQuestionListData";
import {
  updateQuestionService,
  deleteQuestionService,
} from "../../services/question";
import { ListPage } from "../../components/ListPage";
import { useState } from "react";
import {
  Typography,
  Empty,
  Table,
  Tag,
  Button,
  Space,
  Modal,
  Spin,
  message,
} from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { useRequest } from "ahooks";

const { Title } = Typography;
// interface QuestionCardProps {
//   _id: string;
//   title: string;
//   isPublished: boolean;
//   isStar: boolean;
//   answerCount: number;
//   createdAt: string;
// }

// const rawQuestionList: QuestionCardProps[] = [
//   {
//     _id: "q1",
//     title: "问卷1",
//     isPublished: false,
//     isStar: false,
//     answerCount: 0,
//     createdAt: "2023-01-01 10:00:00",
//   },
//   {
//     _id: "q2",
//     title: "问卷2",
//     isPublished: true,
//     isStar: true,
//     answerCount: 0,
//     createdAt: "2023-01-02 10:00:00",
//   },
//   {
//     _id: "q3",
//     title: "问卷3",
//     isPublished: false,
//     isStar: false,
//     answerCount: 0,
//     createdAt: "2023-01-03 11:12:00",
//   },
//   {
//     _id: "q4",
//     title: "问卷4",
//     isPublished: true,
//     isStar: false,
//     answerCount: 0,
//     createdAt: "2023-01-04 10:29:00",
//   },
// ];

export const Trash = () => {
  const { confirm } = Modal;
  // const [questionList, setQuestionList] = useState(rawQuestionList);

  const { data, loading, refresh } = useLoadQuestionListData({
    isDeleted: true,
  });
  const { list = [], total = 0 } = data || {};
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const tableColumns = [
    {
      title: "问卷名称",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "是否发布",
      dataIndex: "isPublished",
      render: (isPublished: boolean) => {
        return isPublished ? (
          <Tag color="processing">已发布</Tag>
        ) : (
          <Tag>未发布</Tag>
        );
      },
    },
    // {
    //   title: "是否收藏",
    //   dataIndex: "isStar",
    //   key: "isStar",
    // },
    {
      title: "答卷数量",
      dataIndex: "answerCount",
      key: "answerCount",
    },
    {
      title: "创建时间",
      dataIndex: "createdAt",
      key: "createdAt",
    },
  ];

  //恢复问卷请求
  const { loading: recoverLoading, run: recover } = useRequest(
    async () => {
      for await (const id of selectedIds) {
        await updateQuestionService(id, { isDeleted: false });
      }
    },
    {
      manual: true,
      debounceWait: 500,
      onSuccess: () => {
        message.success("恢复问卷成功");
        refresh();
        setSelectedIds([]);
      },
    },
  );

  //删除问卷请求
  const { loading: deleteLoading, run: deleteQuestion } = useRequest(
    async () => {
      await deleteQuestionService(selectedIds);
    },
    {
      manual: true,
      debounceWait: 500,
      onSuccess: () => {
        message.success("删除问卷成功");
        refresh();
        setSelectedIds([]);
      },
    },
  );

  const del = () => {
    confirm({
      title: "确定删除选中问卷吗？",
      icon: <ExclamationCircleOutlined />,
      content: "删除后将无法恢复",
      okText: "确定",
      cancelText: "取消",
      onOk: () => {
        // setQuestionList(list.filter((q) => !selectedIds.includes(q.id)));
        deleteQuestion();
      },
    });
  };
  // const TableElement = () => (
  //   <>
  //     <div style={{ marginBottom: "16px" }}>
  //       <Space>
  //         <Button type="primary" disabled={selectedIds.length === 0}>
  //           恢复
  //         </Button>
  //         <Button danger disabled={selectedIds.length === 0} onClick={del}>
  //           删除
  //         </Button>
  //       </Space>
  //     </div>
  //     <Table
  //       columns={tableColumns}
  //       dataSource={list}
  //       pagination={false}
  //       rowKey={(record) => record.id}
  //       rowSelection={{
  //         type: "checkbox",
  //         onChange: (selectedRowKeys) => {
  //           setSelectedIds(selectedRowKeys as string[]);
  //         },
  //       }}
  //     />
  //   </>
  // );
  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level={3}>回收站</Title>
        </div>
        <div className={styles.right}>
          <ListSearch />
        </div>
      </div>
      <div className={styles.content}>
        {/* 问卷列表判断 */}
        {loading && <Spin />}
        {!loading && list.length === 0 && (
          <Empty description="暂无回收站问卷" />
        )}
        {!loading && list.length > 0 && (
          // <TableElement />
          <>
            <div style={{ marginBottom: "16px" }}>
              <Space>
                <Button
                  type="primary"
                  loading={recoverLoading}
                  disabled={selectedIds.length === 0}
                  onClick={() => recover()}
                >
                  恢复
                </Button>
                <Button
                  danger
                  loading={deleteLoading}
                  disabled={selectedIds.length === 0}
                  onClick={del}
                >
                  删除
                </Button>
              </Space>
            </div>
            <Table
              columns={tableColumns}
              dataSource={list}
              pagination={false}
              rowKey={(record: any) => record._id}
              rowSelection={{
                type: "checkbox",
                onChange: (selectedRowKeys) => {
                  setSelectedIds(selectedRowKeys as string[]);
                },
              }}
            />
          </>
        )}
      </div>
      <div className={styles.footer}>
        <ListPage total={total} />
      </div>
    </>
  );
};
