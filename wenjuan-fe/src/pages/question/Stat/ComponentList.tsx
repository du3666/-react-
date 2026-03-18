// import { useState } from "react";
import styles from "./ComponentList.module.scss";

import classNames from "classnames";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { getComponentConfig } from "../../../components/QuestionComponents/index";

type PropsType = {
  selectedComponentId: string;
  setSelectedComponentId: (id: string) => void;
  setSelectedComponentType: (type: string) => void;
};

export const ComponentList = (props: PropsType) => {
  const {
    selectedComponentId,
    setSelectedComponentId,
    setSelectedComponentType,
  } = props;
  const { componentList } = useGetComponentInfo();

  return (
    <div className={styles.container}>
      {componentList
        .filter((item) => !item.isHidden)
        .map((item) => {
          const { fe_id, props, type } = item;
          const componentConfig = getComponentConfig(type);
          if (!componentConfig) {
            return null;
          }
          const { Component } = componentConfig;
          //拼接classname
          const wrapperDefaultClassName = styles["component-wrapper"];
          const selectedClassName = styles.selected;
          const wrapperClassName = classNames(wrapperDefaultClassName, {
            [selectedClassName]: fe_id === selectedComponentId,
          });
          return (
            <div
              key={fe_id}
              className={wrapperClassName}
              onClick={() => {
                setSelectedComponentId(fe_id);
                setSelectedComponentType(type);
              }}
            >
              <div className={styles.component}>
                <Component {...props} />
              </div>
            </div>
          );
        })}
    </div>
  );
};
