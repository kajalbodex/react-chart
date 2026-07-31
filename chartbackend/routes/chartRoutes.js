const express = require("express");
const Chart = require("../models/Chart");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const data = await Chart.find();

    res.json(data);
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;
