export type QuestionInfoPropsType = {
  title?: string;
  desc?: string;

  //用于属性表单
  onchange?: (props: QuestionInfoPropsType) => void;
  disabled?: boolean;
};

export const QuestionInfoDefaultProps: QuestionInfoPropsType = {
  title: "问卷标题",
  desc: "问卷描述",
  //   disabled: false,
};
