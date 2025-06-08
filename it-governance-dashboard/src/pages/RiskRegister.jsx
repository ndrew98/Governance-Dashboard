import React, { useState } from "react";
import { Dialog } from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { FaPlus } from "react-icons/fa";

// Dummy risk data
const riskData = [
  {
    id: "R-2023-001",
    title: "Data breach via phishing",
    category: "Cyber Security",
    level: "High",
    owner: "John Smith",
    status: "Mitigation in progress",
    levelColor: "red",
    statusColor: "yellow",
    description:
      "Phishing attacks targeting employees could lead to unauthorized access to sensitive data. Ongoing mitigation includes employee training and email filtering.",
  },
  {
    id: "R-2023-002",
    title: "Cloud service outage",
    category: "Availability",
    level: "Medium",
    owner: "Sarah Johnson",
    status: "Monitoring",
    levelColor: "yellow",
    statusColor: "blue",
    description:
      "Potential downtime of cloud services may impact business operations. Monitoring and backup plans are in place.",
  },
  {
    id: "R-2023-003",
    title: "Regulatory non-compliance",
    category: "Compliance",
    level: "High",
    owner: "Michael Brown",
    status: "Mitigated",
    levelColor: "red",
    statusColor: "green",
    description:
      "Failure to comply with new regulations could result in fines. This risk has been mitigated by updating policies and procedures.",
  },
];

// Confetti SVG for surprise effect
const Confetti = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none animate-confetti"
    style={{ zIndex: 50 }}
    viewBox="0 0 200 100"
    fill="none"
  >
    <circle cx="30" cy="20" r="4" fill="#f87171" />
    <circle cx="60" cy="40" r="3" fill="#fbbf24" />
    <circle cx="120" cy="30" r="5" fill="#34d399" />
    <circle cx="170" cy="60" r="4" fill="#60a5fa" />
    <circle cx="90" cy="80" r="3" fill="#a78bfa" />
    <circle cx="150" cy="20" r="2" fill="#f472b6" />
    <circle cx="110" cy="60" r="3" fill="#facc15" />
    <circle cx="50" cy="70" r="2" fill="#38bdf8" />
  </svg>
);

const levelBg = {
  High: "bg-red-100 text-red-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Low: "bg-green-100 text-green-800",
};

const statusBg = {
  "Mitigation in progress": "bg-yellow-100 text-yellow-800",
  Monitoring: "bg-blue-100 text-blue-800",
  Mitigated: "bg-green-100 text-green-800",
};

export default function RiskRegister() {
  const [open, setOpen] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState(null);

  // Surprise: confetti for high risk
  const showConfetti = selectedRisk && selectedRisk.level === "High";

  // Handle row click
  const handleRowClick = (risk) => {
    setSelectedRisk(risk);
    setOpen(true);
  };

  // Handle Add Risk (could open CreateRiskForm if available)
  const handleAddRisk = () => {
    alert("Add Risk form coming soon! 🚧");
  };

  return (
    <Card className="relative bg-white rounded-lg shadow p-6 transition-all duration-300 hover:shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Risk Register</h2>
        <Button
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center gap-2 transition-all duration-200 shadow hover:scale-105"
          onClick={handleAddRisk}
        >
          <FaPlus className="mr-2" /> Add Risk
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Risk ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Level
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Owner
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {riskData.map((risk) => (
              <tr
                key={risk.id}
                className="hover:bg-blue-50 cursor-pointer transition-all duration-150 group"
                onClick={() => handleRowClick(risk)}
              >
                <td className="px-6 py-4 whitespace-nowrap group-hover:font-bold">
                  {risk.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{risk.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">{risk.category}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      levelBg[risk.level]
                    }`}
                  >
                    {risk.level}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{risk.owner}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      statusBg[risk.status]
                    }`}
                  >
                    {risk.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Surprise: Modal with confetti for high risk */}
      <Dialog open={open} onOpenChange={setOpen}>
        {selectedRisk && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
            <div className="relative bg-white rounded-lg shadow-lg p-8 w-full max-w-md animate-fade-in">
              {showConfetti && <Confetti />}
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                {selectedRisk.title}
                {showConfetti && (
                  <span
                    className="ml-2 text-2xl"
                    role="img"
                    aria-label="confetti"
                  >
                    🎉
                  </span>
                )}
              </h3>
              <div className="mb-2 text-sm text-gray-500">
                {selectedRisk.id}
              </div>
              <div className="mb-4">{selectedRisk.description}</div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    levelBg[selectedRisk.level]
                  }`}
                >
                  {selectedRisk.level} Risk
                </span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    statusBg[selectedRisk.status]
                  }`}
                >
                  {selectedRisk.status}
                </span>
                <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                  Owner: {selectedRisk.owner}
                </span>
                <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                  Category: {selectedRisk.category}
                </span>
              </div>
              <Button
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 mt-2"
                onClick={() => setOpen(false)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Dialog>
      {/* Surprise: subtle animated border on hover */}
      <style>
        {`
          .animate-fade-in {
            animation: fadeIn 0.3s;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px);}
            to { opacity: 1; transform: translateY(0);}
          }
          .animate-confetti {
            animation: confetti-fall 1.2s linear;
          }
          @keyframes confetti-fall {
            0% { opacity: 0; transform: translateY(-40px);}
            20% { opacity: 1;}
            100% { opacity: 0.7; transform: translateY(60px);}
          }
        `}
      </style>
    </Card>
  );
}
