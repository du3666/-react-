import { Typography, Space, Form, Input, Button, message } from "antd";
import { UserAddOutlined } from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Register.module.scss";
import { LOGIN_URL } from "../router";
import { registerService } from "../services/user";
import { useRequest } from "ahooks";

const { Title } = Typography;

export const Register = () => {
  const navigate = useNavigate();
  const { run: register } = useRequest(
    async (values: any) => {
      const { username, password, nickname } = values;
      return await registerService({ username, password, nickname });
    },
    {
      manual: true,

      onSuccess: () => {
        message.success("注册成功");
        navigate(LOGIN_URL);
      },
    },
  );
  const onFinish = (values: any) => {
    // console.log(values);
    register(values);
    // navigate(LOGIN_URL);
  };
  return (
    <div className={styles.container}>
      <div>
        <Space>
          <Title level={2}>{<UserAddOutlined />}</Title>
          <Title level={2}>注册新用户</Title>
        </Space>
      </div>
      <div>
        <div>
          <Form
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 16 }}
            onFinish={onFinish}
          >
            <Form.Item
              label="用户名"
              name="username"
              rules={[
                { required: true, message: "请输入用户名" },
                {
                  type: "string",
                  min: 5,
                  max: 20,
                  message: "用户名长度必须在5-20个字符之间",
                },
                {
                  pattern: /^\w+$/,
                  message: "用户名只能包含字母、数字和下划线",
                },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="密码"
              name="password"
              rules={[{ required: true, message: "请输入密码" }]}
            >
              <Input.Password />
            </Form.Item>
            <Form.Item
              label="确认密码"
              name="confirmPassword"
              dependencies={["password"]} //依赖password字段,当password字段发生变化时,confirmPassword字段会重新校验
              rules={[
                { required: true, message: "请确认密码" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject("两次输入密码不一致");
                  },
                }),
              ]}
            >
              <Input.Password />
            </Form.Item>
            <Form.Item label="昵称" name="nickname">
              <Input />
            </Form.Item>
            <Form.Item wrapperCol={{ offset: 6, span: 16 }}>
              <Space>
                <Button type="primary" htmlType="submit">
                  注册
                </Button>
                <Link to={LOGIN_URL}>已有账号？登录</Link>
              </Space>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};
