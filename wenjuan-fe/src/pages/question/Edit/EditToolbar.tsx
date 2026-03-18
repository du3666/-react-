import { Space, Button, Tooltip } from "antd";
import {
  DeleteOutlined,
  EyeInvisibleOutlined,
  LockOutlined,
  CopyOutlined,
  BlockOutlined,
  UpOutlined,
  DownOutlined,
  UndoOutlined,
  RedoOutlined,
} from "@ant-design/icons";
import { useDispatch } from "react-redux";
import {
  removeSelectComponent,
  changeComponentHidden,
  toggleComponentLocked,
  copySelectedComponent,
  pasteComponent,
  moveComponent,
} from "../../../store/componentsReducer";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { ActionCreators as UndoActionCreators } from "redux-undo";

export const EditToolbar = () => {
  const dispatch = useDispatch();
  const { selectedId, selectedComponent, copiedComponent, componentList } =
    useGetComponentInfo();
  const { isLocked } = selectedComponent || {};
  const length = componentList.length;
  const selectedIndex = componentList.findIndex(
    (item) => item.fe_id === selectedId,
  );
  const isFirst = selectedIndex === 0;
  const isLast = selectedIndex === length - 1;

  //删除组件
  function handleDelete() {
    // console.log("删除组件");
    dispatch(removeSelectComponent());
  }
  //隐藏组件
  function handleHide() {
    // console.log("隐藏组件");
    dispatch(changeComponentHidden({ fe_id: selectedId, isHidden: true }));
  }
  //锁定组件
  function handleLock() {
    // console.log("锁定组件");
    dispatch(toggleComponentLocked({ fe_id: selectedId }));
    // dispatch(changeComponentHidden({ fe_id: selectedId, isLocked: true }));
  }
  // 复制组件
  function handleCopy() {
    console.log("复制组件", selectedComponent);
    dispatch(copySelectedComponent());
  }
  // 粘贴组件
  function handlePaste() {
    // console.log("粘贴组件");
    if (copiedComponent) {
      dispatch(pasteComponent());
    }
  }
  //上移
  function handleMoveUp() {
    if (isFirst) {
      return;
    }
    dispatch(
      moveComponent({ oldIndex: selectedIndex, newIndex: selectedIndex - 1 }),
    );
  }
  //下移
  function handleMoveDown() {
    if (isLast) {
      return;
    }
    dispatch(
      moveComponent({ oldIndex: selectedIndex, newIndex: selectedIndex + 1 }),
    );
  }

  //撤销
  function undo() {
    dispatch(UndoActionCreators.undo());
  }
  //重做
  function redo() {
    dispatch(UndoActionCreators.redo());
  }
  return (
    <div>
      <Space>
        <Tooltip title="删除">
          <Button
            shape="circle"
            icon={<DeleteOutlined />}
            onClick={handleDelete}
          ></Button>
        </Tooltip>
        <Tooltip title="隐藏">
          <Button
            shape="circle"
            icon={<EyeInvisibleOutlined />}
            onClick={handleHide}
          ></Button>
        </Tooltip>
        <Tooltip title="锁定">
          <Button
            shape="circle"
            icon={<LockOutlined />}
            type={isLocked ? "primary" : "default"}
            onClick={handleLock}
          ></Button>
        </Tooltip>
        <Tooltip title="复制">
          <Button
            shape="circle"
            icon={<CopyOutlined />}
            onClick={handleCopy}
          ></Button>
        </Tooltip>
        <Tooltip title="粘贴">
          <Button
            shape="circle"
            icon={<BlockOutlined />}
            onClick={handlePaste}
            disabled={!copiedComponent}
          ></Button>
        </Tooltip>
        <Tooltip title="上移">
          <Button
            shape="circle"
            icon={<UpOutlined />}
            onClick={handleMoveUp}
            disabled={isFirst}
          ></Button>
        </Tooltip>
        <Tooltip title="下移">
          <Button
            shape="circle"
            icon={<DownOutlined />}
            onClick={handleMoveDown}
            disabled={isLast}
          ></Button>
        </Tooltip>
        <Tooltip title="撤销">
          <Button
            shape="circle"
            icon={<UndoOutlined />}
            onClick={undo}
          ></Button>
        </Tooltip>
        <Tooltip title="重做">
          <Button
            shape="circle"
            icon={<RedoOutlined />}
            onClick={redo}
          ></Button>
        </Tooltip>
      </Space>
    </div>
  );
};
