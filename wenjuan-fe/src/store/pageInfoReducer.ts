import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type PageInfoType = {
  title: string;
  desc?: string;
  js?: string;
  css?: string;
  isPublished?: boolean;
};
const initialState: PageInfoType = {
  title: "",
  desc: "",
  js: "",
  css: "",
  isPublished: false,
};
const pageInfoSlice = createSlice({
  name: "pageInfo",
  initialState,
  reducers: {
    resetPageInfo(state: PageInfoType, action: PayloadAction<PageInfoType>) {
      state;
      return action.payload;
    },
    //修改标题
    changePageTitle(state: PageInfoType, action: PayloadAction<string>) {
      state.title = action.payload;
    },
  },
});
export const { resetPageInfo, changePageTitle } = pageInfoSlice.actions;
export default pageInfoSlice.reducer;
