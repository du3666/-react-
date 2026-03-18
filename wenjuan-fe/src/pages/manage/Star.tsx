import styles from "./Common.module.scss";
import { QuestionCard } from "../../components/QuestionCard";
// import { useSearchParams } from "react-router-dom";
// import { useState } from "react";
import { Typography, Empty, Spin } from "antd";
import { ListSearch } from "../../components/ListSearch";
import { ListPage } from "../../components/ListPage";
const { Title } = Typography;
import useLoadQuestionListData from "../../hooks/useLoadQuestionListData";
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
//     isStar: true,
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
//     isStar: true,
//     answerCount: 0,
//     createdAt: "2023-01-03 11:12:00",
//   },
// ];

export const Star = () => {
  // const [questionList, setQuestionList] = useState(rawQuestionList);
  const { data, loading } = useLoadQuestionListData({ isStar: true });
  const { list = [], total = 0 } = data || {};
  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level={3}>星标问卷</Title>
        </div>
        <div className={styles.right}>
          <ListSearch />
        </div>
      </div>
      <div className={styles.content}>
        {/* 问卷列表判断 */}
        {loading && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Spin />
          </div>
        )}
        {!loading && list?.length === 0 && <Empty description="暂无星标问卷" />}
        {!loading &&
          list?.length > 0 &&
          list?.map((q: any) => {
            const { _id } = q;
            return <QuestionCard key={_id} {...q} />;
          })}
      </div>
      <div className={styles.footer}>
        <ListPage total={total} />
      </div>
    </>
  );
};
