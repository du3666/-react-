import { Typography } from "antd";
import { QuestionTitleDefaultProps } from "./interface";
import type { QuestionTitlePropsType } from "./interface";

const { Title } = Typography;

export const QuestionTitle = (props: QuestionTitlePropsType) => {
  const {
    text = "",
    level = 1,
    isCenter = false,
  } = {
    ...QuestionTitleDefaultProps,
    ...props,
  };

  const genFontSize = (level: number) => {
    switch (level) {
      case 1:
        return "24px";
      case 2:
        return "20px";
      case 3:
        return "16px";
      default:
        return "16px";
    }
  };
  return (
    <div>
      <Title
        level={level}
        style={{
          textAlign: isCenter ? "center" : "start",
          marginBottom: "0",
          fontSize: genFontSize(level),
        }}
      >
        {text}
      </Title>
    </div>
  );
};
