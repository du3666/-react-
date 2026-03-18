import { Typography } from "antd";

import type { QuestionParagraphPropsType } from "./interface";
import { QuestionParagraphDefaultProps } from "./interface";

const { Paragraph } = Typography;

export const QuestionParagraphComponent = (
  props: QuestionParagraphPropsType,
) => {
  const { text, isCenter = false } = {
    ...QuestionParagraphDefaultProps,
    ...props,
  };
  // const t = text.replace(/\n/g, "<br/>");
  return (
    <div>
      <Paragraph
        style={{
          marginBottom: 0,
          textAlign: isCenter ? "center" : "left",
          whiteSpace: "pre-wrap",
        }}
      >
        {text}
      </Paragraph>
    </div>
  );
};
