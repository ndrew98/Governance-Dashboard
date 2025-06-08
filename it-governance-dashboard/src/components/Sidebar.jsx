import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Shield, Menu, X } from "lucide-react";

/**
 * Sidebar navigation for IT Governance Dashboard.
 * Props:
 * - user: user object
 * - sidebarCollapsed: boolean (collapsed state)
 * - setSidebarCollapsed: function to toggle collapse
 * - onLogout: function to handle logout
 * - onNavigate: function to call after navigation (e.g., close sidebar on mobile)
 */
export default function Sidebar({
  user,
  sidebarCollapsed = false,
  setSidebarCollapsed = () => {},
  onLogout = () => {},
  onNavigate = () => {},
  mobileOverlay = false, // new prop for mobile overlay mode
}) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleDropdown = (label) =>
    setOpenDropdown(openDropdown === label ? null : label);

  const handleNav = (path) => {
    navigate(`/dashboard/${path}`);
    onNavigate();
  };

  return (
    <nav
      className={`flex flex-col bg-secondary shadow-lg transition-all duration-300 ease-in-out
        ${mobileOverlay ? "fixed inset-0 z-50 w-screen h-screen" : "h-full"}
        ${mobileOverlay ? "" : sidebarCollapsed ? "w-16" : "w-64"}
      `}
      aria-label="Sidebar"
    >
      {/* Logo and collapse/expand */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Shield className="text-primary-foreground w-5 h-5" />
          </div>
          {!sidebarCollapsed && (
            <span className="ml-3 font-bold text-lg whitespace-nowrap">
              IT Governance
            </span>
          )}
        </div>
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="text-gray-500 hover:text-gray-700 p-1 rounded hover:bg-gray-100"
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {sidebarCollapsed ? (
            <Menu className="w-4 h-4" />
          ) : (
            <X className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b flex items-center">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <i className="fas fa-user text-primary">
            <img src="/it-governance-dashboard/public/Andrew_pic.svg" alt="" />
          </i>
        </div>
        {!sidebarCollapsed && (
          <div className="ml-3 min-w-0 flex-1">
            <p className="font-medium truncate">{user?.name || "Admin User"}</p>
            <p className="text-xs text-gray-500 truncate">
              {user?.role || "Administrator"}
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="overflow-y-auto flex-1 p-2 space-y-1">
        {renderNavItem("Dashboard", "tachometer-alt", "dashboard")}
        {renderNavItem(
          "Executive Summary Report",
          "chart-pie",
          "executive-summary-report"
        )}
        {renderDropdown("Compliance", "check-circle", [
          { label: "Overview", path: "compliance-overview" },
          { label: "Controls", path: "compliance-controls" },
          { label: "Policies", path: "compliance-policies" },
          { label: "Assessments", path: "compliance-assessments" },
        ])}
        {renderDropdown("Risk Management", "exclamation-triangle", [
          { label: "Risk Register", path: "risk-register" },
          { label: "Risk Matrix", path: "risk-matrix" },
          { label: "Treatment Plans", path: "risk-treatments" },
        ])}
        {renderDropdown("Security", "lock", [
          { label: "Overview", path: "security-overview" },
          { label: "Incidents", path: "security-incidents" },
          { label: "Vulnerabilities", path: "security-vulnerabilities" },
        ])}
        {renderDropdown("Asset Management", "server", [
          { label: "Overview", path: "asset-overview" },
          { label: "Inventory", path: "asset-inventory" },
          { label: "Lifecycle", path: "asset-lifecycle" },
          { label: "Compliance", path: "asset-compliance" },
        ])}
        {renderDropdown("Audit", "clipboard-check", [
          { label: "Overview", path: "audit-overview" },
          { label: "Findings", path: "audit-findings" },
          { label: "Schedule", path: "audit-schedule" },
        ])}
        {renderNavItem("Reports", "chart-bar", "reports")}
        {renderDropdown("Settings", "cog", [
          { label: "Profile", path: "settings-profile" },
          { label: "Notifications", path: "settings-notifications" },
          { label: "Integrations", path: "settings-integrations" },
        ])}
        <button
          className="w-full flex items-center p-3 rounded-lg hover:bg-gray-100 hover:text-blue-700"
          onClick={onLogout}
          title="Logout"
        >
          <i className="fas fa-sign-out-alt w-6 text-gray-500"></i>
          {!sidebarCollapsed && (
            <span className="ml-3 whitespace-nowrap">Logout</span>
          )}
        </button>
      </div>
    </nav>
  );

  function renderNavItem(label, icon, path) {
    // Determine if this nav item is active
    const isActive = location.pathname === `/dashboard/${path}`;
    return (
      <button
        onClick={() => handleNav(path)}
        className={`w-full flex items-center p-3 rounded-lg
          text-white
          ${isActive ? "text-pink-500 font-semibold" : ""}
          hover:text-yellow-400
          ${sidebarCollapsed ? "justify-center" : ""}
        `}
        title={sidebarCollapsed ? label : ""}
      >
        <i
          className={`fas fa-${icon} ${sidebarCollapsed ? "text-lg" : "w-6"} ${
            isActive ? "text-pink-500" : "text-white"
          }`}
        ></i>
        {!sidebarCollapsed && (
          <span className="ml-3 whitespace-nowrap">{label}</span>
        )}
      </button>
    );
  }

  function renderDropdown(label, icon, items) {
    const isOpen = openDropdown === label;

    // In collapsed mode, show as regular nav item that expands sidebar temporarily
    if (sidebarCollapsed) {
      return (
        <button
          onClick={() => {
            setSidebarCollapsed(false);
            setTimeout(() => setOpenDropdown(label), 100);
          }}
          className="w-full flex items-center p-3 rounded-lg hover:text-yellow-400 text-white justify-center"
          title={label}
        >
          <i className={`fas fa-${icon} text-lg text-white`}></i>
        </button>
      );
    }

    return (
      <div>
        <button
          onClick={() => toggleDropdown(label)}
          className="w-full flex items-center p-3 rounded-lg text-white hover:text-yellow-400"
          aria-expanded={isOpen}
          aria-controls={`dropdown-${label}`}
        >
          <i className={`fas fa-${icon} w-6 text-white`}></i>
          <span className="ml-3 whitespace-nowrap">{label}</span>
          <i
            className={`fas fa-chevron-down ml-auto text-xs text-gray-400 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          ></i>
        </button>
        {isOpen && (
          <ul className="ml-9 mt-1 space-y-1" id={`dropdown-${label}`}>
            {items.map((item) => {
              const isActive = location.pathname === `/dashboard/${item.path}`;
              return (
                <li key={item.path}>
                  <button
                    onClick={() => handleNav(item.path)}
                    className={`w-full flex items-center p-2 rounded-lg text-sm
                      text-white
                      ${isActive ? "text-pink-500 font-semibold" : ""}
                      hover:text-yellow-400
                    `}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }
}
