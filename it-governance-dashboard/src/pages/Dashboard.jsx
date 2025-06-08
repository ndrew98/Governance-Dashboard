import React, { useState } from "react";

export default function Dashboard() {
  const [metrics] = useState({
    policies: 42,
    risks: 18,
    controls: 76,
    audits: 5,
  });

  const [recentActivities] = useState([
    {
      id: 1,
      action: "Updated",
      item: "Data Privacy Policy",
      user: "John Doe",
      time: "2 mins ago",
    },
    {
      id: 2,
      action: "Created",
      item: "New Risk Assessment",
      user: "Jane Smith",
      time: "15 mins ago",
    },
    {
      id: 3,
      action: "Completed",
      item: "Quarterly Audit",
      user: "Mike Johnson",
      time: "1 hour ago",
    },
    {
      id: 4,
      action: "Assigned",
      item: "Control Implementation",
      user: "Sarah Williams",
      time: "3 hours ago",
    },
    {
      id: 5,
      action: "Reviewed",
      item: "Security Policy",
      user: "Robert Brown",
      time: "Yesterday",
    },
  ]);

  const [riskDistribution] = useState([
    { name: "High", value: 15, color: "bg-red-500" },
    { name: "Medium", value: 25, color: "bg-yellow-500" },
    { name: "Low", value: 60, color: "bg-green-500" },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
        <div className="flex space-x-2">
          <button className="bg-white border border-gray-300 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50">
            <i className="fas fa-filter mr-2"></i> Filter
          </button>
          <button className="bg-white border border-gray-300 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50">
            <i className="fas fa-calendar mr-2"></i> Date Range
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Policies"
          value={metrics.policies}
          icon="fa-file-contract"
          trend="up"
          change="12%"
          color="bg-indigo-100"
          textColor="text-indigo-600"
        />
        <MetricCard
          title="Risks"
          value={metrics.risks}
          icon="fa-exclamation-triangle"
          trend="down"
          change="5%"
          color="bg-red-100"
          textColor="text-red-600"
        />
        <MetricCard
          title="Controls"
          value={metrics.controls}
          icon="fa-shield-alt"
          trend="up"
          change="8%"
          color="bg-green-100"
          textColor="text-green-600"
        />
        <MetricCard
          title="Audits"
          value={metrics.audits}
          icon="fa-clipboard-check"
          trend="same"
          change="0%"
          color="bg-blue-100"
          textColor="text-blue-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">Risk Distribution</h3>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-40">
            <RiskDistributionChart data={riskDistribution} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">Compliance Status</h3>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-40">
            <ComplianceChart />
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium text-gray-800">Recent Activities</h3>
          <button className="text-indigo-600 hover:text-indigo-800 font-medium">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <tbody>
              {recentActivities.map((activity) => (
                <tr
                  key={activity.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3">
                    <div className="flex items-center">
                      <div
                        className={`w-2 h-2 rounded-full mr-3 ${
                          activity.action === "Created"
                            ? "bg-green-500"
                            : activity.action === "Updated"
                            ? "bg-blue-500"
                            : "bg-purple-500"
                        }`}
                      ></div>
                      <span className="font-medium">{activity.action}</span>
                    </div>
                  </td>
                  <td className="py-3 text-gray-600">{activity.item}</td>
                  <td className="py-3 text-gray-600">{activity.user}</td>
                  <td className="py-3 text-gray-500 text-right">
                    {activity.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Metric Card Component
function MetricCard({ title, value, icon, trend, change, color, textColor }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex justify-between">
        <div>
          <p className="text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
        <div
          className={`h-12 w-12 rounded-full ${color} flex items-center justify-center`}
        >
          <i className={`fas ${icon} ${textColor}`}></i>
        </div>
      </div>
      <div className="mt-4 flex items-center">
        {trend === "up" && (
          <span className="text-green-500 mr-1">
            <i className="fas fa-arrow-up"></i>
          </span>
        )}
        {trend === "down" && (
          <span className="text-red-500 mr-1">
            <i className="fas fa-arrow-down"></i>
          </span>
        )}
        {trend === "same" && (
          <span className="text-gray-500 mr-1">
            <i className="fas fa-minus"></i>
          </span>
        )}
        <span
          className={`text-sm ${
            trend === "up"
              ? "text-green-600"
              : trend === "down"
              ? "text-red-600"
              : "text-gray-600"
          }`}
        >
          {change} from last month
        </span>
      </div>
    </div>
  );
}

// Risk Distribution Chart (Mock)
function RiskDistributionChart({ data }) {
  return (
    <div className="flex items-end h-full">
      {data.map((item, index) => (
        <div key={index} className="flex-1 flex flex-col items-center">
          <div
            className={`w-8 ${item.color} rounded-t-sm`}
            style={{ height: `${item.value}%` }}
          ></div>
          <p className="text-xs text-gray-500 mt-2">{item.name}</p>
          <p className="text-xs font-medium">{item.value}%</p>
        </div>
      ))}
    </div>
  );
}

// Compliance Chart (Mock)
function ComplianceChart() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="relative w-40 h-40">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600">82%</div>
            <div className="text-sm text-gray-500">Compliance</div>
          </div>
        </div>
        <svg className="w-full h-full" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#4f46e5"
            strokeWidth="8"
            strokeDasharray="283"
            strokeDashoffset={(283 * (100 - 82)) / 100}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
        </svg>
      </div>
    </div>
  );
}
