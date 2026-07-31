import "./Donutchart.css";
import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import { getChartData } from "../../services/chartApi";

const COLORS = [
  "#033b6d",
  "#086b59",
  "#e29b01",
  "#c75014",
  "#6c19b9",
  "#c70a26",
];

function Donutchart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getChartData()
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div className="donut-chart-container">
      <h2 className="donut-chart-title">Monthly Sales Donut Chart</h2>

      <ResponsiveContainer width="100%" height={350}>
        <RePieChart>
          <Pie
            data={data}
            dataKey="sales"
            nameKey="month"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={120}
            paddingAngle={5}
            label
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </RePieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Donutchart;
