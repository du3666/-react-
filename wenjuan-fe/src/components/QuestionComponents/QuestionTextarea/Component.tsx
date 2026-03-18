import { Input, Typography } from "antd";
import { QuestionTextareaDefaultProps } from "./interface";
import type { QuestionTextareaPropsType } from "./interface";

const { Paragraph } = Typography;
const { TextArea } = Input;

export const QuestionTextarea = (props: QuestionTextareaPropsType) => {
  const { title, placeholder } = {
    ...QuestionTextareaDefaultProps,
    ...props,
  };
  return (
    <div>
      <Paragraph strong>{title}</Paragraph>
      <div>
        <TextArea placeholder={placeholder} />
      </div>
    </div>
  );
};
