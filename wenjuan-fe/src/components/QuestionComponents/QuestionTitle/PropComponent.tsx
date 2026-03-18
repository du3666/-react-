import { Form, Input, Checkbox, Select } from "antd";
import { useEffect } from "react";
import type { QuestionTitlePropsType } from "./interface";

export const PropComponent = (props: QuestionTitlePropsType) => {
  const { text, level, isCenter, onchange, disabled } = props;
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({ text, level, isCenter });
  }, [text, level, isCenter]);

  function handleValueChange() {
    const newProps = form.getFieldsValue();
    onchange?.(newProps);
  }
  return (
    <Form
      layout="vertical"
      initialValues={{ text, level, isCenter }}
      form={form}
      onValuesChange={handleValueChange}
      disabled={disabled}
    >
      <Form.Item
        name="text"
        label="标题内容"
        rules={[{ required: true, message: "请输入标题内容" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item name="level" label="层级">
        <Select
          options={[
            { value: 1, label: "一级标题" },
            { value: 2, label: "二级标题" },
            { value: 3, label: "三级标题" },
          ]}
        />
      </Form.Item>
      <Form.Item name="isCenter" valuePropName="checked">
        <Checkbox>居中显示</Checkbox>
      </Form.Item>
    </Form>
  );
};
