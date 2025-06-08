// src/pages/Policies.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPolicies, deletePolicy } from "@/redux/policySlice";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import CreatePolicyForm from "@/components/compliance/CreatePolicyForm";
import EditPolicyForm from "@/components/compliance/EditPolicyForm";

import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function Policies() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const { items, loading, error } = useSelector((state) => state.policies);

  // Search and selection state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPolicies, setSelectedPolicies] = useState([]);

  // Filtered policies based on search (memoized)
  const filteredPolicies = useMemo(
    () =>
      items.filter(
        (policy) =>
          policy.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          policy.category?.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [items, searchTerm]
  );

  // Metrics for dashboard cards (memoized)
  const metrics = useMemo(
    () => ({
      total: items.length,
      active: items.filter((p) => p.status === "Active").length,
      draft: items.filter((p) => p.status === "Draft").length,
      archived: items.filter((p) => p.status === "Archived").length,
    }),
    [items]
  );

  // Policy status distribution for chart
  const statusDistribution = [
    { name: "Active", value: metrics.active, color: "bg-green-500" },
    { name: "Draft", value: metrics.draft, color: "bg-yellow-500" },
    { name: "Archived", value: metrics.archived, color: "bg-gray-400" },
  ];

  // Policies by Category for Bar Chart
  const categoryCounts = useMemo(() => {
    const counts = {};
    items.forEach((policy) => {
      if (policy.category) {
        counts[policy.category] = (counts[policy.category] || 0) + 1;
      }
    });
    return Object.entries(counts).map(([category, count]) => ({
      category,
      count,
    }));
  }, [items]);

  // Policy Creation Trend for Line Chart (by month)
  const creationTrend = useMemo(() => {
    const months = {};
    items.forEach((policy) => {
      if (policy.createdAt) {
        const date = new Date(policy.createdAt);
        const key = `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}`;
        months[key] = (months[key] || 0) + 1;
      }
    });
    // Sort by month
    return Object.entries(months)
      .sort(([a], [b]) => (a > b ? 1 : -1))
      .map(([month, count]) => ({ month, count }));
  }, [items]);

  // Recent activities (mock)
  const recentActivities = [
    {
      id: 1,
      action: "Created",
      item: "Acceptable Use Policy",
      user: "Jane Smith",
      time: "10 mins ago",
    },
    {
      id: 2,
      action: "Updated",
      item: "Data Privacy Policy",
      user: "John Doe",
      time: "1 hour ago",
    },
    {
      id: 3,
      action: "Reviewed",
      item: "Security Policy",
      user: "Robert Brown",
      time: "Yesterday",
    },
    {
      id: 4,
      action: "Archived",
      item: "Legacy IT Policy",
      user: "Sarah Williams",
      time: "2 days ago",
    },
  ];

  useEffect(() => {
    dispatch(fetchPolicies());
  }, [dispatch]);

  // Selection logic
  const toggleSelectPolicy = (id) => {
    if (selectedPolicies.includes(id)) {
      setSelectedPolicies(
        selectedPolicies.filter((policyId) => policyId !== id)
      );
    } else {
      setSelectedPolicies([...selectedPolicies, id]);
    }
  };

  // Export to Excel
  const exportToExcel = () => {
    const dataToExport =
      selectedPolicies.length === 0
        ? filteredPolicies
        : filteredPolicies.filter((policy) =>
            selectedPolicies.includes(policy._id)
          );
    const exportData = dataToExport.map((policy) => ({
      Name: policy.name,
      Category: policy.category,
      Status: policy.status,
      "Last Review": policy.lastReview,
      Owner: policy.owner,
    }));
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Policies");
    XLSX.writeFile(wb, "IT_Policies.xlsx");
  };

  // Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("IT Governance Policies", 14, 15);
    doc.autoTable({
      startY: 25,
      head: [["Name", "Category", "Status", "Last Review", "Owner"]],
      body: (selectedPolicies.length === 0
        ? filteredPolicies
        : filteredPolicies.filter((policy) =>
            selectedPolicies.includes(policy._id)
          )
      ).map((policy) => [
        policy.name,
        policy.category,
        policy.status,
        policy.lastReview,
        policy.owner,
      ]),
      theme: "grid",
      headStyles: {
        fillColor: [79, 70, 229],
        textColor: 255,
      },
    });
    doc.save("IT_Policies.pdf");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Policies Overview</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Create New Policy</Button>
          </DialogTrigger>
          <DialogContent>
            <CreatePolicyForm onClose={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Policies"
          value={metrics.total}
          icon="fa-file-contract"
          trend="up"
          change="+2"
          color="bg-indigo-100"
          textColor="text-indigo-600"
        />
        <MetricCard
          title="Active"
          value={metrics.active}
          icon="fa-check-circle"
          trend="up"
          change="+1"
          color="bg-green-100"
          textColor="text-green-600"
        />
        <MetricCard
          title="Draft"
          value={metrics.draft}
          icon="fa-pencil-alt"
          trend="same"
          change="0"
          color="bg-yellow-100"
          textColor="text-yellow-600"
        />
        <MetricCard
          title="Archived"
          value={metrics.archived}
          icon="fa-archive"
          trend="down"
          change="-1"
          color="bg-gray-100"
          textColor="text-gray-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Policy Status Distribution - Horizontal Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">
              Policy Status Distribution
            </h3>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-40">
            <PolicyStatusBarChart data={statusDistribution} />
          </div>
        </div>
        {/* Compliance Status - Numeric Metric and Progress Bar */}
        <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">Compliance Status</h3>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <ComplianceProgressBar compliance={92} />
        </div>
      </div>

      {/* Additional Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">Policies by Category</h3>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-48">
            <PoliciesByCategoryBarChart data={categoryCounts} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">Policy Creation Trend</h3>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-48">
            <PolicyCreationTrendLineChart data={creationTrend} />
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium text-gray-800">
            Recent Policy Activities
          </h3>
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
                            : activity.action === "Reviewed"
                            ? "bg-purple-500"
                            : "bg-gray-400"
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

      {/* Policies Table with Search, Selection, Export */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium text-gray-800">All Policies</h3>
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Search policies..."
              className="pl-3 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              className="bg-white border border-gray-300 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50"
              onClick={exportToExcel}
            >
              <i className="fas fa-file-excel mr-2 text-green-600"></i> Export
              Excel
            </button>
            <button
              className="bg-white border border-gray-300 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50"
              onClick={exportToPDF}
            >
              <i className="fas fa-file-pdf mr-2 text-red-600"></i> Export PDF
            </button>
          </div>
        </div>
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-4">
                  <input
                    type="checkbox"
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                    checked={
                      selectedPolicies.length === filteredPolicies.length &&
                      filteredPolicies.length > 0
                    }
                    onChange={() => {
                      if (selectedPolicies.length === filteredPolicies.length) {
                        setSelectedPolicies([]);
                      } else {
                        setSelectedPolicies(
                          filteredPolicies.map((policy) => policy._id)
                        );
                      }
                    }}
                  />
                </th>
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Owner</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPolicies.length > 0 ? (
                filteredPolicies.map((policy) => (
                  <tr key={policy._id} className="border-t hover:bg-gray-50">
                    <td className="p-4">
                      <input
                        type="checkbox"
                        className="rounded text-indigo-600 focus:ring-indigo-500"
                        checked={selectedPolicies.includes(policy._id)}
                        onChange={() => toggleSelectPolicy(policy._id)}
                      />
                    </td>
                    <td className="p-4">{policy.name}</td>
                    <td className="p-4">{policy.category}</td>
                    <td className="p-4">{policy.status}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2 group">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                          style={{
                            background: stringToColor(policy.owner),
                            transition: "background 0.3s",
                          }}
                          title={policy.owner}
                        >
                          {getInitials(policy.owner)}
                        </div>
                        <span
                          className="font-medium group-hover:underline cursor-pointer"
                          title={`Filter by ${policy.owner}`}
                        >
                          {policy.owner}
                        </span>
                        <button
                          className="ml-1 text-indigo-500 hover:text-indigo-700 text-xs underline"
                          onClick={() =>
                            alert(
                              `Owner profile for ${policy.owner} coming soon!`
                            )
                          }
                          title="View Owner Profile"
                          type="button"
                        >
                          <i className="fas fa-user"></i>
                        </button>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedPolicy(policy);
                            setEditOpen(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => dispatch(deletePolicy(policy._id))}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-gray-500">
                    No policies found matching your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* Edit Policy Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          {selectedPolicy && (
            <EditPolicyForm
              policy={selectedPolicy}
              onClose={() => {
                setEditOpen(false);
                setSelectedPolicy(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/**
 * Generate a consistent color from a string (for avatar backgrounds)
 */
function stringToColor(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = "#";
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xff;
    color += ("00" + value.toString(16)).slice(-2);
  }
  return color;
}

/**
 * Get initials from a name string
 */
function getInitials(name) {
  if (!name) return "";
  const parts = name.split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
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

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
} from "recharts";

/**
 * Bar chart for Policies by Category
 */
function PoliciesByCategoryBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="category" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#4f46e5" name="Policies" />
      </BarChart>
    </ResponsiveContainer>
  );
}

/**
 * Line chart for Policy Creation Trend
 */
function PolicyCreationTrendLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart
        data={data}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="count" stroke="#22c55e" name="Created" />
      </LineChart>
    </ResponsiveContainer>
  );
}

/**
 * Policy Status Distribution - Horizontal Bar Chart
 */
function PolicyStatusBarChart({ data }) {
  const COLORS = ["#22c55e", "#eab308", "#9ca3af"];
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" allowDecimals={false} />
        <YAxis type="category" dataKey="name" />
        <Tooltip />
        <Bar dataKey="value" fill="#6366f1">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/**
 * Compliance Status - Numeric Metric and Progress Bar
 */
function ComplianceProgressBar({ compliance }) {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="text-4xl font-bold text-indigo-600 mb-2">
        {compliance}%
      </div>
      <div className="text-sm text-gray-500 mb-4">Compliant</div>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className="bg-indigo-500 h-4 rounded-full transition-all duration-500"
          style={{ width: `${compliance}%` }}
        ></div>
      </div>
    </div>
  );
}
