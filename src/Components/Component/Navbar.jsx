import "./Navbar.css";
import { FaBars, FaBell, FaUserCircle, FaSearch } from "react-icons/fa";

function Navbar({ toggleSidebar }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <button className="menu-btn" onClick={toggleSidebar}>
          <FaBars />
        </button>

        <h2>Dashboard</h2>
      </div>

      <div className="search-box">
        <FaSearch className="search-icon" />

        <input type="text" placeholder="Search..." />
      </div>

      <div className="nav-right">
        <FaBell className="nav-icon" />

        <div className="profile">
          <FaUserCircle className="profile-icon" />

          <span>Kajal</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
