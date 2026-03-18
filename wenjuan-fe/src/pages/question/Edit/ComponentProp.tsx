import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { useDispatch } from "react-redux";
import { changeComponentProps } from "../../../store/componentsReducer";
import { getComponentConfig } from "../../../components/QuestionComponents";
import type { ComponentPropsType } from "../../../components/QuestionComponents";

const NoProp = () => {
  return <div style={{ color: "red", textAlign: "center" }}>"未选择组件"</div>;
};
export const ComponentProp = () => {
  const dispatch = useDispatch();
  const { selectedComponent } = useGetComponentInfo();
  if (!selectedComponent) {
    return <NoProp />;
  }
  const { type, props, isLocked, isHidden } = selectedComponent;
  const componentConfig = getComponentConfig(type);
  if (!componentConfig) {
    return <NoProp />;
  }

  function changeProps(newProps: ComponentPropsType) {
    if (selectedComponent) {
      const { fe_id } = selectedComponent;
      // console.log(fe_id, newProps);
      dispatch(changeComponentProps({ fe_id, newProps }));
    }
  }

  const { PropComponent } = componentConfig;
  return (
    <PropComponent
      {...props}
      onchange={changeProps}
      disabled={isLocked || isHidden}
    />
  );
};
