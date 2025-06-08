import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { updatePolicy } from "@/redux/policySlice";

export default function EditPolicyForm({ policy, onClose }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: policy?.name || "",
    category: policy?.category || "",
    status: policy?.status || "",
    owner: policy?.owner || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(updatePolicy({ id: policy._id, ...formData }));
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="name"
        placeholder="Policy Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <Input
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />
      <Input
        name="status"
        placeholder="Status"
        value={formData.status}
        onChange={handleChange}
        required
      />
      <Input
        name="owner"
        placeholder="Owner"
        value={formData.owner}
        onChange={handleChange}
        required
      />
      <Button type="submit" className="w-full">
        Update
      </Button>
    </form>
  );
}
