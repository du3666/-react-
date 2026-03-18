import { configureStore } from "@reduxjs/toolkit";
import undoable, { excludeAction } from "redux-undo";
import type { StateWithHistory } from "redux-undo";
import userReducer from "./userReducer";
import type { UseStateType } from "./userReducer";
import componentsReducer from "./componentsReducer";
import type { ComponentStateType } from "./componentsReducer";
import pageInfoReducer from "./pageInfoReducer";
import type { PageInfoType } from "./pageInfoReducer";

export type StateType = {
  user: UseStateType;
  //undo之前的组件列表信息
  // components: ComponentStateType;
  components: StateWithHistory<ComponentStateType>;
  pageInfo: PageInfoType;
};

export const store = configureStore({
  reducer: {
    user: userReducer,
    //组件列表信息

    //没有undo
    // components: componentsReducer,
    //有undo
    components: undoable(componentsReducer, {
      limit: 20,
      filter: excludeAction([
        "components/changeSelectedId",
        "components/resetComponents",
        "components/selectPreviousComponent",
        "components/selectNextComponent",
      ]),
      // 禁用序列化检查，避免循环引用错误
      neverSkipReducer: true,
    }),
    // 页面信息
    pageInfo: pageInfoReducer,
  },
});
