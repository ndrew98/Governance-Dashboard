import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card } from "../components/ui/card";
import { Dialog } from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { fetchRisks } from "@/redux/riskSlice";

// Labels and matrix data
const likelihoodLabels = [
  "Rare",
  "Unlikely",
  "Possible",
  "Likely",
  "Almost Certain",
];

const impactLabels = [
  "Insignificant",
  "Minor",
  "Moderate",
  "Major",
  "Catastrophic",
];

const matrixColors = [
  [
    "bg-green-200",
    "bg-green-200",
    "bg-yellow-200",
    "bg-yellow-300",
    "bg-orange-300",
  ],
  [
    "bg-green-200",
    "bg-yellow-200",
    "bg-yellow-300",
    "bg-orange-300",
    "bg-orange-400",
  ],
  [
    "bg-yellow-200",
    "bg-yellow-300",
    "bg-orange-300",
    "bg-orange-400",
    "bg-red-300",
  ],
  [
    "bg-yellow-300",
    "bg-orange-300",
    "bg-orange-400",
    "bg-red-300",
    "bg-red-400",
  ],
  ["bg-orange-300", "bg-orange-400", "bg-red-300", "bg-red-400", "bg-red-500"],
];

const matrixEmojis = [
  ["🟢", "🟢", "🟡", "🟡", "🟠"],
  ["🟢", "🟡", "🟡", "🟠", "🟠"],
  ["🟡", "🟡", "🟠", "🟠", "🔴"],
  ["🟡", "🟠", "🟠", "🔴", "🔴"],
  ["🟠", "🟠", "🔴", "🔴", "🔥"],
];

const matrixLabels = [
  ["Low", "Low", "Moderate", "Moderate", "High"],
  ["Low", "Moderate", "Moderate", "High", "High"],
  ["Moderate", "Moderate", "High", "High", "Extreme"],
  ["Moderate", "High", "High", "Extreme", "Extreme"],
  ["High", "High", "Extreme", "Extreme", "Critical"],
];

