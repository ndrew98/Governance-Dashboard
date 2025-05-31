import { useSelector } from "react-redux";

export default function UserDashboard() {
  const user = useSelector((state) => state.auth.user);
  const policies = useSelector((state) => state.policies.items);
  const risks = useSelector((state) => state.risks.items);

  // Filter policies and risks assigned to the current user (by owner)
  const myPolicies = policies.filter(
    (policy) => policy.owner && user && policy.owner === user.name
  );
  const myRisks = risks.filter(
    (risk) => risk.owner && user && risk.owner === user.name
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">My Assigned Policies</h2>
        {myPolicies.length === 0 ? (
          <p className="text-gray-700">No policies assigned to you.</p>
        ) : (
          <ul className="list-disc pl-5 space-y-1">
            {myPolicies.map((policy) => (
              <li key={policy._id || policy.id}>
                <span className="font-medium">{policy.name}</span>
                {policy.category && (
                  <span className="ml-2 text-xs text-gray-500">
                    [{policy.category}]
                  </span>
                )}
                {policy.status && (
                  <span className="ml-2 text-xs text-gray-400">
                    Status: {policy.status}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">My Risk Acknowledgments</h2>
        {myRisks.length === 0 ? (
          <p className="text-gray-700">No risks assigned to you.</p>
        ) : (
          <ul className="list-disc pl-5 space-y-1">
            {myRisks.map((risk) => (
              <li key={risk._id || risk.id}>
                <span className="font-medium">{risk.name}</span>
                {risk.severity && (
                  <span className="ml-2 text-xs text-gray-500">
                    [{risk.severity}]
                  </span>
                )}
                {risk.status && (
                  <span className="ml-2 text-xs text-gray-400">
                    Status: {risk.status}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
