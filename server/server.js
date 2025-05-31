const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { connectDB, sequelize } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const policyRoutes = require("./routes/policyRoutes");
const riskRoutes = require("./routes/riskRoutes");

// ✅ REGISTER MODELS
const User = require("./models/User");
const Policy = require("./models/Policy");
const Risk = require("./models/Risk");

// ✅ Load environment variables
dotenv.config();

// ✅ Initialize Express app
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/policies", policyRoutes);
app.use("/api/risks", riskRoutes);

// ✅ Wrap in a named async function
const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync();
    console.log("✅ All models synced");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error("❌ Server startup failed:", err.message);
    process.exit(1);
  }
};

startServer(); // ✅ Call the function!
