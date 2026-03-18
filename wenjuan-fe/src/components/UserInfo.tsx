// import styles from "./UserInfo.module.scss";
import { Button, message } from "antd";
import { Link } from "react-router-dom";
import { LOGIN_URL } from "../router";
// import { useRequest } from "ahooks";
import { UserOutlined } from "@ant-design/icons";
// import { getUserInfoService } from "../services/user";
import { removeToken } from "../utils/user-token";
import { useNavigate } from "react-router-dom";
import { useGetUserInfo } from "../hooks/useGetUserInfo";
import { useDispatch } from "react-redux";
import { logoutReducer } from "../store/userReducer";

export const UserInfo = () => {
  // const { data } = useRequest(getUserInfoService);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { username, nickname } = useGetUserInfo();
  function logout() {
    dispatch(logoutReducer()); //清空userReducer中的数据
    removeToken(); //清空token
    message.success("退出成功");
    navigate(LOGIN_URL);
  }
  const UserInfo = (
    <>
      <span style={{ color: "#e8e8e8" }}>
        <UserOutlined />
        <span>{nickname}</span>
      </span>
      <Button type="link" onClick={logout}>
        退出
      </Button>
    </>
  );
  const Login = <Link to={LOGIN_URL}>{username || "登录"}</Link>;
  return <div>{username ? UserInfo : Login}</div>;
};