export default function RiskMatrix() {
  const [open, setOpen] = useState(false);
  const [selectedCell, setSelectedCell] = useState(null);

  // Dummy data for development/demo
  const dummyRisks = [
    {
      id: 1,
      name: "Unauthorized Access",
      severity: "High",
      status: "Open",
      mitigation: "Implement multi-factor authentication.",
      createdAt: "2025-06-01T10:00:00Z",
    },
    {
      id: 2,
      name: "Data Loss",
      severity: "Medium",
      status: "In Progress",
      mitigation: "Regular backups and disaster recovery plan.",
      createdAt: "2025-06-03T14:30:00Z",
    },
    {
      id: 3,
      name: "Phishing Attack",
      severity: "High",
      status: "Open",
      mitigation: "Employee security awareness training.",
      createdAt: "2025-06-05T09:15:00Z",
    },
    {
      id: 4,
      name: "Outdated Software",
      severity: "Low",
      status: "Closed",
      mitigation: "Schedule regular software updates.",
      createdAt: "2025-05-28T16:45:00Z",
    },
    {
      id: 5,
      name: "Weak Passwords",
      severity: "Medium",
      status: "Open",
      mitigation: "Enforce strong password policies.",
      createdAt: "2025-06-04T11:20:00Z",
    },
    {
      id: 6,
      name: "Physical Theft",
      severity: "Low",
      status: "Open",
      mitigation: "Install security cameras and access controls.",
      createdAt: "2025-06-02T08:10:00Z",
    },
  ];

  const dispatch = useDispatch();
  let risks = useSelector((state) => state.risks.items);

  // Use dummy data if no risks are loaded
  if (!risks || risks.length === 0) {
    risks = dummyRisks;
  }

  useEffect(() => {
    dispatch(fetchRisks());
  }, [dispatch]);

  // Map severity to matrix cell: Low (4,0), Medium (2,2), High (0,4)
  const severityToCell = {
    Low: { row: 4, col: 0 },
    Medium: { row: 2, col: 2 },
    High: { row: 0, col: 4 },
  };

  // Group risks by severity
  const risksBySeverity = {
    Low: [],
    Medium: [],
    High: [],
  };
  risks.forEach((risk) => {
    if (risk.severity && risksBySeverity[risk.severity]) {
      risksBySeverity[risk.severity].push(risk);
    }
  });

  // Helper to get risks for a cell
  const getRisksForCell = (row, col) => {
    for (const [severity, pos] of Object.entries(severityToCell)) {
      if (pos.row === row && pos.col === col) {
        return risksBySeverity[severity];
      }
    }
    return [];
  };

  const handleCellClick = (row, col) => {
    let severity = null;
    for (const [sev, pos] of Object.entries(severityToCell)) {
      if (pos.row === row && pos.col === col) {
        severity = sev;
        break;
      }
    }
    setSelectedCell({
      impact: impactLabels[row],
      likelihood: likelihoodLabels[col],
      label: matrixLabels[row][col],
      emoji: matrixEmojis[row][col],
      color: matrixColors[row][col],
      severity,
      risks: severity ? risksBySeverity[severity] : [],
    });
    setOpen(true);
  };

  // Risk summary counts
  const totalRisks = risks.length;
  const lowCount = risksBySeverity.Low.length;
  const mediumCount = risksBySeverity.Medium.length;
  const highCount = risksBySeverity.High.length;

  // Data for bar chart
  const statusData = [
    { label: "Low", count: lowCount, color: "#22c55e" },
    { label: "Medium", count: mediumCount, color: "#eab308" },
    { label: "High", count: highCount, color: "#ef4444" },
  ];
  const maxCount = Math.max(...statusData.map((d) => d.count), 1);

  // Recent & critical risks
  const recentCriticalRisks = [...risks]
    .filter((r) => r.severity === "High" || r.severity === "Medium")
    .sort((a, b) => {
      const sevOrder = { High: 3, Medium: 2, Low: 1 };
      const sevA = sevOrder[a.severity] || 0;
      const sevB = sevOrder[b.severity] || 0;
      if (sevA !== sevB) return sevB - sevA;
      if (a.createdAt && b.createdAt) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    })
    .slice(0, 5);

  return (
    <Card className="p-6 bg-white rounded-lg shadow transition-all duration-300 hover:shadow-2xl">
      <h2 className="text-xl font-semibold mb-4">Risk Matrix</h2>

      {/* Summary Section */}
      <div className="mb-6 flex flex-col md:flex-row md:space-x-8 space-y-2 md:space-y-0">
        <div className="flex-1 bg-gray-50 rounded-lg p-4 shadow-sm flex flex-col items-center">
          <div className="text-3xl font-bold text-blue-600">{totalRisks}</div>
          <div className="text-sm text-gray-600">Total Risks</div>
        </div>
        <div className="flex-1 bg-green-100 rounded-lg p-4 shadow-sm flex flex-col items-center">
          <div className="text-2xl font-bold text-green-700">{lowCount}</div>
          <div className="text-xs text-gray-600">Low Severity</div>
        </div>
        <div className="flex-1 bg-yellow-100 rounded-lg p-4 shadow-sm flex flex-col items-center">
          <div className="text-2xl font-bold text-yellow-700">
            {mediumCount}
          </div>
          <div className="text-xs text-gray-600">Medium Severity</div>
        </div>
        <div className="flex-1 bg-red-100 rounded-lg p-4 shadow-sm flex flex-col items-center">
          <div className="text-2xl font-bold text-red-700">{highCount}</div>
          <div className="text-xs text-gray-600">High Severity</div>
        </div>
      </div>

      {/* Bar Chart Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-2">
          Risk Severity Distribution
        </h3>
        <div className="w-full flex items-end space-x-6 h-40">
          {statusData.map((d) => (
            <div key={d.label} className="flex flex-col items-center flex-1">
              <div
                style={{
                  height: `${(d.count / maxCount) * 120}px`,
                  background: d.color,
                  width: "40px",
                  borderRadius: "8px 8px 0 0",
                  transition: "height 0.3s",
                }}
                className="mb-2 flex items-end justify-center"
                title={`${d.label}: ${d.count}`}
              >
                <span
                  className="text-xs text-white font-bold"
                  style={{
                    writingMode: "vertical-lr",
                    transform: "rotate(180deg)",
                  }}
                >
                  {d.count > 0 ? d.count : ""}
                </span>
              </div>
              <span className="text-xs font-semibold text-gray-700 mt-1">
                {d.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Matrix grid */}
      <div className="overflow-x-auto mb-8">
        <div className="flex">
          {/* Y-axis label */}
          <div className="flex flex-col justify-end mr-2">
            <span className="rotate-[-90deg] text-gray-500 font-medium mb-8 mt-8">
              Impact
            </span>
          </div>
          <div>
            <table className="border-collapse">
              <thead>
                <tr>
                  <th></th>
                  {likelihoodLabels.map((label) => (
                    <th
                      key={label}
                      className="px-3 py-2 text-xs font-bold text-gray-600 text-center"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {impactLabels.map((impact, rowIdx) => (
                  <tr key={impact}>
                    <th className="pr-2 py-2 text-xs font-bold text-gray-600 text-right">
                      {impact}
                    </th>
                    {likelihoodLabels.map((likelihood, colIdx) => (
                      <td
                        key={likelihood}
                        className={`w-20 h-16 text-center align-middle border border-gray-300 cursor-pointer group transition-all duration-150 ${matrixColors[rowIdx][colIdx]} hover:scale-105 hover:shadow-lg relative`}
                        onClick={() => handleCellClick(rowIdx, colIdx)}
                        title={`${impact} / ${likelihood}`}
                      >
                        <span className="text-lg group-hover:text-2xl transition-all duration-150">
                          {matrixEmojis[rowIdx][colIdx]}
                        </span>
                        <div className="text-xs font-semibold text-gray-700 mt-1">
                          {matrixLabels[rowIdx][colIdx]}
                        </div>
                        {/* Show risk count badge if mapped */}
                        {(() => {
                          const risksHere = getRisksForCell(rowIdx, colIdx);
                          return risksHere.length > 0 ? (
                            <span className="absolute bottom-1 right-1 bg-blue-500 text-white text-xs rounded-full px-2 py-0.5 shadow">
                              {risksHere.length}
                            </span>
                          ) : null;
                        })()}
                        {/* Surprise: animated sparkle on hover */}
                        <span className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 animate-spin-slow">
                          ✨
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-center mt-2">
              <span className="text-gray-500 font-medium">Likelihood</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent & Critical Risks Section */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-2">Recent & Critical Risks</h3>
        <div className="bg-gray-50 rounded-lg p-4 shadow-sm">
          {recentCriticalRisks && recentCriticalRisks.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {recentCriticalRisks.map((risk) => (
                <li
                  key={risk.id || risk._id}
                  className="py-2 flex flex-col md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <span className="font-bold">{risk.name || risk.title}</span>
                    {risk.severity && (
                      <span
                        className={`ml-2 px-2 py-0.5 rounded text-xs font-semibold ${
                          risk.severity === "High"
                            ? "bg-red-200 text-red-800"
                            : risk.severity === "Medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {risk.severity}
                      </span>
                    )}
                    {risk.status && (
                      <span className="ml-2 text-gray-500 text-xs">
                        ({risk.status})
                      </span>
                    )}
                  </div>
                  {risk.createdAt && (
                    <div className="text-xs text-gray-400 mt-1 md:mt-0 md:ml-4">
                      {new Date(risk.createdAt).toLocaleDateString()}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-gray-400 text-sm">
              No recent or critical risks.
            </div>
          )}
        </div>
      </div>

      {/* Mitigation Actions for High Risks */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-2">
          Mitigation Actions for High Risks
        </h3>
        <div className="bg-red-50 rounded-lg p-4 shadow-sm">
          {risksBySeverity.High && risksBySeverity.High.length > 0 ? (
            <ul className="divide-y divide-red-200">
              {risksBySeverity.High.map((risk) => (
                <li key={risk.id || risk._id} className="py-2">
                  <div className="font-bold text-red-800">
                    {risk.name || risk.title}
                  </div>
                  {risk.mitigation || risk.actions ? (
                    <div className="text-sm text-gray-700 mt-1">
                      {risk.mitigation || risk.actions}
                    </div>
                  ) : (
                    <div className="text-xs text-gray-400 mt-1">
                      No mitigation actions specified.
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-gray-400 text-sm">No high severity risks.</div>
          )}
        </div>
      </div>

      {/* Modal for cell info */}
      <Dialog open={open} onOpenChange={setOpen}>
        {selectedCell && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
            <div
              className={`relative bg-white rounded-lg shadow-lg p-8 w-full max-w-xs animate-fade-in border-4 ${selectedCell.color}`}
            >
              <div className="flex flex-col items-center">
                <span className="text-4xl mb-2">{selectedCell.emoji}</span>
                <div className="text-lg font-bold mb-1">
                  {selectedCell.label} Risk
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Impact: <b>{selectedCell.impact}</b>
                  <br />
                  Likelihood: <b>{selectedCell.likelihood}</b>
                  {selectedCell.severity && (
                    <>
                      <br />
                      Severity: <b>{selectedCell.severity}</b>
                    </>
                  )}
                </div>
                {/* List risks for this cell */}
                {selectedCell.risks && selectedCell.risks.length > 0 ? (
                  <div className="w-full mt-2">
                    <div className="text-xs font-semibold mb-1 text-gray-700">
                      Risks ({selectedCell.risks.length}):
                    </div>
                    <ul className="text-xs text-gray-800 max-h-32 overflow-y-auto">
                      {selectedCell.risks.map((risk) => (
                        <li key={risk.id || risk._id} className="mb-1">
                          <span className="font-bold">
                            {risk.name || risk.title}
                          </span>
                          {risk.status && (
                            <span className="ml-2 text-gray-500">
                              ({risk.status})
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="text-xs text-gray-400 mt-2">
                    No risks in this cell.
                  </div>
                )}
                <Button
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 mt-2"
                  onClick={() => setOpen(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </Dialog>
      {/* Animations */}
      <style>
        {`
          .animate-fade-in {
            animation: fadeIn 0.3s;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px);}
            to { opacity: 1; transform: translateY(0);}
          }
          .animate-spin-slow {
            animation: spin 2s linear infinite;
          }
          @keyframes spin {
            100% { transform: rotate(360deg);}
          }
        `}
      </style>
    </Card>
  );
}
