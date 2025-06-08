// src/pages/ComplianceControls.jsx
import React, { useState, useMemo } from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";

import api from "@/utils/axios";
import ControlForm from "@/components/compliance/ControlForm";

// Mock timeline activities
const timeline = [
  {
    id: 1,
    date: "2025-06-01",
    action: "Created",
    control: "Vendor Risk Management",
    user: "David Lee",
  },
  {
    id: 2,
    date: "2025-06-10",
    action: "Reviewed",
    control: "Incident Response",
    user: "Carol White",
  },
  {
    id: 3,
    date: "2025-06-15",
    action: "Updated",
    control: "Data Encryption",
    user: "Bob Smith",
  },
  {
    id: 4,
    date: "2025-06-25",
    action: "Progressed",
    control: "Network Monitoring",
    user: "Eve Black",
  },
];

// Metrics
function getMetrics(controls) {
  return {
    total: controls.length,
    effective: controls.filter((c) => c.effectiveness >= 80).length,
    inProgress: controls.filter((c) => c.status === "In Progress").length,
    overdue: controls.filter((c) => c.status === "Overdue").length,
    completionRate:
      Math.round(
        (controls.filter((c) => c.status === "Complete").length /
          controls.length) *
          100
      ) || 0,
  };
}

// Kanban columns
const kanbanColumns = [
  { key: "To Do", label: "To Do", color: "bg-gray-200" },
  { key: "In Progress", label: "In Progress", color: "bg-blue-200" },
  { key: "Complete", label: "Complete", color: "bg-green-200" },
  { key: "Overdue", label: "Overdue", color: "bg-red-200" },
];

// Heatmap data (mocked)
const heatmapData = [
  { name: "Access Control", effectiveness: 60 },
  { name: "Data Encryption", effectiveness: 80 },
  { name: "Incident Response", effectiveness: 95 },
  { name: "Vendor Risk", effectiveness: 40 },
  { name: "Network Monitoring", effectiveness: 70 },
];

