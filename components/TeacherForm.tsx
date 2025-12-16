"use client";

import { useState } from "react";

interface Props {
  onSubmit: () => void;
}

export default function TeacherForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-4"
    >
      <input
        className="w-full border p-2 rounded"
        placeholder="Teacher Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        className="w-full border p-2 rounded"
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button className="w-full bg-blue-600 text-white py-2 rounded">
        Save
      </button>
    </form>
  );
}