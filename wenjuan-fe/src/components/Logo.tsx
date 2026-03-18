import { Space, Typography } from "antd";
// import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import { FormOutlined } from "@ant-design/icons";
import styles from "./Logo.module.scss";
import { Link } from "react-router-dom";
import { useGetUserInfo } from "../hooks/useGetUserInfo";
import { MANAGE_INDEX_URL, HOME_URL } from "../router/index";

const { Title } = Typography;

export const Logo = () => {
  const { username } = useGetUserInfo();
  const [pathname, setPathname] = useState(HOME_URL);
  useEffect(() => {
    // const location = useLocation();
    setPathname(username ? MANAGE_INDEX_URL : HOME_URL);
  }, [username]);

  return (
    <div className={styles.container}>
      <Link to={pathname}>
        <Space align="center" size={12}>
          <Title>
            <FormOutlined />
          </Title>
          <Title>小楠问卷</Title>
        </Space>
      </Link>
    </div>
  );
};
