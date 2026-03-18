import { Typography } from "antd";
import type { QuestionInfoPropsType } from "./interface";
import { QuestionInfoDefaultProps } from "./interface";

const { Paragraph, Title } = Typography;

export const QuestionInfoComponent = (props: QuestionInfoPropsType) => {
  const { title, desc } = {
    ...QuestionInfoDefaultProps,
    ...props,
  };
  // const t = text.replace(/\n/g, "<br/>");
  return (
    <div>
      <Title style={{ fontSize: "24px" }}>{title}</Title>
      <Paragraph
        style={{
          marginBottom: 0,
          textAlign: "left",
          whiteSpace: "pre-wrap",
        }}
      >
        {desc}
      </Paragraph>
    </div>
  );
};
