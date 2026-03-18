import QuestionInputConf from "./QuestionInput";
import QuestionTitleConf from "./QuestionTitle";
import QuestionParagraphConf from "./QuestionParagraph";
import QuestionInfoConf from "./QuestionInfo";
import QuestionTextareaConf from "./QuestionTextarea";
import QuestionRadioConf from "./QuestionRadio";
import QuestionCheckboxConf from "./QuestionCheckbox";

import type { QuestionInputPropsType } from "./QuestionInput";
import type { QuestionTitlePropsType } from "./QuestionTitle";
import type { QuestionParagraphPropsType } from "./QuestionParagraph";
import type { QuestionInfoPropsType } from "./QuestionInfo";
import type { QuestionTextareaPropsType } from "./QuestionTextarea";
import type {
  QuestionRadioPropsType,
  QuestionRadioStatPropsType,
} from "./QuestionRadio";
import type {
  QuestionCheckboxPropsType,
  QuestionCheckboxStatPropsType,
} from "./QuestionCheckbox";

// 组件的prop type
export type ComponentPropsType = QuestionInputPropsType &
  QuestionTitlePropsType &
  QuestionParagraphPropsType &
  QuestionInfoPropsType &
  QuestionTextareaPropsType &
  QuestionRadioPropsType &
  QuestionCheckboxPropsType;

//统一各个组件的统计属性类型
export type ComponentStatPropsType = QuestionRadioStatPropsType &
  QuestionCheckboxStatPropsType;

// 统一定义组件的配置
export type ComponentConfigType = {
  title: string;
  type: string;
  Component: React.FC<ComponentPropsType>;
  defaultProps: ComponentPropsType;
  PropComponent: React.FC<ComponentPropsType>;
  StatComponent?: React.FC<ComponentStatPropsType>;
};

// 组件的配置列表
export const ComponentConfigList: ComponentConfigType[] = [
  QuestionInputConf,
  QuestionTitleConf,
  QuestionParagraphConf,
  QuestionInfoConf,
  QuestionTextareaConf,
  QuestionRadioConf,
  QuestionCheckboxConf,
];

//组件分组
export const ComponentConfGroup = [
  {
    groupId: "textGroup",
    groupName: "文本显示",
    components: [QuestionTitleConf, QuestionParagraphConf, QuestionInfoConf],
  },
  {
    groupId: "inputGroup",
    groupName: "用户输入",
    components: [QuestionInputConf, QuestionTextareaConf],
  },
  {
    groupId: "chooseGroup",
    groupName: "用户选择",
    components: [QuestionRadioConf, QuestionCheckboxConf],
  },
];

export function getComponentConfig(type: string) {
  return ComponentConfigList.find((item) => item.type === type);
}
