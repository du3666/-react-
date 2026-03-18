import { Spin, Result, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { useTitle } from "ahooks";
import { useState } from "react";

import { useLoadingQuestionData } from "../../../hooks/useLoadQuestionData";
import { useGetPageInfo } from "../../../hooks/useGetPageInfo";
import styles from "./index.module.scss";
import { StatHeader } from "./StatHeader";
import { ComponentList } from "./ComponentList";
import { PageStat } from "./PageStat";
import { ChartStat } from "./ChartStat";

export const Stat = () => {
  const navigate = useNavigate();
  const { loading } = useLoadingQuestionData();
  const { isPublished, title } = useGetPageInfo();

  //状态提升selectedId，type
  const [selectedId, setSelectedId] = useState("");
  const [selectedComponentType, setSelectedComponentType] = useState("");

  useTitle(`问卷统计-${title}`);

  const LoadingElement = () => (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Spin />
    </div>
  );

  function getContentElem() {
    if (!isPublished) {
      return (
        <div style={{ flex: 1 }}>
          <Result
            status="warning"
            title="该页面尚未发布"
            extra={
              <Button type="primary" onClick={() => navigate(-1)}>
                返回
              </Button>
            }
          />
        </div>
      );
    }
    return (
      <>
        <div className={styles.left}>
          <ComponentList
            selectedComponentId={selectedId}
            setSelectedComponentId={setSelectedId}
            setSelectedComponentType={setSelectedComponentType}
          />
        </div>
        <div className={styles.main}>
          <PageStat
            selectedComponentId={selectedId}
            setSelectedComponentId={setSelectedId}
            setSelectedComponentType={setSelectedComponentType}
          />
        </div>
        <div className={styles.right}>
          <ChartStat
            selectedComponentType={selectedComponentType}
            selectedComponentId={selectedId}
          />
        </div>
      </>
    );
  }

  return (
    <div className={styles.container}>
      <StatHeader />
      <div className={styles["content-wrapper"]}>
        {loading ? (
          <LoadingElement />
        ) : (
          <div className={styles.content}>{getContentElem()}</div>
        )}
      </div>
    </div>
  );
};
