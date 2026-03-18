import { useKeyPress } from "ahooks";
import { useDispatch } from "react-redux";
import {
  removeSelectComponent,
  copySelectedComponent,
  pasteComponent,
  selectPreviousComponent,
  selectNextComponent,
} from "../store/componentsReducer";
import { ActionCreators as UndoActionCreators } from "redux-undo";

function isActiveElementValid() {
  const activeElement = document.activeElement;
  // console.log(
  //   "当前焦点元素:",
  //   activeElement?.tagName,
  //   activeElement?.className,
  // );
  if (activeElement === document.body) {
    return true;
  }
  if (activeElement?.tagName === "DIV") return true; // 允许在点击画布 div 后触发
  return false;
}

export function useBindCanvasKeyPress() {
  const dispatch = useDispatch();

  //复制选中组件
  useKeyPress(["ctrl.c", "meta.c"], () => {
    if (!isActiveElementValid()) {
      return;
    }
    dispatch(copySelectedComponent());
  });
  //粘贴组件
  useKeyPress(["ctrl.v", "meta.v"], () => {
    if (!isActiveElementValid()) {
      return;
    }
    dispatch(pasteComponent());
  });
  //删除选中组件
  useKeyPress(["delete", "backspace"], () => {
    if (!isActiveElementValid()) {
      return;
    }
    dispatch(removeSelectComponent());
  });
  //选中上一个组件
  useKeyPress("uparrow", () => {
    if (!isActiveElementValid()) {
      return;
    }
    dispatch(selectPreviousComponent());
  });
  //选中下一个组件
  useKeyPress("downarrow", () => {
    if (!isActiveElementValid()) {
      return;
    }
    dispatch(selectNextComponent());
  });

  //撤销
  useKeyPress(
    ["ctrl.z", "meta.z"],
    () => {
      if (!isActiveElementValid()) {
        return;
      }
      dispatch(UndoActionCreators.undo());
    },
    { exactMatch: true },
  );
  //重做
  useKeyPress(["ctrl.shift.z", "meta.shift.z"], () => {
    if (!isActiveElementValid()) {
      return;
    }
    dispatch(UndoActionCreators.redo());
  });
}
