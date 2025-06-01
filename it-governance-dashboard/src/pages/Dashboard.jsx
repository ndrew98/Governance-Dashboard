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
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="p-6 rounded-2xl shadow-2xl bg-gradient-to-br from-indigo-100/80 via-white/80 to-blue-100/80 border border-indigo-100 hover:shadow-3xl transition-all duration-200 backdrop-blur-md">
          <p className="text-sm text-gray-500 font-medium">Total Policies</p>
          <p className="text-3xl font-extrabold text-indigo-600 drop-shadow">
            {totalPolicies}
          </p>
        </Card>
        <Card className="p-6 rounded-2xl shadow-2xl bg-gradient-to-br from-rose-100/80 via-white/80 to-pink-100/80 border border-rose-100 hover:shadow-3xl transition-all duration-200 backdrop-blur-md">
          <p className="text-sm text-gray-500 font-medium">Total Risks</p>
          <p className="text-3xl font-extrabold text-rose-600 drop-shadow">
            {totalRisks}
          </p>
        </Card>
        <Card className="p-6 rounded-2xl shadow-2xl bg-gradient-to-br from-red-100/80 via-white/80 to-orange-100/80 border border-red-100 hover:shadow-3xl transition-all duration-200 backdrop-blur-md">
          <p className="text-sm text-gray-500 font-medium">
            High Severity Risks
          </p>
          <p className="text-3xl font-extrabold text-red-600 drop-shadow">
            {highSeverityRisks}
          </p>
        </Card>
      </div>

      <div className="my-8 border-t border-dashed border-gray-200" />

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="p-6 rounded-2xl shadow-xl bg-white/80 border border-gray-100 hover:shadow-2xl transition-all duration-200">
          <h3 className="text-lg font-semibold mb-4 text-indigo-700">
            Policy Status
          </h3>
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

        <Card className="p-6 rounded-2xl shadow-xl bg-white/80 border border-gray-100 hover:shadow-2xl transition-all duration-200">
          <h3 className="text-lg font-semibold mb-4 text-rose-700">
            Risk Severity
          </h3>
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
