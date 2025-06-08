import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAssets } from "../redux/assetSlice";

/**
 * Asset Overview Dashboard Page
 * Provides a high-level summary of the organization's assets.
 */
const AssetOverview = () => {
  const dispatch = useDispatch();
  const {
    items: assets,
    loading,
    error,
  } = useSelector((state) => state.assets);

  useEffect(() => {
    dispatch(fetchAssets());
  }, [dispatch]);

  // Calculate metrics
  const totalAssets = assets.length;
  const assetTypes = {};
  const recentAssets = [...assets]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  assets.forEach((asset) => {
    assetTypes[asset.type] = (assetTypes[asset.type] || 0) + 1;
  });

  return (
    <div className="px-6 py-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Asset Overview</h2>
          <p className="text-sm text-gray-600">
            Last updated: <span id="lastUpdated">Today</span>
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => dispatch(fetchAssets())}
            disabled={loading}
          >
            <i className="fas fa-sync-alt mr-2"></i> Refresh
          </button>
          <button
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => alert("Export started (placeholder)")}
          >
            <i className="fas fa-download mr-2"></i> Export
          </button>
        </div>
      </div>

      {/* Asset Summary Card */}
      <div className="dashboard-card bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Asset Summary
        </h3>
        {loading ? (
          <p className="text-gray-500">Loading assets...</p>
        ) : error ? (
          <p className="text-red-600">Error: {error}</p>
        ) : (
          <p className="text-gray-700 text-sm">
            This dashboard provides an overview of all registered assets in the
            organization.
            <br />
            <br />
            <span className="font-medium text-blue-700">
              Total Assets:
            </span>{" "}
            <span className="font-semibold">{totalAssets}</span>
            <br />
            <span className="font-medium text-green-700">
              Asset Types:
            </span>{" "}
            {Object.entries(assetTypes).map(([type, count]) => (
              <span key={type} className="font-semibold mr-2">
                {type}: {count}
              </span>
            ))}
            <br />
            Use this page to monitor asset inventory, track new additions, and
            review recent changes.
          </p>
        )}
      </div>

      {/* Key Asset Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Metric Card 1: Total Assets */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Total Assets
              </p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">
                {totalAssets}
              </p>
            </div>
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <i className="fas fa-boxes-stacked text-xl"></i>
            </div>
          </div>
        </div>
        {/* Metric Card 2: Asset Types */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Asset Types
              </p>
              <ul className="mt-1 text-gray-900 text-lg font-semibold">
                {Object.entries(assetTypes).map(([type, count]) => (
                  <li key={type} className="text-base">
                    {type}: {count}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <i className="fas fa-layer-group text-xl"></i>
            </div>
          </div>
        </div>
        {/* Metric Card 3: Recent Additions */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 truncate">
                Recent Additions
              </p>
              <ul className="mt-1 text-gray-900 text-base">
                {recentAssets.map((asset) => (
                  <li key={asset._id}>
                    {asset.name}{" "}
                    <span className="text-xs text-gray-500">
                      ({new Date(asset.createdAt).toLocaleDateString()})
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
              <i className="fas fa-plus-circle text-xl"></i>
            </div>
          </div>
        </div>
        {/* Metric Card 4: Placeholder for Custom Metric */}
        <div className="dashboard-card bg-white rounded-lg shadow p-6 flex items-center justify-center">
          <span className="text-gray-400">[Custom Metric Placeholder]</span>
        </div>
      </div>

      {/* Charts Row (Placeholders) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Assets Over Time
          </h3>
          <div className="chart-container">
            {/* Placeholder for assets over time chart */}
            <canvas id="assetsOverTimeChart"></canvas>
          </div>
        </div>
        <div className="dashboard-card bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Assets by Category
          </h3>
          <div className="chart-container">
            {/* Placeholder for assets by category chart */}
            <canvas id="assetsByCategoryChart"></canvas>
          </div>
        </div>
      </div>

      {/* Recent Asset Activity */}
      <div className="dashboard-card bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Recent Asset Activity
            </h3>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-500">
              View all
            </button>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          {recentAssets.length === 0 ? (
            <div className="px-6 py-4 text-gray-500">
              No recent asset activity.
            </div>
          ) : (
            recentAssets.map((asset) => (
              <div key={asset._id} className="px-6 py-4 flex items-center">
                <div className="flex-shrink-0 bg-blue-100 rounded-full p-2 text-blue-600">
                  <i className="fas fa-box"></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-900">
                    {asset.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    Added {new Date(asset.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      {/* End Asset Overview Content */}
    </div>
  );
};

export default AssetOverview;
