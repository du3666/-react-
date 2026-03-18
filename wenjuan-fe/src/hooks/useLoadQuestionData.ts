import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useRequest } from "ahooks";
import { getQuestionList } from "../services/question";
import { useDispatch } from "react-redux";
import { resetComponents } from "../store/componentsReducer";
import { resetPageInfo } from "../store/pageInfoReducer";

export const useLoadingQuestionData = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  //ajax加载
  const { run, loading, data, error } = useRequest(
    async (id: string) => {
      if (!id) throw new Error("没有问卷Id");
      const data = await getQuestionList(id || "");
      return data || {};
    },
    {
      manual: true,
    },
  );

  //根据获取的数据，设置redux store
  useEffect(() => {
    if (data) {
      const {
        title = "",
        desc = "",
        js = "",
        css = "",
        componentList = [],
        isPublished = false,
      } = data;

      //获取默认的selectedId
      let selectedId = "";
      if (componentList.length > 0) {
        selectedId = componentList[0].fe_id;
      }

      //把components存储到Redux Store中
      dispatch(
        resetComponents({ componentList, selectedId, copiedComponent: null }),
      );
      // 把页面信息存储到Redux Store中
      dispatch(resetPageInfo({ title, desc, js, css, isPublished }));
    }
  }, [data]);

  //判断id变化，执行ajax加载问卷数据
  useEffect(() => {
    run(id || "");
  }, [id]);
  return {
    loading,

    error,
  };
};
