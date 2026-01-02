const mongoose = require("mongoose");

const wardSchema = new mongoose.Schema({
  name: String,
  zone: String,
  mpi: Number,
  risk: String,
  treeDensity: Number,
  marketDensity: Number
});

module.exports = mongoose.model("Ward", wardSchema);