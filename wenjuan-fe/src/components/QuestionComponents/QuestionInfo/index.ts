import { QuestionInfoPropComponent } from "./PropComponent";
import { QuestionInfoDefaultProps } from "./interface";
import { QuestionInfoComponent } from "./Component";
export * from "./interface";

export default {
  title: "问题信息",
  type: "QuestionInfo",
  Component: QuestionInfoComponent,
  PropComponent: QuestionInfoPropComponent,
  defaultProps: QuestionInfoDefaultProps,
};
