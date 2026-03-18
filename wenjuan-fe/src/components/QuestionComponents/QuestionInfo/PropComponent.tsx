import { Form, Input } from "antd";
import { useEffect } from "react";
import type { QuestionInfoPropsType } from "./interface";
import { QuestionInfoDefaultProps } from "./interface";

export const QuestionInfoPropComponent = (props: QuestionInfoPropsType) => {
  const {
    title,
    desc,
    onchange,
    disabled = false,
  } = {
    ...QuestionInfoDefaultProps,
    ...props,
  };

  useEffect(() => {
    form.setFieldsValue({ title, desc });
  }, [title, desc]);

  const [form] = Form.useForm();
  function handleValueChange() {
    const newProps = form.getFieldsValue();
    onchange?.(newProps);
  }
  return (
    <div>
      <Form
        layout="vertical"
        initialValues={{ title, desc }}
        form={form}
        onValuesChange={handleValueChange}
        disabled={disabled}
      >
        <Form.Item
          name="title"
          label="标题"
          rules={[{ required: true, message: "请输入标题" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="desc" label="描述">
          <Input.TextArea />
        </Form.Item>
      </Form>
    </div>
  );
};