export default function ComplianceControls() {
  const [controls, setControls] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedControls, setSelectedControls] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch controls from backend
  React.useEffect(() => {
    const fetchControls = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/controls");
        setControls(res.data);
      } catch (err) {
        if (err.response && err.response.status === 401) {
          setError("Unauthorized: Please log in to view compliance controls.");
        } else {
          setError("Failed to load controls.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchControls();
  }, []);

  // Filtered controls
  const filteredControls = useMemo(
    () =>
      controls.filter(
        (control) =>
          control.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          control.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          control.owner.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [controls, searchTerm]
  );

  const metrics = useMemo(() => getMetrics(controls), [controls]);

  // Export to Excel
  const exportToExcel = () => {
    const dataToExport =
      selectedControls.length === 0
        ? filteredControls
        : filteredControls.filter((control) =>
            selectedControls.includes(control.id)
          );
    const exportData = dataToExport.map((control) => ({
      Name: control.name,
      Category: control.category,
      Status: control.status,
      Effectiveness: control.effectiveness,
      "Last Review": control.lastReview,
      Owner: control.owner,
    }));
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Controls");
    XLSX.writeFile(wb, "Compliance_Controls.xlsx");
  };

  // Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Compliance Controls", 14, 15);
    doc.autoTable({
      startY: 25,
      head: [
        ["Name", "Category", "Status", "Effectiveness", "Last Review", "Owner"],
      ],
      body: (selectedControls.length === 0
        ? filteredControls
        : filteredControls.filter((control) =>
            selectedControls.includes(control.id)
          )
      ).map((control) => [
        control.name,
        control.category,
        control.status,
        control.effectiveness,
        control.lastReview,
        control.owner,
      ]),
      theme: "grid",
      headStyles: {
        fillColor: [16, 185, 129],
        textColor: 255,
      },
    });
    doc.save("Compliance_Controls.pdf");
  };

  // Selection logic
  const toggleSelectControl = (id) => {
    if (selectedControls.includes(id)) {
      setSelectedControls(selectedControls.filter((cid) => cid !== id));
    } else {
      setSelectedControls([...selectedControls, id]);
    }
  };

  // Quick Add (mock)
  const handleQuickAdd = () => {
    setControls([
      ...controls,
      {
        id: String(Date.now()),
        name: "New Control",
        owner: "Unassigned",
        status: "To Do",
        effectiveness: 0,
        lastReview: "-",
        dueDate: "-",
        category: "Uncategorized",
      },
    ]);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <span className="text-lg text-gray-500">Loading controls...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-96">
        <span className="text-lg text-red-500">{error}</span>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Floating Quick Add Button */}
      <button
        className="fixed bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg w-16 h-16 flex items-center justify-center text-3xl"
        title="Quick Add Control"
        onClick={handleQuickAdd}
      >
        <i className="fas fa-plus"></i>
      </button>

      {/* Header and Gamification Badge */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Compliance Controls
        </h2>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold text-sm shadow">
            <i className="fas fa-trophy mr-2 text-yellow-500"></i>
            {metrics.completionRate}% Complete
          </span>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Add Control</Button>
            </DialogTrigger>
            <DialogContent>
              <div className="p-4">
                <h3 className="font-bold mb-2">Create New Control</h3>
                <ControlForm
                  onSubmit={async (data) => {
                    try {
                      const res = await api.post("/controls", data);
                      setControls([res.data, ...controls]);
                      setOpen(false);
                    } catch (e) {
                      alert("Failed to create control.");
                    }
                  }}
                  onClose={() => setOpen(false)}
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Controls"
          value={metrics.total}
          icon="fa-shield-alt"
          color="bg-emerald-100"
          textColor="text-emerald-600"
        />
        <MetricCard
          title="Effective"
          value={metrics.effective}
          icon="fa-bolt"
          color="bg-blue-100"
          textColor="text-blue-600"
        />
        <MetricCard
          title="In Progress"
          value={metrics.inProgress}
          icon="fa-spinner"
          color="bg-yellow-100"
          textColor="text-yellow-600"
        />
        <MetricCard
          title="Overdue"
          value={metrics.overdue}
          icon="fa-exclamation-triangle"
          color="bg-red-100"
          textColor="text-red-600"
        />
      </div>

      {/* IT Controls Section */}
      <Controls />

      {/* Kanban Board */}
      <div className="mb-8">
        <h3 className="font-medium text-gray-800 mb-4">
          Controls Kanban Board
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {kanbanColumns.map((col) => (
            <div
              key={col.key}
              className={`rounded-xl p-4 min-h-[200px] ${col.color} shadow-sm`}
            >
              <h4 className="font-semibold mb-2">{col.label}</h4>
              {controls.filter((c) => c.status === col.key).length === 0 ? (
                <div className="text-gray-400 text-sm">No controls</div>
              ) : (
                controls
                  .filter((c) => c.status === col.key)
                  .map((c) => (
                    <div
                      key={c.id}
                      className="bg-white rounded-lg p-3 mb-2 shadow flex flex-col gap-1"
                    >
                      <span className="font-medium">{c.name}</span>
                      <span className="text-xs text-gray-500">
                        Owner: {c.owner}
                      </span>
                      <span className="text-xs text-gray-400">
                        Due: {c.dueDate}
                      </span>
                      <span className="text-xs text-emerald-600">
                        Effectiveness: {c.effectiveness}%
                      </span>
                    </div>
                  ))
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Heatmap and Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Heatmap */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">
              Control Effectiveness Heatmap
            </h3>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-48">
            <EffectivenessHeatmap data={heatmapData} />
          </div>
        </div>
        {/* Timeline */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">Control Timeline</h3>
            <button className="text-gray-500 hover:text-gray-700">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-48 overflow-y-auto">
            <ul className="timeline timeline-vertical">
              {timeline.map((event) => (
                <li key={event.id} className="mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="text-xs text-gray-500">{event.date}</span>
                    <span className="font-semibold text-gray-700 ml-2">
                      {event.action}
                    </span>
                    <span className="text-gray-600 ml-2">{event.control}</span>
                    <span className="text-gray-400 ml-2">by {event.user}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Controls Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium text-gray-800">All Controls</h3>
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Search controls..."
              className="pl-3 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-4">
                  <input
                    type="checkbox"
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                    checked={
                      selectedControls.length === filteredControls.length &&
                      filteredControls.length > 0
                    }
                    onChange={() => {
                      if (selectedControls.length === filteredControls.length) {
                        setSelectedControls([]);
                      } else {
                        setSelectedControls(
                          filteredControls.map((control) => control.id)
                        );
                      }
                    }}
                  />
                </th>
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Effectiveness</th>
                <th className="p-4">Owner</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredControls.length > 0 ? (
                filteredControls.map((control) => (
                  <tr key={control.id} className="border-t hover:bg-gray-50">
                    <td className="p-4">
                      <input
                        type="checkbox"
                        className="rounded text-emerald-600 focus:ring-emerald-500"
                        checked={selectedControls.includes(control.id)}
                        onChange={() => toggleSelectControl(control.id)}
                      />
                    </td>
                    <td className="p-4">{control.name}</td>
                    <td className="p-4">{control.category}</td>
                    <td className="p-4">{control.status}</td>
                    <td className="p-4">
                      <span
                        className={`font-semibold ${
                          control.effectiveness >= 80
                            ? "text-emerald-600"
                            : control.effectiveness >= 60
                            ? "text-yellow-600"
                            : "text-red-600"
                        }`}
                      >
                        {control.effectiveness}%
                      </span>
                    </td>
                    <td className="p-4">{control.owner}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            alert(`Edit for ${control.name} coming soon!`)
                          }
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={async () => {
                            if (
                              window.confirm(
                                `Are you sure you want to delete "${control.name}"?`
                              )
                            ) {
                              try {
                                await api.delete(`/controls/${control.id}`);
                                setControls(
                                  controls.filter((c) => c.id !== control.id)
                                );
                              } catch (e) {
                                alert("Failed to delete control.");
                              }
                            }
                          }}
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
                    No controls found matching your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Metric Card Component
function MetricCard({ title, value, icon, color, textColor }) {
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
    </div>
  );
}

/**
 * IT Controls Section (from user)
 */
function Controls() {
  return (
    <div className="mb-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">IT Controls</h2>
        <div className="flex space-x-2">
          <button
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
            onClick={() => alert("Add new control functionality would go here")}
          >
            <i className="fas fa-plus mr-2"></i> New Control
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ControlCard
          title="Access Control"
          description="Controls for user authentication and authorization"
          status="Implemented"
          effectiveness="High"
          lastTested="2023-05-10"
        />
        <ControlCard
          title="Change Management"
          description="Process for managing IT changes"
          status="Implemented"
          effectiveness="Medium"
          lastTested="2023-04-15"
        />
        <ControlCard
          title="Backup & Recovery"
          description="Data backup and disaster recovery procedures"
          status="Partially Implemented"
          effectiveness="Medium"
          lastTested="2023-03-20"
        />
        <ControlCard
          title="Patch Management"
          description="System and software update processes"
          status="Implemented"
          effectiveness="High"
          lastTested="2023-05-01"
        />
        <ControlCard
          title="Incident Response"
          description="Process for handling security incidents"
          status="Implemented"
          effectiveness="High"
          lastTested="2023-04-05"
        />
        <ControlCard
          title="Vendor Management"
          description="Processes for managing third-party vendors"
          status="Under Review"
          effectiveness="Low"
          lastTested="2022-12-15"
        />
      </div>
    </div>
  );
}

// Control Card Component (from user)
function ControlCard({
  title,
  description,
  status,
  effectiveness,
  lastTested,
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-bold text-lg text-gray-800">{title}</h3>
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            status === "Implemented"
              ? "bg-green-100 text-green-800"
              : status === "Partially Implemented"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {status}
        </span>
      </div>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex justify-between items-center text-sm">
        <div>
          <span className="text-gray-500">Effectiveness:</span>
          <span
            className={`ml-2 ${
              effectiveness === "High"
                ? "text-green-600"
                : effectiveness === "Medium"
                ? "text-yellow-600"
                : "text-red-600"
            }`}
          >
            {effectiveness}
          </span>
        </div>
        <div className="text-gray-500">Tested: {lastTested}</div>
      </div>
    </div>
  );
}

// Effectiveness Heatmap (Bar chart)
function EffectivenessHeatmap({ data }) {
  const COLORS = ["#f87171", "#fbbf24", "#34d399"];
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" domain={[0, 100]} />
        <YAxis type="category" dataKey="name" />
        <Tooltip />
        <Legend />
        <Bar dataKey="effectiveness" name="Effectiveness">
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={
                entry.effectiveness >= 80
                  ? COLORS[2]
                  : entry.effectiveness >= 60
                  ? COLORS[1]
                  : COLORS[0]
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
