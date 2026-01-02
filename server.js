const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("DCIMS Backend Running");
});

// API routes
app.use("/api/wards", require("./routes/wardRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});