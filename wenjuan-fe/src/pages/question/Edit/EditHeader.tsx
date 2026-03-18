import { Button, Typography, Space, Input, message } from "antd";
import { useState } from "react";
import { LeftOutlined, EditOutlined, LoadingOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import { useRequest, useKeyPress, useDebounceEffect } from "ahooks";
import styles from "./EditHeader.module.scss";
import { useGetPageInfo } from "../../../hooks/useGetPageInfo";
import { useDispatch } from "react-redux";
import { changePageTitle } from "../../../store/pageInfoReducer";
import { EditToolbar } from "./EditToolbar";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { updateQuestionService } from "../../../services/question";

const { Title } = Typography;

//显示和修改标题
const TitleElem = () => {
  const { title = "" } = useGetPageInfo();
  const [editState, setEditState] = useState(false);
  const dispatch = useDispatch();

  //修改标题
  const handleTitleChange = (value: string) => {
    const newTitle = value.trim();
    if (newTitle.length > 20 || newTitle.length < 1) {
      return;
    }
    dispatch(changePageTitle(newTitle));
  };

  if (editState) {
    return (
      <Input
        value={title}
        onPressEnter={() => setEditState(false)}
        onBlur={() => setEditState(false)}
        onChange={(e) => handleTitleChange(e.target.value)}
      />
    );
  }

  return (
    <Space>
      <Title>{title}</Title>
      <Button
        type="text"
        icon={<EditOutlined />}
        onClick={() => setEditState(true)}
      >
        修改标题
      </Button>
    </Space>
  );
};
//保存按钮
const SaveButton = () => {
  const { id } = useParams();
  const { componentList } = useGetComponentInfo();
  const pageInfo = useGetPageInfo();

  const { loading, run: saveQuestion } = useRequest(
    async () => {
      if (!id) {
        return;
      }
      const res = await updateQuestionService(id, {
        ...pageInfo,
        componentList,
      });
      return res;
    },
    {
      manual: true,
    },
  );

  //快捷键
  useKeyPress(["ctrl.s", "meta.s"], (e) => {
    e.preventDefault();
    if (loading) {
      return;
    }
    saveQuestion();
  });

  //自动保存
  useDebounceEffect(
    () => {
      if (loading) {
        return;
      }
      saveQuestion();
    },
    [componentList, pageInfo],
    {
      wait: 1000,
    },
  );

  return (
    <Button
      loading={loading}
      onClick={() => saveQuestion()}
      disabled={loading}
      icon={loading ? <LoadingOutlined /> : null}
    >
      保存
    </Button>
  );
};

//发布按钮
const PublishButton = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { componentList } = useGetComponentInfo();
  const pageInfo = useGetPageInfo();

  const { loading, run: publishQuestion } = useRequest(
    async () => {
      if (!id) {
        return;
      }
      const res = await updateQuestionService(id, {
        ...pageInfo,
        componentList,
        isPublished: true, //标志着问卷已被发布
      });
      return res;
    },
    {
      manual: true,
      onSuccess: () => {
        message.success("发布成功");
        navigate(`/question/stat/${id}`); //发布成功，跳转到统计页
      },
    },
  );

  return (
    <Button
      type="primary"
      loading={loading}
      onClick={() => publishQuestion()}
      disabled={loading}
      icon={loading ? <LoadingOutlined /> : null}
    >
      发布
    </Button>
  );
};

//编辑器头部
export const EditHeader = () => {
  const navigate = useNavigate();
  return (
    <div className={styles["header-wrapper"]}>
      <div className={styles.header}>
        <div className={styles.left}>
          <Space>
            <Button
              type="link"
              icon={<LeftOutlined />}
              onClick={() => navigate(-1)}
            >
              返回
            </Button>
            <TitleElem />
          </Space>
        </div>
        <div className={styles.main}>
          <EditToolbar />
        </div>
        <div className={styles.right}>
          <Space>
            <SaveButton />
            <PublishButton />
          </Space>
        </div>
      </div>
    </div>
  );
};
