import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Button, Flex, message } from "antd";
import {
  BarsOutlined,
  PlusOutlined,
  StarOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { createQuestion } from "../services/question";
// import { useState } from "react";
import { useRequest } from "ahooks";
import styles from "./ManageLayout.module.scss";

export const ManageLayout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // const [loading, setLoading] = useState(false);
  // async function handleCreateQuestion() {
  //   setLoading(true);
  //   const data = await createQuestion({
  //     title: "新问卷",
  //     description: "这是一个新问卷",
  //   });
  //   const id = data.id || "";
  //   if (id) {
  //     navigate(`/question/edit/${id}`);
  //     message.success("创建问卷成功");
  //   } else {
  //     message.error("创建问卷失败");
  //   }
  //   setLoading(false);
  // }
  const { loading, run: handleCreateQuestion } = useRequest(
    () => createQuestion({ title: "新问卷", desc: "" }),
    {
      manual: true,
      onSuccess(result) {
        const id = result.id || result._id;
        if (id) {
          navigate(`/question/edit/${id}`);
          message.success("创建问卷成功");
        } else {
          message.error("创建问卷失败");
        }
      },
    },
  );

  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <p>ManageLayout left</p>
        <Flex gap="middle" vertical>
          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={handleCreateQuestion}
            disabled={loading}
          >
            新增问卷
          </Button>
          <Button
            type={pathname === "/manage/list" ? "default" : "text"}
            size="large"
            icon={<BarsOutlined />}
            onClick={() => {
              navigate("/manage/list");
            }}
          >
            我的问卷
          </Button>
          <Button
            type={pathname === "/manage/star" ? "default" : "text"}
            size="large"
            icon={<StarOutlined />}
            onClick={() => {
              navigate("/manage/star");
            }}
          >
            星标问卷
          </Button>
          <Button
            type={pathname === "/manage/trash" ? "default" : "text"}
            size="large"
            icon={<DeleteOutlined />}
            onClick={() => {
              navigate("/manage/trash");
            }}
          >
            回收站
          </Button>
        </Flex>
      </div>
      <div className={styles.right}>
        <Outlet />
      </div>
    </div>
  );
};
