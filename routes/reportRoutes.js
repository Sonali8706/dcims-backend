const express = require("express");
const router = express.Router();
const Report = require("../models/Report");

// Save citizen report
router.post("/", async (req, res) => {
  const report = new Report(req.body);
  await report.save();
  res.json({ message: "Report saved successfully" });
});

module.exports = router;