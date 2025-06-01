import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/redux/authSlice";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Outlet } from "react-router-dom";

/**
 * Responsive Dashboard Layout with collapsible sidebar and sticky header.
 */
export default function DashboardLayout() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  // Sidebar collapsed state (true = collapsed, false = expanded)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  // Sidebar open state for mobile overlay
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Handle sidebar toggle (for mobile and desktop)
  const handleSidebarToggle = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen((open) => !open);
    } else {
      setSidebarCollapsed((collapsed) => !collapsed);
    }
  };

  // Close sidebar overlay on mobile
  const handleSidebarClose = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-tr from-blue-50 via-white to-purple-100">
      {/* Sidebar (overlay on mobile, static on desktop) */}
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black bg-opacity-30 transition-opacity lg:hidden ${
          sidebarOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={handleSidebarClose}
        aria-hidden="true"
      />
      {/* Sidebar itself */}
      <aside
        className={`
          fixed left-0 z-50
          transform transition-transform duration-200 ease-in-out
          bg-white/80 backdrop-blur-md shadow-2xl border-r border-gray-200
          ${sidebarOpen ? "w-full h-full top-0" : "inset-y-0"}
          ${sidebarCollapsed ? "lg:w-16" : "lg:w-64"}
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:inset-0 lg:h-auto
        `}
        style={{ boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)" }}
      >
        <Sidebar
          user={user}
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          onLogout={() => dispatch(logout())}
          onNavigate={handleSidebarClose}
          mobileOverlay={sidebarOpen}
        />
        {/* Hamburger for closing on mobile */}
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 focus:outline-none lg:hidden"
          onClick={handleSidebarClose}
          aria-label="Close sidebar"
          style={{ zIndex: 60 }}
        >
          <i className="fas fa-times text-2xl"></i>
        </button>
      </aside>

      {/* Main content area */}
      <div
        className={`
          flex-1 flex flex-col min-h-screen transition-all duration-200
          ${sidebarCollapsed ? "lg:ml-0" : "lg:ml-0"}
        `}
      >
        {/* Header */}
        <div className="sticky top-0 z-30">
          <Header
            sidebarCollapsed={sidebarCollapsed}
            setSidebarCollapsed={setSidebarCollapsed}
            onSidebarToggle={handleSidebarToggle}
            user={user}
            onMobileMenu={() => setSidebarOpen(true)}
          />
        </div>
        {/* Main dashboard content */}
        <main className="flex-1 flex justify-center items-start  overflow-y-auto">
          <div className="w-full ">
            <div className=" bg-white/90 p-0 md: min-h-[60vh] border border-gray-100">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
