import type { ComponentInfoType, ComponentStateType } from "./index";
export function getNextSelectedId(
  selectedId: string,
  componentList: ComponentInfoType[],
) {
  const visibleComponents = componentList.filter((item) => !item.isHidden);
  const index = visibleComponents.findIndex(
    (item) => item.fe_id === selectedId,
  );
  let nextSelectedId = "";
  if (index === -1) {
    return "";
  }
  if (visibleComponents.length === 1) {
    nextSelectedId = "";
  } else {
    if (index === visibleComponents.length - 1) {
      nextSelectedId = visibleComponents[index - 1].fe_id;
    } else {
      nextSelectedId = visibleComponents[index + 1].fe_id;
    }
  }
  return nextSelectedId;
}
export function insertComponent(
  componentState: ComponentStateType,
  newComponent: ComponentInfoType,
) {
  const { selectedId, componentList } = componentState;
  const index = componentList.findIndex(
    (item: ComponentInfoType) => item.fe_id === selectedId,
  );
  if (index === -1) {
    //如果没有选中组件，就添加到最后
    componentList.push(newComponent);
  } else {
    //如果有选中组件，就插入到选中组件的后面
    componentList.splice(index + 1, 0, newComponent);
  }
  componentState.selectedId = newComponent.fe_id;
}
