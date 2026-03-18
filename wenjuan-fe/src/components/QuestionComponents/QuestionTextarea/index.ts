import { QuestionTextarea } from "./Component";
import { QuestionTextareaDefaultProps } from "./interface";
import { PropComponent } from "./PropComponent";
export * from "./interface";

export default {
  title: "输入框",
  type: "QuestionTextarea",
  Component: QuestionTextarea, //画布显示的组件
  defaultProps: QuestionTextareaDefaultProps,
  PropComponent, //修改属性
};
