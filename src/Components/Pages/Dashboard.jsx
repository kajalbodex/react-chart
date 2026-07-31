import "./Dashboard.css";

import Navbar from "../Component/Navbar";
import Sidebar from "../component/SideBar/Sidebar"; //header section//
import Card from "../Component/Card";

import Barchart from "../Charts/Barchart";
import Linechart from "../Charts/Linechart";
import Piechart from "../Charts/Piechart";
import Areachart from "../Charts/Areachart"; //Body section//
import Donutchart from "../Charts/Donutchart";
import Radarchart from "../Charts/Radarchart";

import Barchart3D from "../Charts3D/Barchart3D";
import Piechart3D from "../Charts3D/Piechart3D"; //3D charts//
import Donutchart3D from "../Charts3D/Donutchart3D";

import Footer from "../Footer/Footer"; //Footer section//

function Dashboard() {
  return (
    <>
      <div className="dashboard">
        <Navbar />
        <Sidebar />
      </div>
      <div className="main">
        <Card />
      </div>

      <div className="charts">
        <Barchart />
        <Linechart />
        <Piechart />
        <Areachart />
        <Donutchart />
        <Radarchart />
        <Barchart3D />
        <Piechart3D />
        <Donutchart3D />
      </div>
      <div className="foter">
        <Footer />
      </div>
    </>
  );
}

export default Dashboard;
