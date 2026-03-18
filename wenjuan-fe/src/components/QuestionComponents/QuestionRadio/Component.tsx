import { Typography, Radio } from "antd";

const { Paragraph } = Typography;

import { QuestionRadioDefaultProps } from "./interface";
import type { QuestionRadioPropsType } from "./interface";

export const QuestionRadioComponent = (props: QuestionRadioPropsType) => {
  const {
    title = "",
    isVertical = false,
    options = [],
    value = "",
  } = {
    ...QuestionRadioDefaultProps,
    ...props,
  };
  return (
    <div>
      <Paragraph strong>{title}</Paragraph>
      <Radio.Group vertical={isVertical} value={value}>
        {options.map((item) => (
          <Radio key={item.value} value={item.value}>
            {item.text}
          </Radio>
        ))}
      </Radio.Group>
    </div>
  );
};
