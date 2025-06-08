import React, { useState } from "react";

// Mock data for incidents
const mockIncidents = [
  {
    id: 1,
    type: "Phishing",
    severity: "High",
    date: "2025-08-01",
    status: "Open",
    description: "Suspicious email reported by user.",
  },
  {
    id: 2,
    type: "Malware",
    severity: "Medium",
    date: "2025-07-28",
    status: "Investigating",
    description: "Malware detected on endpoint.",
  },
  {
    id: 3,
    type: "Unauthorized Access",
    severity: "Critical",
    date: "2025-07-25",
    status: "Resolved",
    description: "Unusual login from foreign IP.",
  },
  {
    id: 4,
    type: "Data Leak",
    severity: "High",
    date: "2025-07-20",
    status: "Open",
    description: "Sensitive data found on public repo.",
  },
];

// Helper for chart data
const getTypeCounts = (incidents) => {
  const counts = {};
  incidents.forEach((i) => {
    counts[i.type] = (counts[i.type] || 0) + 1;
  });
  return counts;
};

const SecurityIncident = () => {
  const [incidents, setIncidents] = useState(mockIncidents);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    type: "",
    severity: "Low",
    description: "",
  });

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIncidents([
      {
        id: incidents.length + 1,
        type: form.type,
        severity: form.severity,
        date: new Date().toISOString().slice(0, 10),
        status: "Open",
        description: form.description,
      },
      ...incidents,
    ]);
    setShowForm(false);
    setForm({ type: "", severity: "Low", description: "" });
  };

  // Chart data
  const typeCounts = getTypeCounts(incidents);
  const chartTypes = Object.keys(typeCounts);
  const chartMax = Math.max(...Object.values(typeCounts), 1);

  // Incident stats
  const totalIncidents = incidents.length;
  const openIncidents = incidents.filter((i) => i.status === "Open").length;
  const resolvedIncidents = incidents.filter(
    (i) => i.status === "Resolved"
  ).length;
  const criticalIncidents = incidents.filter(
    (i) => i.severity === "Critical"
  ).length;

  return (
    <div style={{ padding: 32 }}>
      {/* Header Section */}
      <section style={{ marginBottom: 32 }}>
        <h1 style={{ color: "#b71c1c", marginBottom: 8 }}>
          🚨 Security Incidents
        </h1>
        <p style={{ marginBottom: 16 }}>
          Track, report, and visualize security incidents. Stay vigilant and
          keep your organization safe!
        </p>
        <button
          style={{
            background: "#b71c1c",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: 6,
            cursor: "pointer",
            marginBottom: 0,
          }}
          onClick={() => setShowForm(true)}
        >
          + Report New Incident
        </button>
      </section>

      {/* Stats Section */}
      <section
        style={{
          display: "flex",
          gap: 32,
          marginBottom: 32,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
            padding: 20,
            minWidth: 160,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, color: "#b71c1c" }}>
            {totalIncidents}
          </div>
          <div style={{ color: "#333" }}>Total Incidents</div>
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
            padding: 20,
            minWidth: 160,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, color: "#388e3c" }}>
            {openIncidents}
          </div>
          <div style={{ color: "#333" }}>Open</div>
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
            padding: 20,
            minWidth: 160,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, color: "#1976d2" }}>
            {resolvedIncidents}
          </div>
          <div style={{ color: "#333" }}>Resolved</div>
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
            padding: 20,
            minWidth: 160,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, color: "#d32f2f" }}>
            {criticalIncidents}
          </div>
          <div style={{ color: "#333" }}>Critical</div>
        </div>
      </section>

      {/* Incident Types Chart Section */}
      <section style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 12 }}>Incident Types Overview</h3>
        <svg width={chartTypes.length * 80} height="120">
          {chartTypes.map((type, idx) => {
            const barHeight = (typeCounts[type] / chartMax) * 80;
            return (
              <g key={type}>
                <rect
                  x={idx * 80 + 20}
                  y={100 - barHeight}
                  width="40"
                  height={barHeight}
                  fill="#b71c1c"
                  rx="6"
                />
                <text
                  x={idx * 80 + 40}
                  y={110}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#333"
                >
                  {type}
                </text>
                <text
                  x={idx * 80 + 40}
                  y={100 - barHeight - 5}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#b71c1c"
                  fontWeight="bold"
                >
                  {typeCounts[type]}
                </text>
              </g>
            );
          })}
        </svg>
      </section>

      {/* Incident Table Section */}
      <section>
        <h3 style={{ marginBottom: 12 }}>Incident List</h3>
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: 32,
              background: "#fff",
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
              minWidth: 600,
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f5f5f5",
                  position: "sticky",
                  top: 0,
                  zIndex: 1,
                }}
              >
                <th style={{ padding: 12, textAlign: "left" }}>Type</th>
                <th style={{ padding: 12, textAlign: "left" }}>Severity</th>
                <th style={{ padding: 12, textAlign: "left" }}>Date</th>
                <th style={{ padding: 12, textAlign: "left" }}>Status</th>
                <th style={{ padding: 12, textAlign: "left" }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((incident, idx) => (
                <tr
                  key={incident.id}
                  style={{
                    background: idx % 2 === 0 ? "#fafafa" : "#fff",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <td style={{ padding: 12 }}>{incident.type}</td>
                  <td style={{ padding: 12 }}>
                    <span
                      style={{
                        color:
                          incident.severity === "Critical"
                            ? "#d32f2f"
                            : incident.severity === "High"
                            ? "#f57c00"
                            : incident.severity === "Medium"
                            ? "#1976d2"
                            : "#388e3c",
                        fontWeight: "bold",
                      }}
                    >
                      {incident.severity}
                    </span>
                  </td>
                  <td style={{ padding: 12 }}>{incident.date}</td>
                  <td style={{ padding: 12 }}>{incident.status}</td>
                  <td style={{ padding: 12 }}>{incident.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Report Incident Form Dialog */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowForm(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
            style={{
              background: "#fff",
              padding: 32,
              borderRadius: 10,
              minWidth: 320,
              boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <h2 style={{ color: "#b71c1c" }}>Report New Incident</h2>
            <label>
              Type
              <input
                name="type"
                value={form.type}
                onChange={handleInputChange}
                required
                placeholder="e.g. Phishing, Malware"
                style={{
                  width: "100%",
                  padding: 8,
                  marginTop: 4,
                  borderRadius: 4,
                  border: "1px solid #ccc",
                }}
              />
            </label>
            <label>
              Severity
              <select
                name="severity"
                value={form.severity}
                onChange={handleInputChange}
                style={{
                  width: "100%",
                  padding: 8,
                  marginTop: 4,
                  borderRadius: 4,
                  border: "1px solid #ccc",
                }}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </label>
            <label>
              Description
              <textarea
                name="description"
                value={form.description}
                onChange={handleInputChange}
                required
                placeholder="Describe the incident..."
                style={{
                  width: "100%",
                  padding: 8,
                  marginTop: 4,
                  borderRadius: 4,
                  border: "1px solid #ccc",
                  minHeight: 60,
                }}
              />
            </label>
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button
                type="submit"
                style={{
                  background: "#b71c1c",
                  color: "#fff",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  background: "#eee",
                  color: "#333",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SecurityIncident;
