import { QuestionTitle } from "./Component";
import { QuestionTitleDefaultProps } from "./interface";
export * from "./interface";
import { PropComponent } from "./PropComponent";

//组件的配置
export default {
  title: "标题",
  type: "QuestionTitle",
  Component: QuestionTitle,
  defaultProps: QuestionTitleDefaultProps,
  PropComponent, //修改属性
};
