import "./Card.css";
import { useEffect, useState } from "react";
import { getChartData } from "../services/chartApi"; //calculate//

import {
  FaShoppingCart,
  FaUsers,
  FaDollarSign,
  FaClipboardList,
} from "react-icons/fa";

function Card() {
  const [salesData, setSalesData] = useState([]);

  useEffect(() => {
    getChartData()
      .then((res) => {
        setSalesData(res.data);
      })
      .catch((err) => console.log(err));
  }, []);
  const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0);

  const totalUsers = salesData.reduce((sum, item) => sum + item.users, 0);

  const revenue = totalSales * 2; // Example

  const totalOrders = salesData.length;

  return (
    <div className="cards">
      <div className="card">
        <div className="card-icon sales">
          <FaShoppingCart />
        </div>

        <div className="card-content">
          <h3>Total Sales: {totalSales}</h3>
        </div>
      </div>

      <div className="card">
        <div className="card-icon users">
          <FaUsers />
        </div>

        <div className="card-content">
          <h3>Total Users: {totalUsers}</h3>
        </div>
      </div>

      <div className="card">
        <div className="card-icon revenue">
          <FaDollarSign />
        </div>

        <div className="card-content">
          <h3>Revenue: ₹{revenue}</h3>
        </div>
      </div>

      <div className="card">
        <div className="card-icon orders">
          <FaClipboardList />
        </div>

        <div className="card-content">
          <h3>Total Orders: {totalOrders}</h3>
        </div>
      </div>
    </div>
  );
}

export default Card;
