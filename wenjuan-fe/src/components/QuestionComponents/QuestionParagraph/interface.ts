export type QuestionParagraphPropsType = {
  text?: string;
  isCenter?: boolean;

  //用于属性表单
  onchange?: (props: QuestionParagraphPropsType) => void;
  disabled?: boolean;
};
export const QuestionParagraphDefaultProps = {
  text: "一行段落",
  isCenter: false,
  // onchange: () => {},
  disabled: false,
};
