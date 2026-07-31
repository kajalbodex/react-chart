const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const chartRoutes = require("./routes/chartRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/api/sales", chartRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});
