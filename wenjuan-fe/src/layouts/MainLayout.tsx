import { Outlet } from "react-router-dom";
import { Layout, Spin } from "antd";
import styles from "./MainLayout.module.scss";
import { Logo } from "../components/Logo";
import { UserInfo } from "../components/UserInfo";
import useLoadUserData from "../hooks/useLoadUserData";
import useNavPage from "../hooks/useNavPage";

const { Header, Content, Footer } = Layout;

export const MainLayout = () => {
  const waitingUserData = useLoadUserData();
  useNavPage(waitingUserData);
  return (
    <Layout>
      <Header className={styles.header}>
        <div className={styles.left}>
          <Logo />
        </div>
        <div className={styles.right}>
          <UserInfo />
        </div>
      </Header>

      <Content className={styles.main}>
        {waitingUserData ? (
          <div style={{ textAlign: "center", marginTop: "100px" }}>
            <Spin />
          </div>
        ) : (
          <Outlet />
        )}
      </Content>

      <Footer className={styles.footer}>
        小楠问卷 &copy;2025-present. created by 小楠
      </Footer>
    </Layout>
  );
};
