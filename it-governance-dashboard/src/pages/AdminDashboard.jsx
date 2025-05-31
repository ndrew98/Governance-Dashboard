import { useSelector } from "react-redux";
import { Card } from "@/components/ui/card";

/**
 * Admin Dashboard page.
 * Displays key admin metrics, charts, and insights.
 * Responsive and works with DashboardLayout.
 */
export default function AdminDashboard() {
  // Example: get policies and risks from redux (customize as needed)
  const { items: policies } = useSelector((state) => state.policies);
  const { items: risks } = useSelector((state) => state.risks);

  // Example KPIs
  const totalPolicies = policies.length;
  const totalRisks = risks.length;
  const highSeverityRisks = risks.filter((r) => r.severity === "High").length;

  return (
    <div className="space-y-6">
      {/* Admin KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500">Total Policies</p>
          <p className="text-2xl font-bold text-indigo-600">{totalPolicies}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Total Risks</p>
          <p className="text-2xl font-bold text-rose-600">{totalRisks}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">High Severity Risks</p>
          <p className="text-2xl font-bold text-red-600">{highSeverityRisks}</p>
        </Card>
      </div>

      {/* Admin Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-2">Admin Insights</h3>
          <p className="text-gray-700">
            This section can be used for admin-specific charts, tables, or logs.
            For example, you can display recent policy changes, risk trends, or
            system logs here.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-2">
            Recent Admin Activities
          </h3>
          <ul className="text-gray-700 text-sm space-y-2">
            <li>• User "Sarah" updated access control policy (30 min ago)</li>
            <li>
              • IT Security Team implemented Control A.9.2.1 (2 hours ago)
            </li>
            <li>
              • New vulnerability detected by Security Scanner (5 hours ago)
            </li>
            <li>• Monthly audit report generated (1 day ago)</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
