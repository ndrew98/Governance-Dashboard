import React from "react";
import { Card } from "./ui/card";

/**
 * SummaryCards component displays asset statistics in card format.
 * @param {Object[]} assets - Array of asset objects to summarize.
 */
const SummaryCards = ({ assets = [] }) => {
  // Helper functions to compute statistics
  const totalAssets = assets.length;

  // Count by type
  const typeCounts = assets.reduce((acc, asset) => {
    const type = asset.type || "Unknown";
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  // Count by status
  const statusCounts = assets.reduce((acc, asset) => {
    const status = asset.status || "Unknown";
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  // Count by health
  const healthCounts = assets.reduce((acc, asset) => {
    const health = asset.health || "Unknown";
    acc[health] = (acc[health] || 0) + 1;
    return acc;
  }, {});

  // Utility to render a card
  const renderCard = (title, value, color = "bg-blue-100 text-blue-800") => (
    <Card
      className={`flex flex-col items-center justify-center p-4 shadow-sm ${color}`}
    >
      <div className="text-sm font-medium">{title}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
    </Card>
  );

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {/* Total Assets */}
      {renderCard("Total Assets", totalAssets, "bg-primary/10 text-primary")}

      {/* By Type */}
      {Object.entries(typeCounts).map(([type, count]) =>
        renderCard(`Type: ${type}`, count, "bg-green-100 text-green-800")
      )}

      {/* By Status */}
      {Object.entries(statusCounts).map(([status, count]) =>
        renderCard(`Status: ${status}`, count, "bg-yellow-100 text-yellow-800")
      )}

      {/* By Health */}
      {Object.entries(healthCounts).map(([health, count]) =>
        renderCard(`Health: ${health}`, count, "bg-red-100 text-red-800")
      )}
    </div>
  );
};

export default SummaryCards;
