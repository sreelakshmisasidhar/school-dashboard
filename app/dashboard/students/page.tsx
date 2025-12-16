"use client";

import { useState } from "react";
import Table from "../../../components/Table";
import Modal from "../../../components/Modal";
import StudentForm from "../../../components/StudentForm";
import { Student } from "../../../types";

export default function StudentsPage() {
  const [open, setOpen] = useState(false);

  const students: Student[] = [
    { id: "1", name: "Alice", email: "alice@example.com", departmentId: "d1" },
    { id: "2", name: "Bob", email: "bob@example.com", departmentId: "d2" },
  ];

  const tableData = students.map((s) => ({
    ID: s.id,
    Name: s.name,
    Email: s.email,
    Department: s.departmentId,
    Actions: (
  <div className="space-x-3">
    <button
      onClick={() => alert(`Edit ${s.name}`)}
      className="text-blue-600 underline"
    >
      Edit
    </button>
    <button
      onClick={() => alert(`Delete ${s.name}`)}
      className="text-red-600 underline"
    >
      Delete
    </button>
  </div>
),
  }));

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Students</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>
      </div>

      {/* Table */}
      <Table
        headers={["ID", "Name", "Email", "Department", "Actions"]}
        data={tableData as any}
      />

      {/* Modal */}
      <Modal
        isOpen={open}
        title="Add Student"
        onClose={() => setOpen(false)}
      >
        <StudentForm onSubmit={() => setOpen(false)} />
      </Modal>
    </div>
  );
}