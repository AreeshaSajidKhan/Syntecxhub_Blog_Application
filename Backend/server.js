const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
  credentials: true
}));

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.get("/", function(req, res) {
  res.json({ message: "Blog API is running" });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));

// For upload - try both file names
try {
  app.use("/api/upload", require("./routes/uploadroutes"));
} catch(e) {
  try {
    app.use("/api/upload", require("./routes/uploadroutes"));
  } catch(e2) {
    console.log("Upload routes not found, skipping");
  }
}

app.use(function(req, res) {
  res.status(404).json({ message: "Route not found" });
});

app.use(function(err, req, res, next) {
  console.error("Server Error:", err.message);
  res.status(500).json({ message: err.message || "Server Error" });
});

var PORT = process.env.PORT || 5000;
app.listen(PORT, function() {
  console.log("Server running on http://localhost:" + PORT);
});
