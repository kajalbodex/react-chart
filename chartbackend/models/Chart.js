const mongoose = require("mongoose");

const chartSchema = new mongoose.Schema({
  month: String,

  sales: Number,

  users: Number,
});

module.exports = mongoose.model("Chart", chartSchema, "sales");
