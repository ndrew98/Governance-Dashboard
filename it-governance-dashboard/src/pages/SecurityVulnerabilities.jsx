import React, { useState } from "react";

// Mock data for vulnerabilities
const mockVulnerabilities = [
  {
    id: 1,
    type: "SQL Injection",
    severity: "Critical",
    date: "2025-08-01",
    status: "Open",
    description: "Unsanitized input found in login form.",
  },
  {
    id: 2,
    type: "Cross-Site Scripting",
    severity: "High",
    date: "2025-07-28",
    status: "Investigating",
    description: "Reflected XSS in search feature.",
  },
  {
    id: 3,
    type: "Weak Password Policy",
    severity: "Medium",
    date: "2025-07-25",
    status: "Resolved",
    description: "Password policy allowed short passwords.",
  },
  {
    id: 4,
    type: "Unpatched Software",
    severity: "High",
    date: "2025-07-20",
    status: "Open",
    description: "Outdated web server version detected.",
  },
];

// Helper for chart data
const getTypeCounts = (vulnerabilities) => {
  const counts = {};
  vulnerabilities.forEach((v) => {
    counts[v.type] = (counts[v.type] || 0) + 1;
  });
  return counts;
};

const SecurityVulnerabilities = () => {
  const [vulnerabilities, setVulnerabilities] = useState(mockVulnerabilities);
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
    setVulnerabilities([
      {
        id: vulnerabilities.length + 1,
        type: form.type,
        severity: form.severity,
        date: new Date().toISOString().slice(0, 10),
        status: "Open",
        description: form.description,
      },
      ...vulnerabilities,
    ]);
    setShowForm(false);
    setForm({ type: "", severity: "Low", description: "" });
  };

  // Chart data
  const typeCounts = getTypeCounts(vulnerabilities);
  const chartTypes = Object.keys(typeCounts);
  const chartMax = Math.max(...Object.values(typeCounts), 1);

  // Vulnerability stats
  const totalVulnerabilities = vulnerabilities.length;
  const openVulnerabilities = vulnerabilities.filter(
    (v) => v.status === "Open"
  ).length;
  const resolvedVulnerabilities = vulnerabilities.filter(
    (v) => v.status === "Resolved"
  ).length;
  const criticalVulnerabilities = vulnerabilities.filter(
    (v) => v.severity === "Critical"
  ).length;

  return (
    <div style={{ padding: 32 }}>
      {/* Header Section */}
      <section style={{ marginBottom: 32 }}>
        <h1 style={{ color: "#b71c1c", marginBottom: 8 }}>
          🛡️ Security Vulnerabilities
        </h1>
        <p style={{ marginBottom: 16 }}>
          Track, report, and visualize security vulnerabilities. Stay proactive
          and protect your organization!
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
          + Report New Vulnerability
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
            {totalVulnerabilities}
          </div>
          <div style={{ color: "#333" }}>Total Vulnerabilities</div>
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
            {openVulnerabilities}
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
            {resolvedVulnerabilities}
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
            {criticalVulnerabilities}
          </div>
          <div style={{ color: "#333" }}>Critical</div>
        </div>
      </section>

      {/* Vulnerability Types Chart Section */}
      <section style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 12 }}>Vulnerability Types Overview</h3>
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

      {/* Vulnerability Table Section */}
      <section>
        <h3 style={{ marginBottom: 12 }}>Vulnerability List</h3>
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
              {vulnerabilities.map((vuln, idx) => (
                <tr
                  key={vuln.id}
                  style={{
                    background: idx % 2 === 0 ? "#fafafa" : "#fff",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <td style={{ padding: 12 }}>{vuln.type}</td>
                  <td style={{ padding: 12 }}>
                    <span
                      style={{
                        color:
                          vuln.severity === "Critical"
                            ? "#d32f2f"
                            : vuln.severity === "High"
                            ? "#f57c00"
                            : vuln.severity === "Medium"
                            ? "#1976d2"
                            : "#388e3c",
                        fontWeight: "bold",
                      }}
                    >
                      {vuln.severity}
                    </span>
                  </td>
                  <td style={{ padding: 12 }}>{vuln.date}</td>
                  <td style={{ padding: 12 }}>{vuln.status}</td>
                  <td style={{ padding: 12 }}>{vuln.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Report Vulnerability Form Dialog */}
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
            <h2 style={{ color: "#b71c1c" }}>Report New Vulnerability</h2>
            <label>
              Type
              <input
                name="type"
                value={form.type}
                onChange={handleInputChange}
                required
                placeholder="e.g. SQL Injection, XSS"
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
                placeholder="Describe the vulnerability..."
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

export default SecurityVulnerabilities;
