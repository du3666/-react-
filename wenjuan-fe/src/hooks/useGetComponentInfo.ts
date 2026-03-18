import { useSelector } from "react-redux";
import type { StateType } from "../store";
import type { ComponentStateType } from "../store/componentsReducer";

function useGetComponentInfo() {
  const components = useSelector<StateType>(
    (state) => state.components.present,
  ) as ComponentStateType;
  const { componentList = [], selectedId, copiedComponent } = components;
  const selectedComponent = componentList.find(
    (item) => item.fe_id === selectedId,
  );
  return { componentList, selectedId, selectedComponent, copiedComponent };
}
export default useGetComponentInfo;
