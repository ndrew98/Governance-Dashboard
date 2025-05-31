// src/components/CreatePolicyForm.jsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { createPolicy } from "@/redux/policySlice";

export default function CreatePolicyForm({ onClose }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    status: "",
    owner: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(createPolicy(formData));
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="name"
        placeholder="Policy Name"
        onChange={handleChange}
        required
      />
      <Input
        name="category"
        placeholder="Category"
        onChange={handleChange}
        required
      />
      <Input
        name="status"
        placeholder="Status"
        onChange={handleChange}
        required
      />
      <Input
        name="owner"
        placeholder="Owner"
        onChange={handleChange}
        required
      />
      <Button type="submit" className="w-full">
        Save
      </Button>
    </form>
  );
}
