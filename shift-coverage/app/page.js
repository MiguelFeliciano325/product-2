"use client";

import { useState } from "react";

const employees = [
  { id: 1, name: "Alex", role: "employee" },
  { id: 2, name: "Jordan", role: "employee" },
  { id: 3, name: "Sam", role: "employee" },
  { id: 4, name: "Taylor", role: "employee" },
  { id: 5, name: "Chris", role: "employee" },
  { id: 6, name: "Manager", role: "manager" },
];

export default function Home() {
  const [currentUser, setCurrentUser] = useState(employees[5]);

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-gray-900">
      <h1 className="text-3xl font-bold">ShiftSync</h1>

      <p className="mt-2 text-gray-600">
        Employee Shift Coverage Management
      </p>

      <div className="mt-6">
  <label className="block font-semibold">
    Select User
  </label>

  <select
    className="mt-2 rounded-lg border bg-white p-3"
    value={currentUser.id}
    onChange={(e) => {
      const selectedUser = employees.find(
        (employee) => employee.id === Number(e.target.value)
      );

      setCurrentUser(selectedUser);
    }}
  >
    {employees.map((employee) => (
      <option key={employee.id} value={employee.id}>
        {employee.name} - {employee.role}
      </option>
    ))}
  </select>
</div>

      <div className="mt-6 rounded-lg bg-white p-6 shadow">
        <h2 className="text-xl font-bold">
          Welcome, {currentUser.name}
        </h2>

        <p>Role: {currentUser.role}</p>
      </div>
    </main>
  );
}
