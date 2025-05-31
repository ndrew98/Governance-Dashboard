import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { createRisk } from "@/redux/riskSlice";

export default function CreateRiskForm({ onClose }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    severity: "",
    status: "",
    owner: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(createRisk(formData));
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input name="name" placeholder="Risk Name" onChange={handleChange} />
      <Input
        name="severity"
        placeholder="Severity (Low/Med/High)"
        onChange={handleChange}
      />
      <Input name="status" placeholder="Status" onChange={handleChange} />
      <Input name="owner" placeholder="Owner" onChange={handleChange} />
      <Button type="submit" className="w-full">
        Save
      </Button>
    </form>
  );
}
