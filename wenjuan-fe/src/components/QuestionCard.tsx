import styles from "./QuestionCard.module.scss";
import { Space, Button, Divider, Tag, Popconfirm, Modal, message } from "antd";
import {
  EditOutlined,
  LineChartOutlined,
  StarOutlined,
  CopyOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useRequest } from "ahooks";
import {
  updateQuestionService,
  duplicateQuestionService,
} from "../services/question";

interface QuestionCardProps {
  _id: string;
  title: string;
  isPublished: boolean;
  isStar: boolean;
  answerCount: number;
  createdAt: string;
}

export const QuestionCard = (props: QuestionCardProps) => {
  const navigate = useNavigate();
  const { _id, title, isPublished, createdAt, answerCount, isStar } = props;
  const { confirm } = Modal;

  const [isDeletedState, setIsDeletedState] = useState(false);

  //修改标星
  const [isStarState, setIsStarState] = useState(isStar);
  //修改标星请求
  const { loading: changeStarLoading, run: changeStar } = useRequest(
    async (id: string) => {
      const res = await updateQuestionService(id, { isStar: !isStarState });
      return res;
    },
    {
      manual: true,
      onSuccess: () => {
        setIsStarState(!isStarState);
        message.success("修改标星成功");
      },
    },
  );

  //复制问卷请求
  const { loading: duplicateLoading, run: duplicate } = useRequest(
    async (_id: string) => {
      const res = await duplicateQuestionService(_id);
      return res;
    },
    {
      manual: true,
      onSuccess: (result) => {
        message.success("复制问卷成功");
        navigate(`/question/edit/${result._id || result.id}`);
      },
    },
  );

  const { loading: deleteLoading, run: deleteQuestion } = useRequest(
    async (_id: string) => {
      const res = await updateQuestionService(_id, { isDeleted: true });
      return res;
    },
    {
      manual: true,
      onSuccess: () => {
        message.success("删除问卷成功");
        setIsDeletedState(true);
      },
    },
  );

  function del() {
    confirm({
      title: "确定删除问卷吗？",
      icon: <ExclamationCircleOutlined />,
      okText: "确定",
      cancelText: "取消",
      onOk: () => {
        deleteQuestion(_id);
      },
    });
  }
  // 问卷已删除，不展示操作按钮
  if (isDeletedState) {
    return null;
  }
  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <div className={styles.left}>
          <Link
            to={isPublished ? `/question/stat/${_id}` : `/question/edit/${_id}`}
          >
            <Space>
              {isStarState && <StarOutlined style={{ color: "gold" }} />}
              {/* {!isStar && <StarOutlined />} */}
              <span>{title}</span>
            </Space>
          </Link>
        </div>
        <div className={styles.right}>
          <Space>
            {isPublished ? (
              <Tag color="processing">已发布</Tag>
            ) : (
              <Tag>未发布</Tag>
            )}
            <span>答卷：{answerCount}</span>
            <span>{createdAt}</span>
          </Space>
        </div>
      </div>
      <Divider style={{ margin: "12px 0" }} />
      <div className={styles["button-container"]}>
        <div className={styles.left}>
          <Space>
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => navigate(`/question/edit/${_id}`)}
            >
              编辑问卷
            </Button>
            <Button
              type="text"
              icon={<LineChartOutlined />}
              onClick={() => navigate(`/question/stat/${_id}`)}
              disabled={!isPublished}
            >
              数据统计
            </Button>
          </Space>
        </div>
        <div className={styles.right}>
          <Space>
            <Button
              type="text"
              icon={<StarOutlined />}
              size="small"
              onClick={() => {
                changeStar(_id);
              }}
              disabled={changeStarLoading}
            >
              {isStarState ? "取消标星" : "标星"}
            </Button>
            <Popconfirm
              title="确定复制问卷吗？"
              okText="确定"
              cancelText="取消"
              onConfirm={() => {
                duplicate(_id);
              }}
            >
              <Button
                type="text"
                icon={<CopyOutlined />}
                size="small"
                disabled={duplicateLoading}
              >
                复制
              </Button>
            </Popconfirm>
            <Button
              type="text"
              icon={<DeleteOutlined />}
              size="small"
              onClick={del}
              disabled={deleteLoading}
            >
              删除
            </Button>
          </Space>
        </div>
      </div>
    </div>
  );
};
