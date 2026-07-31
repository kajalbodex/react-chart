import "./Barchart3D.css";

import ReactECharts from "echarts-for-react";
import * as echarts from "echarts";
import "echarts-gl";

import { useState, useEffect } from "react";
import { getChartData } from "../../services/chartApi";

function Barchart3D() {
  const [data, setData] = useState([]);

  // Fetch data from backend
  useEffect(() => {
    getChartData()
      .then((response) => {
        const chartData = response.data.map((item) => [item.month, item.sales]);

        setData(chartData);
      })
      .catch((error) => {
        console.log("API Error:", error);
      });
  }, []);

  const option = {
    tooltip: {},

    xAxis3D: {
      type: "category",
      data: data.map((item) => item[0]),
    },

    yAxis3D: {
      type: "value",
    },

    zAxis3D: {
      type: "value",
    },

    grid3D: {
      boxWidth: 120,

      boxDepth: 80,

      light: {
        main: {
          intensity: 1.2,
        },

        ambient: {
          intensity: 0.5,
        },
      },

      viewControl: {
        alpha: 25,

        beta: 35,
      },
    },

    series: [
      {
        type: "bar3D",

        data: data.map((item, index) => ({
          value: [index, item[1], item[1]],
        })),

        shading: "lambert",
      },
    ],
  };

  return (
    <div className="chart3d-container">
      <h2>3D Bar Chart</h2>

      <ReactECharts
        echarts={echarts}
        option={option}
        style={{
          height: "500px",
          width: "100%",
        }}
      />
    </div>
  );
}

export default Barchart3D;
