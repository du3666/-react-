import { Form, Input, Checkbox } from "antd";
import { useEffect } from "react";
import type { QuestionParagraphPropsType } from "./interface";

const { TextArea } = Input;

export const PropComponent = (props: QuestionParagraphPropsType) => {
  const { text, isCenter, onchange, disabled } = props;
  const [form] = Form.useForm();
  useEffect(() => {
    form.setFieldsValue({ text, isCenter });
  }, [text, isCenter]);
  function handleValuesChange() {
    const newProps = form.getFieldsValue();
    onchange?.(newProps);
  }
  return (
    <Form
      layout="vertical"
      initialValues={{ text, isCenter }}
      form={form}
      onValuesChange={handleValuesChange}
      disabled={disabled}
    >
      <Form.Item
        name="text"
        label="段落内容"
        rules={[{ required: true, message: "请输入段落内容" }]}
      >
        <TextArea />
      </Form.Item>
      <Form.Item name="isCenter" valuePropName="checked">
        <Checkbox>居中显示</Checkbox>
      </Form.Item>
    </Form>
  );
};
