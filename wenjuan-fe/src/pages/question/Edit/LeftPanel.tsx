import { Tabs } from "antd";
import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";
// import styles from "./LeftPanel.module.scss";
import { ComponentLib } from "./ComponentLib";
import { Layers } from "./Layers";

export const LeftPanel = () => {
  const tabsItems = [
    {
      key: "componentLib",
      label: (
        <span>
          <AppstoreOutlined />
          组件库
        </span>
      ),
      children: (
        <div>
          <ComponentLib />
        </div>
      ),
    },
    {
      key: "layers",
      label: (
        <span>
          <BarsOutlined />
          图层
        </span>
      ),
      children: (
        <div>
          <Layers />
        </div>
      ),
    },
  ];

  return <Tabs defaultActiveKey="componentLib" items={tabsItems} />;
};
