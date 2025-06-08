import React from "react";

/**
 * Security Overview Dashboard Page
 * Provides a high-level summary of the organization's security posture.
 */
const SecurityOverview = () => {
  return (
    <div className="px-6 py-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Security Overview
          </h2>
          <p className="text-sm text-gray-600">
            Last updated: <span id="lastUpdated">Today, 11:00 AM</span>
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <i className="fas fa-sync-alt mr-2"></i> Refresh
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <i className="fas fa-download mr-2"></i> Export
          </button>
        </div>
      </div>

      {/* Security Summary Card */}
      <div className="dashboard-card bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Security Posture Summary
        </h3>
        <p className="text-gray-700 text-sm">
          This dashboard provides a comprehensive overview of the organization's
          security posture, including incidents, vulnerabilities, control
          implementation, and alerts.
          <br />
          <br />
          <span className="font-medium text-red-700">Incidents:</span>{" "}
          <span className="font-semibold">3 open</span> (1 critical, 2 high),{" "}
          <span className="font-semibold">7 resolved</span> this quarter.
          <br />
          <span className="font-medium text-yellow-700">
            Vulnerabilities:
          </span>{" "}
          <span className="font-semibold">12 unresolved</span> (2 critical, 5
          high, 5 medium).
          <br />
          <span className="font-medium text-blue-700">Controls:</span>{" "}
          <span className="font-semibold">68%</span> of security controls
          implemented.
          <br />
          <span className="font-medium text-purple-700">Alerts:</span>{" "}
          <span className="font-semibold">4 active alerts</span> require
          immediate attention.
          <br />
          <br />
          Use this page to monitor key security metrics, track trends, and
          respond to emerging threats.
        </p>
      </div>

      {/* Key Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Metric Card 1: Open Incidents */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Open Security Incidents
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">3</p>
            </div>
            <div className="p-3 rounded-full bg-red-100 text-red-600">
              <i className="fas fa-bug text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex space-x-2">
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-200 text-red-900">
              Critical: 1
            </span>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
              High: 2
            </span>
          </div>
          <p className="mt-1 text-xs text-gray-500">7 resolved this quarter</p>
        </div>
        {/* Metric Card 2: Unresolved Vulnerabilities */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Unresolved Vulnerabilities
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">12</p>
            </div>
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
              <i className="fas fa-shield-virus text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex space-x-2">
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
              Critical: 2
            </span>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-800">
              High: 5
            </span>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
              Medium: 5
            </span>
          </div>
          <p className="mt-1 text-xs text-gray-500">Last scan: 2 days ago</p>
        </div>
        {/* Metric Card 3: Controls Implemented */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Controls Implemented
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">68%</p>
            </div>
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <i className="fas fa-shield-alt text-xl"></i>
            </div>
          </div>
          <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{ width: "68%" }}
            ></div>
          </div>
          <p className="mt-1 text-xs text-gray-500">87/128 controls</p>
        </div>
        {/* Metric Card 4: Active Alerts */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Active Security Alerts
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">4</p>
            </div>
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <i className="fas fa-bell-exclamation text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex space-x-2">
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
              Critical: 1
            </span>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
              High: 2
            </span>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-800">
              Medium: 1
            </span>
          </div>
          <p className="mt-1 text-xs text-gray-500">Review immediately</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Incident Trend Chart */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Security Incident Trend
            </h3>
            <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
              <i className="fas fa-ellipsis-v"></i>
            </button>
          </div>
          <div className="chart-container">
            {/* Placeholder for incident trend chart */}
            <canvas id="incidentTrendChart"></canvas>
          </div>
          <div className="mt-4 flex justify-between text-xs text-gray-500">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>
        </div>
        {/* Vulnerabilities by Severity Chart */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Vulnerabilities by Severity
            </h3>
            <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
              <i className="fas fa-ellipsis-v"></i>
            </button>
          </div>
          <div className="chart-container">
            {/* Placeholder for vulnerabilities chart */}
            <canvas id="vulnSeverityChart"></canvas>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-500">Critical</p>
              <p className="text-xl font-semibold text-red-600">2</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-500">High</p>
              <p className="text-xl font-semibold text-orange-500">5</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-500">Medium</p>
              <p className="text-xl font-semibold text-yellow-500">5</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Security Events */}
      <div className="dashboard-card bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Recent Security Events
            </h3>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-500">
              View all
            </button>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          <div className="px-6 py-4 flex items-center">
            <div className="flex-shrink-0 bg-red-100 rounded-full p-2 text-red-600">
              <i className="fas fa-bug"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900">
                Critical incident: Ransomware detected
              </p>
              <p className="text-sm text-gray-500">
                By Security Operations · 1 hour ago
              </p>
            </div>
          </div>
          <div className="px-6 py-4 flex items-center">
            <div className="flex-shrink-0 bg-yellow-100 rounded-full p-2 text-yellow-600">
              <i className="fas fa-shield-virus"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900">
                High vulnerability: Outdated SSL library
              </p>
              <p className="text-sm text-gray-500">
                By Vulnerability Scanner · 3 hours ago
              </p>
            </div>
          </div>
          <div className="px-6 py-4 flex items-center">
            <div className="flex-shrink-0 bg-blue-100 rounded-full p-2 text-blue-600">
              <i className="fas fa-shield-alt"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900">
                New control implemented: Multi-factor authentication
              </p>
              <p className="text-sm text-gray-500">
                By IT Security Team · 5 hours ago
              </p>
            </div>
          </div>
          <div className="px-6 py-4 flex items-center">
            <div className="flex-shrink-0 bg-purple-100 rounded-full p-2 text-purple-600">
              <i className="fas fa-bell-exclamation"></i>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900">
                Security alert: Suspicious login attempt
              </p>
              <p className="text-sm text-gray-500">
                By SIEM System · 8 hours ago
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* End Security Overview Content */}
    </div>
  );
};

export default SecurityOverview;
