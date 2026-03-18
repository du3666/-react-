import { Form, Input, Checkbox, Select, Button, Space } from "antd";
import { PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";
import { useEffect } from "react";

import type {
  QuestionRadioPropsType,
  QuestionRadioOptionType,
} from "./interface";
import { nanoid } from "@reduxjs/toolkit";

export const QuestionRadioPropComponent = (props: QuestionRadioPropsType) => {
  const {
    title,
    isVertical,
    options = [],
    value,
    onchange = () => {},
    disabled = false,
  } = props;

  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      title,
      isVertical,
      options: options.map((item) => ({ ...item })),
      value,
    });
  }, [title, isVertical, options, value]);
  const handleValuesChange = (_: any, allValues: QuestionRadioPropsType) => {
    const newValues = { ...allValues };
    if (newValues.options) {
      newValues.options = newValues.options.filter(
        (opt) => opt.text !== null && opt.text !== undefined,
      );
    }
    const { options: newOptions = [] } = newValues;
    newOptions.forEach((item) => {
      if (!item.value) {
        item.value = nanoid(5);
      }
    });
    console.log("newValues:", newValues);
    onchange(newValues);
  };

  return (
    <div>
      <Form
        layout="vertical"
        initialValues={{ title, isVertical, options, value }}
        form={form}
        onValuesChange={handleValuesChange}
        disabled={disabled}
      >
        <Form.Item
          name="title"
          label="单选框标题"
          rules={[{ required: true, message: "请输入单选框标题" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="选项">
          <Form.List name="options">
            {(fields, { add, remove }) => {
              return (
                <>
                  {fields.map(({ key, name }, index) => (
                    <Space key={key} align="baseline">
                      <Form.Item name={[name, "value"]} hidden>
                        <Input type="hidden" />
                      </Form.Item>
                      <Form.Item
                        name={[name, "text"]}
                        rules={[
                          { required: true, message: "请输入选项文字" },
                          {
                            validator: (_, text) => {
                              const { options = [] } = form.getFieldsValue();
                              let num = 0;
                              options.forEach(
                                (item: QuestionRadioOptionType) => {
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
                      {index > 1 && (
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
        <Form.Item
          name="value"
          label="默认选中"
          rules={[{ required: true, message: "请选择默认选中项" }]}
        >
          <Select
            options={options.map((item) => ({
              value: item.value,
              label: item.text,
            }))}
          />
        </Form.Item>
        <Form.Item name="isVertical" valuePropName="checked">
          <Checkbox>竖向排列</Checkbox>
        </Form.Item>
      </Form>
    </div>
  );
};
