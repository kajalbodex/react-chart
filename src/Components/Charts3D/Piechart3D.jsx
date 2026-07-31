import "./PieChart3D.css";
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
  { name: "Sales", value: 400 },
  { name: "Marketing", value: 300 },
  { name: "HR", value: 200 },
  { name: "Support", value: 150 },
  { name: "IT", value: 500 },
];*/

const COLORS = ["#2563EB", "#7C3AED", "#06B6D4", "#F97316", "#0baa0b"];

function PieChart3D() {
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
    <div className="pie-card">
      <h2 className="pie-title">3D Style Pie Chart</h2>

      <ResponsiveContainer width="100%" height={380}>
        <PieChart>
          <defs>
            <filter id="shadow">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="8"
                floodOpacity="0.35"
              />
            </filter>

            <linearGradient id="g1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>

            <linearGradient id="g2">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>

            <linearGradient id="g3">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>

            <linearGradient id="g4">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="g5">
              <stop offset="0%" stopColor="#9c4c96" />
              <stop offset="100%" stopColor="#c7098e" />
            </linearGradient>
          </defs>

          <Pie
            data={data}
            dataKey="sales"
            nameKey="month"
            cx="50%"
            cy="50%"
            outerRadius={130}
            innerRadius={0}
            paddingAngle={3}
            cornerRadius={12}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
            filter="url(#shadow)"
          >
            <Cell fill="url(#g1)" />
            <Cell fill="url(#g2)" />
            <Cell fill="url(#g3)" />
            <Cell fill="url(#g4)" />
            <Cell fill="url(#g5)" />
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PieChart3D;
