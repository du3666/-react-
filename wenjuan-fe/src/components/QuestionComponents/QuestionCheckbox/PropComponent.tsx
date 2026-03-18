import { Form, Input, Space, Button, Checkbox } from "antd";
import { useEffect } from "react";
import { nanoid } from "@reduxjs/toolkit";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import type {
  QuestionCheckboxPropsType,
  QuestionCheckboxOptionType,
} from "./interface";

export const QuestionCheckboxPropComponent = (
  props: QuestionCheckboxPropsType,
) => {
  const {
    title,
    isVertical,
    list = [],
    onchange = () => {},
    disabled = false,
  } = props;
  const [form] = Form.useForm();
  useEffect(() => {
    form.setFieldsValue({
      title,
      isVertical,
      list: list?.map((item) => ({ ...item })),
    });
  }, [title, isVertical, list]);
  const handleValuesChange = (_: any, allValues: QuestionCheckboxPropsType) => {
    const newValues = { ...allValues };
    if (newValues.list) {
      newValues.list = newValues.list.filter(
        (opt) => opt.text !== null && opt.text !== undefined,
      );
    }
    const { list: newList = [] } = newValues;
    newList.forEach((item) => {
      if (!item.value) {
        item.value = nanoid(5);
      }
    });
    console.log("newValues:", newValues);
    onchange?.(newValues);
  };
  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        onValuesChange={handleValuesChange}
        initialValues={{
          title,
          isVertical,
          list: list?.map((item) => ({ ...item })),
          disabled,
        }}
      >
        <Form.Item
          name="title"
          label="标题"
          rules={[{ required: true, message: "请输入标题" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="选项">
          <Form.List name="list">
            {(fields, { add, remove }) => {
              return (
                <>
                  {fields.map(({ key, name }, index) => (
                    <Space key={key} align="baseline">
                      {/* 当前选项是否选中 */}
                      <Form.Item
                        name={[name, "checked"]}
                        valuePropName="checked"
                      >
                        <Checkbox />
                      </Form.Item>
                      <Form.Item name={[name, "value"]} hidden>
                        <Input type="hidden" />
                      </Form.Item>
                      <Form.Item
                        name={[name, "text"]}
                        rules={[
                          { required: true, message: "请输入选项文字" },
                          {
                            validator: (_, text) => {
                              const { list = [] } = form.getFieldsValue();
                              let num = 0;
                              list.forEach(
                                (item: QuestionCheckboxOptionType) => {
                                  if (item.text === text) {
                                    num++; //记录text相同的个数
                                  }
                                },
                              );
                              if (num > 1) {
                                return Promise.reject("选项文字不能重复");
                              }
                              return Promise.resolve();
                            },
                          },
                        ]}
                      >
                        <Input placeholder="请输入选项内容..." />
                      </Form.Item>
                      {index > 0 && (
                        <Button
                          type="link"
                          onClick={() => remove(name)}
                          icon={<MinusCircleOutlined />}
                        />
                      )}
                    </Space>
                  ))}
                  <Form.Item>
                    <Button
                      type="link"
                      onClick={() => add({ text: "", value: "" })}
                      icon={<PlusOutlined />}
                    >
                      添加选项
                    </Button>
                  </Form.Item>
                </>
              );
            }}
          </Form.List>
        </Form.Item>
        <Form.Item name="isVertical" valuePropName="checked">
          <Checkbox>竖向排列</Checkbox>
        </Form.Item>
      </Form>
    </div>
  );
};
