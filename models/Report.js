const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  ward: String,
  waterDepth: String,
  duration: Number,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Report", reportSchema);