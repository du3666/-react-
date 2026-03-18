import { QuestionRadioComponent } from "./Component";
import { QuestionRadioPropComponent } from "./PropComponent";
import { QuestionRadioDefaultProps } from "./interface";
import { StatComponent } from "./StatComponent";

export * from "./interface";

export default {
  title: "单选框",
  type: "QuestionRadio",
  Component: QuestionRadioComponent,
  defaultProps: QuestionRadioDefaultProps,
  PropComponent: QuestionRadioPropComponent,
  StatComponent,
};
