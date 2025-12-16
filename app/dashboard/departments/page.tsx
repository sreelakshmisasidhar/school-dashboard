"use client";

import { useState } from "react";
import Table from "../../../components/Table";
import Modal from "../../../components/Modal";
import DepartmentForm from "../../../components/DepartmentForm";
import { Department } from "../../../types";

export default function DepartmentsPage() {
  const [open, setOpen] = useState(false);

  const departments: Department[] = [
    { id: "d1", name: "Computer Science" },
    { id: "d2", name: "Mechanical" },
  ];

  const tableData = departments.map((d) => ({
    ID: d.id,
    Name: d.name,
   Actions: (
  <div className="space-x-3">
    <button
      onClick={() => alert(`Edit ${d.name}`)}
      className="text-blue-600 underline"
    >
      Edit
    </button>
    <button
      onClick={() => alert(`Delete ${d.name}`)}
      className="text-red-600 underline"
    >
      Delete
    </button>
  </div>
),
  }));

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Departments</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Department
        </button>
      </div>

      <Table
        headers={["ID", "Name", "Actions"]}
        data={tableData as any}
      />

      <Modal
        isOpen={open}
        title="Add Department"
        onClose={() => setOpen(false)}
      >
        <DepartmentForm onSubmit={() => setOpen(false)} />
      </Modal>
    </div>
  );
}