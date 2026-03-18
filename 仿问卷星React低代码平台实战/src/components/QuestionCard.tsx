import type { FC } from "react";
import classNames from "classnames";
import "./QuestionCard.css";
import styles from "./QuestionCard.module.scss";

interface QuestionCardProps {
  id: string;
  title: string;
  isPublished: boolean;
  Del?: (id: string) => void;
  publishQuestion?: (id: string) => void;
}

export const QuestionCard: FC<QuestionCardProps> = ({
  id,
  title,
  isPublished,
  Del,
  publishQuestion,
}) => {
  //删除问卷
  function Delete(id: string) {
    Del && Del(id);
  }
  //编辑问卷
  function publish(id: string) {
    publishQuestion && publishQuestion(id);
  }

  // let itemClassName = classNames("list-item", {
  //   published: isPublished,
  // });

  // const itemClassName = classNames({
  //   "list-item": true,
  //   published: isPublished,
  // });

  const listItemClassName = styles["list-item"];
  const publishedClass = styles["published"];

  const itemClassName = classNames({
    [listItemClassName]: true,
    [publishedClass]: isPublished,
  });
  return (
    <div key={id} className={itemClassName}>
      <strong>{title}</strong>
      {/* 判断 */}
      <p>
        状态：
        {isPublished ? (
          <span className={styles["publish-span"]}>"已发布"</span>
        ) : (
          <span style={{ color: "red" }}>"未发布"</span>
        )}
      </p>
      {/* 按钮 */}
      <button onClick={() => publish(id)}>发布问卷</button>
      <button onClick={() => Delete(id)}>删除问卷</button>
    </div>
  );
};
