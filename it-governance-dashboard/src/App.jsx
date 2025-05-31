import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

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

function App() {
  const { token } = useSelector((state) => state.auth);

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
