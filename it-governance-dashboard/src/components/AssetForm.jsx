import React from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

function AssetForm({ form, onChange, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-row flex-wrap gap-4 items-end bg-white rounded-xl shadow p-4 border"
    >
      <div className="font-bold text-blue-700 mb-1 w-full">Add Asset</div>
      <Input
        required
        placeholder="Type"
        value={form.type}
        onChange={(e) => onChange({ ...form, type: e.target.value })}
        className="w-40"
      />
      <Input
        required
        placeholder="Serial Number"
        value={form.serialNumber}
        onChange={(e) => onChange({ ...form, serialNumber: e.target.value })}
        className="w-40"
      />
      <Input
        required
        placeholder="Assigned To"
        value={form.assignedTo}
        onChange={(e) => onChange({ ...form, assignedTo: e.target.value })}
        className="w-40"
      />
      <Input
        required
        placeholder="Department"
        value={form.department}
        onChange={(e) => onChange({ ...form, department: e.target.value })}
        className="w-40"
      />
      <select
        className="border rounded-md px-3 py-2 text-base w-40"
        value={form.status}
        onChange={(e) => onChange({ ...form, status: e.target.value })}
      >
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
        <option value="Lost">Lost</option>
        <option value="Work From Home Device">Work From Home Device</option>
      </select>
      <Input
        placeholder="Details"
        value={form.details}
        onChange={(e) => onChange({ ...form, details: e.target.value })}
        className="w-40"
      />
      <Input
        type="date"
        value={form.assignedDate ? form.assignedDate.split("T")[0] : ""}
        onChange={(e) => onChange({ ...form, assignedDate: e.target.value })}
        className="w-40"
      />
      <Button type="submit" className="w-40">
        Add Asset
      </Button>
    </form>
  );
}

export default AssetForm;
