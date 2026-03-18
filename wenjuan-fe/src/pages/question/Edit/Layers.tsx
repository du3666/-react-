import styles from "./Layers.module.scss";
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  changeSelectedId,
  changeComponentTitle,
  changeComponentHidden,
  toggleComponentLocked,
  moveComponent,
} from "../../../store/componentsReducer";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import classNames from "classnames";
import { message, Input, Button, Space } from "antd";
import { EyeInvisibleOutlined, LockOutlined } from "@ant-design/icons";
import { SortableContainer } from "../../../components/DragSortable/SortableContainer";
import { SortableItem } from "../../../components/DragSortable/SortableItem";

export const Layers = () => {
  const dispatch = useDispatch();
  const { selectedId, componentList } = useGetComponentInfo();

  //记录当前正在修改标题的组件id
  const [changingTitleId, setChangingTitleId] = useState("");

  function handleTitleClick(fe_id: string) {
    const curComp = componentList.find((item) => item.fe_id === fe_id);
    if (curComp && curComp.isHidden) {
      message.info("不能选中隐藏的组件");
      return;
    }
    if (fe_id !== selectedId) {
      //当前组件未被选中
      //记录当前正在修改标题的组件id
      dispatch(changeSelectedId(fe_id));
      setChangingTitleId("");
      return;
    }
    //点击修改标题
    setChangingTitleId(fe_id);
  }
  //修改标题
  function changeTitle(e: React.ChangeEvent<HTMLInputElement>) {
    const newTitle = e.target.value.trim();
    if (newTitle === "") {
      message.info("标题不能为空");
      return;
    }
    if (!selectedId) {
      message.info("请先选中组件");
      return;
    }
    //修改组件标题
    dispatch(changeComponentTitle({ fe_id: selectedId, title: newTitle }));
  }
  //切换隐藏/显示
  function toggleHidden(fe_id: string, isHidden: boolean) {
    dispatch(changeComponentHidden({ fe_id, isHidden }));
  }
  //切换锁定/解锁
  function toggleLocked(fe_id: string) {
    dispatch(toggleComponentLocked({ fe_id }));
  }

  //SortableContainer组件的item属性需要每个item都有id属性

  const componentListWithId = componentList.map((item) => ({
    ...item,
    id: item.fe_id,
  }));

  //拖拽排序结束
  function onDragEnd(oldIndex: number, newIndex: number) {
    if (oldIndex !== newIndex) {
      dispatch(moveComponent({ oldIndex, newIndex }));
    }
  }
  return (
    <SortableContainer items={componentListWithId} onDragEnd={onDragEnd}>
      {componentList.map((item) => {
        const { fe_id, title, isHidden, isLocked } = item;
        const titleDefaultClassName = styles.title;
        const selectClassName = styles.selected;
        const titleClassName = classNames({
          [titleDefaultClassName]: true,
          [selectClassName]: selectedId === fe_id,
        });
        return (
          <SortableItem key={fe_id} id={fe_id}>
            <div className={styles.wrapper}>
              <div
                className={titleClassName}
                onClick={() => handleTitleClick(fe_id)}
              >
                {fe_id === changingTitleId ? (
                  <Input
                    value={title}
                    onChange={changeTitle}
                    onPressEnter={() => setChangingTitleId("")}
                    onBlur={() => setChangingTitleId("")}
                  />
                ) : (
                  title
                )}
              </div>
              <div className={styles.handle}>
                <Space>
                  <Button
                    size="small"
                    shape="circle"
                    className={isHidden ? "" : styles.btn}
                    icon={<EyeInvisibleOutlined />}
                    type={isHidden ? "primary" : "text"}
                    onClick={() => toggleHidden(fe_id, !isHidden)}
                  />
                  <Button
                    size="small"
                    shape="circle"
                    className={isLocked ? "" : styles.btn}
                    icon={<LockOutlined />}
                    type={isLocked ? "primary" : "text"}
                    onClick={() => toggleLocked(fe_id)}
                  />
                </Space>
              </div>
            </div>
          </SortableItem>
        );
      })}
    </SortableContainer>
  );
};
