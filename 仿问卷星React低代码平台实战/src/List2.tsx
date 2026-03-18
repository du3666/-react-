import type { FC } from "react";
import { useState } from "react";
// import "./List1.css";
import styles from "./List2.module.css";
import { produce } from "immer";
import { QuestionCard } from "./components/QuestionCard";

export const List2: FC = () => {
  //问卷列表数据
  const [questionList, setQuestionList] = useState([
    { id: "q1", title: "问卷1", isPublished: false },
    { id: "q2", title: "问卷2", isPublished: true },
    { id: "q3", title: "问卷3", isPublished: false },
  ]);
  //添加问卷
  function addQuestion() {
    // setQuestionList([
    //   ...questionList,
    //   {
    //     id: `q${questionList.length + 1}`,
    //     title: `问卷${questionList.length + 1}`,
    //     isPublished: false,
    //   },
    // ]);
    setQuestionList(
      produce((draft) => {
        draft.push({
          id: `q${questionList.length + 1}`,
          title: `问卷${questionList.length + 1}`,
          isPublished: false,
        });
      }),
    );
  }
  //删除问卷
  function Delete(id: string) {
    setQuestionList(questionList.filter((question) => question.id !== id));
  }
  //发布问卷
  function publishQuestion(id: string) {
    // setQuestionList(
    //   questionList.map((question) => {
    //     if (question.id === id) {
    //       return { ...question, isPublished: true };
    //     }
    //     return question;
    //   }),
    setQuestionList(
      produce((draft) => {
        const question = draft.find((question) => question.id === id);
        if (question) {
          question.isPublished = true;
        }
      }),
    );
  }
  return (
    <div>
      <h1>问卷列表页2</h1>
      <div className={styles["list-item"]}>list-item</div>
      <div>
        {questionList.map((question) => {
          const { id, title, isPublished } = question;
          return (
            <QuestionCard
              key={id}
              id={id}
              title={title}
              isPublished={isPublished}
              Del={Delete}
              publishQuestion={publishQuestion}
            />
          );
        })}
      </div>
      <button
        onClick={() => {
          addQuestion();
        }}
      >
        添加问卷
      </button>
    </div>
  );
};
