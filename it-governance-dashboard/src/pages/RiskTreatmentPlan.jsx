import React from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";

export default function RiskTreatmentPlan() {
  // Placeholder data for demonstration
  const treatmentPlans = [
    {
      id: 1,
      risk: "Unauthorized Access",
      action: "Implement multi-factor authentication",
      responsible: "IT Security Lead",
      dueDate: "2025-08-31",
      status: "In Progress",
    },
    {
      id: 2,
      risk: "Data Loss",
      action: "Regular data backups and offsite storage",
      responsible: "Infrastructure Manager",
      dueDate: "2025-09-15",
      status: "Not Started",
    },
    {
      id: 3,
      risk: "Phishing Attacks",
      action: "Conduct employee awareness training",
      responsible: "HR Manager",
      dueDate: "2025-08-20",
      status: "Completed",
    },
    {
      id: 4,
      risk: "Ransomware",
      action: "Deploy endpoint protection",
      responsible: "IT Security Lead",
      dueDate: "2025-09-10",
      status: "In Progress",
    },
  ];

  // Summary counts
  const totalPlans = treatmentPlans.length;
  const completedCount = treatmentPlans.filter(
    (p) => p.status === "Completed"
  ).length;
  const inProgressCount = treatmentPlans.filter(
    (p) => p.status === "In Progress"
  ).length;
  const notStartedCount = treatmentPlans.filter(
    (p) => p.status === "Not Started"
  ).length;

  // Data for bar chart
  const statusData = [
    { label: "Completed", count: completedCount, color: "#22c55e" },
    { label: "In Progress", count: inProgressCount, color: "#eab308" },
    { label: "Not Started", count: notStartedCount, color: "#64748b" },
  ];
  const maxCount = Math.max(...statusData.map((d) => d.count), 1);

  // Recent completed actions
  const recentCompleted = treatmentPlans
    .filter((p) => p.status === "Completed")
    .sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate))
    .slice(0, 3);

  return (
    <Card className="p-6 bg-white rounded-lg shadow transition-all duration-300 hover:shadow-2xl">
      <h2 className="text-xl font-semibold mb-4">Risk Treatment Plan</h2>

      {/* Summary Section */}
      <div className="mb-6 flex flex-col md:flex-row md:space-x-8 space-y-2 md:space-y-0">
        <div className="flex-1 bg-gray-50 rounded-lg p-4 shadow-sm flex flex-col items-center">
          <div className="text-3xl font-bold text-blue-600">{totalPlans}</div>
          <div className="text-sm text-gray-600">Total Plans</div>
        </div>
        <div className="flex-1 bg-green-100 rounded-lg p-4 shadow-sm flex flex-col items-center">
          <div className="text-2xl font-bold text-green-700">
            {completedCount}
          </div>
          <div className="text-xs text-gray-600">Completed</div>
        </div>
        <div className="flex-1 bg-yellow-100 rounded-lg p-4 shadow-sm flex flex-col items-center">
          <div className="text-2xl font-bold text-yellow-700">
            {inProgressCount}
          </div>
          <div className="text-xs text-gray-600">In Progress</div>
        </div>
        <div className="flex-1 bg-gray-100 rounded-lg p-4 shadow-sm flex flex-col items-center">
          <div className="text-2xl font-bold text-gray-700">
            {notStartedCount}
          </div>
          <div className="text-xs text-gray-600">Not Started</div>
        </div>
      </div>

      {/* Bar Chart Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-2">
          Treatment Plan Status Overview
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

      {/* Add Plan Button */}
      <div className="mb-4">
        <Button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
          Add Treatment Plan
        </Button>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto mb-8">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left text-xs font-bold text-gray-600">
                Risk
              </th>
              <th className="px-4 py-2 text-left text-xs font-bold text-gray-600">
                Treatment Action
              </th>
              <th className="px-4 py-2 text-left text-xs font-bold text-gray-600">
                Responsible
              </th>
              <th className="px-4 py-2 text-left text-xs font-bold text-gray-600">
                Due Date
              </th>
              <th className="px-4 py-2 text-left text-xs font-bold text-gray-600">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {treatmentPlans.map((plan) => (
              <tr key={plan.id} className="border-t border-gray-200">
                <td className="px-4 py-2">{plan.risk}</td>
                <td className="px-4 py-2">{plan.action}</td>
                <td className="px-4 py-2">{plan.responsible}</td>
                <td className="px-4 py-2">{plan.dueDate}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      plan.status === "In Progress"
                        ? "bg-yellow-100 text-yellow-800"
                        : plan.status === "Completed"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {plan.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {treatmentPlans.length === 0 && (
          <div className="text-gray-400 text-sm mt-4">
            No treatment plans available.
          </div>
        )}
      </div>

      {/* Recent Completed Actions Section */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-2">
          Recently Completed Actions
        </h3>
        <div className="bg-green-50 rounded-lg p-4 shadow-sm">
          {recentCompleted.length > 0 ? (
            <ul className="divide-y divide-green-200">
              {recentCompleted.map((plan) => (
                <li
                  key={plan.id}
                  className="py-2 flex flex-col md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <span className="font-bold">{plan.risk}</span>
                    <span className="ml-2 text-gray-600 text-xs">
                      {plan.action}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1 md:mt-0 md:ml-4">
                    {new Date(plan.dueDate).toLocaleDateString()}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-gray-400 text-sm">No completed actions.</div>
          )}
        </div>
      </div>
    </Card>
  );
}
