import "./Sidebar.css";

import {
  FaTimes,
  FaHome,
  FaChartBar,
  FaChartPie,
  FaUsers,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <aside className={`sidebar ${sidebarOpen ? "active" : ""}`}>
      <div className="sidebar-header">
        <h2>My Dashboard</h2>

        <button className="close-btn" onClick={() => setSidebarOpen(false)}>
          <FaTimes />
        </button>
      </div>

      <ul className="sidebar-menu">
        <li>
          <FaHome />
          <span>Dashboard</span>
        </li>

        <li>
          <FaChartBar />
          <span>Analytics</span>
        </li>

        <li>
          <FaChartPie />
          <span>Charts</span>
        </li>

        <li>
          <FaUsers />
          <span>Users</span>
        </li>

        <li>
          <FaCog />
          <span>Settings</span>
        </li>

        <li>
          <FaSignOutAlt />
          <span>Logout</span>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
