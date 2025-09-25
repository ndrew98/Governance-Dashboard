import React, { useState, useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const initialFramework = [
  {
    number: 1,
    component: "IT Governance Charter",
    coverage:
      "Defines IT governance scope, goals, responsibilities, and authority structure.",
    action:
      "Review and approve Charter Head IT +IT Ops Manager + Board IT Steering Committee.",
    owner: "Head IT, IT Ops Manager, Board IT Steering Committee",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 2,
    component: "Board-Level IT Steering Committee",
    coverage:
      "Strategic alignment, oversight on major IT initiatives, risk, compliance.",
    action: "Maintain quarterly meetings with minutes.",
    owner: "",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 3,
    component: "Information Security Governance Team (Mini ISMS Core Team)",
    coverage:
      "Drives ISO27001 implementation, policies, audits, and incident response.",
    action:
      "Include IT, Compliance, HR, Audit and one ISMS Steering committee member. Bi-Weekly syncs",
    owner: "",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 4,
    component: "IT Policy Approval & Dissemination",
    coverage:
      "Guides acceptable use, asset control, remote access, passwords, and other IT resource usage.",
    action:
      "Finalize, approve via management, and circulate. Add staff acknowledgment step (digital on HR portal). – Head IT",
    owner: "Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 5,
    component: "IT Policy Implementation Plan",
    coverage: "15 key items → Assign owner, timeline, how to measure success.",
    action:
      "Create a simple tracker (Excel or project tool). Assign owners per item. – IT Ops Manager",
    owner: "IT Ops Manager",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 6,
    component: "Roles & Responsibilities Matrix (RACI)",
    coverage:
      "Clarifies who is Responsible, Accountable, Consulted, Informed across key IT processes.",
    action:
      "Create a 1-pager for IT operations, security, backups, policy enforcement. – IT Ops Manager",
    owner: "IT Ops Manager",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 7,
    component: "Risk Management Process",
    coverage: "Identify, assess, treat, and monitor IT-related risks.",
    action: "Maintain an IT Risk Register Link to ISO27001 Clause 6.1. Andrew",
    owner: "Andrew",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 8,
    component: "Asset Inventory & Owners",
    coverage:
      "Track IT assets (hardware, software, systems, data) with accountability.",
    action:
      "Consolidate the Assets into one. Assign asset owners to the inventory. Use a spreadsheet -Mohammed",
    owner: "Mohammed",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 9,
    component: "Access Management Controls",
    coverage: "Access by role, approvals, removal, password policy.",
    action:
      "Implement controls; audit quarterly. Create checklists – IT Ops Manager",
    owner: "IT Ops Manager",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 10,
    component: "Incident Management Process",
    coverage:
      "Train staff on what is an incident, how to report, who escalates, response steps.",
    action: "Draft and test a basic incident response SOP – IT Ops Manager",
    owner: "IT Ops Manager",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 11,
    component: "Change Management Process",
    coverage: "Document and approve key system changes.",
    action:
      "Use a simple change log + approval flow (manual is fine to start). – Head IT",
    owner: "Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 12,
    component: "Backup & Recovery Governance",
    coverage:
      "Review the current backup strategy and policy, test restore procedures.",
    action: "Document and schedule recovery tests;  - Mohammed",
    owner: "Mohammed",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 13,
    component: "Weekly IT Operational Review",
    coverage: "Review incidents, outages, tasks, helpdesk, and changes.",
    action:
      "Continue current weekly meetings. Log decisions/actions. – IT Ops Manager",
    owner: "IT Ops Manager",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 14,
    component: "Monthly IT Governance Dashboard",
    coverage:
      "Snapshot: Key metrics (uptime, incidents, policy compliance, risks).",
    action: "Share with IT Steering Committee. Excel Extracts Andrew/ Head IT",
    owner: "Andrew, Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 15,
    component: "Compliance Review Tracker",
    coverage: "Ongoing review of compliance with IT policy, ISO27001 clauses.",
    action: "Assign compliance officer + track monthly checks. IT Ops Manager",
    owner: "IT Ops Manager",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 16,
    component: "Internal Audit Schedule",
    coverage: "Basic internal checks (quarterly to start) against policies.",
    action: "Use ISO27001 internal audit template. Internal Auditor",
    owner: "Internal Auditor",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 17,
    component: "Vendor & Third-Party Risk Review",
    coverage: "Contracts, SLAs, data handling, access by third parties.",
    action: "Review annually; list critical vendors + risks. Head IT",
    owner: "Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 18,
    component: "Training & Awareness Plan",
    coverage: "Educate staff on IT policy, security, governance basics.",
    action: "Roll out in phases; track attendance and completion. Head IT",
    owner: "Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 19,
    component: "Policy Violation Handling Process",
    coverage: "What happens if someone breaks IT policy.",
    action: "Define steps: report → investigate → discipline. Head IT",
    owner: "Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 20,
    component: "BCP/DR Governance",
    coverage:
      "Governance around disaster recovery, site failover, remote work.",
    action:
      "Link to existing BCP plans; assign IT role in BCP team. IT Ops Manager",
    owner: "IT Ops Manager",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 21,
    component: "Data Classification & Handling Rules",
    coverage: "Public, Internal, Confidential data types and handling.",
    action: "Add to IT policy and train teams. Andrew",
    owner: "Andrew",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 22,
    component: "Email & Communication Monitoring",
    coverage: "Clarity on email use, monitoring, confidentiality.",
    action: "Policy already drafted → enforce and monitor. Head IT",
    owner: "Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 23,
    component: "Mobile & BYOD Policy",
    coverage: "Device use, security controls for mobile or personal devices.",
    action: "Include in IT policy → enforce via device approval forms. Andrew",
    owner: "Andrew",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 24,
    component: "ISO27001 Clause Mapping Tracker",
    coverage:
      "Map all ISO27001 clauses to what governance structures address them.",
    action:
      "Maintain living document → shows progress toward certification. Head IT",
    owner: "Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
  {
    number: 25,
    component: "Continuous Improvement Log",
    coverage: "Suggestions, lessons learned, governance gaps.",
    action: "Maintain log after each review or incident. Head IT",
    owner: "Head IT",
    deadline: "",
    status: "Not started",
    notes: "",
  },
];

const statusOptions = ["Not started", "In Progress", "Completed"];
const STATUS_COLORS = {
  "Not started": "#f87171", // red-400
  "In Progress": "#fbbf24", // yellow-400
  Completed: "#34d399", // green-400
};

function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function GovernanceFramework() {
  const [framework, setFramework] = useState(initialFramework);

  // Metrics and chart data
  const {
    completedCount,
    inProgressCount,
    notStartedCount,
    percentCompleted,
    percentInProgress,
    percentNotStarted,
    overdueCount,
    topOwners,
    statusData,
    overdueItems,
    healthScore,
  } = useMemo(() => {
    const total = framework.length;
    let completed = 0,
      inProgress = 0,
      notStarted = 0,
      overdue = 0;
    const ownerMap = {};
    const overdueItems = [];
    const today = getTodayISO();

    framework.forEach((item) => {
      if (item.status === "Completed") completed++;
      else if (item.status === "In Progress") inProgress++;
      else notStarted++;

      // Owner leaderboard
      if (item.owner) {
        item.owner.split(",").forEach((o) => {
          const owner = o.trim();
          if (owner) ownerMap[owner] = (ownerMap[owner] || 0) + 1;
        });
      }

      // Overdue: deadline set, not completed, deadline < today
      if (
        item.deadline &&
        item.status !== "Completed" &&
        item.deadline < today
      ) {
        overdue++;
        overdueItems.push(item);
      }
    });

    // Health score: 100 = all completed, 0 = all not started, 50 = all in progress
    const healthScore = Math.round(
      ((completed * 1 + inProgress * 0.5) / total) * 100
    );

    // Top owners: sorted by count
    const topOwners = Object.entries(ownerMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    // Chart data
    const statusData = [
      { name: "Completed", value: completed },
      { name: "In Progress", value: inProgress },
      { name: "Not started", value: notStarted },
    ];

    return {
      completedCount: completed,
      inProgressCount: inProgress,
      notStartedCount: notStarted,
      percentCompleted: Math.round((completed / total) * 100),
      percentInProgress: Math.round((inProgress / total) * 100),
      percentNotStarted: Math.round((notStarted / total) * 100),
      overdueCount: overdue,
      topOwners,
      statusData,
      overdueItems,
      healthScore,
    };
  }, [framework]);

  const handleChange = (idx, field, value) => {
    setFramework((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        miLife Minimum IT Governance Framework Tracker
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded shadow p-4 border">
          <div className="text-gray-500 text-xs">Completed</div>
          <div className="text-2xl font-bold text-green-500">
            {completedCount}/{framework.length}
          </div>
          <div className="text-xs text-gray-400">
            {percentCompleted}% of framework
          </div>
        </div>
        <div className="bg-white rounded shadow p-4 border">
          <div className="text-gray-500 text-xs">In Progress</div>
          <div className="text-2xl font-bold text-yellow-500">
            {inProgressCount}
          </div>
          <div className="text-xs text-gray-400">
            {percentInProgress}% of framework
          </div>
        </div>
        <div className="bg-white rounded shadow p-4 border">
          <div className="text-gray-500 text-xs">Not Started</div>
          <div className="text-2xl font-bold text-red-400">
            {notStartedCount}
          </div>
          <div className="text-xs text-gray-400">
            {percentNotStarted}% of framework
          </div>
        </div>
        <div className="bg-white rounded shadow p-4 border">
          <div className="text-gray-500 text-xs">Governance Health Score</div>
          <div className="text-2xl font-bold text-blue-500">{healthScore}%</div>
          <div className="text-xs text-gray-400">
            Weighted by status (Completed=1, In Progress=0.5)
          </div>
        </div>
      </div>

      {/* Chart and Top Owners */}
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <div className="bg-white rounded shadow p-4 border flex-1 flex flex-col items-center">
          <div className="font-semibold mb-2">Status Distribution</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={70}
                innerRadius={40}
                label={({ name, percent }) =>
                  `${name} (${Math.round(percent * 100)}%)`
                }
              >
                {statusData.map((entry, idx) => (
                  <Cell
                    key={entry.name}
                    fill={STATUS_COLORS[entry.name] || "#8884d8"}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded shadow p-4 border flex-1">
          <div className="font-semibold mb-2">Top Owners</div>
          {topOwners.length === 0 ? (
            <div className="text-gray-400">No owners assigned yet.</div>
          ) : (
            <ul>
              {topOwners.map(([owner, count], idx) => (
                <li key={owner} className="flex items-center gap-2">
                  <span className="font-bold">{idx + 1}.</span>
                  <span>{owner}</span>
                  <span className="ml-auto text-xs text-gray-500">
                    {count} item{count > 1 ? "s" : ""}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 font-semibold mb-2">Overdue Items</div>
          {overdueCount === 0 ? (
            <div className="text-gray-400">No overdue items 🎉</div>
          ) : (
            <ul>
              {overdueItems.map((item) => (
                <li key={item.number} className="text-red-500 text-xs">
                  #{item.number} {item.component} (Due: {item.deadline})
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="bg-white rounded shadow p-4 border flex-1 flex flex-col items-center">
          <div className="font-semibold mb-2">Status Bar Chart</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value">
                {statusData.map((entry, idx) => (
                  <Cell
                    key={entry.name}
                    fill={STATUS_COLORS[entry.name] || "#8884d8"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-[1200px] w-full border border-gray-300 bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">No</th>
              <th className="p-2 border">Component</th>
              <th className="p-2 border">What It Covers</th>
              <th className="p-2 border">Action Steps / Owners</th>
              <th className="p-2 border">Owner</th>
              <th className="p-2 border">Deadline</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Notes/Challenges</th>
            </tr>
          </thead>
          <tbody>
            {framework.map((item, idx) => (
              <tr key={item.number} className="border-t">
                <td className="p-2 border text-center">{item.number}</td>
                <td className="p-2 border font-semibold">{item.component}</td>
                <td className="p-2 border">{item.coverage}</td>
                <td className="p-2 border">{item.action}</td>
                <td className="p-2 border">
                  <input
                    className="border rounded px-2 py-1 w-32"
                    value={item.owner}
                    onChange={(e) => handleChange(idx, "owner", e.target.value)}
                  />
                </td>
                <td className="p-2 border">
                  <input
                    type="date"
                    className="border rounded px-2 py-1 w-32"
                    value={item.deadline}
                    onChange={(e) =>
                      handleChange(idx, "deadline", e.target.value)
                    }
                  />
                </td>
                <td className="p-2 border">
                  <select
                    className="border rounded px-2 py-1 w-32"
                    value={item.status}
                    onChange={(e) =>
                      handleChange(idx, "status", e.target.value)
                    }
                  >
                    {statusOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-2 border">
                  <input
                    className="border rounded px-2 py-1 w-40"
                    value={item.notes}
                    onChange={(e) => handleChange(idx, "notes", e.target.value)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-gray-600">
        National Service Personnel will play a supporting role in these items
        where appropriate.
      </p>
    </div>
  );
}
