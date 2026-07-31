import "./Areachart.css";
import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  AreaChart as ReAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { getChartData } from "../../services/chartApi";
function Areachart() {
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
    <div className="area-chart-container">
      <h2 className="area-chart-title">Monthly Sales Area Chart</h2>

      <ResponsiveContainer width="100%" height={350}>
        <ReAreaChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="sales"
            stroke="#60c45d"
            fill="#818cf8"
            fillOpacity={0.6}
          />
        </ReAreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Areachart;
