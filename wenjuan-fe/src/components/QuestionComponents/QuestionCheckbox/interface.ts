export type QuestionCheckboxOptionType = {
  text: string;
  value: string;
  checked: boolean;
};

export type QuestionCheckboxPropsType = {
  title?: string;
  isVertical?: boolean;
  list?: QuestionCheckboxOptionType[];

  //用于PropComponent
  onchange?: (newProps: QuestionCheckboxPropsType) => void;
  disabled?: boolean;
};

export const QuestionCheckboxDefaultProps = {
  title: "多选标题",
  isVertical: false,
  list: [
    {
      text: "选项1",
      value: "1",
      checked: false,
    },
    {
      text: "选项2",
      value: "2",
      checked: false,
    },
    {
      text: "选项3",
      value: "3",
      checked: false,
    },
  ],
};
export type QuestionCheckboxStatPropsType = {
  stat: Array<{
    name: string;
    count: number;
  }>;
};
