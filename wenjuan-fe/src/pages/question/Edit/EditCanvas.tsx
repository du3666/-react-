import { Spin } from "antd";
import styles from "./EditCanvas.module.scss";
import { useDispatch } from "react-redux";
import classNames from "classnames";
import {
  changeSelectedId,
  moveComponent,
} from "../../../store/componentsReducer";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { getComponentConfig } from "../../../components/QuestionComponents";
import type { ComponentInfoType } from "../../../store/componentsReducer";
import { useBindCanvasKeyPress } from "../../../hooks/useBindCanvasKeyPress";
import { SortableContainer } from "../../../components/DragSortable/SortableContainer";
import { SortableItem } from "../../../components/DragSortable/SortableItem";

//临时暂时静态 组件列表
// import { QuestionTitle } from "../../../components/QuestionComponents/QuestionTitle/Component";
// import { QuestionInput } from "../../../components/QuestionComponents/QuestionInput/Component";

type PropsType = {
  loading: boolean;
};

function getComponent(componentInfo: ComponentInfoType) {
  const { type, props } = componentInfo;
  const componentConfig = getComponentConfig(type);
  if (componentConfig) {
    const { Component } = componentConfig;
    return <Component {...props} />;
  }
}

export const EditCanvas = (props: PropsType) => {
  const { componentList, selectedId } = useGetComponentInfo();
  const dispatch = useDispatch();

  function handleComponentClick(event: React.MouseEvent, id: string) {
    event.stopPropagation();
    dispatch(changeSelectedId(id));
  }

  //绑定快捷键
  useBindCanvasKeyPress();

  // console.log(componentList);
  const { loading } = props;
  if (loading) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "24px",
        }}
      >
        <Spin />
      </div>
    );
  }
  const componentListWithId = componentList.map((item) => ({
    ...item,
    id: item.fe_id,
  }));
  function handleMoveComponent(oldIndex: number, newIndex: number) {
    dispatch(moveComponent({ oldIndex, newIndex }));
  }
  return (
    <SortableContainer
      items={componentListWithId}
      onDragEnd={handleMoveComponent}
    >
      <div
        className={styles.canvas}
        tabIndex={0}
        style={{ outline: "none" }} // 隐藏聚焦时的外轮廓
      >
        {componentList
          .filter((item) => !item.isHidden)
          .map((item) => {
            const { fe_id } = item;

            //拼接classname
            const wrapperDefaultClassName = styles["component-wrapper"];
            const selectedClassName = styles.selected;
            const lockedClassName = styles.locked;
            const wrapperClassName = classNames(wrapperDefaultClassName, {
              [selectedClassName]: fe_id === selectedId,
              [lockedClassName]: item.isLocked,
            });
            return (
              <SortableItem id={fe_id} key={fe_id}>
                <div
                  className={wrapperClassName}
                  onClick={(event) => handleComponentClick(event, fe_id)}
                >
                  <div className={styles.component}>{getComponent(item)}</div>
                </div>
              </SortableItem>
            );
          })}
        {/* <div className={styles["component-wrapper"]}>
        <div className={styles.component}>
          <QuestionTitle text="请输入标题" />
        </div>
      </div>
      <div className={styles["component-wrapper"]}>
        <div className={styles.component}>
          <QuestionInput />
        </div>
      </div> */}
      </div>
    </SortableContainer>
  );
};
