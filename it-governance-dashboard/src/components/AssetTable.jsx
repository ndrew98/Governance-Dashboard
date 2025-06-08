import React from "react";

function AssetTable({ assets, loading }) {
  if (loading) {
    return (
      <div className="text-center mt-20 text-2xl text-gray-500">
        Loading assets...
      </div>
    );
  }

  if (!assets || assets.length === 0) {
    return (
      <div className="text-center mt-10 text-lg text-gray-400">
        No assets found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl shadow border bg-white">
      <table className="min-w-[900px] w-full text-sm text-left">
        <thead>
          <tr className="bg-blue-50 text-gray-700">
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">Serial Number</th>
            <th className="px-4 py-3 font-semibold">Assigned To</th>
            <th className="px-4 py-3 font-semibold">Department</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold">Health</th>
            <th className="px-4 py-3 font-semibold">Details</th>
            <th className="px-4 py-3 font-semibold">Assigned Date</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr
              key={asset._id}
              className="border-b last:border-b-0 hover:bg-blue-50/40 transition"
            >
              <td className="px-4 py-2">{asset.type}</td>
              <td className="px-4 py-2">{asset.serialNumber}</td>
              <td className="px-4 py-2">{asset.assignedTo}</td>
              <td className="px-4 py-2">{asset.department}</td>
              <td className="px-4 py-2 font-semibold">
                <span
                  className={
                    asset.status === "Lost"
                      ? "text-red-600"
                      : asset.status === "Inactive"
                      ? "text-yellow-600"
                      : asset.status === "Work From Home Device"
                      ? "text-indigo-700"
                      : "text-green-700"
                  }
                >
                  {asset.status}
                </span>
              </td>
              <td
                className={
                  "px-4 py-2 font-semibold " +
                  (asset.health === "Critical"
                    ? "text-red-700"
                    : asset.health === "Needs Maintenance"
                    ? "text-yellow-600"
                    : "text-green-700")
                }
              >
                {asset.health || "Good"}
              </td>
              <td className="px-4 py-2">{asset.details}</td>
              <td className="px-4 py-2">
                {asset.assignedDate
                  ? new Date(asset.assignedDate).toLocaleDateString()
                  : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AssetTable;
