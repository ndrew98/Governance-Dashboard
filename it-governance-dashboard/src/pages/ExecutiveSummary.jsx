/**
 * Dashboard main component for IT Governance Dashboard.
 * Uses DashboardLayout for responsive layout and sidebar toggle.
 */
const ExecutiveSummary = () => {
  return (
    <div className="px-6 py-4">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            ISO 27001 Compliance Dashboard
          </h2>
          <p className="text-sm text-gray-600">
            Last updated: <span id="lastUpdated">Today, 10:45 AM</span>
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <i className="fas fa-sync-alt mr-2"></i> Refresh
          </button>
          <div className="relative">
            <button
              id="exportBtn"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <i className="fas fa-download mr-2"></i> Export
            </button>
          </div>
        </div>
      </div>

      {/* Executive Summary Card */}
      <div className="dashboard-card bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Executive Summary
        </h3>
        <p className="text-gray-700 text-sm">
          The IT Governance Dashboard provides a comprehensive overview of the
          organization's ISO 27001 compliance status, risk landscape, security
          incidents, and training progress.
          <br />
          <br />
          <span className="font-medium text-blue-700">Compliance:</span> The
          organization is currently{" "}
          <span className="font-semibold">78% compliant</span> with ISO 27001,
          with 5 controls remaining for certification.
          <br />
          <span className="font-medium text-red-700">Risks:</span> There are{" "}
          <span className="font-semibold">14 open risks</span> (3 high, 7
          medium, 4 low), with 2 new risks identified this week.
          <br />
          <span className="font-medium text-purple-700">
            Security Incidents:
          </span>{" "}
          <span className="font-semibold">5 incidents</span> have been recorded,
          with an average resolution time of 2.3 days.
          <br />
          <span className="font-medium text-green-700">Training:</span>{" "}
          <span className="font-semibold">92% of employees</span> have completed
          mandatory security training, with 28 employees pending.
          <br />
          <br />
          This dashboard enables leadership to monitor key metrics, track
          progress, and make informed decisions to strengthen the organization's
          information security posture.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Metric Card 1 */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                ISO 27001 Compliance
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">78%</p>
            </div>
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <i className="fas fa-shield-alt text-xl"></i>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: "78%" }}
              ></div>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              5 controls remaining for certification
            </p>
          </div>
        </div>
        {/* Metric Card 2 */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Open Risks
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">14</p>
            </div>
            <div className="p-3 rounded-full bg-red-100 text-red-600">
              <i className="fas fa-exclamation-triangle text-xl"></i>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex space-x-2">
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                High: 3
              </span>
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                Medium: 7
              </span>
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                Low: 4
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500">2 new risks this week</p>
          </div>
        </div>
        {/* Metric Card 3 */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Security Incidents
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">5</p>
            </div>
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <i className="fas fa-bug text-xl"></i>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex space-x-2">
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                Active: 1
              </span>
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                Resolved: 4
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Avg resolution time: 2.3 days
            </p>
          </div>
        </div>
        {/* Metric Card 4 */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Training Completion
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">92%</p>
            </div>
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <i className="fas fa-graduation-cap text-xl"></i>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full"
                style={{ width: "92%" }}
              ></div>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              28 employees pending training
            </p>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Compliance Progress Chart */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              ISO 27001 Control Implementation
            </h3>
            <div className="relative">
              <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
                <i className="fas fa-ellipsis-v"></i>
              </button>
            </div>
          </div>
          <div className="chart-container">
            <canvas id="complianceChart"></canvas>
          </div>
          <div className="mt-4 flex justify-between text-xs text-gray-500">
            <span>A.5 - Policies</span>
            <span>A.6 - Organization</span>
            <span>A.7 - HR Security</span>
            <span>A.8 - Asset Mgmt</span>
            <span>A.9 - Access Ctrl</span>
          </div>
        </div>
        {/* Risk Matrix */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Risk Assessment Matrix
            </h3>
            <div className="relative">
              <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
                <i className="fas fa-ellipsis-v"></i>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-2">
            <div className="text-center text-xs font-medium text-gray-500">
              Impact →
            </div>
            <div className="text-center text-xs font-medium text-gray-500">
              Low
            </div>
            <div className="text-center text-xs font-medium text-gray-500">
              Medium
            </div>
            <div className="text-center text-xs font-medium text-gray-500">
              High
            </div>
            <div className="text-center text-xs font-medium text-gray-500">
              Critical
            </div>
            <div
              className="text-center text-xs font-medium text-gray-500 rotate-180"
              style={{ writingMode: "vertical-rl" }}
            >
              Likelihood ↓
            </div>
            {/* Row 1: High Likelihood */}
            <div className="risk-matrix-cell bg-green-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-green-800">Low</p>
              <p className="text-xs">3 risks</p>
            </div>
            <div className="risk-matrix-cell bg-yellow-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-yellow-800">Medium</p>
              <p className="text-xs">2 risks</p>
            </div>
            <div className="risk-matrix-cell bg-red-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-red-800">High</p>
              <p className="text-xs">1 risk</p>
            </div>
            <div className="risk-matrix-cell bg-red-200 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-red-900">Critical</p>
              <p className="text-xs">0 risks</p>
            </div>
            {/* Row 2: Medium Likelihood */}
            <div
              className="text-center text-xs font-medium text-gray-500 rotate-180"
              style={{ writingMode: "vertical-rl" }}
            >
              Medium
            </div>
            <div className="risk-matrix-cell bg-green-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-green-800">Low</p>
              <p className="text-xs">2 risks</p>
            </div>
            <div className="risk-matrix-cell bg-yellow-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-yellow-800">Medium</p>
              <p className="text-xs">4 risks</p>
            </div>
            <div className="risk-matrix-cell bg-red-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-red-800">High</p>
              <p className="text-xs">2 risks</p>
            </div>
            <div className="risk-matrix-cell bg-red-200 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-red-900">Critical</p>
              <p className="text-xs">1 risk</p>
            </div>
            {/* Row 3: Low Likelihood */}
            <div
              className="text-center text-xs font-medium text-gray-500 rotate-180"
              style={{ writingMode: "vertical-rl" }}
            >
              Low
            </div>
            <div className="risk-matrix-cell bg-green-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-green-800">Low</p>
              <p className="text-xs">1 risk</p>
            </div>
            <div className="risk-matrix-cell bg-yellow-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-yellow-800">Medium</p>
              <p className="text-xs">1 risk</p>
            </div>
            <div className="risk-matrix-cell bg-red-100 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-red-800">High</p>
              <p className="text-xs">0 risks</p>
            </div>
            <div className="risk-matrix-cell bg-red-200 rounded p-2 text-center cursor-pointer">
              <p className="text-xs font-medium text-red-900">Critical</p>
              <p className="text-xs">0 risks</p>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            <p>Click on a cell to view associated risks</p>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Security Incidents Trend */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Security Incidents Trend
            </h3>
            <div className="relative">
              <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
                <i className="fas fa-ellipsis-v"></i>
              </button>
            </div>
          </div>
          <div className="chart-container">
            <canvas id="incidentsChart"></canvas>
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
        {/* Vulnerabilities by Severity */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Open Vulnerabilities
            </h3>
            <div className="relative">
              <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
                <i className="fas fa-ellipsis-v"></i>
              </button>
            </div>
          </div>
          <div className="chart-container">
            <canvas id="vulnerabilitiesChart"></canvas>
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
              <p className="text-xl font-semibold text-yellow-500">12</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="dashboard-card bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Recent Activities
            </h3>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-500">
              View all
            </button>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-full p-2 text-blue-600">
                <i className="fas fa-user-shield"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-900">
                  Access control policy updated
                </p>
                <p className="text-sm text-gray-500">
                  By Sarah Johnson · 30 minutes ago
                </p>
              </div>
            </div>
          </div>
          <div className="px-6 py-4">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-full p-2 text-green-600">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-900">
                  Control A.9.2.1 implemented
                </p>
                <p className="text-sm text-gray-500">
                  By IT Security Team · 2 hours ago
                </p>
              </div>
            </div>
          </div>
          <div className="px-6 py-4">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-red-100 rounded-full p-2 text-red-600">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-900">
                  New vulnerability detected
                </p>
                <p className="text-sm text-gray-500">
                  By Security Scanner · 5 hours ago
                </p>
              </div>
            </div>
          </div>
          <div className="px-6 py-4">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-full p-2 text-purple-600">
                <i className="fas fa-file-alt"></i>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-900">
                  Monthly audit report generated
                </p>
                <p className="text-sm text-gray-500">
                  By Compliance System · 1 day ago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Dashboard Content */}
    </div>
  );
};

export default ExecutiveSummary;
