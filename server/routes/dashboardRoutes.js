const express = require("express");
const router = express.Router();

// ✅ Correct import based on default export
const authenticate = require("../middleware/authMiddleware");

// ✅ Use it as middleware
router.get("/metrics", authenticate, (req, res) => {
  res.json({
    metrics: {
      policies: 42,
      risks: 18,
      audits: 5,
      controls: 76,
    },
    activities: [
      {
        id: 1,
        action: "Created",
        item: "Data Policy",
        user: "John Doe",
        time: "2 mins ago",
      },
    ],
    riskDistribution: {
      high: 15,
      medium: 25,
      low: 60,
    },
  });
});

module.exports = router;
