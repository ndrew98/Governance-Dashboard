import { Routes, Route, Navigate } from "react-router-dom";

import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Policies from "@/pages/Policies";
import Risks from "@/pages/Risks";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";

import RoleRedirect from "@/pages/RoleRedirect";
import AdminDashboard from "@/pages/AdminDashboard";
import UserDashboard from "@/pages/UserDashboard";
import AuthWatcher from "@/components/AuthProvider"; // Handles auth state changes
import Dashboard from "@/pages/Dashboard";
import ExecutiveSummary from "@/pages/ExecutiveSummary";
import PlaceholderPage from "@/pages/PlaceholderPage";
import ComplianceControls from "@/pages/ComplianceControls";
import ComplianceOverview from "./pages/ComplianceOverview";
import ComplianceAssessments from "./pages/ComplianceAssessments";
import RiskRegister from "@/pages/RiskRegister";
import RiskMatrix from "./pages/RiskMatrix";
import RiskTreatmentPlan from "./pages/RiskTreatmentPlan";
import SecurityOverview from "./pages/SecurityOverview";
import SecurityIncident from "./pages/SecurityIncident";
import SecurityVulnerabilities from "./pages/SecurityVulnerabilities";
import AssetOverview from "./pages/AssetOverview";
import AssetInventory from "./pages/AssetInventory";

function App() {
  return (
    <>
      <AuthWatcher />
      <Routes>
        {/* Public Routes */}
        <Route index element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard Wrapper */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Smart redirect based on role */}
          <Route index element={<RoleRedirect />} />
          <Route
            path="admin"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="user"
            element={
              <ProtectedRoute allowedRoles={["User", "Viewer", "Manager"]}>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="policies"
            element={
              <ProtectedRoute allowedRoles={["Admin", "Manager"]}>
                <Policies />
              </ProtectedRoute>
            }
          />
          <Route
            path="risks"
            element={
              <ProtectedRoute allowedRoles={["Admin", "Manager"]}>
                <Risks />
              </ProtectedRoute>
            }
          />

          {/* Sidebar routes */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route
            path="executive-summary-report"
            element={<ExecutiveSummary name="Executive Summary" />}
          />

          <Route
            path="asset-overview"
            element={<AssetOverview name="Asset Overview" />}
          />

          {/* Compliance */}
          <Route
            path="asset-inventory"
            element={<AssetInventory name="Asset Inventory" />}
          />

          <Route
            path="compliance-overview"
            element={<ComplianceOverview name="Compliance Overview" />}
          />
          <Route
            path="compliance-controls"
            element={<ComplianceControls name="Compliance Controls" />}
          />
          <Route
            path="compliance-policies"
            element={<Policies name="Compliance Policies" />}
          />
          <Route
            path="compliance-assessments"
            element={<ComplianceAssessments name="Compliance Assessments" />}
          />

          {/* Risk Management */}
          <Route
            path="risk-register"
            element={<RiskRegister name="Risk Register" />}
          />
          <Route
            path="risk-matrix"
            element={<RiskMatrix name="Risk Matrix" />}
          />
          <Route
            path="risk-treatments"
            element={<RiskTreatmentPlan name="Risk Treatment Plans" />}
          />

          {/* Security */}
          <Route
            path="security-overview"
            element={<SecurityOverview name="Security Overview" />}
          />
          <Route path="security-incidents" element={<SecurityIncident />} />
          <Route
            path="security-vulnerabilities"
            element={
              <SecurityVulnerabilities name="Security Vulnerabilities" />
            }
          />

          {/* Asset Management */}
          <Route
            path="asset-overview"
            element={<AssetOverview name="Asset Overview" />}
          />
          <Route
            path="asset-inventory"
            element={<AssetInventory name="Asset Inventory" />}
          />
          <Route
            path="asset-lifecycle"
            element={<PlaceholderPage name="Asset Lifecycle" />}
          />
          <Route
            path="asset-compliance"
            element={<PlaceholderPage name="Asset Compliance" />}
          />

          {/* Audit */}
          <Route
            path="audit-overview"
            element={<PlaceholderPage name="Audit Overview" />}
          />
          <Route
            path="audit-findings"
            element={<PlaceholderPage name="Audit Findings" />}
          />
          <Route
            path="audit-schedule"
            element={<PlaceholderPage name="Audit Schedule" />}
          />

          {/* Reports */}
          <Route path="reports" element={<PlaceholderPage name="Reports" />} />

          {/* Settings */}
          <Route
            path="settings-profile"
            element={<PlaceholderPage name="Settings Profile" />}
          />
          <Route
            path="settings-notifications"
            element={<PlaceholderPage name="Settings Notifications" />}
          />
          <Route
            path="settings-integrations"
            element={<PlaceholderPage name="Settings Integrations" />}
          />
        </Route>

        {/* Unauthorized page */}
        <Route
          path="/unauthorized"
          element={
            <div className="p-10 text-center text-red-500 text-xl font-semibold">
              🚫 Unauthorized: You do not have access to this page.
            </div>
          }
        />

        {/* Fallback 404 */}
        <Route
          path="*"
          element={<div className="p-10 text-center">404 - Page Not Found</div>}
        />
      </Routes>
    </>
  );
}

export default App;
