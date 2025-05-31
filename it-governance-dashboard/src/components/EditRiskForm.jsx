import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { updateRisk } from "@/redux/riskSlice";

export default function EditRiskForm({ risk, onClose }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ ...risk });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(updateRisk({ id: risk._id, updates: formData }));
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input name="name" value={formData.name} onChange={handleChange} />
      <Input
        name="severity"
        value={formData.severity}
        onChange={handleChange}
      />
      <Input name="status" value={formData.status} onChange={handleChange} />
      <Input name="owner" value={formData.owner} onChange={handleChange} />
      <Button type="submit" className="w-full">
        Update
      </Button>
    </form>
  );
}
