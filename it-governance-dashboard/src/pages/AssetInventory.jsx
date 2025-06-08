import React, { useState } from "react";
import AssetTable from "../components/AssetTable";
import AssetForm from "../components/AssetForm";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

const initialForm = {
  type: "",
  serialNumber: "",
  assignedTo: "",
  department: "",
  status: "Active",
  details: "",
  assignedDate: "",
};

const dummyAssets = [
  {
    _id: "1",
    type: "Laptop",
    serialNumber: "SN123456",
    assignedTo: "Alice Smith",
    department: "IT",
    status: "Active",
    health: "Good",
    details: "Dell Latitude 5420",
    assignedDate: "2024-01-15",
  },
  {
    _id: "2",
    type: "Monitor",
    serialNumber: "SN654321",
    assignedTo: "Bob Johnson",
    department: "Finance",
    status: "Inactive",
    health: "Needs Maintenance",
    details: "Samsung 27-inch",
    assignedDate: "2023-11-10",
  },
  {
    _id: "3",
    type: "Phone",
    serialNumber: "SN789012",
    assignedTo: "Carol Lee",
    department: "HR",
    status: "Lost",
    health: "Critical",
    details: "iPhone 13",
    assignedDate: "2024-03-05",
  },
];

const AssetInventory = () => {
  const [form, setForm] = useState(initialForm);
  const [assets, setAssets] = useState(dummyAssets);

  // Search/filter state
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Export to Excel
  const handleExportExcel = () => {
    if (filteredAssets.length === 0) return;
    // Remove _id and health from export, or adjust as needed
    const exportData = filteredAssets.map(({ _id, ...rest }) => rest);
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Assets");
    XLSX.writeFile(workbook, "AssetInventory.xlsx");
  };

  // Export to PDF
  const handleExportPDF = () => {
    if (filteredAssets.length === 0) return;
    const doc = new jsPDF();
    const columns = [
      "Type",
      "Serial Number",
      "Assigned To",
      "Department",
      "Status",
      "Details",
      "Assigned Date",
    ];
    const rows = filteredAssets.map((asset) => [
      asset.type,
      asset.serialNumber,
      asset.assignedTo,
      asset.department,
      asset.status,
      asset.details,
      asset.assignedDate,
    ]);
    doc.autoTable({
      head: [columns],
      body: rows,
      styles: { fontSize: 9 },
    });
    doc.save("AssetInventory.pdf");
  };

  const handleChange = (newForm) => {
    setForm(newForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAsset = {
      ...form,
      _id: Date.now().toString(),
      health: "Good",
    };
    setAssets([newAsset, ...assets]);
    setForm(initialForm);
  };

  // Filtered assets
  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      search === "" ||
      asset.type.toLowerCase().includes(search.toLowerCase()) ||
      asset.serialNumber.toLowerCase().includes(search.toLowerCase()) ||
      asset.assignedTo.toLowerCase().includes(search.toLowerCase()) ||
      asset.details.toLowerCase().includes(search.toLowerCase());
    const matchesDepartment =
      departmentFilter === "" || asset.department === departmentFilter;
    const matchesStatus = statusFilter === "" || asset.status === statusFilter;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  // Unique departments for filter dropdown
  const departments = [
    ...new Set(assets.map((asset) => asset.department)),
  ].filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      <h1 className="text-3xl font-bold text-blue-800 mb-2">Asset Inventory</h1>

      {/* Section: Add Asset */}
      <section className="bg-white rounded-xl shadow p-4 border">
        <h2 className="text-xl font-semibold mb-2 text-blue-700">Add Asset</h2>
        <AssetForm
          form={form}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      </section>

      {/* Section: Search & Filters */}
      <section className="bg-white rounded-xl shadow p-4 border">
        <h2 className="text-lg font-semibold mb-3 text-blue-700">
          Search & Filters
        </h2>
        <div className="flex flex-wrap gap-4 items-center">
          <input
            type="text"
            placeholder="Search by type, serial, user, or details"
            className="border rounded-md px-3 py-2 w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="border rounded-md px-3 py-2"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <select
            className="border rounded-md px-3 py-2"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Lost">Lost</option>
            <option value="Work From Home Device">Work From Home Device</option>
          </select>
        </div>
      </section>

      {/* Section: Asset List */}
      <section>
        <h2 className="text-xl font-semibold mb-2 text-blue-700">Asset List</h2>
        <div className="flex gap-4 mb-4">
          <button
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            onClick={handleExportExcel}
          >
            Export to Excel
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            onClick={handleExportPDF}
          >
            Export to PDF
          </button>
        </div>
        <AssetTable assets={filteredAssets} loading={false} />
      </section>
    </div>
  );
};

export default AssetInventory;
