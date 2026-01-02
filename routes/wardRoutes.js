const express = require("express");
const router = express.Router();
const Ward = require("../models/Ward");

// Get all wards
router.get("/", async (req, res) => {
  const wards = await Ward.find();
  res.json(wards);
});

// Simulate rain
router.post("/simulate", async (req, res) => {
  const wards = await Ward.find();

  for (let w of wards) {
    w.mpi -= Math.floor(Math.random() * 8);

    if (w.mpi < 45) w.risk = "High";
    else if (w.mpi < 60) w.risk = "Medium";
    else w.risk = "Low";

    await w.save();
  }

  res.json({ message: "Rain simulation done" });
});

module.exports = router;