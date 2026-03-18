import { QuestionCheckboxPropComponent } from "./PropComponent";
import { QuestionCheckboxComponent } from "./Component";
import { QuestionCheckboxDefaultProps } from "./interface";
import { StatComponent } from "./StatComponent";

export * from "./interface";

export default {
  PropComponent: QuestionCheckboxPropComponent,
  Component: QuestionCheckboxComponent,
  title: "多选",
  type: "QuestionCheckbox",
  defaultProps: QuestionCheckboxDefaultProps,
  StatComponent,
};
