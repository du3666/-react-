import styles from "./Common.module.scss";
import { QuestionCard } from "../../components/QuestionCard";
import { useSearchParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Typography, Spin, Empty } from "antd";
import { useDebounceFn, useRequest, useTitle } from "ahooks";
import { ListSearch } from "../../components/ListSearch";
// import { useSearchParams } from "react-router-dom";
import { getQuestionListService } from "../../services/question";
import { LIST_DEFAULT_PAGE_SIZE } from "../../constant/index";
// import useLoadQuestionListData from "../../hooks/useLoadQuestionListData";

const { Title } = Typography;

// const rawQuestionList = [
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

export const List = () => {
  useTitle("小楠问卷 - 我的问卷");
  const [searchParams] = useSearchParams(); //获取url参数里面的keyword
  const [startLoading, setStartLoading] = useState(false);
  const [page, setPage] = useState(1); //只是list内部的数据，并不会在url中显示
  const [list, setList] = useState<any[]>([]); //只是list内部的数据，并不会在url中显示
  const [total, setTotal] = useState(0);
  const haveMoreData = total > list.length;

  const { run: loadQuestionList, loading } = useRequest(
    async (isReset = false) => {
      const data = await getQuestionListService({
        page: isReset ? 1 : page,
        pageSize: LIST_DEFAULT_PAGE_SIZE,
        keyword: searchParams.get("keyword") || "",
      });
      return { ...data, isReset };
    },
    {
      manual: true,
      onSuccess: (data: any) => {
        const { total = 0, list: newList = [], isReset } = data || {};
        setTotal(total);
        if (isReset) {
          setList(newList);
          setPage(2);
        } else {
          setList((prevList) => prevList.concat(newList));
          setPage(page + 1);
        }
      },
    },
  );

  // 触发加载更多数据--防抖
  const containerRef = useRef<HTMLDivElement>(null);
  const { run: tryLoadMore } = useDebounceFn(
    () => {
      const elem = containerRef.current;
      if (!elem) return;
      const domRect = elem.getBoundingClientRect();
      if (!domRect) return;
      if (domRect.bottom <= document.body.clientHeight) {
        // console.log("tryLoadMore");
        loadQuestionList();
        setStartLoading(true);
      }
    },
    {
      wait: 500,
    },
  );
  // 页面url参数变化时触发加载更多数据
  useEffect(() => {
    setStartLoading(false);
    setList([]);
    setTotal(0);
    loadQuestionList(true);
  }, [searchParams]);

  //页面滚动时尝试触发加载更多数据
  useEffect(() => {
    if (haveMoreData) {
      window.addEventListener("scroll", tryLoadMore);
    }
    return () => {
      window.removeEventListener("scroll", tryLoadMore);
    };
  }, [searchParams, haveMoreData]);

  //Loadmore Element
  const loadMoreElement = () => {
    if (!startLoading || loading) return <Spin />;
    if (total === 0) return <Empty description="暂无数据" />;
    if (!haveMoreData) return <div>没有更多 数据了</div>;
    return <span>开始加载下一页</span>;
  };

  return (
    <div>
      <>
        <div className={styles.header}>
          <div className={styles.left}>
            <Title level={3}>我的问卷</Title>
          </div>
          <div className={styles.right}>
            <ListSearch />
          </div>
        </div>
        <div className={styles.content}>
          {/* <div style={{ height: 2000 }}>
            已累计创建问卷{total}份，发布问卷{total}份，收到问卷{total}份
          </div> */}
          {/* {loading && (
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Spin />
            </div>
          )} */}
          {/* 问卷列表判断 */}
          {list.length > 0 &&
            list.map((q: any) => {
              const { _id } = q;
              return <QuestionCard key={_id} {...q} />;
            })}
        </div>
        <div className={styles.footer}>
          <div ref={containerRef}>{loadMoreElement()}</div>
        </div>
      </>
    </div>
  );
};
