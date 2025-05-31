import { useSelector } from "react-redux";
import { Card } from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

export default function Dashboard() {
  const { items: policies } = useSelector((state) => state.policies);
  const { items: risks } = useSelector((state) => state.risks);

  // KPI Calculations
  const totalPolicies = policies.length;
  const totalRisks = risks.length;
  const highSeverityRisks = risks.filter((r) => r.severity === "High").length;

  // Group Data for Charts
  const policyStatusData = policies.reduce((acc, policy) => {
    acc[policy.status] = (acc[policy.status] || 0) + 1;
    return acc;
  }, {});
  const policyChartData = Object.entries(policyStatusData).map(
    ([status, count]) => ({
      name: status,
      value: count,
    })
  );

  const riskSeverityData = risks.reduce((acc, risk) => {
    acc[risk.severity] = (acc[risk.severity] || 0) + 1;
    return acc;
  }, {});
  const riskChartData = Object.entries(riskSeverityData).map(
    ([severity, count]) => ({
      name: severity,
      value: count,
    })
  );

  const COLORS = ["#4f46e5", "#06b6d4", "#f59e0b", "#ef4444", "#10b981"];

  return (
    <div className="space-y-6">
      {/* KPIs */}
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

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <h3 className="text-lg font-semibold mb-4">Policy Status</h3>
          <PieChart width={300} height={250}>
            <Pie
              data={policyChartData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {policyChartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </Card>

        <Card className="p-4">
          <h3 className="text-lg font-semibold mb-4">Risk Severity</h3>
          <BarChart width={400} height={250} data={riskChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#f97316" />
          </BarChart>
        </Card>
      </div>
    </div>
  );
}
