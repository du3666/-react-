import { Input, Typography } from "antd";
import { QuestionInputDefaultProps } from "./interface";
import type { QuestionInputPropsType } from "./interface";

const { Paragraph } = Typography;

export const QuestionInput = (props: QuestionInputPropsType) => {
  const { title, placeholder } = {
    ...QuestionInputDefaultProps,
    ...props,
  };
  return (
    <div>
      <Paragraph strong>{title}</Paragraph>
      <div>
        <Input placeholder={placeholder} />
      </div>
    </div>
  );
};
