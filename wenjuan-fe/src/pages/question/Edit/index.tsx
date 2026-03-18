// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
import { useLoadingQuestionData } from "../../../hooks/useLoadQuestionData";
import { useDispatch } from "react-redux";
import { useTitle } from "ahooks";
import { changeSelectedId } from "../../../store/componentsReducer";
import { useGetPageInfo } from "../../../hooks/useGetPageInfo";
// import { getQuestionList } from "../../../services/question";
import styles from "./index.module.scss";
import { EditCanvas } from "./EditCanvas";
import { LeftPanel } from "./LeftPanel";
import { RightPanel } from "./RightPanel";
import { EditHeader } from "./EditHeader";

export const Edit = () => {
  const dispatch = useDispatch();

  const { loading } = useLoadingQuestionData();

  function clearSelectedId() {
    dispatch(changeSelectedId(""));
  }
  const { title } = useGetPageInfo();
  useTitle(`问卷编辑-${title}`);

  return (
    <div className={styles.container}>
      <EditHeader />
      <div className={styles["container-wrapper"]}>
        <div className={styles.content}>
          <div className={styles.left}>
            <LeftPanel />
          </div>
          <div className={styles.main} onClick={clearSelectedId}>
            <div className={styles["canvas-wrapper"]}>
              <EditCanvas loading={loading} />
            </div>
          </div>
          <div className={styles.right}>
            <RightPanel />
          </div>
        </div>
      </div>
    </div>
  );
};
