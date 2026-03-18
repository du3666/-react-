import { QuestionParagraphComponent } from "./Component";
import { QuestionParagraphDefaultProps } from "./interface";
import { PropComponent } from "./PropComponent";

export * from "./interface";

export default {
  title: "段落",
  type: "QuestionParagraph",
  Component: QuestionParagraphComponent,
  defaultProps: QuestionParagraphDefaultProps,
  PropComponent: PropComponent,
};
