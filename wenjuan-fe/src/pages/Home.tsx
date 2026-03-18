import { useNavigate } from "react-router-dom";
import { Button, Typography } from "antd";
import { MANAGE_INDEX_URL } from "../router";
import { useEffect } from "react";
import styles from "./Home.module.scss";

// import "../_mock/index";
// import axios from "axios";

const { Title, Paragraph } = Typography;

export const Home = () => {
  const navigate = useNavigate();
  // useEffect(() => {
  //   // fetch("/api/test")
  //   //   .then((res) => res.json())
  //   //   .then((data) => console.log(data));
  //   axios.get("/api/test").then((res) => console.log(res.data));
  // }, []);

  useEffect(() => {
    fetch("/api/test")
      .then((res) => res.json())
      .then((data) => console.log("res.data:", data));
  }, []);
  const handleLoginClick = () => {
    navigate(MANAGE_INDEX_URL);
  };
  return (
    <div className={styles.container}>
      <div className={styles.info}>
        <Title>问卷调查|在线投票</Title>
        <Paragraph>
          已累计创建问卷1000份，发布问卷500份，收到问卷2000份
        </Paragraph>
        <Button type="primary" size="large" onClick={handleLoginClick}>
          开始使用
        </Button>
      </div>
    </div>
  );
};
