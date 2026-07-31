import "./Linechart.css";
import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { getChartData } from "../../services/chartApi";

function Linechart() {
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
    <div className="line-chart-container">
      <h2 className="line-chart-title">Monthly Sales Line Chart</h2>

      <ResponsiveContainer width="100%" height={350}>
        <ReLineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#1655df"
            strokeWidth={3}
          />
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Linechart;
