import React from "react";

const ComplianceOverview = () => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Alert Banner for Overdue Assessment */}
      <div className="mb-4">
        <div className="flex items-center bg-red-100 border border-red-300 text-red-800 px-4 py-2 rounded">
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0z"
            />
          </svg>
          <span>
            <strong>Alert:</strong> Q2 External Audit is overdue!
          </span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Compliance Overview</h2>
        <button
          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={() => alert("Download started (placeholder)")}
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 10l5 5 5-5M12 15V3"
            />
          </svg>
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-medium mb-2 flex items-center">
            <svg
              className="w-5 h-5 mr-2 text-blue-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2l4-4"
              />
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            ISO 27001 Compliance Status
          </h3>
          <div className="bg-gray-100 p-4 rounded-lg">
            <div className="flex justify-between mb-2">
              <span>Implemented Controls</span>
              <span>87/114 (76%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-500 h-4 rounded-full"
                style={{ width: "76%" }}
              ></div>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-medium mb-2 flex items-center">
            <svg
              className="w-5 h-5 mr-2 text-yellow-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v4l3 3"
              />
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            Upcoming Assessments
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
              <span>Q3 Internal Audit</span>
              <span className="text-sm">Due in 14 days</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
              <span>ISO 27001 Surveillance</span>
              <span className="text-sm">Due in 45 days</span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-lg font-medium mt-6 mb-4 flex items-center">
        <svg
          className="w-5 h-5 mr-2 text-green-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
        Control Categories
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg border">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium">Information Security Policies</span>
            <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
              100%
            </span>
          </div>
          <div className="text-sm text-gray-500">5/5 controls implemented</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg border">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium">Asset Management</span>
            <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
              75%
            </span>
          </div>
          <div className="text-sm text-gray-500">9/12 controls implemented</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg border">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium">Access Control</span>
            <span className="text-sm bg-red-100 text-red-800 px-2 py-1 rounded-full">
              60%
            </span>
          </div>
          <div className="text-sm text-gray-500">
            12/20 controls implemented
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <h3 className="text-lg font-medium mt-8 mb-4 flex items-center">
        <svg
          className="w-5 h-5 mr-2 text-gray-700"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5l2-2h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2z"
          />
        </svg>
        Recent Activity
      </h3>
      <ul className="divide-y divide-gray-200 mb-2">
        <li className="py-2 flex items-center">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          <span>
            User <strong>Jane Doe</strong> updated Asset Management controls.
          </span>
          <span className="ml-auto text-xs text-gray-400">2 hours ago</span>
        </li>
        <li className="py-2 flex items-center">
          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
          <span>Q3 Internal Audit scheduled.</span>
          <span className="ml-auto text-xs text-gray-400">1 day ago</span>
        </li>
        <li className="py-2 flex items-center">
          <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
          <span>ISO 27001 Surveillance assessment created.</span>
          <span className="ml-auto text-xs text-gray-400">3 days ago</span>
        </li>
      </ul>
    </div>
  );
};

export default ComplianceOverview;
