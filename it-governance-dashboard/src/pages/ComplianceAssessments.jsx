import React from "react";

const sampleAssessments = [
  {
    id: 1,
    name: "Q3 Internal Audit",
    type: "Internal",
    dueDate: "2025-08-20",
    status: "Upcoming",
  },
  {
    id: 2,
    name: "ISO 27001 Surveillance",
    type: "External",
    dueDate: "2025-09-20",
    status: "Upcoming",
  },
  {
    id: 3,
    name: "Q2 External Audit",
    type: "External",
    dueDate: "2025-06-01",
    status: "Overdue",
  },
  {
    id: 4,
    name: "Q1 Internal Audit",
    type: "Internal",
    dueDate: "2025-03-15",
    status: "Completed",
  },
];

const statusColors = {
  Upcoming: "bg-blue-100 text-blue-800",
  Completed: "bg-green-100 text-green-800",
  Overdue: "bg-red-100 text-red-800",
};

const ComplianceAssessments = () => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Alert for Overdue Assessments */}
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg flex flex-col items-center">
          <span className="text-2xl font-bold text-blue-700">
            {sampleAssessments.length}
          </span>
          <span className="text-sm text-blue-800">Total Assessments</span>
        </div>
        <div className="bg-green-50 p-4 rounded-lg flex flex-col items-center">
          <span className="text-2xl font-bold text-green-700">
            {sampleAssessments.filter((a) => a.status === "Completed").length}
          </span>
          <span className="text-sm text-green-800">Completed</span>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg flex flex-col items-center">
          <span className="text-2xl font-bold text-yellow-700">
            {sampleAssessments.filter((a) => a.status === "Upcoming").length}
          </span>
          <span className="text-sm text-yellow-800">Upcoming</span>
        </div>
        <div className="bg-red-50 p-4 rounded-lg flex flex-col items-center">
          <span className="text-2xl font-bold text-red-700">
            {sampleAssessments.filter((a) => a.status === "Overdue").length}
          </span>
          <span className="text-sm text-red-800">Overdue</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
        <div className="flex gap-2">
          <select className="border rounded px-2 py-1 text-sm">
            <option value="">All Statuses</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
            <option value="Overdue">Overdue</option>
          </select>
          <select className="border rounded px-2 py-1 text-sm">
            <option value="">All Types</option>
            <option value="Internal">Internal</option>
            <option value="External">External</option>
          </select>
        </div>
        <input
          type="text"
          className="border rounded px-2 py-1 text-sm"
          placeholder="Search assessments..."
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition mt-2 md:mt-0">
          + Schedule New Assessment
        </button>
      </div>

      {/* Assessments Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded">
          <thead>
            <tr>
              <th className="px-4 py-2 border-b text-left">Assessment Name</th>
              <th className="px-4 py-2 border-b text-left">Type</th>
              <th className="px-4 py-2 border-b text-left">Due Date</th>
              <th className="px-4 py-2 border-b text-left">Status</th>
              <th className="px-4 py-2 border-b text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sampleAssessments.map((assessment) => (
              <tr key={assessment.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b">{assessment.name}</td>
                <td className="px-4 py-2 border-b">{assessment.type}</td>
                <td className="px-4 py-2 border-b">{assessment.dueDate}</td>
                <td className="px-4 py-2 border-b">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      statusColors[assessment.status]
                    }`}
                  >
                    {assessment.status}
                  </span>
                </td>
                <td className="px-4 py-2 border-b">
                  <button className="text-blue-600 hover:underline mr-2">
                    View
                  </button>
                  <button className="text-green-600 hover:underline mr-2">
                    Edit
                  </button>
                  <button className="text-red-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {sampleAssessments.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-gray-500 py-4">
                  No assessments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Calendar/Timeline Placeholder */}
      <div className="mt-8 mb-6">
        <h3 className="text-lg font-medium mb-2">
          Assessment Calendar (Coming Soon)
        </h3>
        <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-400">
          <svg
            className="mx-auto mb-2 w-8 h-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          Calendar and timeline view for assessments will be available soon.
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="mt-8">
        <h3 className="text-lg font-medium mb-4 flex items-center">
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
              User <strong>Jane Doe</strong> completed Q1 Internal Audit.
            </span>
            <span className="ml-auto text-xs text-gray-400">2 days ago</span>
          </li>
          <li className="py-2 flex items-center">
            <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            <span>Q3 Internal Audit scheduled.</span>
            <span className="ml-auto text-xs text-gray-400">4 days ago</span>
          </li>
          <li className="py-2 flex items-center">
            <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            <span>Q2 External Audit marked as overdue.</span>
            <span className="ml-auto text-xs text-gray-400">7 days ago</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ComplianceAssessments;
