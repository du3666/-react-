import { Form, Input } from "antd";
import { useEffect } from "react";
import type { QuestionTextareaPropsType } from "./interface";

export const PropComponent = (props: QuestionTextareaPropsType) => {
  const { title, placeholder, onchange, disabled } = props;
  const [form] = Form.useForm();
  useEffect(() => {
    form.setFieldsValue({ title, placeholder });
  }, [title, placeholder]);
  function handleValuesChange() {
    const newProps = form.getFieldsValue();
    onchange?.(newProps);
  }
  return (
    <Form
      layout="vertical"
      initialValues={{ title, placeholder }}
      form={form}
      onValuesChange={handleValuesChange}
      disabled={disabled}
    >
      <Form.Item
        name="title"
        label="标题"
        rules={[{ required: true, message: "请输入标题" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item name="placeholder" label="Placeholder">
        <Input />
      </Form.Item>
    </Form>
  );
};
