import { Form, Input } from "antd";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { resetPageInfo } from "../../../store/pageInfoReducer";
import { useGetPageInfo } from "../../../hooks/useGetPageInfo";

const { TextArea } = Input;

export const PageSetting = () => {
  const dispatch = useDispatch();
  const { title = "", desc = "", js = "", css = "" } = useGetPageInfo();
  const [form] = Form.useForm();

  //实时更新表单内容
  useEffect(() => {
    form.setFieldsValue({
      title,
      desc,
      js,
      css,
    });
  }, [title, desc, js, css]);

  function handleValuesChange(
    _: any,
    allValues: { title: string; desc: string; js: string; css: string },
  ) {
    // console.log(allValues);
    dispatch(resetPageInfo(allValues));
  }
  return (
    <div>
      <Form
        layout="vertical"
        initialValues={{ title, desc, js, css }}
        onValuesChange={handleValuesChange}
        form={form}
      >
        <Form.Item
          label="问卷标题"
          name="title"
          rules={[{ required: true, message: "请输入问卷标题" }]}
        >
          <Input placeholder="请输入问卷标题" />
        </Form.Item>
        <Form.Item label="问卷描述" name="desc">
          <TextArea placeholder="问卷描述..." />
        </Form.Item>
        <Form.Item label="脚本代码" name="js">
          <TextArea placeholder="输入 JS 脚本代码..." />
        </Form.Item>
        <Form.Item label="样式代码" name="css">
          <TextArea placeholder="输入 CSS 样式代码..." />
        </Form.Item>
      </Form>
    </div>
  );
};
