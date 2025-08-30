const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/students", require("./routes/students"));
app.use("/api/marks", require("./routes/marks"));
app.use("/api/attendance", require("./routes/attendance"));
app.use("/api/analytics", require("./routes/analytics"));

// Default route (health check)
app.get("/", (req, res) => {
  res.json({ message: "🎓 Student Performance Dashboard API is running!" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 API available at http://localhost:${PORT}`);
});

module.exports = app;
console.log("🔎 MONGO_URI from .env:", process.env.MONGO_URI);

