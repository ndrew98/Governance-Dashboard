const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const { connectDB, sequelize } = require("./config/db");

// ✅ Route imports
const authRoutes = require("./routes/authRoutes");
const policyRoutes = require("./routes/policyRoutes");
const riskRoutes = require("./routes/riskRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes"); // Optional: if added
const controlRoutes = require("./routes/controlRoutes");
const assetRoutes = require("./routes/assetRoutes");

// ✅ Register models before sync
const User = require("./models/User");
const Policy = require("./models/Policy");
const Risk = require("./models/Risk");

// ✅ Load env variables
dotenv.config();

// ✅ Initialize app
const app = express();
app.use(cors());
app.use(express.json());

// ✅ Serve static uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ API routes
app.use("/api/auth", authRoutes);
app.use("/api/policies", policyRoutes);
app.use("/api/risks", riskRoutes);
app.use("/api/dashboard", dashboardRoutes); // optional if route exists
app.use("/api/controls", controlRoutes);
app.use("/api/assets", assetRoutes);

// ✅ Health check route (optional)
app.get("/", (req, res) => {
  res.send("✅ IT Governance API running");
});

// ✅ Start server
const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: true }); // Safely apply model changes
    console.log("✅ All models synced");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("❌ Server startup failed:", err.message);
    process.exit(1);
  }
};

startServer();
