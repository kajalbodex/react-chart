import "./Radarchart.css";
import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  RadarChart as ReRadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
  Legend,
} from "recharts";

import { getChartData } from "../../services/chartApi";

function Radarchart() {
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
    <div className="radar-chart-container">
      <h2 className="radar-chart-title">Monthly Sales Radar Chart</h2>

      <ResponsiveContainer width="100%" height={400}>
        <ReRadarChart data={data}>
          <PolarGrid />

          <PolarAngleAxis dataKey="month" />

          <PolarRadiusAxis />

          <Radar
            name="Sales"
            dataKey="sales"
            stroke="#4F46E5"
            fill="#4F46E5"
            fillOpacity={0.6}
          />

          <Tooltip />
          <Legend />
        </ReRadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Radarchart;
