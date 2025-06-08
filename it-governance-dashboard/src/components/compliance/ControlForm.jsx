// src/components/ControlForm.jsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const STATUS_OPTIONS = ["To Do", "In Progress", "Complete", "Overdue"];

export default function ControlForm({ initialValues = {}, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    name: initialValues.name || "",
    owner: initialValues.owner || "",
    category: initialValues.category || "",
    status: initialValues.status || "To Do",
    effectiveness: initialValues.effectiveness ?? 0,
    lastReview: initialValues.lastReview
      ? new Date(initialValues.lastReview).toISOString().slice(0, 10)
      : "",
    dueDate: initialValues.dueDate
      ? new Date(initialValues.dueDate).toISOString().slice(0, 10)
      : "",
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Convert date strings to Date objects or null
    const data = {
      ...formData,
      effectiveness: Number(formData.effectiveness) || 0,
      lastReview: formData.lastReview ? new Date(formData.lastReview) : null,
      dueDate: formData.dueDate ? new Date(formData.dueDate) : null,
    };
    onSubmit(data);
    if (onClose) onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="name"
        placeholder="Control Name"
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
        name="owner"
        placeholder="Owner"
        value={formData.owner}
        onChange={handleChange}
        required
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Status
        </label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
      <Input
        name="effectiveness"
        type="number"
        min={0}
        max={100}
        placeholder="Effectiveness (%)"
        value={formData.effectiveness}
        onChange={handleChange}
        required
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Last Review
        </label>
        <Input
          name="lastReview"
          type="date"
          value={formData.lastReview}
          onChange={handleChange}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Due Date
        </label>
        <Input
          name="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={handleChange}
        />
      </div>
      <Button type="submit" className="w-full">
        Save
      </Button>
      {onClose && (
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onClose}
        >
          Cancel
        </Button>
      )}
    </form>
  );
}
