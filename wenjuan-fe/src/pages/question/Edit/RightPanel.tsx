// import styles from "./RightPanel.module.scss";
import { Tabs } from "antd";
import { useState, useEffect } from "react";
import { FileTextOutlined, SettingOutlined } from "@ant-design/icons";
import { ComponentProp } from "./ComponentProp";
import { PageSetting } from "./PageSetting";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
const TabKey = {
  Prop: "prop",
  Setting: "setting",
} as const;
type TabKey = (typeof TabKey)[keyof typeof TabKey];

export const RightPanel = () => {
  const [activeKey, setActiveKey] = useState<TabKey>(TabKey.Prop);
  const { selectedId } = useGetComponentInfo();
  useEffect(() => {
    if (selectedId) {
      setActiveKey(TabKey.Prop);
    } else {
      setActiveKey(TabKey.Setting);
    }
  }, [selectedId]);
  // const { isHidden } = selectedComponent || {};
  const tabsItems = [
    {
      key: TabKey.Prop,
      label: (
        <span>
          <FileTextOutlined />
          属性
        </span>
      ),
      children: <ComponentProp />,
    },
    {
      key: TabKey.Setting,
      label: (
        <span>
          <SettingOutlined />
          设置
        </span>
      ),
      children: <PageSetting />,
    },
  ];
  return <Tabs items={tabsItems} activeKey={activeKey} />;
};
