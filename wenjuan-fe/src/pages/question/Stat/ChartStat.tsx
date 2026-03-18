import { Typography } from "antd";
import { useEffect, useState } from "react";

import { useRequest } from "ahooks";
import { useParams } from "react-router-dom";
import { getComponentStatService } from "../../../services/stat";
import { getComponentConfig } from "../../../components/QuestionComponents";

const { Title } = Typography;

type ChartStatProps = {
  selectedComponentType: string;
  selectedComponentId: string;
};

export const ChartStat = (props: ChartStatProps) => {
  const { id = "" } = useParams();
  const [stat, setStat] = useState([]);
  const { selectedComponentType, selectedComponentId } = props;
  const { run: runGetComponentStat } = useRequest(
    async (questionId, componentId) => {
      return await getComponentStatService(questionId, componentId);
    },
    {
      manual: true,
      onSuccess: (data) => {
        setStat(data.stat);
      },
    },
  );

  function genStatElem() {
    if (!selectedComponentId) return <div>未选中组件</div>;
    const { StatComponent } = getComponentConfig(selectedComponentType) || {};
    return StatComponent ? (
      <StatComponent stat={stat} />
    ) : (
      <div>该组件无统计列表</div>
    );
  }
  useEffect(() => {
    if (selectedComponentId) runGetComponentStat(id, selectedComponentId);
  }, [id, selectedComponentId]);
  return (
    <div>
      <Title level={3}>图表统计</Title>
      <div>{genStatElem()}</div>
    </div>
  );
};
