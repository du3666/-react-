const Mock = require("mockjs");
const Random = Mock.Random;

function getComponentList() {
  return [
    //Info组件
    {
      fe_id: "c1", //由于统计页的左侧和中间需要数据完全一致，所以要写死fe_id
      type: "QuestionInfo", //组件类型不能重复，前后端统一好
      title: "问卷信息",
      isHidden: false,
      isLocked: false,
      props: {
        title: "问卷标题",
        desc: "问卷描述",
      },
    },

    //Title组件
    {
      fe_id: "c2",
      type: "QuestionTitle", //组件类型不能重复，前后端统一好
      title: "标题",
      isHidden: false,
      isLocked: false,
      props: {
        text: "个人信息调研",
        level: 1,
        isCenter: true,
      },
    },
    //Input组件
    {
      fe_id: "c3",
      type: "QuestionInput", //组件类型不能重复，前后端统一好
      title: "输入框",
      isHidden: false,
      isLocked: false,
      props: {
        title: "你的名字",
        placeholder: "请输入姓名...",
      },
    },
    //Input组件
    {
      fe_id: "c4",
      type: "QuestionInput", //组件类型不能重复，前后端统一好
      title: "输入框",
      isHidden: false,
      isLocked: false,
      props: {
        title: "你的手机号",
        placeholder: "请输入手机号...",
      },
    },
    //Textarea组件
    {
      fe_id: "c5",
      type: "QuestionTextarea", //组件类型不能重复，前后端统一好
      title: "多方输入",
      isHidden: false,
      isLocked: false,
      props: {
        title: "你的喜好",
        placeholder: "请输入...",
      },
    },
    //Paragraph组件
    {
      fe_id: "c6",
      type: "QuestionParagraph", //组件类型不能重复，前后端统一好
      title: "段落",
      isHidden: false,
      isLocked: false,
      props: {
        text: "一行段落\n多行段落",
        isCenter: true,
      },
    },
    //Radio组件
    {
      fe_id: "c7",
      type: "QuestionRadio", //组件类型不能重复，前后端统一好
      title: "单选",
      isHidden: false,
      isLocked: false,
      props: {
        title: "单选标题",
        isVertical: false,
        options: [
          {
            value: "item1",
            text: "选项1",
          },
          {
            value: "item2",
            text: "选项2",
          },
          {
            value: "item3",
            text: "选项3",
          },
        ],
        value: "",
      },
    },

    //Checkbox组件
    {
      fe_id: "c8",
      type: "QuestionCheckbox", //组件类型不能重复，前后端统一好
      title: "多选",
      isHidden: false,
      isLocked: false,
      props: {
        title: "多选标题",
        isVertical: false,
        list: [
          {
            value: "item1",
            text: "选项1",
            checked: true,
          },
          {
            value: "item2",
            text: "选项2",
            checked: false,
          },
          {
            value: "item3",
            text: "选项3",
            checked: false,
          },
        ],
        // value: [],
      },
    },
  ];
}
module.exports = getComponentList;
