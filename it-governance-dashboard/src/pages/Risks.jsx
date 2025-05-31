import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRisks, deleteRisk } from "@/redux/riskSlice";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import CreateRiskForm from "@/components/CreateRiskForm";
import EditRiskForm from "@/components/EditRiskForm";

export default function Risks() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.risks);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState(null);

  useEffect(() => {
    dispatch(fetchRisks());
  }, [dispatch]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Risk Register</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Create Risk</Button>
          </DialogTrigger>
          <DialogContent>
            <CreateRiskForm onClose={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-4">Name</th>
            <th className="p-4">Severity</th>
            <th className="p-4">Status</th>
            <th className="p-4">Owner</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((risk) => (
            <tr key={risk._id} className="border-t hover:bg-gray-50">
              <td className="p-4">{risk.name}</td>
              <td className="p-4">{risk.severity}</td>
              <td className="p-4">{risk.status}</td>
              <td className="p-4">{risk.owner}</td>
              <td className="p-4 flex space-x-2">
                <Button
                  size="sm"
                  onClick={() => {
                    setSelectedRisk(risk);
                    setEditOpen(true);
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => dispatch(deleteRisk(risk._id))}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <EditRiskForm
            risk={selectedRisk}
            onClose={() => {
              setEditOpen(false);
              setSelectedRisk(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
