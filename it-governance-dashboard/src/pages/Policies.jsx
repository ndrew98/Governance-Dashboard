// src/pages/Policies.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPolicies } from "@/redux/policySlice";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import CreatePolicyForm from "@/components/CreatePolicyForm";

export default function Policies() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const { items, loading, error } = useSelector((state) => state.policies);

  useEffect(() => {
    dispatch(fetchPolicies());
  }, [dispatch]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">IT Policies</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Create New Policy</Button>
          </DialogTrigger>
          <DialogContent>
            <CreatePolicyForm onClose={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-4">Name</th>
            <th className="p-4">Category</th>
            <th className="p-4">Status</th>
            <th className="p-4">Owner</th>
          </tr>
        </thead>
        <tbody>
          {items.map((policy) => (
            <tr key={policy._id} className="border-t hover:bg-gray-50">
              <td className="p-4">{policy.name}</td>
              <td className="p-4">{policy.category}</td>
              <td className="p-4">{policy.status}</td>
              <td className="p-4">{policy.owner}</td>
              <td className="p-4">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => dispatch(deletePolicy(policy._id))}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
