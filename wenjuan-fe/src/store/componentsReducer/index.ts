import { createSlice } from "@reduxjs/toolkit";
import type { ComponentPropsType } from "../../components/QuestionComponents";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getNextSelectedId, insertComponent } from "./utils";
import cloneDeep from "lodash/cloneDeep";
import { nanoid } from "nanoid";
import { arrayMove } from "@dnd-kit/sortable";

export type ComponentInfoType = {
  fe_id: string; //前端生成的id,服务端Mongodb不认这种格式，所以自定义一个fe_id
  type: string;
  title: string;
  isHidden?: boolean;
  isLocked?: boolean;
  props: ComponentPropsType;
};

export type ComponentStateType = {
  selectedId: string;
  componentList: ComponentInfoType[];
  copiedComponent: ComponentInfoType | null;
};

const INIT_STATE: ComponentStateType = {
  selectedId: "",
  componentList: [],
  copiedComponent: null,
};

export const componentsSlice = createSlice({
  name: "components",
  initialState: INIT_STATE,
  reducers: {
    //重置所有组件
    resetComponents: (
      state: ComponentStateType,
      action: PayloadAction<ComponentStateType>,
    ) => {
      state;
      return action.payload;
    },
    //修改selectedId
    changeSelectedId(state, action: PayloadAction<string>) {
      state.selectedId = action.payload;
    },

    //添加新组件
    addComponent(state, action: PayloadAction<ComponentInfoType>) {
      const newComponent = action.payload;
      insertComponent(state, newComponent);
    },

    //修改组件属性
    changeComponentProps(
      state,
      action: PayloadAction<{ fe_id: string; newProps: ComponentPropsType }>,
    ) {
      const { fe_id, newProps } = action.payload;
      const curComp = state.componentList.find((item) => item.fe_id === fe_id);
      if (curComp) {
        curComp.props = newProps;
      }
    },
    //删除组件
    removeSelectComponent(state: ComponentStateType) {
      const { selectedId: removeId, componentList = [] } = state;
      const index = componentList.findIndex((item) => item.fe_id === removeId);
      // 重新计算selectedId
      const nextSelectedId = getNextSelectedId(removeId, componentList);
      state.selectedId = nextSelectedId;
      if (index !== -1) {
        componentList.splice(index, 1);
      }
    },
    // 隐藏/显示 组件
    changeComponentHidden(
      state,
      action: PayloadAction<{ fe_id: string; isHidden: boolean }>,
    ) {
      const { componentList = [] } = state;
      const { fe_id, isHidden } = action.payload;
      //重新计算selectedId
      let nextSelectedId = "";
      if (isHidden) {
        //隐藏
        nextSelectedId = getNextSelectedId(fe_id, componentList);
      } else {
        // 显示
        nextSelectedId = fe_id;
      }
      state.selectedId = nextSelectedId;
      const curComp = componentList.find((item) => item.fe_id === fe_id);
      if (curComp) {
        curComp.isHidden = isHidden;
      }
    },
    // 锁定/解锁 组件
    toggleComponentLocked(state, action: PayloadAction<{ fe_id: string }>) {
      const { componentList = [] } = state;
      const { fe_id } = action.payload;
      const curComp = componentList.find((item) => item.fe_id === fe_id);
      if (curComp) {
        curComp.isLocked = !curComp.isLocked;
      }
    },
    // 拷贝当前选中的组件
    copySelectedComponent(state: ComponentStateType) {
      const { componentList = [], selectedId } = state;
      const SelectedComp = componentList.find(
        (item) => item.fe_id === selectedId,
      );
      if (SelectedComp) {
        state.copiedComponent = cloneDeep(SelectedComp);
      }
    },
    // 粘贴组件
    pasteComponent(state: ComponentStateType) {
      const { copiedComponent = null } = state;
      if (copiedComponent) {
        copiedComponent.fe_id = nanoid();
        insertComponent(state, copiedComponent);
      }
    },
    // 选中上一个组件
    selectPreviousComponent(state: ComponentStateType) {
      const { componentList = [], selectedId } = state;
      const selectIndex = componentList.findIndex(
        (item) => item.fe_id === selectedId,
      );
      if (selectIndex <= 0) {
        return;
      }
      if (componentList[selectIndex - 1].isHidden) {
        return;
      }
      state.selectedId = componentList[selectIndex - 1].fe_id;
    },
    // 选中下一个组件
    selectNextComponent(state: ComponentStateType) {
      const { componentList = [], selectedId } = state;
      const selectIndex = componentList.findIndex(
        (item) => item.fe_id === selectedId,
      );
      if (selectIndex < 0) {
        return;
      }
      if (selectIndex + 1 >= componentList.length) {
        return;
      }
      if (componentList[selectIndex + 1].isHidden) {
        return;
      }
      state.selectedId = componentList[selectIndex + 1].fe_id;
    },
    //修改组件标题
    changeComponentTitle(
      state,
      action: PayloadAction<{ fe_id: string; title: string }>,
    ) {
      const { fe_id, title } = action.payload;
      const curComp = state.componentList.find((item) => item.fe_id === fe_id);
      if (curComp) {
        curComp.title = title;
      }
    },
    //移动组件位置
    moveComponent: (
      state,
      action: PayloadAction<{ oldIndex: number; newIndex: number }>,
    ) => {
      const { oldIndex, newIndex } = action.payload;
      state.componentList = arrayMove(state.componentList, oldIndex, newIndex);
    },
  },
});

export const {
  resetComponents,
  changeSelectedId,
  addComponent,
  changeComponentProps,
  removeSelectComponent,
  changeComponentHidden,
  toggleComponentLocked,
  copySelectedComponent,
  pasteComponent,
  selectPreviousComponent,
  selectNextComponent,
  changeComponentTitle,
  moveComponent,
} = componentsSlice.actions;
export default componentsSlice.reducer;
