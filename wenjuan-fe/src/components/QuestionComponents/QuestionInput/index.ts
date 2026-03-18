import { QuestionInput } from "./Component";
import { QuestionInputDefaultProps } from "./interface";
import { PropComponent } from "./PropComponent";
export * from "./interface";

export default {
  title: "输入框",
  type: "QuestionInput",
  Component: QuestionInput, //画布显示的组件
  defaultProps: QuestionInputDefaultProps,
  PropComponent, //修改属性
};
