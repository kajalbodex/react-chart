import "./Donutchart3D.css";
import { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getChartData } from "../../services/chartApi";
/*const data = [
  { name: "Desktop", value: 500 },
  { name: "Mobile", value: 350 },
  { name: "Tablet", value: 180 },
  { name: "Others", value: 120 },
];*/

const COLORS = ["#2563EB", "#7C3AED", "#06B6D4", "#F97316", "#0baa0b"];

function Donutchart3D() {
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
    <div className="donut-card">
      <h2 className="donut-title">3D Style Donut Chart</h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <defs>
            <filter id="shadow">
              <feDropShadow
                dx="5"
                dy="8"
                stdDeviation="6"
                floodOpacity="0.35"
              />
            </filter>

            <linearGradient id="grad1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>

            <linearGradient id="grad2">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>

            <linearGradient id="grad3">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>

            <linearGradient id="grad4">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="grad5">
              <stop offset="0%" stopColor="#9c4c96" />
              <stop offset="100%" stopColor="#c7098e" />
            </linearGradient>
          </defs>

          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={120}
            paddingAngle={4}
            dataKey="sales"
            nameKey="month"
            filter="url(#shadow)"
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
          >
            <Cell fill="url(#grad1)" />
            <Cell fill="url(#grad2)" />
            <Cell fill="url(#grad3)" />
            <Cell fill="url(#grad4)" />
            <Cell fill="url(#grad5)" />
          </Pie>

          <Tooltip />

          <Legend verticalAlign="bottom" align="center" iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Donutchart3D;
