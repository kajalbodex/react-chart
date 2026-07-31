import axios from "axios";

const API_URL = "http://localhost:5000/api/sales";

export const getChartData = () => {
  return axios.get(API_URL);
};
