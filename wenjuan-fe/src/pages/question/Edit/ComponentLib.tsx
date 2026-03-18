import { Typography } from "antd";
import { nanoid } from "nanoid";
import styles from "./ComponentLib.module.scss";
import { ComponentConfGroup } from "../../../components/QuestionComponents";
import type { ComponentConfigType } from "../../../components/QuestionComponents";
import { useDispatch } from "react-redux";
import { addComponent } from "../../../store/componentsReducer";

const { Title } = Typography;

function genComponent(c: ComponentConfigType) {
  const dispatch = useDispatch();
  const { type, title, Component, defaultProps } = c;

  function handleClick() {
    dispatch(
      addComponent({ fe_id: nanoid(), type, title, props: defaultProps }),
    );
  }
  return (
    <div key={type} className={styles.wrapper} onClick={handleClick}>
      <div className={styles.component}>
        <Component />
      </div>
    </div>
  );
}

export const ComponentLib = () => {
  return (
    <>
      {ComponentConfGroup.map((group, index) => {
        const { groupId, groupName, components } = group;
        return (
          <div key={groupId}>
            <Title
              level={3}
              style={{
                marginTop: index > 0 ? "20px" : "0",
                fontSize: "16px",
              }}
            >
              {groupName}
            </Title>
            <div>{components.map((component) => genComponent(component))}</div>
          </div>
        );
      })}
    </>
  );
};
