import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import { STAT_COLORS } from "../../../constant";
import type { QuestionRadioStatPropsType } from "./interface";

export const StatComponent = (props: QuestionRadioStatPropsType) => {
  const { stat = [] } = props;

  // 给数据添加 fill 颜色字段
  const dataWithColors = stat.map((item, index) => ({
    ...item,
    fill: STAT_COLORS[index % STAT_COLORS.length],
  }));

  //count求和
  const sum = () => {
    let sum = 0;
    dataWithColors.forEach((item) => {
      sum += item.count;
    });
    return sum;
  };

  return (
    <div style={{ width: "300px", height: "400px" }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={dataWithColors}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={50}
            label={(i) =>
              `${i.name}:${i.value}(${((i.value / sum()) * 100).toFixed(2)}%)`
            }
          />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
