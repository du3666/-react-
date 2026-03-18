import { Typography, Space, Checkbox } from "antd";
import type { QuestionCheckboxPropsType } from "./interface";
import { QuestionCheckboxDefaultProps } from "./interface";
const { Paragraph } = Typography;

export const QuestionCheckboxComponent = (props: QuestionCheckboxPropsType) => {
  const {
    title,
    isVertical,
    list = [],
  } = {
    ...QuestionCheckboxDefaultProps,
    ...props,
  };
  return (
    <div>
      <Paragraph strong>{title}</Paragraph>
      <Space orientation={isVertical ? "vertical" : "horizontal"}>
        {list?.map((item) => {
          const { text = "", value = "", checked = false } = item;
          return (
            <Checkbox key={value} checked={checked} value={value}>
              {text}
            </Checkbox>
          );
        })}
      </Space>
    </div>
  );
};
