import styles from "./Login.module.scss";
import {
  Space,
  Typography,
  Form,
  Input,
  Button,
  Checkbox,
  message,
} from "antd";
import { useRequest } from "ahooks";
import { UserAddOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { REGISTER_URL } from "../router";
import { useEffect } from "react";
import { loginService } from "../services/user";
import { useNavigate } from "react-router-dom";
import { MANAGE_INDEX_URL } from "../router";
import { setToken } from "../utils/user-token";

const { Title } = Typography;

const USERNAME_KEY = "USERNAME";
const PASSWORD_KEY = "PASSWORD";

function rememberLogin(username: string, password: string) {
  localStorage.setItem(USERNAME_KEY, username);
  localStorage.setItem(PASSWORD_KEY, password);
}

function deleteLoginInfo() {
  localStorage.removeItem(USERNAME_KEY);
  localStorage.removeItem(PASSWORD_KEY);
}

function getLoginInfo() {
  const username = localStorage.getItem(USERNAME_KEY);
  const password = localStorage.getItem(PASSWORD_KEY);
  if (username && password) {
    return { username, password };
  }
  return null;
}

export const Login = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  useEffect(() => {
    const { username, password } = getLoginInfo() || {};
    if (username && password) {
      form.setFieldsValue({ username, password });
    }
  }, []);

  const { run: login } = useRequest(
    async (values: any) => {
      const { username, password } = values;
      return await loginService({ username, password });
    },
    {
      manual: true,
      onSuccess: (data) => {
        const { token } = data;
        setToken(token);
        message.success("登录成功");
        navigate(MANAGE_INDEX_URL); //导航到我的问卷
      },
    },
  );

  const onFinish = (values: any) => {
    // console.log(values);
    login(values);
    if (values.remember) {
      rememberLogin(values.username, values.password);
    } else {
      deleteLoginInfo();
    }
  };
  return (
    <div className={styles.container}>
      <div>
        <Space>
          <Title level={2}>{<UserAddOutlined />}</Title>
          <Title level={2}>用户登录</Title>
        </Space>
      </div>
      <div>
        <Form
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 16 }}
          onFinish={onFinish}
          form={form}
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
            name="remember"
            valuePropName="checked"
            wrapperCol={{ offset: 6, span: 16 }}
          >
            <Checkbox>记住我</Checkbox>
          </Form.Item>
          <Form.Item wrapperCol={{ offset: 6, span: 16 }}>
            <Space>
              <Button type="primary" htmlType="submit">
                登录
              </Button>
              <Link to={REGISTER_URL}>注册新用户</Link>
            </Space>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};
