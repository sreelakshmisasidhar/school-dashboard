"use client";

import { useState } from "react";
import Table from "../../../components/Table";
import Modal from "../../../components/Modal";
import TeacherForm from "../../../components/TeacherForm";
import { Teacher } from "../../../types";

export default function TeachersPage() {
  const [open, setOpen] = useState(false);

  const teachers: Teacher[] = [
    { id: "1", name: "Mr. John", email: "john@example.com", departmentId: "d1" },
    { id: "2", name: "Ms. Mary", email: "mary@example.com", departmentId: "d2" },
  ];

  const tableData = teachers.map((t) => ({
    ID: t.id,
    Name: t.name,
    Email: t.email,
    Department: t.departmentId,
    Actions: (
  <div className="space-x-3">
    <button
      onClick={() => alert(`Edit ${t.name}`)}
      className="text-blue-600 underline"
    >
      Edit
    </button>
    <button
      onClick={() => alert(`Delete ${t.name}`)}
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
        <h1 className="text-2xl font-bold">Teachers</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Teacher
        </button>
      </div>

      <Table
        headers={["ID", "Name", "Email", "Department", "Actions"]}
        data={tableData as any}
      />

      <Modal
        isOpen={open}
        title="Add Teacher"
        onClose={() => setOpen(false)}
      >
        <TeacherForm onSubmit={() => setOpen(false)} />
      </Modal>
    </div>
  );
}